'use client'

import { Mic, Paperclip, SendHorizontal } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'

const LIMIT = 3000

export function ChatInput({
  onSend,
  disabled
}: {
  onSend: (text: string) => void
  disabled: boolean
}) {
  const [text, setText] = useState('')
  const ref = useRef<HTMLTextAreaElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }, [text])
  const canSend = text.trim().length > 0 && !disabled

  function submit() {
    if (!canSend) return
    onSend(text.trim())
    setText('')
  }

  return (
    <form
      onSubmit={e => {
        e.preventDefault()
        submit()
      }}
      className='mx-auto w-full max-w-3xl rounded-2xl bg-linear-to-r from-blue-500 to-purple-600 p-px shadow-lg focus-within:p-0.5'
    >
      <div className='rounded-[15px] bg-bg px-4 py-2'>
        <div className='flex items-end gap-2 border-b border-line pb-2'>
          <textarea
            value={text}
            rows={1}
            maxLength={LIMIT}
            aria-label='Message'
            placeholder='What do you want to know?'
            onChange={e => setText(e.target.value)}
            onKeyDown={e => {
              if (
                e.key === 'Enter' &&
                !e.shiftKey &&
                !e.nativeEvent.isComposing
              ) {
                e.preventDefault()
                submit()
              }
            }}
            ref={ref}
            className='max-h-[200px] min-w-0 flex-1 resize-none overflow-y-auto bg-transparent py-2 leading-6 outline-none outline-none! focus-within:border-none! focus-visible:outline-none!'
          />
          <button
            type='submit'
            disabled={!canSend}
            aria-label='Send message'
            className='grid size-11 place-items-center rounded-lg disabled:opacity-40'
          >
            <SendHorizontal aria-hidden />
          </button>
        </div>
        <div className='flex items-center gap-4 pt-2 text-sm text-muted'>
          <button
            type='button'
            disabled
            title='Coming soon'
            className='flex items-center gap-1 opacity-60'
          >
            <Paperclip size={14} aria-hidden /> Attach
          </button>
          <button
            type='button'
            disabled
            title='Coming soon'
            className='flex items-center gap-1 opacity-60'
          >
            <Mic size={14} aria-hidden /> Voice
          </button>
          <span
            className={`ml-auto tabular-nums ${
              text.length >= LIMIT ? 'font-medium text-red-600' : ''
            }`}
          >
            {text.length}/{LIMIT}
          </span>
        </div>
      </div>
    </form>
  )
}
