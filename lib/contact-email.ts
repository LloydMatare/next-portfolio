import { z } from 'zod'
import { CONTACT_EMAIL } from './contact'

const singleLine = (max: number) => z.string().trim().min(1).max(max).refine(value => !/[\r\n]/.test(value))

export const contactSchema = z.object({
  name: singleLine(120),
  email: z.email().max(254),
  subject: singleLine(200),
  message: z.string().trim().min(1).max(5000),
})

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]!)
}

export function buildContactEmail(contact: z.infer<typeof contactSchema>, from: string) {
  return {
    from,
    to: [CONTACT_EMAIL],
    replyTo: contact.email,
    subject: `Portfolio enquiry: ${contact.subject}`,
    text: `Name: ${contact.name}\nEmail: ${contact.email}\nSubject: ${contact.subject}\n\n${contact.message}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2>New portfolio enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(contact.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(contact.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(contact.subject)}</p>
        <div style="white-space: pre-wrap; padding: 20px; background: #f1f5f9; border-radius: 8px;">${escapeHtml(contact.message)}</div>
        <p style="color: #64748b; font-size: 12px;">Reply to this email to respond directly to the sender.</p>
      </div>
    `,
  }
}
