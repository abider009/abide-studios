import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { formatDateShort } from '@/lib/utils'
import { Plus } from 'lucide-react'

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`status-badge status-${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
    </span>
  )
}

export default async function AdminBookingsPage() {
  const supabase = await createClient()

  const { data: bookings } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="p-8 lg:p-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-1">Admin</p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#111110] font-display">Bookings</h1>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#E8E5DF] overflow-hidden">
        {!bookings || bookings.length === 0 ? (
          <div className="p-16 text-center">
            <p className="text-sm font-medium text-[#111110] mb-1">No bookings yet</p>
            <p className="text-sm text-[#9B9994]">Bookings submitted through the website will appear here.</p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E8E5DF] bg-[#F9F8F6]">
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider">Client</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider">Property</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider hidden md:table-cell">Services</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider hidden lg:table-cell">Date</th>
                <th className="text-left px-5 py-3.5 text-xs font-semibold text-[#9B9994] uppercase tracking-wider">Status</th>
                <th className="px-5 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F4F3F0]">
              {bookings.map((booking: Record<string, unknown>) => (
                <tr key={booking.id as string} className="hover:bg-[#F9F8F6] transition-colors">
                  <td className="px-5 py-4">
                    <p className="font-medium text-[#111110]">{booking.client_name as string}</p>
                    <p className="text-xs text-[#9B9994]">{booking.client_email as string}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-[#111110] max-w-[200px] truncate">{booking.property_address as string}</p>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <p className="text-[#6B6A67] text-xs">
                      {((booking.services as string[]) || []).slice(0, 2).join(', ')}
                      {((booking.services as string[]) || []).length > 2 && ` +${(booking.services as string[]).length - 2}`}
                    </p>
                  </td>
                  <td className="px-5 py-4 hidden lg:table-cell text-[#6B6A67]">
                    {formatDateShort(booking.created_at as string)}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={booking.status as string} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/admin/bookings/${booking.id}`}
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
