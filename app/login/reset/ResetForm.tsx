'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import { Loader2, CheckCircle } from 'lucide-react'

export default function ResetForm() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const supabase = createClient()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login/update-password`,
    })

    if (error) {
      toast.error(error.message)
    } else {
      setSent(true)
    }

    setLoading(false)
  }

  if (sent) {
    return (
      <div className="text-center py-6">
        <div className="w-12 h-12 rounded-full bg-[#F0FAF4] border-2 border-[#A8DFC4] flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={22} className="text-[#2D7A5A]" />
        </div>
        <p className="text-sm font-medium text-[#111110] mb-1">Check your email</p>
        <p className="text-sm text-[#6B6A67]">
          We sent a password reset link to <strong>{email}</strong>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-[#6B6A67] uppercase tracking-wider mb-2">
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
          className="w-full px-4 py-2.5 bg-white border border-[#E8E5DF] rounded-md text-sm text-[#111110] placeholder:text-[#9B9994] focus:outline-none focus:ring-2 focus:ring-[#B8976A]/30 focus:border-[#B8976A] transition-colors"
          placeholder="you@example.com"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-[#111110] text-white text-sm font-medium rounded-md hover:bg-[#B8976A] transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
      >
        {loading ? <Loader2 size={15} className="animate-spin" /> : null}
        Send Reset Link
      </button>
    </form>
  )
}
