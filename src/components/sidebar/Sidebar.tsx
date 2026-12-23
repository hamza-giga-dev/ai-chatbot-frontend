'use client'

import {
  Compass,
  Home,
  Library,
  Settings,
  SquarePen,
  Sparkles
} from 'lucide-react'
import { ThemeToggle } from '@/components/theme/ThemeToggle'
import { useChatStore } from '@/store/chatStore'
import { Logo } from '@/components/ui/Logo'

const soon = [
  { label: 'Discover', Icon: Compass },
  { label: 'Library', Icon: Library },
  { label: 'Settings', Icon: Settings }
]

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const select = useChatStore(s => s.select)
  const newChat = () => {
    select(null)
    onNavigate?.()
  }
  const item =
    'flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left'

  return (
    <div className='flex h-full flex-col gap-4 p-4'>
      <Logo />
      <button
        type='button'
        onClick={newChat}
        className={`${item} justify-between border border-line bg-bg`}
      >
        <span className='flex items-center gap-2'>
          <SquarePen size={18} aria-hidden /> New chat
        </span>
        <kbd className='text-xs text-muted'>⌘K</kbd>
      </button>
      <nav aria-label='Main' className='flex flex-col gap-1'>
        <button
          type='button'
          onClick={onNavigate}
          aria-current='page'
          className={`${item} bg-bg font-medium shadow-sm`}
        >
          <Home size={18} className='text-accent' aria-hidden /> Home
        </button>
        {soon.map(({ label, Icon }) => (
          <button
            key={label}
            type='button'
            disabled
            className={`${item} text-muted`}
          >
            <Icon size={18} aria-hidden /> {label}{' '}
            <span className='ml-auto text-xs'>Soon</span>
          </button>
        ))}
      </nav>
      <div className='mt-auto'>
        <ThemeToggle />
      </div>
    </div>
  )
}
