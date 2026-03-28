import type { Metadata } from 'next'
import LoginForm from './LoginForm'
import Link from 'next/link'
import { Suspense } from 'react'

export const metadata: Metadata = {
  title: 'Client Login',
  description: 'Sign in to your Abide Studios client portal.',
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[420px] shrink-0 bg-[#111110] p-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#B8976A] rounded-sm flex items-center justify-center">
            <span className="text-white text-[10px] font-semibold tracking-widest">A</span>
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-white">
            Abide Studios
          </span>
        </Link>

        <div>
          <p className="text-3xl font-semibold tracking-tight text-white font-display leading-snug mb-4">
            Your media,<br />ready to deliver.
          </p>
          <p className="text-[#9B9994] text-sm leading-relaxed">
            Access your project files, download photos, and share links directly from your client portal.
          </p>
        </div>

        <p className="text-[#6B6A67] text-xs">
          © {new Date().getFullYear()} Abide Studios
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        {/* Mobile logo */}
        <Link href="/" className="flex items-center gap-2 mb-10 lg:hidden">
          <div className="w-7 h-7 bg-[#111110] rounded-sm flex items-center justify-center">
            <span className="text-white text-[10px] font-semibold tracking-widest">A</span>
          </div>
          <span className="text-[15px] font-semibold tracking-tight text-[#111110]">
            Abide Studios
          </span>
        </Link>

        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold tracking-tight text-[#111110] font-display mb-2">
              Sign in
            </h1>
            <p className="text-sm text-[#6B6A67]">
              Enter your email and password to access your portal.
            </p>
          </div>

          <Suspense fallback={<div className="h-32" />}>
            <LoginForm />
          </Suspense>

          <p className="mt-6 text-sm text-center text-[#9B9994]">
            Don&apos;t have an account?{' '}
            <a href="mailto:hello@abidestudios.com" className="text-[#B8976A] hover:underline font-medium">
              Contact us
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
