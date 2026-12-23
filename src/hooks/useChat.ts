import { sendMessage } from '@/lib/api/chat'
import { useChatStore } from '@/store/chatStore'
import type { Message } from '@/types/chat'

const NONE: Message[] = []

export function useChat() {
  const messages = useChatStore(
    s => s.threads.find(t => t.id === s.activeId)?.messages ?? NONE
  )
  const isLoading = useChatStore(s => s.loadingId !== null)

  async function send(content: string) {
    const store = useChatStore.getState()
    if (store.loadingId) return

    const user: Message = { id: crypto.randomUUID(), role: 'user', content }
    const reply: Message = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: ''
    }
    const threadId = store.addTurn(user, reply)
    store.setLoading(threadId)

    // Typing effect
    let buffer = ''
    let done = false
    const typing = new Promise<void>(resolve => {
      const timer = setInterval(() => {
        if (buffer) {
          const size = Math.max(3, Math.ceil(buffer.length / 40))
          store.append(threadId, reply.id, buffer.slice(0, size))
          buffer = buffer.slice(size)
        } else if (done) {
          clearInterval(timer)
          resolve()
        }
      }, 30)
    })

    try {
      await sendMessage(content, threadId, event => {
        if (event.type === 'text') buffer += event.text
        else store.setStep(threadId, reply.id, event)
      })
    } catch (error) {
      console.error(error)
      buffer += "Couldn't get a reply. Check the backend and try again."
    } finally {
      done = true
      await typing
      store.setLoading(null)
    }
  }

  return { messages, isLoading, send }
}
