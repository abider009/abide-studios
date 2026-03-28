import Link from 'next/link'
import { ArrowRight, Camera, Plane, LayoutTemplate, RotateCcw, MapPin, Star } from 'lucide-react'

const SERVICES = [
  {
    icon: Camera,
    title: 'Real Estate Photography',
    description:
      'HDR-processed interiors and exteriors that showcase every property at its finest.',
  },
  {
    icon: Plane,
    title: 'Drone Aerial Media',
    description:
      'FAA-certified drone photography and video for aerial perspectives that define the listing.',
  },
  {
    icon: RotateCcw,
    title: '360° Virtual Tours',
    description:
      'Immersive, navigable tours that let buyers explore every room before they visit.',
  },
  {
    icon: LayoutTemplate,
    title: 'Floorplans',
    description:
      'Precise, clean architectural floorplans that give buyers full spatial context.',
  },
]

const STATS = [
  { value: '2,400+', label: 'Properties Delivered' },
  { value: '48hr', label: 'Turnaround Time' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '6', label: 'Service Types' },
]

const TESTIMONIALS = [
  {
    quote:
      "The photos speak for themselves. My listings are under contract faster than ever, and clients always ask who does our photography.",
    author: 'Sarah M.',
    title: 'Realtor, Compass',
  },
  {
    quote:
      "Abide Studios has set the standard for what real estate media should be. Flawless delivery, stunning results, every single time.",
    author: 'James L.',
    title: 'Broker, Sotheby\'s International Realty',
  },
  {
    quote:
      "I switched from three different vendors to Abide Studios. The quality is consistent and the client portal makes managing deliverables effortless.",
    author: 'Rachel K.',
    title: 'Listing Agent, RE/MAX',
  },
]

export default function HomePage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative bg-[#111110] text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1A1A18] to-[#0A0A08]" />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-32 lg:py-48">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#B8976A] text-xs font-medium tracking-widest uppercase mb-8">
              <MapPin size={12} />
              Premium Real Estate Media
            </div>
            <h1 className="text-5xl lg:text-7xl font-semibold tracking-tight leading-[1.05] font-display mb-8">
              Media that
              <br />
              <span className="text-[#B8976A]">sells properties.</span>
            </h1>
            <p className="text-lg text-[#9B9994] leading-relaxed max-w-xl mb-12">
              Professional photography, drone media, 360° tours, and floorplans — crafted for agents who demand the finest presentation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#B8976A] text-white text-sm font-medium rounded-md hover:bg-[#A8875A] transition-colors duration-300"
              >
                Book a Shoot
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/5 text-white text-sm font-medium rounded-md border border-white/10 hover:bg-white/10 transition-colors duration-300"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-[#E8E5DF]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl lg:text-4xl font-semibold tracking-tight text-[#111110] font-display">
                  {value}
                </div>
                <div className="text-sm text-[#9B9994] mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-[#F9F8F6] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B8976A] mb-4">
              What We Offer
            </p>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight text-[#111110] font-display">
              Every format your listing needs.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-6 border border-[#E8E5DF] hover:border-[#D4C5A9] hover:shadow-md transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#F5EFE6] flex items-center justify-center mb-4 group-hover:bg-[#B8976A] transition-colors duration-300">
                  <Icon
                    size={18}
                    className="text-[#B8976A] group-hover:text-white transition-colors duration-300"
                  />
                </div>
                <h3 className="text-[15px] font-semibold text-[#111110] mb-2">{title}</h3>
                <p className="text-sm text-[#6B6A67] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#B8976A] hover:text-[#9A7A52] transition-colors"
            >
              See all services and pricing
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-24 lg:py-32 border-t border-[#E8E5DF]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B8976A] mb-4">
              Client Feedback
            </p>
            <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight text-[#111110] font-display">
              Trusted by top agents.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ quote, author, title }) => (
              <div
                key={author}
                className="bg-[#F9F8F6] rounded-xl p-7 border border-[#E8E5DF]"
              >
                <div className="flex gap-0.5 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className="fill-[#B8976A] text-[#B8976A]"
                    />
                  ))}
                </div>
                <p className="text-[15px] text-[#111110] leading-relaxed mb-6">
                  &ldquo;{quote}&rdquo;
                </p>
                <div>
                  <div className="text-sm font-semibold text-[#111110]">{author}</div>
                  <div className="text-xs text-[#9B9994] mt-0.5">{title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#111110] text-white py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-semibold tracking-tight font-display mb-6">
            Ready to elevate your listings?
          </h2>
          <p className="text-[#9B9994] text-lg max-w-md mx-auto mb-10">
            Book a shoot today and your media will be ready within 48 hours.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#B8976A] text-white text-sm font-medium rounded-md hover:bg-[#A8875A] transition-colors duration-300"
          >
            Book Now
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
