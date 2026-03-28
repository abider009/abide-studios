export type UserRole = 'admin' | 'client'

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'

export type ProjectStatus =
  | 'pending'
  | 'scheduled'
  | 'shooting'
  | 'editing'
  | 'delivered'
  | 'archived'

export type AssetType =
  | 'photo'
  | 'drone_photo'
  | 'drone_video'
  | 'floorplan'
  | 'video'

export interface Profile {
  id: string
  role: UserRole
  full_name: string
  company_name: string | null
  phone: string | null
  email: string
  created_at: string
}

export interface Booking {
  id: string
  client_name: string
  client_email: string
  client_phone: string
  company_name: string | null
  property_address: string
  services: string[]
  addons: string[]
  preferred_date: string | null
  preferred_time: string | null
  notes: string | null
  status: BookingStatus
  user_id: string | null
  created_at: string
}

export interface Project {
  id: string
  booking_id: string | null
  client_id: string
  title: string
  property_address: string
  status: ProjectStatus
  notes: string | null
  delivery_notes: string | null
  tour_360_url: string | null
  dropbox_url: string | null
  created_at: string
  updated_at: string
  delivered_at: string | null
  // joined
  client?: Profile
  booking?: Booking
  assets?: ProjectAsset[]
}

export interface ProjectAsset {
  id: string
  project_id: string
  asset_type: AssetType
  storage_path: string
  public_url: string | null
  filename: string
  file_size: number | null
  display_order: number
  is_downloadable: boolean
  created_at: string
}

export interface Notification {
  id: string
  user_id: string
  type: string
  title: string
  body: string
  read_at: string | null
  created_at: string
}

// Booking form data
export interface BookingFormData {
  client_name: string
  client_email: string
  client_phone: string
  company_name: string
  property_address: string
  services: string[]
  addons: string[]
  preferred_date: string
  preferred_time: string
  notes: string
}

// Services catalog
export const SERVICES = [
  { id: 'photography', label: 'Real Estate Photography', price: 'From $199' },
  { id: 'drone_photos', label: 'Drone Photography', price: 'From $149' },
  { id: 'drone_video', label: 'Drone Video', price: 'From $199' },
  { id: 'floorplan', label: 'Floorplan', price: 'From $99' },
  { id: 'tour_360', label: '360° Virtual Tour', price: 'From $249' },
  { id: 'video_walkthrough', label: 'Video Walkthrough', price: 'From $299' },
] as const

export const ADDONS = [
  { id: 'twilight', label: 'Twilight Photography', price: '+$99' },
  { id: 'rush_delivery', label: 'Rush Delivery (24hr)', price: '+$79' },
  { id: 'declutter', label: 'Digital Declutter', price: '+$49' },
  { id: 'social_media', label: 'Social Media Cuts', price: '+$59' },
] as const

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  pending: 'Pending',
  scheduled: 'Scheduled',
  shooting: 'Shooting',
  editing: 'Editing',
  delivered: 'Delivered',
  archived: 'Archived',
}

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
}
