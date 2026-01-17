import { ChatRequest, ChatResponse } from './types'

const N8N_WEBHOOK_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || ''

export async function sendMessage(request: ChatRequest): Promise<ChatResponse> {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  if (!response.ok) {
    throw new Error(`Failed to send message: ${response.statusText}`)
  }

  return response.json()
}

export function generateSessionId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

export function getStoredSessionId(): string {
  if (typeof window === 'undefined') return generateSessionId()

  const stored = localStorage.getItem('fitness-coach-session-id')
  if (stored) return stored

  const newId = generateSessionId()
  localStorage.setItem('fitness-coach-session-id', newId)
  return newId
}
