'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

interface Props {
  clients: { id: string; full_name: string; email: string; company_name: string | null }[]
  bookings: { id: string; client_name: string; property_address: string }[]
  preselectedClient?: string
}

export default function NewProjectForm({ clients, bookings, preselectedClient }: Props) {
  const router = useRouter()
  const supabase = createClient()

  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    client_id: preselectedClient || '',
    booking_id: '',
    title: '',
    property_address: '',
    status: 'pending',
    notes: '',
  })

  function update(key: string, value: string) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  // Auto-fill from booking
  function handleBookingSelect(bookingId: string) {
    update('booking_id', bookingId)
    const booking = bookings.find(b => b.id === bookingId)
    if (booking) {
      update('title', booking.property_address)
      update('property_address', booking.property_address)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.client_id) { toast.error('Select a client'); return }
    if (!form.title) { toast.error('Project title is required'); return }
    if (!form.property_address) { toast.error('Property address is required'); return }

    setSaving(true)
    const { data, error } = await supabase
      .from('projects')
      .insert({
        client_id: form.client_id,
        booking_id: form.booking_id || null,
        title: form.title,
        property_address: form.property_address,
        status: form.status,
        notes: form.notes || null,
      })
      .select()
      .single()

    if (error) {
      toast.error('Failed to create project')
      setSaving(false)
    } else {
      toast.success('Project created')
      router.push(`/admin/projects/${data.id}`)
    }
  }

  const labelClass = 'block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2'
  const inputClass = 'w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className={labelClass}>Client <span className="text-[#B83A30]">*</span></label>
        <select
          value={form.client_id}
          onChange={e => update('client_id', e.target.value)}
          className={inputClass}
        >
          <option value="">— Select client —</option>
          {clients.map(c => (
            <option key={c.id} value={c.id}>
              {c.full_name || c.email}{c.company_name ? ` (${c.company_name})` : ''}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Linked Booking</label>
        <select
          value={form.booking_id}
          onChange={e => handleBookingSelect(e.target.value)}
          className={inputClass}
        >
          <option value="">— No booking linked —</option>
          {bookings.map(b => (
            <option key={b.id} value={b.id}>
              {b.client_name} — {b.property_address}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>Project Title <span className="text-[#B83A30]">*</span></label>
        <input
          type="text"
          value={form.title}
          onChange={e => update('title', e.target.value)}
          className={inputClass}
          placeholder="123 Maple St — Photography"
        />
      </div>

      <div>
        <label className={labelClass}>Property Address <span className="text-[#B83A30]">*</span></label>
        <input
          type="text"
          value={form.property_address}
          onChange={e => update('property_address', e.target.value)}
          className={inputClass}
          placeholder="123 Maple Street, Austin, TX 78701"
        />
      </div>

      <div>
        <label className={labelClass}>Initial Status</label>
        <select
          value={form.status}
          onChange={e => update('status', e.target.value)}
          className={inputClass}
        >
          <option value="pending">Pending</option>
          <option value="scheduled">Scheduled</option>
          <option value="shooting">Shooting</option>
          <option value="editing">Editing</option>
          <option value="delivered">Delivered</option>
        </select>
      </div>

      <div>
        <label className={labelClass}>Internal Notes</label>
        <textarea
          value={form.notes}
          onChange={e => update('notes', e.target.value)}
          rows={3}
          className={inputClass + ' resize-none'}
          placeholder="Internal notes visible to admin only..."
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 py-2.5 border border-[#E8E5DF] text-sm font-medium text-[#6B6A67] rounded-md hover:bg-[#F9F8F6] transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="flex-[2] py-2.5 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {saving ? <Loader2 size={14} className="animate-spin" /> : null}
          Create Project
        </button>
      </div>
    </form>
  )
}
