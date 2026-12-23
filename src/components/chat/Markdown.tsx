'use client'

import { useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'
import { CopyButton } from './CopyButton'

function CodeBlock({ children }: { children?: React.ReactNode }) {
  const ref = useRef<HTMLPreElement>(null)
  return (
    <div className='not-prose my-4 overflow-hidden rounded-xl bg-[#0d1117] text-slate-200'>
      <div className='flex justify-end border-b border-white/10 px-2'>
        <CopyButton getText={() => ref.current?.textContent ?? ''} />
      </div>
      <pre ref={ref} className='overflow-x-auto p-4 text-sm'>
        {children}
      </pre>
    </div>
  )
}

export function Markdown({ content }: { content: string }) {
  return (
    <div className='prose prose-slate max-w-none text-[15px] dark:prose-invert prose-headings:mb-2 prose-headings:mt-5 prose-h1:mt-0 prose-h1:text-xl prose-h2:text-lg prose-h3:text-base prose-a:text-accent prose-li:my-1 prose-code:rounded prose-code:before:content-none prose-code:after:content-none'>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
          a: ({ href, children }) => (
            <a href={href} target='_blank' rel='noopener noreferrer'>
              {children}
            </a>
          ),
          table: ({ children }) => (
            <div className='overflow-x-auto'>
              <table>{children}</table>
            </div>
          )
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}
