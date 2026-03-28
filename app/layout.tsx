import type { Metadata } from 'next'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'


export const metadata: Metadata = {
  title: {
    default: 'Abide Studios — Premium Real Estate Media',
    template: '%s | Abide Studios',
  },
  description:
    'Professional real estate photography, drone media, 360° tours, and floorplans for agents who demand the best.',
  keywords: [
    'real estate photography',
    'drone photography',
    'virtual tours',
    'floorplans',
    'property media',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Abide Studios',
    title: 'Abide Studios — Premium Real Estate Media',
    description:
      'Professional real estate photography, drone media, 360° tours, and floorplans.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  )
}
