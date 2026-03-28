'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import Link from 'next/link'
import { ArrowLeft, Upload, Trash2, Loader2, Download, Send } from 'lucide-react'
import { formatDateShort, formatFileSize } from '@/lib/utils'
import type { Project, ProjectAsset, ProjectStatus, AssetType } from '@/lib/types'
import { PROJECT_STATUS_LABELS } from '@/lib/types'

const STATUSES = Object.entries(PROJECT_STATUS_LABELS) as [ProjectStatus, string][]
const ASSET_TYPES: { value: AssetType; label: string }[] = [
  { value: 'photo', label: 'Photos' },
  { value: 'drone_photo', label: 'Drone Photos' },
  { value: 'drone_video', label: 'Drone Video' },
  { value: 'floorplan', label: 'Floorplan' },
  { value: 'video', label: 'Video' },
]

interface Props {
  project: Project
  assets: ProjectAsset[]
}

export default function AdminProjectDetail({ project: initialProject, assets: initialAssets }: Props) {
  const router = useRouter()
  const supabase = createClient()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [project, setProject] = useState(initialProject)
  const [assets, setAssets] = useState(initialAssets)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadType, setUploadType] = useState<AssetType>('photo')
  const [notifying, setNotifying] = useState(false)

  const [form, setForm] = useState({
    title: project.title,
    property_address: project.property_address,
    status: project.status,
    delivery_notes: project.delivery_notes || '',
    tour_360_url: project.tour_360_url || '',
    dropbox_url: project.dropbox_url || '',
    notes: project.notes || '',
  })

  function update(key: string, value: string) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  async function handleSave() {
    setSaving(true)
    const updates = {
      title: form.title,
      property_address: form.property_address,
      status: form.status as ProjectStatus,
      delivery_notes: form.delivery_notes || null,
      tour_360_url: form.tour_360_url || null,
      dropbox_url: form.dropbox_url || null,
      notes: form.notes || null,
      ...(form.status === 'delivered' && !project.delivered_at
        ? { delivered_at: new Date().toISOString() }
        : {}),
    }

    const { error } = await supabase
      .from('projects')
      .update(updates)
      .eq('id', project.id)

    if (error) {
      toast.error('Failed to save changes')
    } else {
      toast.success('Project saved')
      setProject(prev => ({ ...prev, ...updates }))
      router.refresh()
    }
    setSaving(false)
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (!files.length) return
    setUploading(true)

    for (const file of files) {
      const ext = file.name.split('.').pop()
      const path = `${project.id}/${uploadType}/${Date.now()}-${file.name}`

      const { error: uploadError } = await supabase.storage
        .from('project-assets')
        .upload(path, file)

      if (uploadError) {
        toast.error(`Failed to upload ${file.name}`)
        continue
      }

      const { data: urlData } = supabase.storage
        .from('project-assets')
        .getPublicUrl(path)

      const { data: asset, error: insertError } = await supabase
        .from('project_assets')
        .insert({
          project_id: project.id,
          asset_type: uploadType,
          storage_path: path,
          public_url: urlData.publicUrl,
          filename: file.name,
          file_size: file.size,
          display_order: assets.length,
          is_downloadable: true,
        })
        .select()
        .single()

      if (!insertError && asset) {
        setAssets(prev => [...prev, asset as ProjectAsset])
      }
    }

    toast.success(`${files.length} file${files.length !== 1 ? 's' : ''} uploaded`)
    setUploading(false)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  async function handleDeleteAsset(asset: ProjectAsset) {
    const { error: storageError } = await supabase.storage
      .from('project-assets')
      .remove([asset.storage_path])

    if (storageError) {
      toast.error('Failed to delete file')
      return
    }

    await supabase.from('project_assets').delete().eq('id', asset.id)
    setAssets(prev => prev.filter(a => a.id !== asset.id))
    toast.success('File deleted')
  }

  async function handleNotify() {
    setNotifying(true)
    try {
      const res = await fetch('/api/notifications/deliver', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectId: project.id }),
      })
      if (!res.ok) throw new Error()
      toast.success('Delivery notification sent')
    } catch {
      toast.error('Failed to send notification')
    }
    setNotifying(false)
  }

  const inputClass = 'w-full px-4 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors'
  const labelClass = 'block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2'

  return (
    <div className="p-8 lg:p-10">
      <Link
        href="/admin/projects"
        className="inline-flex items-center gap-2 text-sm text-[#9B9994] hover:text-[#6B6A67] mb-8"
      >
        <ArrowLeft size={14} />
        Back to Projects
      </Link>

      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-[#111110] font-display">
            {project.title}
          </h1>
          <p className="text-sm text-[#6B6A67] mt-0.5">
            {(project.client as { full_name?: string; email?: string } | undefined)?.full_name ||
              (project.client as { full_name?: string; email?: string } | undefined)?.email}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleNotify}
            disabled={notifying}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#E8E5DF] text-sm text-[#6B6A67] rounded-md hover:border-[#B8976A] hover:text-[#B8976A] transition-colors disabled:opacity-60"
          >
            {notifying ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
            Notify Client
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors disabled:opacity-60"
          >
            {saving ? <Loader2 size={13} className="animate-spin" /> : null}
            Save
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left — settings */}
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-[#E8E5DF] p-5 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#9B9994]">Project Details</h2>

            <div>
              <label className={labelClass}>Status</label>
              <select value={form.status} onChange={e => update('status', e.target.value)} className={inputClass}>
                {STATUSES.map(([val, label]) => (
                  <option key={val} value={val}>{label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Title</label>
              <input type="text" value={form.title} onChange={e => update('title', e.target.value)} className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Property Address</label>
              <input type="text" value={form.property_address} onChange={e => update('property_address', e.target.value)} className={inputClass} />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E8E5DF] p-5 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#9B9994]">Delivery Links</h2>

            <div>
              <label className={labelClass}>360° Tour URL</label>
              <input
                type="url"
                value={form.tour_360_url}
                onChange={e => update('tour_360_url', e.target.value)}
                className={inputClass}
                placeholder="https://..."
              />
            </div>

            <div>
              <label className={labelClass}>Dropbox URL</label>
              <input
                type="url"
                value={form.dropbox_url}
                onChange={e => update('dropbox_url', e.target.value)}
                className={inputClass}
                placeholder="https://dropbox.com/..."
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E8E5DF] p-5 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#9B9994]">Notes</h2>

            <div>
              <label className={labelClass}>Delivery Notes (visible to client)</label>
              <textarea
                value={form.delivery_notes}
                onChange={e => update('delivery_notes', e.target.value)}
                rows={3}
                className={inputClass + ' resize-none'}
                placeholder="Notes shown on the client delivery page..."
              />
            </div>

            <div>
              <label className={labelClass}>Internal Notes (admin only)</label>
              <textarea
                value={form.notes}
                onChange={e => update('notes', e.target.value)}
                rows={3}
                className={inputClass + ' resize-none'}
                placeholder="Internal notes not visible to client..."
              />
            </div>
          </div>
        </div>

        {/* Right — assets */}
        <div className="lg:col-span-2 space-y-5">
          {/* Upload */}
          <div className="bg-white rounded-xl border border-[#E8E5DF] p-5">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-4">Upload Files</h2>
            <div className="flex items-center gap-3">
              <select
                value={uploadType}
                onChange={e => setUploadType(e.target.value as AssetType)}
                className="px-3 py-2.5 bg-[#F9F8F6] border border-[#E8E5DF] rounded-md text-sm text-[#111110] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A]"
              >
                {ASSET_TYPES.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>

              <label className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-dashed border-[#E8E5DF] rounded-lg text-sm text-[#9B9994] hover:border-[#B8976A] hover:text-[#B8976A] cursor-pointer transition-colors">
                {uploading ? (
                  <><Loader2 size={14} className="animate-spin" /> Uploading...</>
                ) : (
                  <><Upload size={14} /> Choose files or drop here</>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  className="sr-only"
                  multiple
                  accept="image/*,video/*,.pdf"
                  onChange={handleUpload}
                  disabled={uploading}
                />
              </label>
            </div>
          </div>

          {/* Asset list */}
          {ASSET_TYPES.map(({ value, label }) => {
            const typeAssets = assets.filter(a => a.asset_type === value)
            if (typeAssets.length === 0) return null

            return (
              <div key={value} className="bg-white rounded-xl border border-[#E8E5DF] p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-[#111110]">{label}</h3>
                  <span className="text-xs text-[#9B9994]">{typeAssets.length} file{typeAssets.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="space-y-2">
                  {typeAssets.map(asset => (
                    <div key={asset.id} className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#F9F8F6] border border-[#E8E5DF]">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#111110] truncate">{asset.filename}</p>
                        {asset.file_size && (
                          <p className="text-xs text-[#9B9994]">{formatFileSize(asset.file_size)}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 ml-3 shrink-0">
                        {asset.public_url && (
                          <a
                            href={asset.public_url}
                            download={asset.filename}
                            className="p-1.5 text-[#9B9994] hover:text-[#6B6A67] transition-colors"
                          >
                            <Download size={14} />
                          </a>
                        )}
                        <button
                          onClick={() => handleDeleteAsset(asset)}
                          className="p-1.5 text-[#9B9994] hover:text-[#B83A30] transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}

          {assets.length === 0 && (
            <div className="bg-white rounded-xl border border-[#E8E5DF] p-12 text-center">
              <p className="text-sm text-[#9B9994]">No files uploaded yet. Use the uploader above to add media.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
