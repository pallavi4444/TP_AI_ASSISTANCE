import { useState, useCallback } from 'react'

export default function useChat() {
  const [messages, setMessages] = useState([])
  const [isTyping, setIsTyping] = useState(false)

  const sendMessage = useCallback(async (text) => {
    const userMsg = { role: 'user', content: text, timestamp: Date.now() }
    setMessages((prev) => [...prev, userMsg])
    setIsTyping(true)

    try {
      // Build history for context (last 10 messages)
      const history = [...messages, userMsg].slice(-10).map((m) => ({
        role: m.role,
        content: m.content,
      }))

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history, stream: false }),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const contentType = response.headers.get('content-type') || ''

      // --- Streaming (SSE) ---
      if (contentType.includes('text/event-stream')) {
        setIsTyping(false)
        const botMsg = { role: 'assistant', content: '', sources: [], timestamp: Date.now() }
        setMessages((prev) => [...prev, botMsg])

        const reader = response.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''

        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          buffer += decoder.decode(value, { stream: true })

          const lines = buffer.split('\n')
          buffer = lines.pop() // keep incomplete line

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue
            const data = line.slice(6).trim()
            if (data === '[DONE]') break
            try {
              const parsed = JSON.parse(data)
              if (parsed.token) {
                setMessages((prev) => {
                  const updated = [...prev]
                  updated[updated.length - 1] = {
                    ...updated[updated.length - 1],
                    content: updated[updated.length - 1].content + parsed.token,
                  }
                  return updated
                })
              }
              if (parsed.sources) {
                setMessages((prev) => {
                  const updated = [...prev]
                  updated[updated.length - 1] = {
                    ...updated[updated.length - 1],
                    sources: parsed.sources,
                  }
                  return updated
                })
              }
            } catch (_) {}
          }
        }
      } else {
        // --- Regular JSON response ---
        const data = await response.json()
        setIsTyping(false)
        const botMsg = {
          role: 'assistant',
          content: data.answer || data.message || 'Sorry, I could not process that.',
          sources: data.sources || [],
          timestamp: Date.now(),
        }
        setMessages((prev) => [...prev, botMsg])
      }
    } catch (err) {
      console.error('Chat error:', err)
      setIsTyping(false)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: "Sorry, I'm having trouble connecting right now. Please try again in a moment.",
          sources: [],
          timestamp: Date.now(),
        },
      ])
    }
  }, [messages])

  const clearHistory = useCallback(() => {
    setMessages([])
  }, [])

  return { messages, isTyping, sendMessage, clearHistory }
}
