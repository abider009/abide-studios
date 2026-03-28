'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import Link from 'next/link'
import { formatDateShort } from '@/lib/utils'
import { ArrowLeft, Loader2 } from 'lucide-react'
import type { Booking, BookingStatus } from '@/lib/types'
import { BOOKING_STATUS_LABELS } from '@/lib/types'

const STATUSES = Object.entries(BOOKING_STATUS_LABELS) as [BookingStatus, string][]

interface Props {
  booking: Booking
  clients: { id: string; full_name: string; email: string; company_name: string | null }[]
}

export default function BookingDetail({ booking, clients }: Props) {
  const router = useRouter()
  const supabase = createClient()
  const [status, setStatus] = useState<BookingStatus>(booking.status)
  const [linkedClient, setLinkedClient] = useState(booking.user_id || '')
  const [saving, setSaving] = useState(false)

  async function handleSave() {
    setSaving(true)
    const { error } = await supabase
      .from('bookings')
      .update({ status, user_id: linkedClient || null })
      .eq('id', booking.id)

    if (error) {
      toast.error('Failed to update booking')
    } else {
      toast.success('Booking updated')
      router.refresh()
    }
    setSaving(false)
  }

  async function handleCreateProject() {
    if (!linkedClient) {
      toast.error('Link a client account first')
      return
    }

    setSaving(true)
    const { data: project, error } = await supabase
      .from('projects')
      .insert({
        booking_id: booking.id,
        client_id: linkedClient,
        title: `${booking.property_address}`,
        property_address: booking.property_address,
        status: 'pending',
      })
      .select()
      .single()

    if (error) {
      toast.error('Failed to create project')
    } else {
      toast.success('Project created')
      router.push(`/admin/projects/${project.id}`)
    }
    setSaving(false)
  }

  return (
    <div className="p-8 lg:p-10 max-w-4xl">
      <Link
        href="/admin/bookings"
        className="inline-flex items-center gap-2 text-sm text-[#9B9994] hover:text-[#6B6A67] mb-8"
      >
        <ArrowLeft size={14} />
        Back to Bookings
      </Link>

      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#111110] font-display">
            {booking.client_name}
          </h1>
          <p className="text-sm text-[#6B6A67] mt-0.5">{booking.property_address}</p>
          <p className="text-xs text-[#9B9994] mt-1">Received {formatDateShort(booking.created_at)}</p>
        </div>
        <span className={`status-badge status-${status}`}>
          {BOOKING_STATUS_LABELS[status]}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Details */}
        <div className="lg:col-span-2 space-y-5">
          {/* Client info */}
          <div className="bg-white rounded-xl border border-[#E8E5DF] p-6">
            <h2 className="text-sm font-semibold text-[#111110] mb-4">Client Information</h2>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-3">
              {[
                { label: 'Name', value: booking.client_name },
                { label: 'Email', value: booking.client_email },
                { label: 'Phone', value: booking.client_phone },
                { label: 'Company', value: booking.company_name || '—' },
              ].map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs text-[#9B9994] mb-0.5">{label}</dt>
                  <dd className="text-sm font-medium text-[#111110]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Booking details */}
          <div className="bg-white rounded-xl border border-[#E8E5DF] p-6">
            <h2 className="text-sm font-semibold text-[#111110] mb-4">Booking Details</h2>
            <dl className="space-y-3">
              <div>
                <dt className="text-xs text-[#9B9994] mb-1">Services</dt>
                <dd className="flex flex-wrap gap-1.5">
                  {(booking.services ?? []).map((s: string) => (
                    <span key={s} className="px-2.5 py-1 bg-[#F5EFE6] text-[#9A7A52] text-xs rounded-full border border-[#E8D5B7]">
                      {s.replace(/_/g, ' ')}
                    </span>
                  ))}
                </dd>
              </div>
              {(booking.addons ?? []).length > 0 && (
                <div>
                  <dt className="text-xs text-[#9B9994] mb-1">Add-ons</dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {(booking.addons ?? []).map((a: string) => (
                      <span key={a} className="px-2.5 py-1 bg-[#F9F8F6] text-[#6B6A67] text-xs rounded-full border border-[#E8E5DF]">
                        {a.replace(/_/g, ' ')}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <dt className="text-xs text-[#9B9994] mb-0.5">Preferred Date</dt>
                  <dd className="text-sm text-[#111110]">{booking.preferred_date ? formatDateShort(booking.preferred_date) : '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#9B9994] mb-0.5">Preferred Time</dt>
                  <dd className="text-sm text-[#111110]">{booking.preferred_time || '—'}</dd>
                </div>
              </div>
              {booking.notes && (
                <div>
                  <dt className="text-xs text-[#9B9994] mb-1">Notes</dt>
                  <dd className="text-sm text-[#6B6A67] bg-[#F9F8F6] rounded-lg p-3">{booking.notes}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        {/* Actions sidebar */}
        <div className="space-y-5">
          {/* Status */}
          <div className="bg-white rounded-xl border border-[#E8E5DF] p-5">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-3">Status</h3>
            <select
              value={status}
              onChange={e => setStatus(e.target.value as BookingStatus)}
              className="w-full px-3 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A]"
            >
              {STATUSES.map(([val, label]) => (
                <option key={val} value={val}>{label}</option>
              ))}
            </select>
          </div>

          {/* Link client */}
          <div className="bg-white rounded-xl border border-[#E8E5DF] p-5">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-3">Linked Client</h3>
            <select
              value={linkedClient}
              onChange={e => setLinkedClient(e.target.value)}
              className="w-full px-3 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A]"
            >
              <option value="">— Not linked —</option>
              {clients.map(c => (
                <option key={c.id} value={c.id}>{c.full_name || c.email}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-2.5 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : null}
            Save Changes
          </button>

          <button
            onClick={handleCreateProject}
            disabled={saving || !linkedClient}
            className="w-full py-2.5 border border-[#E8E5DF] text-[#111110] text-sm font-medium rounded-md hover:border-[#B8976A] hover:text-[#B8976A] transition-colors disabled:opacity-40"
          >
            Create Project →
          </button>
        </div>
      </div>
    </div>
  )
}
