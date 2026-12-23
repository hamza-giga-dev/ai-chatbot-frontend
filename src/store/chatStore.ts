import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Message, Step, Thread } from '@/types/chat'

interface ChatState {
  threads: Thread[]
  activeId: string | null
  loadingId: string | null
  addTurn: (user: Message, reply: Message) => string
  append: (threadId: string, messageId: string, text: string) => void
  setStep: (threadId: string, messageId: string, step: Step) => void
  select: (id: string | null) => void
  remove: (id: string) => void
  setLoading: (id: string | null) => void
}

// Applies a change to one message inside one thread
const updateMessage = (
  threads: Thread[],
  threadId: string,
  messageId: string,
  change: (message: Message) => Message
) =>
  threads.map(t =>
    t.id !== threadId
      ? t
      : {
          ...t,
          messages: t.messages.map(m => (m.id === messageId ? change(m) : m))
        }
  )

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      threads: [],
      activeId: null,
      loadingId: null,
      addTurn: (user, reply) => {
        const current = get().threads.find(t => t.id === get().activeId)
        const thread: Thread = current
          ? { ...current, messages: [...current.messages, user, reply] }
          : {
              id: crypto.randomUUID(),
              title: user.content.slice(0, 60),
              messages: [user, reply]
            }
        set(s => ({
          activeId: thread.id,
          threads: [thread, ...s.threads.filter(t => t.id !== thread.id)]
        }))
        return thread.id
      },
      append: (threadId, messageId, text) =>
        set(s => ({
          threads: updateMessage(s.threads, threadId, messageId, m => ({
            ...m,
            content: m.content + text
          }))
        })),
      setStep: (threadId, messageId, step) =>
        set(s => ({
          threads: updateMessage(s.threads, threadId, messageId, m => {
            const steps = m.steps ?? []
            // Update an existing step (running -> done) or add a new one
            return {
              ...m,
              steps: steps.some(x => x.id === step.id)
                ? steps.map(x => (x.id === step.id ? { ...x, ...step } : x))
                : [...steps, step]
            }
          })
        })),
      select: activeId => set({ activeId }),
      remove: id =>
        set(s => ({
          threads: s.threads.filter(t => t.id !== id),
          activeId: s.activeId === id ? null : s.activeId
        })),
      setLoading: loadingId => set({ loadingId })
    }),
    {
      name: 'ai-chat',
      partialize: ({ threads, activeId }) => ({ threads, activeId }),
      skipHydration: true
    }
  )
)
