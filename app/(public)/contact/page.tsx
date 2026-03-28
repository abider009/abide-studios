import type { Metadata } from 'next'
import { Mail, Phone, Clock, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Abide Studios for bookings, questions, or custom projects.',
}

export default function ContactPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-white border-b border-[#E8E5DF] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B8976A] mb-4">
              Contact
            </p>
            <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight text-[#111110] font-display mb-6">
              Get in touch.
            </h1>
            <p className="text-lg text-[#6B6A67] leading-relaxed">
              Questions about services, pricing, or your upcoming shoot? We typically respond within a few hours.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F9F8F6] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact info */}
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-[#111110] font-display mb-8">
                Reach us directly.
              </h2>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'hello@abidestudios.com',
                    href: 'mailto:hello@abidestudios.com',
                  },
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: '(555) 000-0000',
                    href: 'tel:+15550000000',
                  },
                  {
                    icon: Clock,
                    label: 'Hours',
                    value: 'Mon–Fri, 8am–6pm CT',
                    href: null,
                  },
                  {
                    icon: MapPin,
                    label: 'Service Area',
                    value: 'Available nationwide',
                    href: null,
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#F5EFE6] flex items-center justify-center shrink-0">
                      <Icon size={16} className="text-[#B8976A]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#9B9994] font-medium uppercase tracking-wider mb-0.5">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-[15px] text-[#111110] font-medium hover:text-[#B8976A] transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-[15px] text-[#111110] font-medium">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 p-6 bg-white rounded-xl border border-[#E8E5DF]">
                <p className="text-sm font-semibold text-[#111110] mb-1">
                  Ready to book?
                </p>
                <p className="text-sm text-[#6B6A67]">
                  Use our online booking form to submit your property details and select your services. We'll confirm within 24 hours.
                </p>
                <a
                  href="/booking"
                  className="mt-4 inline-flex items-center text-sm font-medium text-[#B8976A] hover:text-[#9A7A52] transition-colors"
                >
                  Go to Booking Form →
                </a>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-white rounded-xl border border-[#E8E5DF] p-8">
              <h3 className="text-lg font-semibold text-[#111110] mb-6">Send a message</h3>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors"
                      placeholder="Sarah"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors"
                      placeholder="Miller"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors"
                    placeholder="sarah@agency.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors resize-none"
                    placeholder="Tell us about your project or question..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
