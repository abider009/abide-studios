import { redirect, notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import type { Metadata } from 'next'
import ProjectDeliveryPage from './ProjectDeliveryPage'
import type { Project, ProjectAsset } from '@/lib/types'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data } = await supabase
    .from('projects')
    .select('title, property_address')
    .eq('id', id)
    .single()

  return {
    title: data?.title || 'Project',
    description: data?.property_address,
  }
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: project } = await supabase
    .from('projects')
    .select('*, client:profiles(*)')
    .eq('id', id)
    .eq('client_id', user.id)
    .single()

  if (!project) notFound()

  const { data: assets } = await supabase
    .from('project_assets')
    .select('*')
    .eq('project_id', id)
    .order('display_order', { ascending: true })

  return (
    <ProjectDeliveryPage
      project={project as Project}
      assets={(assets ?? []) as ProjectAsset[]}
    />
  )
}
