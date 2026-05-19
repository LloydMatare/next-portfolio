import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import connectDB from '@/lib/connectDB'
import  Message  from '@/lib/models/Message'
import { SocketHandler } from '@/lib/socket'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json()

    // Connect to database
    await connectDB()

    // Save message to database
    const newMessage = new Message({
      name,
      email,
      subject,
      message
    })

    const savedMessage = await newMessage.save()

    // Send email to Lloyd
    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
        to: ['srucklee@gmail.com'],
      subject: `New Contact Form Submission: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">New Contact Form Submission</h2>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #2563eb;">${message}</p>
          </div>
          <p style="color: #64748b; font-size: 14px;">
            This message was sent from your portfolio contact form.
          </p>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 })
    }

    // Send confirmation email to the user
    await resend.emails.send({
      from: 'Lloyd Matare <onboarding@resend.dev>',
      to: [email],
      subject: 'Thank you for reaching out!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Thank you for your message, ${name}!</h2>
          <p>I've received your message and will get back to you as soon as possible.</p>
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Your Message:</strong></p>
            <p style="background: white; padding: 15px; border-radius: 5px; border-left: 4px solid #2563eb;">${message}</p>
          </div>
          <p>Best regards,<br>Lloyd Matare</p>
          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e2e8f0;">
          <p style="color: #64748b; font-size: 12px;">
            This is an automated response. Please do not reply to this email.
          </p>
        </div>
      `,
    })

    // Emit socket notification for admin dashboard
    SocketHandler.emitNewMessage(savedMessage)
    SocketHandler.emitNotification({
      type: 'new_message',
      title: 'New Contact Form Submission',
      message: `New message from ${name}`,
      timestamp: new Date()
    })

    return NextResponse.json({ success: true, data: savedMessage })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}