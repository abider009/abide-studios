import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatDateShort, initials } from '@/lib/utils'

export default async function AdminClientsPage() {
  const supabase = await createClient()

  const { data: clients } = await supabase
    .from('profiles')
    .select('*')
    .eq('role', 'client')
    .order('created_at', { ascending: false })

  return (
    <div className="p-8 lg:p-10">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-1">Admin</p>
        <h1 className="text-3xl font-semibold tracking-tight text-[#111110] font-display">Clients</h1>
      </div>

      <div className="bg-white rounded-xl border border-[#E8E5DF] overflow-hidden">
        {!clients || clients.length === 0 ? (
          <div className="p-16 text-center">
            <p className="text-sm font-medium text-[#111110] mb-1">No clients yet</p>
            <p className="text-sm text-[#9B9994]">Client accounts are created when you invite a client or they register.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E8E5DF] bg-[#F9F8F6]">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider">Client</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider hidden md:table-cell">Company</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider hidden lg:table-cell">Phone</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider hidden lg:table-cell">Joined</th>
                <th className="px-5 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F3F0]">
              {(clients ?? []).map((client: Record<string, unknown>) => (
                <tr key={client.id as string} className="hover:bg-[#F9F8F6] transition-colors">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#E8E5DF] flex items-center justify-center text-xs font-semibold text-[#6B6A67] shrink-0">
                        {initials((client.full_name as string) || (client.email as string))}
                      </div>
                      <div>
                        <p className="font-medium text-[#111110]">{(client.full_name as string) || '—'}</p>
                        <p className="text-xs text-[#9B9994]">{client.email as string}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell text-[#6B6A67]">
                    {(client.company_name as string) || '—'}
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell text-[#6B6A67]">
                    {(client.phone as string) || '—'}
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell text-[#6B6A67]">
                    {formatDateShort(client.created_at as string)}
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/admin/clients/${client.id}`}
                      className="text-xs font-medium text-[#B8976A] hover:text-[#9A7A52] transition-colors"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
