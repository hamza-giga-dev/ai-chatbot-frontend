import type { StreamEvent } from '@/types/chat'

const API_URL = process.env.NEXT_PUBLIC_API_URL

/**
 * Sends a message to FastAPI and streams the reply events.
 */
export async function sendMessage(
  content: string,
  threadId: string,
  onEvent: (event: StreamEvent) => void
): Promise<void> {
  if (!API_URL) {
    throw new Error('NEXT_PUBLIC_API_URL is not configured.')
  }

  const res = await fetch(`${API_URL.replace(/\/$/, '')}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: content, thread_id: threadId })
  })

  if (!res.ok || !res.body) {
    const error = await res.text()
    throw new Error(`API Error (${res.status}): ${error}`)
  }

  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader()
  let pending = ''

  for (;;) {
    const { done, value } = await reader.read()
    if (done) break

    // A network chunk can end mid-line, so keep the incomplete part
    const lines = (pending + value).split('\n')
    pending = lines.pop() ?? ''

    for (const line of lines) {
      if (line) onEvent(JSON.parse(line) as StreamEvent)
    }
  }
}
