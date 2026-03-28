import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import BookingDetail from './BookingDetail'

interface Props {
  params: Promise<{ id: string }>
}

export const metadata: Metadata = { title: 'Booking Detail' }

export default async function AdminBookingDetailPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const { data: booking } = await supabase
    .from('bookings')
    .select('*')
    .eq('id', id)
    .single()

  if (!booking) notFound()

  const { data: clients } = await supabase
    .from('profiles')
    .select('id, full_name, email, company_name')
    .eq('role', 'client')
    .order('full_name')

  return <BookingDetail booking={booking} clients={clients ?? []} />
}
