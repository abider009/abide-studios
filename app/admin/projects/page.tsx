import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatDateShort } from '@/lib/utils'
import { Plus } from 'lucide-react'

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`status-badge status-${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

export default async function AdminProjectsPage() {
  const supabase = await createClient()

  const { data: projects } = await supabase
    .from('projects')
    .select('*, client:profiles(full_name, email, company_name)')
    .order('updated_at', { ascending: false })

  return (
    <div className="p-8 lg:p-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-1">Admin</p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#111110] font-display">Projects</h1>
        </div>
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors"
        >
          <Plus size={15} />
          New Project
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-[#E8E5DF] overflow-hidden">
        {!projects || projects.length === 0 ? (
          <div className="p-16 text-center">
            <p className="text-sm font-medium text-[#111110] mb-1">No projects yet</p>
            <p className="text-sm text-[#9B9994] mb-6">Create a project to begin delivering media to a client.</p>
            <Link
              href="/admin/projects/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors"
            >
              <Plus size={14} />
              Create Project
            </Link>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E8E5DF] bg-[#F9F8F6]">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider">Project</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider hidden md:table-cell">Client</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider hidden lg:table-cell">Updated</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider">Status</th>
                <th className="px-5 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F3F0]">
              {projects.map((project: Record<string, unknown>) => {
                const client = project.client as Record<string, string> | null
                return (
                  <tr key={project.id as string} className="hover:bg-[#F9F8F6] transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-medium text-[#111110]">{project.title as string}</p>
                      <p className="text-xs text-[#9B9994] mt-0.5">{project.property_address as string}</p>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <p className="text-[#111110]">{client?.full_name || '—'}</p>
                      <p className="text-xs text-[#9B9994]">{client?.company_name || client?.email || ''}</p>
                    </td>
                    <td className="px-5 py-4 hidden lg:table-cell text-[#6B6A67]">
                      {formatDateShort(project.updated_at as string)}
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={project.status as string} />
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/admin/projects/${project.id}`}
                        className="text-xs font-medium text-[#B8976A] hover:text-[#9A7A52] transition-colors"
                      >
                        Manage →
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
