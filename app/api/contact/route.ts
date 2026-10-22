import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { buildContactEmail, contactSchema } from '@/lib/contact-email'
import { SocketHandler } from '@/lib/socket'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Please submit valid JSON.' }, { status: 400 })
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Please provide a valid name, email, subject, and message.' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  const from = process.env.RESEND_FROM_EMAIL?.trim()
  if (!apiKey || !from) {
    console.error('Contact email is not configured. Set RESEND_API_KEY and RESEND_FROM_EMAIL.')
    return NextResponse.json({ error: 'Email is temporarily unavailable. Please contact me directly.' }, { status: 503 })
  }

  try {
    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send(buildContactEmail(parsed.data, from))
    if (error || !data?.id) {
      // Log only the error category, never credentials or submitted message content.
      console.error('Contact email delivery failed:', error?.name ?? 'missing_message_id')
      return NextResponse.json({ error: 'Your message could not be sent. Please try again or email me directly.' }, { status: 502 })
    }
  } catch {
    console.error('Contact email delivery request failed.')
    return NextResponse.json({ error: 'Your message could not be sent. Please try again or email me directly.' }, { status: 502 })
  }

  // Email delivery is the success criterion; optional admin storage must not
  // turn a delivered message into a failed submission or trigger duplicate retries.
  if (process.env.MONGODB_URI) {
    try {
      const [{ default: connectDB }, { default: Message }] = await Promise.all([
        import('@/lib/connectDB'),
        import('@/lib/models/Message'),
      ])
      await connectDB()
      const savedMessage = await Message.create(parsed.data)
      SocketHandler.emitNewMessage(savedMessage)
      SocketHandler.emitNotification({
        type: 'new_message',
        title: 'New Contact Form Submission',
        message: `New message from ${parsed.data.name}`,
        timestamp: new Date(),
      })
    } catch {
      console.error('Contact email delivered, but admin inbox storage or notification failed.')
    }
  }

  return NextResponse.json({ success: true })
}
