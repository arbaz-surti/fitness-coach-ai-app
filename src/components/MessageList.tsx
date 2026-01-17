'use client'

import { useRef, useEffect } from 'react'
import { Message as MessageType } from '@/lib/types'
import { Message } from './Message'
import { LoadingIndicator } from './LoadingIndicator'

interface MessageListProps {
  messages: MessageType[]
  isLoading: boolean
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  if (messages.length === 0 && !isLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center mb-6">
          <svg
            className="w-10 h-10 text-primary-600 dark:text-primary-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome to Fitness Coach AI
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mb-6">
          Your personal AI coach for strength training, nutrition, mobility, and HIIT workouts.
          Ask me anything about fitness!
        </p>
        <div className="grid grid-cols-2 gap-3 max-w-md">
          {[
            'What\'s a good beginner workout?',
            'How should I eat to build muscle?',
            'Best stretches for tight hips?',
            'Create a HIIT workout for me',
          ].map((suggestion, i) => (
            <button
              key={i}
              className="text-left text-sm p-3 rounded-xl bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-4">
      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}
      {isLoading && <LoadingIndicator />}
      <div ref={bottomRef} />
    </div>
  )
}
