import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Camera, Plane, RotateCcw, LayoutTemplate, Video, Sun } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Professional real estate photography, drone media, 360° tours, and floorplans.',
}

const SERVICES = [
  {
    icon: Camera,
    title: 'Real Estate Photography',
    tagline: 'HDR-processed interiors & exteriors',
    description:
      'Every shoot is carefully lit and processed to present your property at its absolute best. We deliver clean, bright, wide-angle images that highlight space, light, and architectural detail.',
    includes: [
      'Full interior & exterior coverage',
      'HDR processing with natural tones',
      'Twilight shots (upgrade available)',
      'Same-day upload to your client portal',
      'High-resolution + MLS-ready files',
    ],
    price: 'From $199',
    id: 'photography',
  },
  {
    icon: Plane,
    title: 'Drone Photography',
    tagline: 'FAA-certified aerial perspectives',
    description:
      'Aerial photography adds immediate context — neighborhood location, lot size, surroundings, and the full property footprint. Our pilots are FAA Part 107 certified.',
    includes: [
      '10–20 edited aerial images',
      'Multiple altitudes and angles',
      'Neighborhood context shots',
      'FAA Part 107 certified operators',
      'Delivered within 24 hours',
    ],
    price: 'From $149',
    id: 'drone_photos',
  },
  {
    icon: Video,
    title: 'Drone Video',
    tagline: 'Cinematic aerial footage',
    description:
      'Smooth, cinematic aerial video brings the listing to life with sweeping reveals, fly-throughs, and contextual overviews that no still photo can match.',
    includes: [
      '60–90 second edited reel',
      'Professional color grading',
      'Licensed background music',
      'Delivered in HD & 4K',
      'MLS + social media formats',
    ],
    price: 'From $199',
    id: 'drone_video',
  },
  {
    icon: RotateCcw,
    title: '360° Virtual Tour',
    tagline: 'Immersive, interactive walkthroughs',
    description:
      'Let buyers tour the property from anywhere. Our interactive 360° tours are embedded directly on MLS and your website, giving buyers full spatial understanding before they visit.',
    includes: [
      'Full interactive 360° walkthrough',
      'Hosted and delivered via shareable link',
      'Embed code for MLS and websites',
      'Optional floorplan overlay',
      'Mobile-optimized experience',
    ],
    price: 'From $249',
    id: 'tour_360',
  },
  {
    icon: LayoutTemplate,
    title: 'Floorplans',
    tagline: 'Precise architectural drawings',
    description:
      'Clean, accurate floorplans measured on-site and drafted digitally. Available in 2D black-and-white or branded color formats to match your listing presentation.',
    includes: [
      'On-site measurements',
      '2D black & white or color options',
      'Room dimensions labeled',
      'Delivered as PDF and PNG',
      'Branded version available',
    ],
    price: 'From $99',
    id: 'floorplan',
  },
  {
    icon: Sun,
    title: 'Video Walkthrough',
    tagline: 'Guided interior video tours',
    description:
      'A professionally filmed walkthrough video guides buyers room by room with smooth movement and natural pacing. Perfect for social media, email campaigns, and listings.',
    includes: [
      '90–120 second edited walkthrough',
      'Smooth gimbal-stabilized footage',
      'Professional color grade',
      'Licensed music included',
      'MLS and social formats',
    ],
    price: 'From $299',
    id: 'video_walkthrough',
  },
]

const ADDONS = [
  { label: 'Twilight Photography', price: '+$99', description: 'Golden hour exterior shots with interior lights on for a dramatic, premium presentation.' },
  { label: 'Rush Delivery (24hr)', price: '+$79', description: 'Receive your fully edited media within 24 hours of the shoot.' },
  { label: 'Digital Declutter', price: '+$49', description: 'Remove minor clutter, personal items, and distractions from photos digitally.' },
  { label: 'Social Media Cuts', price: '+$59', description: 'Square and vertical format edits optimized for Instagram, Reels, and TikTok.' },
]

export default function ServicesPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-white border-b border-[#E8E5DF] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B8976A] mb-4">
              Services
            </p>
            <h1 className="text-5xl lg:text-6xl font-semibold tracking-tight text-[#111110] font-display mb-6">
              Complete real estate media.
            </h1>
            <p className="text-lg text-[#6B6A67] leading-relaxed">
              Everything your listing needs — from photography and drone footage to immersive tours and precise floorplans.
            </p>
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="bg-[#F9F8F6] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SERVICES.map(({ icon: Icon, title, tagline, description, includes, price }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-8 border border-[#E8E5DF] hover:border-[#D4C5A9] hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#F5EFE6] flex items-center justify-center">
                      <Icon size={18} className="text-[#B8976A]" />
                    </div>
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#111110]">{title}</h3>
                      <p className="text-xs text-[#9B9994] mt-0.5">{tagline}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#111110] bg-[#F5EFE6] px-3 py-1 rounded-full whitespace-nowrap">
                    {price}
                  </span>
                </div>

                <p className="text-sm text-[#6B6A67] leading-relaxed mb-6">{description}</p>

                <ul className="space-y-2">
                  {includes.map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#111110]">
                      <Check size={14} className="text-[#B8976A] mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="bg-white border-t border-[#E8E5DF] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B8976A] mb-4">
              Add-Ons
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#111110] font-display">
              Enhance any package.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADDONS.map(({ label, price, description }) => (
              <div key={label} className="bg-[#F9F8F6] rounded-xl p-5 border border-[#E8E5DF]">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-[14px] font-semibold text-[#111110]">{label}</h4>
                  <span className="text-xs font-semibold text-[#B8976A]">{price}</span>
                </div>
                <p className="text-sm text-[#6B6A67] leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#111110] text-white py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight font-display mb-2">
              Ready to book your shoot?
            </h2>
            <p className="text-[#9B9994]">
              Select your services and submit your booking in minutes.
            </p>
          </div>
          <Link
            href="/booking"
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 bg-[#B8976A] text-white text-sm font-medium rounded-md hover:bg-[#A8875A] transition-colors"
          >
            Book Now
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
