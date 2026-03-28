import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#111110] text-[#9B9994]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-[#B8976A] rounded-sm flex items-center justify-center">
                <span className="text-white text-[10px] font-semibold tracking-widest">A</span>
              </div>
              <span className="text-[15px] font-semibold tracking-tight text-white">
                Abide Studios
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Premium real estate media for agents, developers, and homeowners who demand the finest presentation.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#6B6A67] mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/services', label: 'Services' },
                { href: '/portfolio', label: 'Portfolio' },
                { href: '/booking', label: 'Book a Shoot' },
                { href: '/contact', label: 'Contact' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-[#6B6A67] mb-4">
              Client
            </h4>
            <ul className="space-y-3">
              {[
                { href: '/login', label: 'Client Login' },
                { href: '/portal', label: 'My Projects' },
                { href: '/booking', label: 'New Booking' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#2A2A28] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs">
            © {new Date().getFullYear()} Abide Studios. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-xs hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
