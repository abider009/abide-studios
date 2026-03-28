import type { Metadata } from 'next'
import BookingForm from '@/components/booking/BookingForm'

export const metadata: Metadata = {
  title: 'Book a Shoot',
  description: 'Submit a booking request for real estate photography, drone media, and more.',
}

export default function BookingPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-white border-b border-[#E8E5DF] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B8976A] mb-4">
              Book a Shoot
            </p>
            <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight text-[#111110] font-display mb-4">
              Let&apos;s get started.
            </h1>
            <p className="text-base text-[#6B6A67] leading-relaxed">
              Fill out the form below and we&apos;ll confirm your booking within 24 hours. Media delivered in 48 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-[#F9F8F6] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <BookingForm />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border border-[#E8E5DF]">
                <h3 className="text-sm font-semibold text-[#111110] mb-4">What happens next?</h3>
                <ol className="space-y-4">
                  {[
                    { step: '01', label: 'Submit your request', desc: 'Fill out your details and preferred services.' },
                    { step: '02', label: 'We confirm within 24hrs', desc: 'You\'ll receive an email confirming your booking.' },
                    { step: '03', label: 'Shoot day', desc: 'Our team arrives on time, fully prepared.' },
                    { step: '04', label: 'Media delivered', desc: 'Access all files in your client portal within 48hrs.' },
                  ].map(({ step, label, desc }) => (
                    <li key={step} className="flex gap-4">
                      <span className="text-xs font-semibold text-[#B8976A] pt-0.5 shrink-0">{step}</span>
                      <div>
                        <p className="text-sm font-medium text-[#111110]">{label}</p>
                        <p className="text-xs text-[#9B9994] mt-0.5">{desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="bg-white rounded-xl p-6 border border-[#E8E5DF]">
                <h3 className="text-sm font-semibold text-[#111110] mb-2">Questions?</h3>
                <p className="text-sm text-[#6B6A67] mb-3">
                  We&apos;re happy to help you choose the right services for your property.
                </p>
                <a
                  href="mailto:hello@abidestudios.com"
                  className="text-sm font-medium text-[#B8976A] hover:text-[#9A7A52] transition-colors"
                >
                  hello@abidestudios.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
