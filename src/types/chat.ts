export type Role = 'user' | 'assistant'

export interface Message {
  id: string
  role: Role
  content: string
  steps?: Step[]
}

export interface Thread {
  id: string
  title: string
  messages: Message[]
}

export interface Step {
  id: string
  status: 'running' | 'done' | 'error'
  label?: string
  detail?: string
}

export type StreamEvent =
  | ({ type: 'step' } & Step)
  | { type: 'text'; text: string }
