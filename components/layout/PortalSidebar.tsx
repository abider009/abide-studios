'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { cn, initials } from '@/lib/utils'
import { LayoutDashboard, FolderOpen, LogOut, ChevronRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import type { Profile } from '@/lib/types'

const NAV_ITEMS = [
  { href: '/portal', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/portal/projects', label: 'My Projects', icon: FolderOpen },
]

interface PortalSidebarProps {
  profile: Profile
}

export default function PortalSidebar({ profile }: PortalSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  const isActive = (href: string, exact = false) => {
    if (exact) return pathname === href
    return pathname.startsWith(href)
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <aside className="w-60 shrink-0 flex flex-col bg-white border-r border-[#E8E5DF] min-h-screen">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-[#E8E5DF]">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 bg-[#111110] rounded-sm flex items-center justify-center group-hover:bg-[#B8976A] transition-colors duration-300">
            <span className="text-white text-[10px] font-semibold tracking-widest">A</span>
          </div>
          <span className="text-[14px] font-semibold tracking-tight text-[#111110]">
            Abide Studios
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <div className="space-y-0.5">
          {NAV_ITEMS.map(({ href, label, icon: Icon, exact }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors duration-150 group',
                isActive(href, exact)
                  ? 'bg-[#F0EDE8] text-[#111110]'
                  : 'text-[#6B6A67] hover:bg-[#F7F5F2] hover:text-[#111110]'
              )}
            >
              <Icon
                size={16}
                className={cn(
                  'shrink-0',
                  isActive(href, exact) ? 'text-[#B8976A]' : 'text-[#9B9994] group-hover:text-[#6B6A67]'
                )}
              />
              {label}
              {isActive(href, exact) && (
                <ChevronRight size={12} className="ml-auto text-[#9B9994]" />
              )}
            </Link>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-[#E8E5DF]">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-[#6B6A67] hover:bg-[#FDF3F2] hover:text-[#B83A30] transition-colors"
          >
            <LogOut size={16} className="text-[#9B9994]" />
            Sign Out
          </button>
        </div>
      </nav>

      {/* Profile footer */}
      <div className="px-4 pb-5">
        <div className="flex items-center gap-3 px-3 py-3 rounded-lg bg-[#F7F5F2]">
          <div className="w-8 h-8 rounded-full bg-[#E8E5DF] flex items-center justify-center text-xs font-semibold text-[#6B6A67] shrink-0">
            {initials(profile.full_name || profile.email)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#111110] truncate">
              {profile.full_name || 'Client'}
            </p>
            <p className="text-xs text-[#9B9994] truncate">{profile.email}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
