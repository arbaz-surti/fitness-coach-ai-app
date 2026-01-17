export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export interface ChatRequest {
  message: string
  sessionId: string
}

export interface ChatResponse {
  response: string
  sessionId: string
}
