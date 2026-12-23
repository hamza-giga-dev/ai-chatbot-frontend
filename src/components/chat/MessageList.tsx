'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { useChatStore } from '@/store/chatStore'
import type { Message } from '@/types/chat'
import { CopyButton } from './CopyButton'
import { Markdown } from './Markdown'
import { Steps } from './Steps'

export function MessageList({ messages }: { messages: Message[] }) {
  const loading = useChatStore(
    s => s.loadingId !== null && s.loadingId === s.activeId
  )
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const box = end.current?.closest('.overflow-y-auto')
    if (!box) return
    const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 150
    if (nearBottom || !messages.at(-1)?.content)
      end.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  return (
    <div role='log' className='mx-auto flex max-w-3xl flex-col gap-8 py-6'>
      {messages.map((m, i) => {
        if (m.role === 'user') {
          return (
            <div
              key={m.id}
              className='max-w-[80%] self-end whitespace-pre-wrap break-words rounded-3xl rounded-br-md bg-linear-to-br from-indigo-600 to-blue-600 px-5 py-3 text-white shadow-sm'
            >
              {m.content}
            </div>
          )
        }
        const busy = loading && i === messages.length - 1
        return (
          <article key={m.id} className='flex gap-3'>
            <div className='relative grid size-9 shrink-0 place-items-center rounded-full border border-line bg-bg shadow-sm'>
              {busy && (
                <span
                  aria-hidden
                  className='absolute inset-0 rounded-full border-2 border-accent opacity-60 motion-safe:animate-ping'
                />
              )}
              <Image
                src='/logo.svg'
                alt=''
                width={24}
                height={22}
                unoptimized
              />
            </div>
            <div className='min-w-0 flex-1'>
              <p className='mb-2 flex h-9 items-center text-sm font-semibold'>
                Giga Assist
              </p>
              {(busy || m.steps) && <Steps steps={m.steps ?? []} busy={busy} />}
              {m.content && (
                <div className='break-words rounded-2xl rounded-tl-md border border-line bg-panel px-5 py-4'>
                  <Markdown content={m.content} />
                </div>
              )}
              {m.content && !busy && (
                <div className='mt-1 text-muted'>
                  <CopyButton getText={() => m.content} />
                </div>
              )}
            </div>
          </article>
        )
      })}
      <div ref={end} />
    </div>
  )
}
