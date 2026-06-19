const express = require('express')
const router = express.Router()
const { queryKnowledge, seedKnowledge } = require('../services/chromaService')
const { chat, chatStream } = require('../services/openrouterService')
const tpKnowledge = require('../data/tpKnowledge')

router.get('/health', function(req, res) {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

router.post('/seed', async function(req, res) {
  try {
    const count = await seedKnowledge(tpKnowledge)
    res.json({ success: true, message: 'Seeded ' + count + ' documents.' })
  } catch (err) {
    res.status(500).json({ error: 'Seed failed.', detail: err.message })
  }
})

router.post('/', async function(req, res) {
  const message = req.body.message
  const history = req.body.history || []
  const stream = req.body.stream !== false

  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'Missing message field.' })
  }

  let contextDocs = []
  try {
    contextDocs = await queryKnowledge(message, 1)
  } catch (e) {
    console.log('ChromaDB unavailable, skipping context:', e.message)
  }

  try {
    if (stream) {
      await chatStream(message, history, contextDocs, res)
    } else {
      const answer = await chat(message, history, contextDocs)
      const sources = [...new Set(contextDocs.map(function(d) { return d.source }))]
      res.json({ answer: answer, sources: sources })
    }
  } catch (err) {
    console.error('Chat route error:', err.message)
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error.', detail: err.message })
    }
  }
})

module.exports = router
