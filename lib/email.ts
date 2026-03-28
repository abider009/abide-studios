import { Resend } from 'resend'
import type { Booking } from './types'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM_EMAIL = process.env.EMAIL_FROM || 'Abide Studios <hello@abidestudios.com>'
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'hello@abidestudios.com'
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://abidestudios.com'

// ─── Booking Confirmation (sent to client) ──────────────────────────────────
export async function sendBookingConfirmation(booking: Booking) {
  const serviceList = booking.services
    .map(s => `<li>${s.replace(/_/g, ' ')}</li>`)
    .join('')

  const addonList = booking.addons.length
    ? `<p style="margin: 0 0 4px; color: #6B6A67; font-size: 13px;">Add-ons: ${booking.addons.map(a => a.replace(/_/g, ' ')).join(', ')}</p>`
    : ''

  await resend.emails.send({
    from: FROM_EMAIL,
    to: booking.client_email,
    subject: `Booking received — ${booking.property_address}`,
    html: bookingConfirmationHtml({
      name: booking.client_name,
      address: booking.property_address,
      services: serviceList,
      addons: addonList,
      date: booking.preferred_date || null,
      time: booking.preferred_time || null,
    }),
  })
}

// ─── Admin notification on new booking ────────────────────────────────────
export async function sendAdminBookingNotification(booking: Booking) {
  await resend.emails.send({
    from: FROM_EMAIL,
    to: ADMIN_EMAIL,
    subject: `New booking: ${booking.client_name} — ${booking.property_address}`,
    html: adminBookingHtml(booking),
  })
}

// ─── Project delivery notification (sent to client) ───────────────────────
export async function sendDeliveryNotification({
  project,
  client,
}: {
  project: { id: string; title: string; property_address: string }
  client: { full_name: string; email: string }
}) {
  const portalUrl = `${SITE_URL}/portal/projects/${project.id}`

  await resend.emails.send({
    from: FROM_EMAIL,
    to: client.email,
    subject: `Your media is ready — ${project.property_address}`,
    html: deliveryHtml({
      name: client.full_name,
      title: project.title,
      address: project.property_address,
      portalUrl,
    }),
  })
}

// ─── HTML templates ────────────────────────────────────────────────────────

function emailBase(content: string) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin: 0; padding: 0; background-color: #F9F8F6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <div style="max-width: 560px; margin: 40px auto; padding: 0 20px;">
    <!-- Header -->
    <div style="margin-bottom: 32px;">
      <div style="display: inline-flex; align-items: center; gap: 8px;">
        <div style="width: 28px; height: 28px; background: #111110; border-radius: 4px; display: flex; align-items: center; justify-content: center;">
          <span style="color: white; font-size: 10px; font-weight: 600; letter-spacing: 2px;">A</span>
        </div>
        <span style="font-size: 14px; font-weight: 600; color: #111110; letter-spacing: -0.3px;">Abide Studios</span>
      </div>
    </div>

    <!-- Card -->
    <div style="background: #FFFFFF; border: 1px solid #E8E5DF; border-radius: 12px; overflow: hidden;">
      ${content}
    </div>

    <!-- Footer -->
    <div style="margin-top: 24px; text-align: center;">
      <p style="margin: 0; font-size: 12px; color: #9B9994;">
        © ${new Date().getFullYear()} Abide Studios · <a href="mailto:${ADMIN_EMAIL}" style="color: #B8976A; text-decoration: none;">hello@abidestudios.com</a>
      </p>
    </div>
  </div>
</body>
</html>`
}

function bookingConfirmationHtml({
  name,
  address,
  services,
  addons,
  date,
  time,
}: {
  name: string
  address: string
  services: string
  addons: string
  date: string | null
  time: string | null
}) {
  return emailBase(`
    <div style="padding: 36px 36px 0;">
      <p style="margin: 0 0 8px; font-size: 13px; font-weight: 600; color: #B8976A; letter-spacing: 0.08em; text-transform: uppercase;">Booking Received</p>
      <h1 style="margin: 0 0 16px; font-size: 24px; font-weight: 600; color: #111110; letter-spacing: -0.5px; line-height: 1.2;">Your booking is confirmed.</h1>
      <p style="margin: 0 0 24px; font-size: 15px; color: #6B6A67; line-height: 1.6;">
        Hi ${name}, thanks for booking with Abide Studios. We&apos;ve received your request and will confirm your shoot date within 24 hours.
      </p>
    </div>

    <div style="margin: 0 36px 24px; background: #F9F8F6; border: 1px solid #E8E5DF; border-radius: 8px; padding: 20px;">
      <p style="margin: 0 0 12px; font-size: 11px; font-weight: 600; color: #9B9994; text-transform: uppercase; letter-spacing: 0.08em;">Booking Summary</p>
      <p style="margin: 0 0 4px; font-weight: 600; font-size: 14px; color: #111110;">${address}</p>
      ${date ? `<p style="margin: 0 0 4px; color: #6B6A67; font-size: 13px;">Preferred date: ${date}${time ? ` at ${time}` : ''}</p>` : ''}
      ${addons}
      <ul style="margin: 12px 0 0; padding: 0 0 0 16px; color: #111110; font-size: 13px; line-height: 1.8;">
        ${services}
      </ul>
    </div>

    <div style="padding: 0 36px 36px;">
      <a href="${SITE_URL}/login" style="display: inline-block; padding: 12px 24px; background: #111110; color: white; text-decoration: none; border-radius: 6px; font-size: 13px; font-weight: 600;">
        Access Client Portal
      </a>
      <p style="margin: 16px 0 0; font-size: 13px; color: #9B9994;">
        Questions? Reply to this email or contact us at <a href="mailto:${ADMIN_EMAIL}" style="color: #B8976A;">hello@abidestudios.com</a>
      </p>
    </div>
  `)
}

function adminBookingHtml(booking: Booking) {
  return emailBase(`
    <div style="padding: 36px;">
      <p style="margin: 0 0 4px; font-size: 12px; color: #9B9994; text-transform: uppercase; letter-spacing: 0.08em;">New Booking</p>
      <h1 style="margin: 0 0 20px; font-size: 20px; font-weight: 600; color: #111110;">${booking.client_name}</h1>

      <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
        ${[
          ['Email', booking.client_email],
          ['Phone', booking.client_phone],
          ['Company', booking.company_name || '—'],
          ['Property', booking.property_address],
          ['Services', booking.services.join(', ')],
          ['Preferred Date', booking.preferred_date || '—'],
          ['Preferred Time', booking.preferred_time || '—'],
          ['Notes', booking.notes || '—'],
        ].map(([label, value]) => `
          <tr>
            <td style="padding: 6px 12px 6px 0; color: #9B9994; white-space: nowrap; vertical-align: top;">${label}</td>
            <td style="padding: 6px 0; color: #111110;">${value}</td>
          </tr>
        `).join('')}
      </table>

      <div style="margin-top: 24px;">
        <a href="${SITE_URL}/admin/bookings" style="display: inline-block; padding: 10px 20px; background: #111110; color: white; text-decoration: none; border-radius: 6px; font-size: 13px; font-weight: 600;">
          View in Admin
        </a>
      </div>
    </div>
  `)
}

function deliveryHtml({
  name,
  title,
  address,
  portalUrl,
}: {
  name: string
  title: string
  address: string
  portalUrl: string
}) {
  return emailBase(`
    <div style="padding: 36px 36px 0;">
      <p style="margin: 0 0 8px; font-size: 13px; font-weight: 600; color: #2D7A5A; letter-spacing: 0.08em; text-transform: uppercase;">Media Delivered</p>
      <h1 style="margin: 0 0 16px; font-size: 24px; font-weight: 600; color: #111110; letter-spacing: -0.5px;">Your media is ready.</h1>
      <p style="margin: 0 0 24px; font-size: 15px; color: #6B6A67; line-height: 1.6;">
        Hi ${name}, your photos and media for <strong style="color: #111110;">${address}</strong> are ready to download. Log in to your client portal to access all files.
      </p>
    </div>

    <div style="margin: 0 36px 28px; background: #F0FAF4; border: 1px solid #A8DFC4; border-radius: 8px; padding: 20px;">
      <p style="margin: 0 0 4px; font-size: 11px; font-weight: 600; color: #2D7A5A; text-transform: uppercase; letter-spacing: 0.08em;">Project</p>
      <p style="margin: 0; font-weight: 600; color: #111110; font-size: 15px;">${title}</p>
      <p style="margin: 4px 0 0; color: #6B6A67; font-size: 13px;">${address}</p>
    </div>

    <div style="padding: 0 36px 36px;">
      <a href="${portalUrl}" style="display: inline-block; padding: 14px 28px; background: #111110; color: white; text-decoration: none; border-radius: 6px; font-size: 14px; font-weight: 600;">
        View & Download Files
      </a>
    </div>
  `)
}
