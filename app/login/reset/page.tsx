import type { Metadata } from 'next'
import ResetForm from './ResetForm'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Reset Password',
}

export default function ResetPage() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <Link
          href="/login"
          className="flex items-center gap-2 mb-10 text-sm text-[#9B9994] hover:text-[#6B6A67] transition-colors"
        >
          ← Back to login
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-[#111110] font-display mb-2">
            Reset your password
          </h1>
          <p className="text-sm text-[#6B6A67]">
            Enter your email and we&apos;ll send you a link to reset your password.
          </p>
        </div>

        <ResetForm />
      </div>
    </div>
  )
}
