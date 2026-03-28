import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import AdminProjectDetail from './AdminProjectDetail'
import type { Project, ProjectAsset } from '@/lib/types'

export const metadata: Metadata = { title: 'Manage Project' }

interface Props {
  params: Promise<{ id: string }>
}

export default async function AdminProjectDetailPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const { data: project } = await supabase
    .from('projects')
    .select('*, client:profiles(id, full_name, email, company_name)')
    .eq('id', id)
    .single()

  if (!project) notFound()

  const { data: assets } = await supabase
    .from('project_assets')
    .select('*')
    .eq('project_id', id)
    .order('display_order', { ascending: true })

  return (
    <AdminProjectDetail
      project={project as Project}
      assets={(assets ?? []) as ProjectAsset[]}
    />
  )
}
