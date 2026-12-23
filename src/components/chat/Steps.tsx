'use client'

import {
  Calculator,
  Check,
  ChevronDown,
  Globe,
  LoaderCircle,
  Sparkles,
  X
} from 'lucide-react'
import { useState } from 'react'
import type { Step } from '@/types/chat'

export function Steps({ steps, busy }: { steps: Step[]; busy: boolean }) {
  const [toggled, setToggled] = useState<boolean | null>(null)
  const open = toggled ?? busy // open while working, collapsed when done
  const running = busy ? steps.findLast(s => s.status === 'running') : undefined

  const title =
    running?.label ??
    (busy
      ? steps.length
        ? 'Writing the answer'
        : 'Thinking'
      : `Completed ${steps.length} ${steps.length === 1 ? 'step' : 'steps'}`)

  return (
    <div className='mb-3 overflow-hidden rounded-2xl border border-line bg-panel'>
      <button
        type='button'
        onClick={() => setToggled(!open)}
        aria-expanded={open}
        className='flex min-h-11 w-full items-center gap-2 px-4 text-sm font-medium'
      >
        <Sparkles
          size={16}
          className={`text-accent ${busy ? 'motion-safe:animate-pulse' : ''}`}
          aria-hidden
        />
        <span role='status' className={busy ? 'shimmer' : ''}>
          {title}
        </span>
        <ChevronDown
          size={16}
          className={`ml-auto text-muted transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        />
      </button>

      {open && steps.length > 0 && (
        <ul className='space-y-3 border-t border-line px-4 py-3'>
          {steps.map(s => {
            const Icon = s.label === 'Calculating' ? Calculator : Globe
            return (
              <li key={s.id} className='flex items-center gap-3 text-sm'>
                <span className='grid size-7 shrink-0 place-items-center rounded-full border border-line bg-bg'>
                  <Icon size={14} className='text-accent' aria-hidden />
                </span>
                <span className='min-w-0 flex-1'>
                  <span className='block font-medium'>{s.label}</span>
                  <span className='block truncate text-xs text-muted'>
                    {s.detail}
                  </span>
                </span>
                {s.status === 'error' ? (
                  <X size={16} className='text-red-500' aria-label='Failed' />
                ) : s.status === 'done' ? (
                  <Check
                    size={16}
                    className='text-emerald-600'
                    aria-label='Done'
                  />
                ) : busy ? (
                  <LoaderCircle
                    size={16}
                    className='text-accent motion-safe:animate-spin'
                    aria-label='Running'
                  />
                ) : (
                  <X
                    size={16}
                    className='text-muted'
                    aria-label='Not finished'
                  />
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
