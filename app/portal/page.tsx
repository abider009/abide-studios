import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatDateShort } from '@/lib/utils'
import type { Project } from '@/lib/types'
import { ArrowRight, FolderOpen } from 'lucide-react'

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`status-badge status-${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

export default async function PortalDashboard() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false })

  const allProjects = (projects ?? []) as Project[]
  const activeProjects = allProjects.filter(p => p.status !== 'archived')
  const deliveredProjects = allProjects.filter(p => p.status === 'delivered')

  return (
    <div className="p-8 lg:p-10">
      {/* Header */}
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-1">
          Client Portal
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#111110] font-display">
          Welcome back{profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}.
        </h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        {[
          { label: 'Total Projects', value: allProjects.length },
          { label: 'Active', value: activeProjects.length },
          { label: 'Delivered', value: deliveredProjects.length },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white rounded-xl p-5 border border-[#E8E5DF]">
            <p className="text-xs font-medium uppercase tracking-wider text-[#9B9994] mb-1">{label}</p>
            <p className="text-3xl font-semibold text-[#111110] font-display">{value}</p>
          </div>
        ))}
      </div>

      {/* Projects */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-[#111110]">Your Projects</h2>
          <Link
            href="/booking"
            className="text-sm font-medium text-[#B8976A] hover:text-[#9A7A52] transition-colors flex items-center gap-1"
          >
            New Booking
            <ArrowRight size={13} />
          </Link>
        </div>

        {allProjects.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#E8E5DF] p-16 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F5EFE6] flex items-center justify-center mx-auto mb-4">
              <FolderOpen size={20} className="text-[#B8976A]" />
            </div>
            <p className="text-sm font-medium text-[#111110] mb-1">No projects yet</p>
            <p className="text-sm text-[#9B9994] mb-6">
              Once we complete your first shoot, your project will appear here.
            </p>
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors"
            >
              Book a Shoot
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allProjects.map(project => (
              <Link
                key={project.id}
                href={`/portal/projects/${project.id}`}
                className="bg-white rounded-xl border border-[#E8E5DF] p-5 hover:border-[#D4C5A9] hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#F5EFE6] flex items-center justify-center shrink-0">
                    <FolderOpen size={16} className="text-[#B8976A]" />
                  </div>
                  <StatusBadge status={project.status} />
                </div>
                <h3 className="text-sm font-semibold text-[#111110] mb-1 group-hover:text-[#B8976A] transition-colors line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-xs text-[#9B9994] line-clamp-1 mb-3">
                  {project.property_address}
                </p>
                <p className="text-xs text-[#9B9994]">
                  {formatDateShort(project.created_at)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
