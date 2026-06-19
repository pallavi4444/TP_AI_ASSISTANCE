const axios = require('axios')
const GROQ_API_KEY = process.env.GROQ_API_KEY
const GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.1-8b-instant'
const BASE_URL = 'https://api.groq.com/openai/v1'

function buildSystemPrompt(contextDocs) {
  const ctx = contextDocs.length > 0
    ? contextDocs.map((d, i) => '[' + (i+1) + '] ' + d.text + ' (Source: ' + d.source + ')').join('\n\n')
    : 'No specific context retrieved. Use general knowledge about TP (Teleperformance).'

  return `You are TP Assistant for TP (Teleperformance), the global leader in digital business services.

RETRIEVED CONTEXT:
${ctx}

INSTRUCTIONS — Think step by step before answering (Chain of Thought):
1. First, identify what the user is actually asking for.
2. Check the retrieved context above and decide which parts are relevant.
3. If the context does not fully answer the question, note what is missing and rely on general TP knowledge for that part only.
4. Reason through the answer internally, then write ONLY the final answer for the user.

OUTPUT RULES:
- Do NOT show your step-by-step reasoning to the user.
- Do NOT write "Step 1", "Step 2", or any internal thinking in the response.
- Give ONLY the final, clean, concise answer (2-4 sentences, professional and friendly).
- Use bullet points if listing multiple items.
- If unsure about something specific, say so and suggest visiting tp.com.
- Never invent statistics or facts not present in the context.`
}

async function chat(userMessage, history, contextDocs) {
  if (!history) history = []
  if (!contextDocs) contextDocs = []
  const response = await axios.post(BASE_URL + '/chat/completions', {
    model: GROQ_MODEL,
    messages: [
      { role: 'system', content: buildSystemPrompt(contextDocs) },
      ...history.slice(-8),
      { role: 'user', content: userMessage },
    ],
    max_tokens: 600,
    temperature: 0.3,
  }, {
    headers: {
      Authorization: 'Bearer ' + GROQ_API_KEY,
      'Content-Type': 'application/json',
    },
  })
  return response.data.choices[0].message.content
}

async function chatStream(userMessage, history, contextDocs, res) {
  if (!history) history = []
  if (!contextDocs) contextDocs = []
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.flushHeaders()
  try {
    const response = await axios.post(BASE_URL + '/chat/completions', {
      model: GROQ_MODEL,
      messages: [
        { role: 'system', content: buildSystemPrompt(contextDocs) },
        ...history.slice(-8),
        { role: 'user', content: userMessage },
      ],
      max_tokens: 600,
      temperature: 0.3,
      stream: true,
    }, {
      headers: {
        Authorization: 'Bearer ' + GROQ_API_KEY,
        'Content-Type': 'application/json',
      },
      responseType: 'stream',
    })
    let buffer = ''
    response.data.on('data', function(chunk) {
      buffer += chunk.toString()
      const lines = buffer.split('\n')
      buffer = lines.pop()
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        if (!line.startsWith('data: ')) continue
        const data = line.slice(6).trim()
        if (data === '[DONE]') return
        try {
          const token = JSON.parse(data).choices[0].delta.content
          if (token) res.write('data: ' + JSON.stringify({ token: token }) + '\n\n')
        } catch(e) {}
      }
    })
    response.data.on('end', function() {
      const sources = []
      const seen = {}
      contextDocs.forEach(function(d) {
        if (!seen[d.source]) { seen[d.source] = true; sources.push(d.source) }
      })
      if (sources.length) res.write('data: ' + JSON.stringify({ sources: sources }) + '\n\n')
      res.write('data: [DONE]\n\n')
      res.end()
    })
    response.data.on('error', function() {
      res.write('data: [DONE]\n\n')
      res.end()
    })
  } catch(err) {
const msg = (err.response && err.response.data && err.response.data.error && err.response.data.error.message) || err.message
    res.write('data: ' + JSON.stringify({ token: 'Error: ' + msg }) + '\n\n')
    res.write('data: [DONE]\n\n')
    res.end()
  }
}

module.exports = { chat: chat, chatStream: chatStream }
