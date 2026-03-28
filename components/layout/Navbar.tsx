'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F9F8F6]/90 backdrop-blur-md border-b border-[#E8E5DF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
          >
            <div className="w-7 h-7 bg-[#111110] rounded-sm flex items-center justify-center group-hover:bg-[#B8976A] transition-colors duration-300">
              <span className="text-white text-[10px] font-semibold tracking-widest">A</span>
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-[#111110]">
              Abide Studios
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200',
                  pathname === href
                    ? 'text-[#111110]'
                    : 'text-[#6B6A67] hover:text-[#111110] hover:bg-[#F0EDE8]'
                )}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* CTA + Login */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-[#6B6A67] hover:text-[#111110] transition-colors duration-200"
            >
              Client Login
            </Link>
            <Link
              href="/booking"
              className="inline-flex items-center px-4 py-2 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors duration-300"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-[#6B6A67] hover:text-[#111110] transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E8E5DF] bg-[#F9F8F6]">
          <div className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'px-3 py-2.5 text-sm font-medium rounded-md transition-colors',
                  pathname === href
                    ? 'text-[#111110] bg-[#F0EDE8]'
                    : 'text-[#6B6A67] hover:text-[#111110] hover:bg-[#F0EDE8]'
                )}
              >
                {label}
              </Link>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E8E5DF] flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-[#6B6A67] hover:text-[#111110] transition-colors rounded-md hover:bg-[#F0EDE8]"
              >
                Client Login
              </Link>
              <Link
                href="/booking"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2.5 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors text-center"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
