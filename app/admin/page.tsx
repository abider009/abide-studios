import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatDateShort } from '@/lib/utils'
import { CalendarClock, Users, FolderOpen, ArrowRight, TrendingUp } from 'lucide-react'

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`status-badge status-${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

export default async function AdminDashboard() {
  const supabase = await createClient()

  const [
    { count: bookingCount },
    { count: clientCount },
    { count: projectCount },
    { data: recentBookings },
    { data: recentProjects },
    { count: deliveredCount },
  ] = await Promise.all([
    supabase.from('bookings').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'client'),
    supabase.from('projects').select('*', { count: 'exact', head: true }),
    supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5),
    supabase
      .from('projects')
      .select('*, client:profiles(full_name, email)')
      .order('updated_at', { ascending: false })
      .limit(5),
    supabase
      .from('projects')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'delivered'),
  ])

  const stats = [
    { label: 'Total Bookings', value: bookingCount ?? 0, icon: CalendarClock, href: '/admin/bookings' },
    { label: 'Clients', value: clientCount ?? 0, icon: Users, href: '/admin/clients' },
    { label: 'Projects', value: projectCount ?? 0, icon: FolderOpen, href: '/admin/projects' },
    { label: 'Delivered', value: deliveredCount ?? 0, icon: TrendingUp, href: '/admin/projects' },
  ]

  return (
    <div className="p-8 lg:p-10">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-1">
          Admin
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#111110] font-display">
          Dashboard
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map(({ label, value, icon: Icon, href }) => (
          <Link
            key={label}
            href={href}
            className="bg-white rounded-xl p-5 border border-[#E8E5DF] hover:border-[#D4C5A9] hover:shadow-sm transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-9 h-9 rounded-lg bg-[#F5EFE6] flex items-center justify-center">
                <Icon size={16} className="text-[#B8976A]" />
              </div>
              <ArrowRight size={14} className="text-[#D4C5A9] group-hover:text-[#B8976A] transition-colors" />
            </div>
            <p className="text-2xl font-semibold text-[#111110] font-display">{value}</p>
            <p className="text-xs text-[#9B9994] mt-0.5">{label}</p>
          </Link>
        ))}
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Bookings */}
        <div className="bg-white rounded-xl border border-[#E8E5DF]">
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E5DF]">
            <h2 className="text-sm font-semibold text-[#111110]">Recent Bookings</h2>
            <Link
              href="/admin/bookings"
              className="text-xs text-[#B8976A] hover:text-[#9A7A52] transition-colors font-medium"
            >
              View all →
            </Link>
          </div>
          <div className="divide-y divide-[#F4F3F0]">
            {(recentBookings ?? []).length === 0 ? (
              <p className="px-6 py-8 text-sm text-[#9B9994] text-center">No bookings yet</p>
            ) : (
              (recentBookings ?? []).map((booking: Record<string, unknown>) => (
                <Link
                  key={booking.id as string}
                  href={`/admin/bookings/${booking.id}`}
                  className="flex items-center justify-between px-6 py-3.5 hover:bg-[#F9F8F6] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#111110] truncate">{booking.client_name as string}</p>
                    <p className="text-xs text-[#9B9994] truncate">{booking.property_address as string}</p>
                  </div>
                  <div className="shrink-0 ml-3 flex items-center gap-3">
                    <span className="text-xs text-[#9B9994]">{formatDateShort(booking.created_at as string)}</span>
                    <StatusBadge status={booking.status as string} />
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Recent Projects */}
        <div className="bg-white rounded-xl border border-[#E8E5DF]">
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E5DF]">
            <h2 className="text-sm font-semibold text-[#111110]">Recent Projects</h2>
            <Link
              href="/admin/projects"
              className="text-xs text-[#B8976A] hover:text-[#9A7A52] transition-colors font-medium"
            >
              View all →
            </Link>
          </div>
          <div className="divide-y divide-[#F4F3F0]">
            {(recentProjects ?? []).length === 0 ? (
              <p className="px-6 py-8 text-sm text-[#9B9994] text-center">No projects yet</p>
            ) : (
              (recentProjects ?? []).map((project: Record<string, unknown>) => {
                const client = project.client as Record<string, string> | null
                return (
                  <Link
                    key={project.id as string}
                    href={`/admin/projects/${project.id}`}
                    className="flex items-center justify-between px-6 py-3.5 hover:bg-[#F9F8F6] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#111110] truncate">{project.title as string}</p>
                      <p className="text-xs text-[#9B9994] truncate">
                        {client?.full_name || client?.email || 'Unknown client'}
                      </p>
                    </div>
                    <div className="shrink-0 ml-3">
                      <StatusBadge status={project.status as string} />
                    </div>
                  </Link>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
