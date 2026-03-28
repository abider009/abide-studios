import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import NewProjectForm from './NewProjectForm'

export const metadata: Metadata = { title: 'New Project' }

interface Props {
  searchParams: Promise<{ client?: string }>
}

export default async function NewProjectPage({ searchParams }: Props) {
  const { client: preselectedClient } = await searchParams
  const supabase = await createClient()

  const { data: clients } = await supabase
    .from('profiles')
    .select('id, full_name, email, company_name')
    .eq('role', 'client')
    .order('full_name')

  const { data: bookings } = await supabase
    .from('bookings')
    .select('id, client_name, property_address')
    .order('created_at', { ascending: false })
    .limit(50)

  return (
    <div className="p-8 lg:p-10 max-w-2xl">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-1">Admin</p>
        <h1 className="text-2xl font-semibold tracking-tight text-[#111110] font-display">New Project</h1>
      </div>
      <NewProjectForm
        clients={clients ?? []}
        bookings={bookings ?? []}
        preselectedClient={preselectedClient}
      />
    </div>
  )
}
