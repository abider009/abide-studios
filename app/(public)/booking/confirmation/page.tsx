import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Booking Confirmed',
  description: 'Your booking request has been received.',
}

export default function BookingConfirmationPage() {
  return (
    <div className="pt-16 min-h-screen bg-[#F9F8F6]">
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-[#F0FAF4] border-2 border-[#A8DFC4] flex items-center justify-center mx-auto mb-8">
          <CheckCircle size={28} className="text-[#2D7A5A]" />
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-[#111110] font-display mb-4">
          Booking received.
        </h1>
        <p className="text-[#6B6A67] leading-relaxed max-w-md mx-auto mb-3">
          Thank you for your request. We&apos;ve sent a confirmation to your email and will be in touch within 24 hours to finalize your booking.
        </p>
        <p className="text-sm text-[#9B9994] mb-12">
          If you don&apos;t see the email, check your spam folder or contact us at{' '}
          <a href="mailto:hello@abidestudios.com" className="text-[#B8976A] hover:underline">
            hello@abidestudios.com
          </a>
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 text-left">
          <div className="bg-white rounded-xl p-5 border border-[#E8E5DF]">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-2">Next Step</p>
            <p className="text-sm text-[#111110] font-medium">Watch for our confirmation email</p>
            <p className="text-xs text-[#6B6A67] mt-1">
              We&apos;ll confirm your shoot date and time within 24 hours.
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 border border-[#E8E5DF]">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-2">Media Delivery</p>
            <p className="text-sm text-[#111110] font-medium">Delivered within 48 hours</p>
            <p className="text-xs text-[#6B6A67] mt-1">
              Access all files instantly from your secure client portal.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="px-6 py-3 border border-[#E8E5DF] text-[#6B6A67] text-sm font-medium rounded-md hover:bg-white transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors"
          >
            Access Client Portal
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  )
}
