import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'A selection of our real estate photography, drone, and virtual tour work.',
}

// In production, this data would come from a CMS or database.
// For V1, these are static sample entries that demonstrate the layout.
const PORTFOLIO_ITEMS = [
  {
    id: '1',
    title: '4BD Modern Farmhouse',
    location: 'Austin, TX',
    services: ['Photography', 'Drone', '360° Tour'],
    aspect: 'aspect-[4/3]',
    bg: 'bg-[#D4C5A9]',
  },
  {
    id: '2',
    title: 'Downtown Penthouse',
    location: 'Chicago, IL',
    services: ['Photography', 'Floorplan'],
    aspect: 'aspect-square',
    bg: 'bg-[#C5B89A]',
  },
  {
    id: '3',
    title: 'Lakefront Estate',
    location: 'Lake Geneva, WI',
    services: ['Photography', 'Drone Video', 'Drone Photos'],
    aspect: 'aspect-[16/9]',
    bg: 'bg-[#B8A888]',
  },
  {
    id: '4',
    title: 'Mid-Century Ranch',
    location: 'Phoenix, AZ',
    services: ['Photography', 'Floorplan', '360° Tour'],
    aspect: 'aspect-[4/3]',
    bg: 'bg-[#CAB99A]',
  },
  {
    id: '5',
    title: 'Luxury Condo',
    location: 'Miami, FL',
    services: ['Photography', 'Drone Photos'],
    aspect: 'aspect-square',
    bg: 'bg-[#BEB09A]',
  },
  {
    id: '6',
    title: 'New Construction Home',
    location: 'Nashville, TN',
    services: ['Photography', 'Drone Video', 'Floorplan'],
    aspect: 'aspect-[4/3]',
    bg: 'bg-[#C8BA9E]',
  },
]

export default function PortfolioPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-white border-b border-[#E8E5DF] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B8976A] mb-4">
              Portfolio
            </p>
            <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight text-[#111110] font-display mb-6">
              Our work.
            </h1>
            <p className="text-lg text-[#6B6A67] leading-relaxed">
              A selection of real estate photography, drone media, and virtual tours — each crafted to present a property at its best.
            </p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-[#F9F8F6] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {PORTFOLIO_ITEMS.map(({ id, title, location, services, aspect, bg }) => (
              <div
                key={id}
                className={`break-inside-avoid ${aspect} relative overflow-hidden rounded-xl border border-[#E8E5DF] group cursor-pointer`}
              >
                {/* Placeholder image — replace with actual <Image> in production */}
                <div className={`w-full h-full min-h-[200px] ${bg} flex items-end`}>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {/* Info */}
                  <div className="relative p-5 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <p className="text-white font-semibold text-sm">{title}</p>
                    <p className="text-white/70 text-xs mt-0.5">{location}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {services.map(s => (
                        <span
                          key={s}
                          className="px-2 py-0.5 bg-white/10 text-white/80 text-[10px] rounded-full border border-white/20"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white border-t border-[#E8E5DF] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-[#111110] font-display mb-4">
            Ready to see results like these?
          </h2>
          <p className="text-[#6B6A67] mb-8 max-w-md mx-auto">
            Book your next listing shoot and receive your media within 48 hours.
          </p>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors"
          >
            Book a Shoot
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
