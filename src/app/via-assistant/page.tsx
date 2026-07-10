'use client'

import { Card } from '@/components/Card'
import { Header } from '@/components/Header'
import { Button } from '@/components/Button'
import { useState } from 'react'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: string
}

export default function VIAAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: 'Körpersprache und deinem Ton arbeiten. Wo genau fühlst du dich am unsichersten: beim ersten Satz, beim Blickkontakt oder bei der Stimme?',
      timestamp: '10:32',
    },
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (input.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        type: 'user',
        content: input,
        timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages([...messages, newMessage])
      setInput('')

      // Simulate assistant response
      setTimeout(() => {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: 'Das ist eine großartige Frage! Lass mich dir dabei helfen, diese Herausforderung zu meistern.',
          timestamp: new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }),
        }
        setMessages((prev) => [...prev, assistantMessage])
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Main Chat */}
      <div className="flex-1">
        <Header
          title="VIA Assistant"
          subtitle="KI-Lernbegleiter"
          actions={
            <Button variant="outline" size="sm">
              ℹ️ Info & Tipps
            </Button>
          }
        />

        <div className="p-8 flex flex-col h-[calc(100vh-120px)]">
          <div className="flex-1 overflow-y-auto mb-6">
            <div className="space-y-6 max-w-4xl">
              {/* Intro */}
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">VIA Assistant</h2>
                <p className="text-gray-600">KI-Lernbegleiter</p>
                <p className="text-gray-600">Dein KI-gestützter Lernpartner für Fragen, Reflexion und praktische Unterstützung.</p>
              </div>

              {/* Messages */}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-2xl px-4 py-3 rounded-lg ${
                      msg.type === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-none'
                        : 'bg-gray-200 text-gray-900 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm">{msg.content}</p>
                    <p className={`text-xs mt-1 ${msg.type === 'user' ? 'text-indigo-200' : 'text-gray-600'}`}>
                      {msg.timestamp}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <Card className="border border-gray-200">
            <div className="space-y-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Frage stellen..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
                <button
                  onClick={handleSend}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  ✈️
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200">
                  🔄
                </button>
              </div>

              {/* Tabs */}
              <div className="flex gap-4 text-sm text-gray-600 border-t border-gray-200 pt-4">
                <button className="hover:text-gray-900">📝 Wochenbriefi ng</button>
                <button className="hover:text-gray-900">📁 Praxisprojekt</button>
                <button className="hover:text-gray-900">💭 Reflexion</button>
                <button className="hover:text-gray-900">📊 Lernfortschritt</button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 bg-white border-l border-gray-200 p-6 overflow-y-auto">
        <div className="space-y-6">
          <div>
            <h3 className="font-bold text-gray-900 mb-4">Empfohlene Prompts</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors">
                <p className="text-sm font-medium text-blue-900">Wie bereite ich mich auf mein Praktikum vor?</p>
              </button>
              <button className="w-full text-left p-3 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition-colors">
                <p className="text-sm font-medium text-yellow-900">Tipps für den ersten Tag im Unternehmen</p>
              </button>
              <button className="w-full text-left p-3 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 transition-colors">
                <p className="text-sm font-medium text-purple-900">Wie reflektiere ich meinen Lernfortschritt?</p>
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4">Verlauf</h3>
            <div className="space-y-3 text-sm">
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="font-medium text-gray-900">Selbstvorstellung üben</p>
                <p className="text-xs text-gray-600">Heute, 10:33</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="font-medium text-gray-900">Lernpad Woche 1-3</p>
                <p className="text-xs text-gray-600">Heute, 10:32</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="font-medium text-gray-900">Feedback erhalten</p>
                <p className="text-xs text-gray-600">Gestern, 15:45</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="font-medium text-gray-900">Praktikumsziele setzen</p>
                <p className="text-xs text-gray-600">Gestern, 14:20</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="font-medium text-gray-900">Small Talk üben ben</p>
                <p className="text-xs text-gray-600">Vorgestern, 11:10</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-4 rounded-lg border border-indigo-200">
            <p className="text-sm font-medium text-indigo-900 mb-2">💡 Tipp:</p>
            <p className="text-xs text-indigo-800">
              Je konkreter deine Frage, desto besser kann ich dir helfen!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
