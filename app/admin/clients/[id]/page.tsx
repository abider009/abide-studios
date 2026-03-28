import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import Link from 'next/link'
import { formatDateShort, initials } from '@/lib/utils'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = { title: 'Client Detail' }

interface Props {
  params: Promise<{ id: string }>
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`status-badge status-${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

export default async function AdminClientDetailPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const { data: client } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .single()

  if (!client) notFound()

  const { data: projects } = await supabase
    .from('projects')
    .select('*')
    .eq('client_id', id)
    .order('created_at', { ascending: false })

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*')
    .eq('user_id', id)
    .order('created_at', { ascending: false })

  return (
    <div className="p-8 lg:p-10 max-w-4xl">
      <Link
        href="/admin/clients"
        className="inline-flex items-center gap-2 text-sm text-[#9B9994] hover:text-[#6B6A67] mb-8"
      >
        <ArrowLeft size={14} />
        Back to Clients
      </Link>

      {/* Profile header */}
      <div className="bg-white rounded-xl border border-[#E8E5DF] p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-[#E8E5DF] flex items-center justify-center text-lg font-semibold text-[#6B6A67] shrink-0">
            {initials(client.full_name || client.email)}
          </div>
          <div>
            <h1 className="text-xl font-semibold text-[#111110] font-display">
              {client.full_name || '—'}
            </h1>
            <p className="text-sm text-[#6B6A67]">{client.email}</p>
            {client.company_name && (
              <p className="text-xs text-[#9B9994] mt-0.5">{client.company_name}</p>
            )}
          </div>
        </div>
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-[#E8E5DF]">
          {[
            { label: 'Phone', value: client.phone || '—' },
            { label: 'Member Since', value: formatDateShort(client.created_at) },
            { label: 'Projects', value: (projects ?? []).length },
            { label: 'Bookings', value: (bookings ?? []).length },
          ].map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs text-[#9B9994] mb-0.5">{label}</dt>
              <dd className="text-sm font-medium text-[#111110]">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Projects */}
      {(projects ?? []).length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-[#111110] mb-3">Projects</h2>
          <div className="bg-white rounded-xl border border-[#E8E5DF] overflow-hidden">
            <table className="w-full text-sm">
              <tbody className="divide-y divide-[#F4F3F0]">
                {(projects ?? []).map((p: Record<string, unknown>) => (
                  <tr key={p.id as string} className="hover:bg-[#F9F8F6] transition-colors">
                    <td className="px-5 py-3.5">
                      <p className="font-medium text-[#111110]">{p.title as string}</p>
                      <p className="text-xs text-[#9B9994]">{p.property_address as string}</p>
                    </td>
                    <td className="px-5 py-3.5 text-[#9B9994] text-xs hidden md:table-cell">
                      {formatDateShort(p.created_at as string)}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={p.status as string} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/admin/projects/${p.id}`}
                        className="text-xs font-medium text-[#B8976A] hover:text-[#9A7A52]"
                      >
                        View →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create project button */}
      <Link
        href={`/admin/projects/new?client=${id}`}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors"
      >
        + New Project for this Client
      </Link>
    </div>
  )
}
