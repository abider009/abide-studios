import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient, createClient } from '@/lib/supabase/server'
import { sendDeliveryNotification } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    // Verify admin
    const userSupabase = await createClient()
    const { data: { user } } = await userSupabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: profile } = await userSupabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (profile?.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const { projectId } = await req.json()
    if (!projectId) {
      return NextResponse.json({ error: 'projectId required' }, { status: 400 })
    }

    const supabase = await createAdminClient()

    const { data: project } = await supabase
      .from('projects')
      .select('*, client:profiles(id, full_name, email)')
      .eq('id', projectId)
      .single()

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 })
    }

    const client = project.client as { id: string; full_name: string; email: string } | null
    if (!client) {
      return NextResponse.json({ error: 'No client linked to project' }, { status: 400 })
    }

    // Create in-app notification
    await supabase.from('notifications').insert({
      user_id: client.id,
      type: 'project_delivered',
      title: 'Your media is ready',
      body: `Your project "${project.title}" has been delivered. Click to view and download your files.`,
    })

    // Send email
    try {
      await sendDeliveryNotification({ project, client })
    } catch (emailErr) {
      console.error('Delivery email error:', emailErr)
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Notify deliver error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
