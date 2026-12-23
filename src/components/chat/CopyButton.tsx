'use client'

import { Check, Copy } from 'lucide-react'
import { useState } from 'react'

export function CopyButton({ getText }: { getText: () => string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(getText())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return (
    <button
      type='button'
      onClick={copy}
      className='flex items-center gap-1 rounded-md p-2 text-xs opacity-70 hover:opacity-100'
    >
      {copied ? (
        <Check size={14} aria-hidden />
      ) : (
        <Copy size={14} aria-hidden />
      )}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}
