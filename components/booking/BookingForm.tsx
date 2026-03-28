'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Check, ChevronRight, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SERVICES, ADDONS } from '@/lib/types'

const schema = z.object({
  client_name: z.string().min(2, 'Name is required'),
  client_email: z.string().email('Valid email required'),
  client_phone: z.string().min(7, 'Phone number is required'),
  company_name: z.string().optional(),
  property_address: z.string().min(5, 'Property address is required'),
  services: z.array(z.string()).min(1, 'Select at least one service'),
  addons: z.array(z.string()).default([]),
  preferred_date: z.string().optional(),
  preferred_time: z.string().optional(),
  notes: z.string().optional(),
})

type FormData = z.output<typeof schema>

const TIME_SLOTS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
]

export default function BookingForm() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as any,
    defaultValues: { services: [], addons: [] },
  })

  const selectedServices = watch('services') ?? []
  const selectedAddons = watch('addons') ?? []

  function toggleService(id: string) {
    if (selectedServices.includes(id)) {
      setValue('services', selectedServices.filter(s => s !== id))
    } else {
      setValue('services', [...selectedServices, id])
    }
  }

  function toggleAddon(id: string) {
    if (selectedAddons.includes(id)) {
      setValue('addons', selectedAddons.filter(a => a !== id))
    } else {
      setValue('addons', [...selectedAddons, id])
    }
  }

  async function goToStep2() {
    const valid = await trigger(['client_name', 'client_email', 'client_phone', 'property_address'])
    if (valid) setStep(2)
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async function onSubmit(data: any) {
    setSubmitting(true)
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Something went wrong')
      }

      const { id } = await res.json()
      router.push(`/booking/confirmation?id=${id}`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to submit booking')
      setSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="flex items-center gap-3 mb-10">
        {[1, 2].map(s => (
          <div key={s} className="flex items-center gap-3">
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-colors',
                step > s
                  ? 'bg-[#111110] text-white'
                  : step === s
                  ? 'bg-[#111110] text-white'
                  : 'bg-[#E8E5DF] text-[#9B9994]'
              )}
            >
              {step > s ? <Check size={14} /> : s}
            </div>
            <span
              className={cn(
                'text-sm font-medium',
                step >= s ? 'text-[#111110]' : 'text-[#9B9994]'
              )}
            >
              {s === 1 ? 'Your Details' : 'Services & Schedule'}
            </span>
            {s < 2 && (
              <ChevronRight size={14} className="text-[#D4C5A9] mx-1" />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Step 1 — Contact info */}
        {step === 1 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                  Full Name <span className="text-[#B83A30]">*</span>
                </label>
                <input
                  {...register('client_name')}
                  className={cn(
                    'w-full px-4 py-2.5 bg-[#F9F8F6] border rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors',
                    errors.client_name ? 'border-[#B83A30]' : 'border-[#E8E5DF]'
                  )}
                  placeholder="Sarah Miller"
                />
                {errors.client_name && (
                  <p className="mt-1.5 text-xs text-[#B83A30]">{errors.client_name.message}</p>
                )}
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                  Company Name
                </label>
                <input
                  {...register('company_name')}
                  className="w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors"
                  placeholder="Compass Realty"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                  Email <span className="text-[#B83A30]">*</span>
                </label>
                <input
                  {...register('client_email')}
                  type="email"
                  className={cn(
                    'w-full px-4 py-2.5 bg-[#F9F8F6] border rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors',
                    errors.client_email ? 'border-[#B83A30]' : 'border-[#E8E5DF]'
                  )}
                  placeholder="sarah@compass.com"
                />
                {errors.client_email && (
                  <p className="mt-1.5 text-xs text-[#B83A30]">{errors.client_email.message}</p>
                )}
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                  Phone <span className="text-[#B83A30]">*</span>
                </label>
                <input
                  {...register('client_phone')}
                  type="tel"
                  className={cn(
                    'w-full px-4 py-2.5 bg-[#F9F8F6] border rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors',
                    errors.client_phone ? 'border-[#B83A30]' : 'border-[#E8E5DF]'
                  )}
                  placeholder="(555) 000-0000"
                />
                {errors.client_phone && (
                  <p className="mt-1.5 text-xs text-[#B83A30]">{errors.client_phone.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                Property Address <span className="text-[#B83A30]">*</span>
              </label>
              <input
                {...register('property_address')}
                className={cn(
                  'w-full px-4 py-2.5 bg-[#F9F8F6] border rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors',
                  errors.property_address ? 'border-[#B83A30]' : 'border-[#E8E5DF]'
                )}
                placeholder="123 Maple Street, Austin, TX 78701"
              />
              {errors.property_address && (
                <p className="mt-1.5 text-xs text-[#B83A30]">{errors.property_address.message}</p>
              )}
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={goToStep2}
                className="w-full py-3 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Continue to Services
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Step 2 — Services, schedule, notes */}
        {step === 2 && (
          <div className="space-y-8">
            {/* Services */}
            <div>
              <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-3">
                Services <span className="text-[#B83A30]">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map(({ id, label, price }) => {
                  const active = selectedServices.includes(id)
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleService(id)}
                      className={cn(
                        'flex items-center justify-between p-4 rounded-lg border text-left transition-all duration-200',
                        active
                          ? 'border-[#B8976A] bg-[#F5EFE6]'
                          : 'border-[#E8E5DF] bg-white hover:border-[#D4C5A9]'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            'w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors',
                            active ? 'bg-[#B8976A] border-[#B8976A]' : 'border-[#D4C5A9]'
                          )}
                        >
                          {active && <Check size={10} className="text-white" />}
                        </div>
                        <span className="text-sm font-medium text-[#111110]">{label}</span>
                      </div>
                      <span className="text-xs text-[#9B9994] shrink-0 ml-2">{price}</span>
                    </button>
                  )
                })}
              </div>
              {errors.services && (
                <p className="mt-2 text-xs text-[#B83A30]">{errors.services.message}</p>
              )}
            </div>

            {/* Add-ons */}
            <div>
              <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-3">
                Add-Ons <span className="text-[#9B9994] font-normal normal-case">(optional)</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ADDONS.map(({ id, label, price }) => {
                  const active = selectedAddons.includes(id)
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleAddon(id)}
                      className={cn(
                        'flex items-center justify-between p-4 rounded-lg border text-left transition-all duration-200',
                        active
                          ? 'border-[#B8976A] bg-[#F5EFE6]'
                          : 'border-[#E8E5DF] bg-white hover:border-[#D4C5A9]'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            'w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors',
                            active ? 'bg-[#B8976A] border-[#B8976A]' : 'border-[#D4C5A9]'
                          )}
                        >
                          {active && <Check size={10} className="text-white" />}
                        </div>
                        <span className="text-sm font-medium text-[#111110]">{label}</span>
                      </div>
                      <span className="text-xs text-[#9B9994] shrink-0 ml-2">{price}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                  Preferred Date
                </label>
                <input
                  {...register('preferred_date')}
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                  Preferred Time
                </label>
                <select
                  {...register('preferred_time')}
                  className="w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors"
                >
                  <option value="">Any time</option>
                  {TIME_SLOTS.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                Notes / Special Instructions
              </label>
              <textarea
                {...register('notes')}
                rows={4}
                className="w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors resize-none"
                placeholder="Gate codes, parking instructions, special requests..."
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-3 border border-[#E8E5DF] text-[#6B6A67] text-sm font-medium rounded-md hover:bg-[#F9F8F6] transition-colors"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-[2] py-3 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Booking Request'
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
