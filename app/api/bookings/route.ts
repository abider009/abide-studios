import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'
import { z } from 'zod'
import { sendBookingConfirmation, sendAdminBookingNotification } from '@/lib/email'

const bookingSchema = z.object({
  client_name: z.string().min(2),
  client_email: z.string().email(),
  client_phone: z.string().min(7),
  company_name: z.string().optional(),
  property_address: z.string().min(5),
  services: z.array(z.string()).min(1),
  addons: z.array(z.string()).default([]),
  preferred_date: z.string().optional(),
  preferred_time: z.string().optional(),
  notes: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const data = bookingSchema.parse(body)

    const supabase = await createAdminClient()

    const { data: booking, error } = await supabase
      .from('bookings')
      .insert({
        client_name: data.client_name,
        client_email: data.client_email,
        client_phone: data.client_phone,
        company_name: data.company_name || null,
        property_address: data.property_address,
        services: data.services,
        addons: data.addons,
        preferred_date: data.preferred_date || null,
        preferred_time: data.preferred_time || null,
        notes: data.notes || null,
        status: 'pending',
      })
      .select()
      .single()

    if (error) {
      console.error('Booking insert error:', error)
      return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
    }

    // Send emails (non-blocking — don't fail the request if email fails)
    try {
      await Promise.all([
        sendBookingConfirmation(booking),
        sendAdminBookingNotification(booking),
      ])
    } catch (emailErr) {
      console.error('Email send error (non-fatal):', emailErr)
    }

    return NextResponse.json({ id: booking.id }, { status: 201 })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid request data', details: err.issues }, { status: 400 })
    }
    console.error('Booking API error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  const supabase = await createAdminClient()
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 })
  }

  return NextResponse.json(data)
}
