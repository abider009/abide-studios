'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import {
  Download,
  Copy,
  ExternalLink,
  CheckCircle,
  Image as ImageIcon,
  Plane,
  Video,
  LayoutTemplate,
  ArrowLeft,
  Check,
} from 'lucide-react'
import Link from 'next/link'
import { formatDateShort, copyToClipboard, formatFileSize } from '@/lib/utils'
import type { Project, ProjectAsset } from '@/lib/types'

interface Props {
  project: Project
  assets: ProjectAsset[]
}

function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`status-badge status-${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function CopyButton({ url, label }: { url: string; label: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await copyToClipboard(url)
    setCopied(true)
    toast.success(`${label} copied to clipboard`)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#F9F8F6] border border-[#E8E5DF] text-sm text-[#6B6A67] rounded-md hover:bg-[#F0EDE8] hover:text-[#111110] transition-colors"
    >
      {copied ? <Check size={13} className="text-[#2D7A5A]" /> : <Copy size={13} />}
      {copied ? 'Copied' : 'Copy Link'}
    </button>
  )
}

function AssetGrid({ assets, type }: { assets: ProjectAsset[]; type: string }) {
  const filtered = assets.filter(a => a.asset_type === type)
  if (filtered.length === 0) return null

  const isVideo = type === 'drone_video' || type === 'video'

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {filtered.map((asset, i) => (
        <div
          key={asset.id}
          className="group relative bg-[#F4F3F0] rounded-lg overflow-hidden border border-[#E8E5DF] aspect-[4/3]"
        >
          {asset.public_url && !isVideo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset.public_url}
              alt={asset.filename}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              {isVideo ? (
                <Video size={24} className="text-[#9B9994]" />
              ) : (
                <ImageIcon size={24} className="text-[#9B9994]" />
              )}
            </div>
          )}

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
            {asset.public_url && (
              <a
                href={asset.public_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/20 rounded-lg backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                title="View full size"
              >
                <ExternalLink size={15} />
              </a>
            )}
            {asset.is_downloadable && asset.public_url && (
              <a
                href={asset.public_url}
                download={asset.filename}
                className="p-2 bg-white/20 rounded-lg backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
                title="Download"
              >
                <Download size={15} />
              </a>
            )}
          </div>

          {/* Image number */}
          <div className="absolute top-2 left-2 w-5 h-5 rounded bg-black/50 flex items-center justify-center text-[10px] text-white font-medium">
            {i + 1}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ProjectDeliveryPage({ project, assets }: Props) {
  const photos = assets.filter(a => a.asset_type === 'photo')
  const dronePhotos = assets.filter(a => a.asset_type === 'drone_photo')
  const droneVideos = assets.filter(a => a.asset_type === 'drone_video')
  const floorplans = assets.filter(a => a.asset_type === 'floorplan')

  function downloadAll(type?: string) {
    const targets = type ? assets.filter(a => a.asset_type === type) : assets
    targets.forEach(asset => {
      if (asset.public_url && asset.is_downloadable) {
        const a = document.createElement('a')
        a.href = asset.public_url
        a.download = asset.filename
        a.click()
      }
    })
    toast.success(`Downloading ${targets.length} file${targets.length !== 1 ? 's' : ''}`)
  }

  return (
    <div className="p-8 lg:p-10 max-w-6xl">
      {/* Back */}
      <Link
        href="/portal"
        className="inline-flex items-center gap-2 text-sm text-[#9B9994] hover:text-[#6B6A67] transition-colors mb-8"
      >
        <ArrowLeft size={14} />
        Back to Dashboard
      </Link>

      {/* Hero / Project header */}
      <div className="bg-white rounded-2xl border border-[#E8E5DF] p-7 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <StatusBadge status={project.status} />
              {project.status === 'delivered' && (
                <span className="inline-flex items-center gap-1.5 text-xs text-[#2D7A5A]">
                  <CheckCircle size={13} />
                  Media ready
                </span>
              )}
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#111110] font-display mb-1">
              {project.title}
            </h1>
            <p className="text-sm text-[#6B6A67]">{project.property_address}</p>

            {project.delivery_notes && (
              <div className="mt-4 p-4 bg-[#F9F8F6] rounded-lg border border-[#E8E5DF]">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9B9994] mb-1">
                  Delivery Notes
                </p>
                <p className="text-sm text-[#6B6A67]">{project.delivery_notes}</p>
              </div>
            )}
          </div>

          <div className="shrink-0 text-right text-xs text-[#9B9994] space-y-1">
            <p>Project created {formatDateShort(project.created_at)}</p>
            {project.delivered_at && (
              <p className="text-[#2D7A5A]">Delivered {formatDateShort(project.delivered_at)}</p>
            )}
            <p className="text-[#111110] font-medium mt-2">
              {assets.length} file{assets.length !== 1 ? 's' : ''} total
            </p>
          </div>
        </div>
      </div>

      {/* Quick action links */}
      {(project.tour_360_url || project.dropbox_url || assets.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {assets.length > 0 && (
            <button
              onClick={() => downloadAll()}
              className="flex items-center justify-between p-4 bg-[#111110] text-white rounded-xl hover:bg-[#1A1A18] transition-colors"
            >
              <span className="text-sm font-medium">Download All</span>
              <Download size={16} />
            </button>
          )}

          {project.tour_360_url && (
            <a
              href={project.tour_360_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-white border border-[#E8E5DF] rounded-xl hover:border-[#B8976A] hover:shadow-sm transition-all"
            >
              <span className="text-sm font-medium text-[#111110]">View 360° Tour</span>
              <ExternalLink size={15} className="text-[#9B9994]" />
            </a>
          )}

          {project.dropbox_url && (
            <a
              href={project.dropbox_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-white border border-[#E8E5DF] rounded-xl hover:border-[#B8976A] hover:shadow-sm transition-all"
            >
              <span className="text-sm font-medium text-[#111110]">Open Dropbox</span>
              <ExternalLink size={15} className="text-[#9B9994]" />
            </a>
          )}

          {floorplans.length > 0 && (
            <button
              onClick={() => downloadAll('floorplan')}
              className="flex items-center justify-between p-4 bg-white border border-[#E8E5DF] rounded-xl hover:border-[#B8976A] hover:shadow-sm transition-all"
            >
              <span className="text-sm font-medium text-[#111110]">Download Floorplan</span>
              <Download size={15} className="text-[#9B9994]" />
            </button>
          )}
        </div>
      )}

      {/* Link copy actions */}
      {(project.tour_360_url || project.dropbox_url) && (
        <div className="flex flex-wrap gap-3 mb-8">
          {project.tour_360_url && (
            <CopyButton url={project.tour_360_url} label="360° Tour link" />
          )}
          {project.dropbox_url && (
            <CopyButton url={project.dropbox_url} label="Dropbox link" />
          )}
        </div>
      )}

      {/* Sections */}
      <div className="space-y-10">
        {/* Main Photos */}
        {photos.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F5EFE6] flex items-center justify-center">
                  <ImageIcon size={15} className="text-[#B8976A]" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-[#111110]">Photos</h2>
                  <p className="text-xs text-[#9B9994]">{photos.length} images</p>
                </div>
              </div>
              <button
                onClick={() => downloadAll('photo')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B8976A] hover:text-[#9A7A52] transition-colors"
              >
                <Download size={13} />
                Download All
              </button>
            </div>
            <AssetGrid assets={assets} type="photo" />
          </section>
        )}

        {/* Drone Photos */}
        {dronePhotos.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F5EFE6] flex items-center justify-center">
                  <Plane size={15} className="text-[#B8976A]" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-[#111110]">Drone Photos</h2>
                  <p className="text-xs text-[#9B9994]">{dronePhotos.length} images</p>
                </div>
              </div>
              <button
                onClick={() => downloadAll('drone_photo')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#B8976A] hover:text-[#9A7A52] transition-colors"
              >
                <Download size={13} />
                Download All
              </button>
            </div>
            <AssetGrid assets={assets} type="drone_photo" />
          </section>
        )}

        {/* Drone Video */}
        {droneVideos.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#F5EFE6] flex items-center justify-center">
                <Video size={15} className="text-[#B8976A]" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#111110]">Drone Video</h2>
                <p className="text-xs text-[#9B9994]">{droneVideos.length} file{droneVideos.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {droneVideos.map(asset => (
                <div key={asset.id} className="bg-white rounded-xl border border-[#E8E5DF] p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#F5EFE6] flex items-center justify-center shrink-0">
                      <Video size={15} className="text-[#B8976A]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#111110] truncate">{asset.filename}</p>
                      {asset.file_size && (
                        <p className="text-xs text-[#9B9994]">{formatFileSize(asset.file_size)}</p>
                      )}
                    </div>
                  </div>
                  {asset.public_url && asset.is_downloadable && (
                    <a
                      href={asset.public_url}
                      download={asset.filename}
                      className="shrink-0 p-2 rounded-lg border border-[#E8E5DF] text-[#6B6A67] hover:border-[#B8976A] hover:text-[#B8976A] transition-colors"
                    >
                      <Download size={15} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Floorplan */}
        {floorplans.length > 0 && (
          <section>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#F5EFE6] flex items-center justify-center">
                <LayoutTemplate size={15} className="text-[#B8976A]" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#111110]">Floorplan</h2>
                <p className="text-xs text-[#9B9994]">{floorplans.length} file{floorplans.length !== 1 ? 's' : ''}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {floorplans.map(asset => (
                <div key={asset.id} className="bg-white rounded-xl border border-[#E8E5DF] p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#F5EFE6] flex items-center justify-center shrink-0">
                      <LayoutTemplate size={15} className="text-[#B8976A]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#111110] truncate">{asset.filename}</p>
                      {asset.file_size && (
                        <p className="text-xs text-[#9B9994]">{formatFileSize(asset.file_size)}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {asset.public_url && (
                      <a
                        href={asset.public_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg border border-[#E8E5DF] text-[#6B6A67] hover:border-[#B8976A] hover:text-[#B8976A] transition-colors"
                      >
                        <ExternalLink size={15} />
                      </a>
                    )}
                    {asset.public_url && asset.is_downloadable && (
                      <a
                        href={asset.public_url}
                        download={asset.filename}
                        className="p-2 rounded-lg border border-[#E8E5DF] text-[#6B6A67] hover:border-[#B8976A] hover:text-[#B8976A] transition-colors"
                      >
                        <Download size={15} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Empty state */}
        {assets.length === 0 && (
          <div className="bg-white rounded-xl border border-[#E8E5DF] p-16 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F5EFE6] flex items-center justify-center mx-auto mb-4">
              <ImageIcon size={20} className="text-[#B8976A]" />
            </div>
            <p className="text-sm font-medium text-[#111110] mb-1">Media not ready yet</p>
            <p className="text-sm text-[#9B9994]">
              Your files will appear here once editing is complete.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
