require('dotenv').config({ path: require('path').join(__dirname, '../.env') })
const express = require('express')
const cors = require('cors')
const chatRouter = require('./routes/chat')

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))
app.use(express.json())
app.use('/api/chat', chatRouter)

app.get('/', (req, res) => {
  res.json({
    name: 'TP Chatbot API',
    endpoints: {
      health: 'GET  /api/chat/health',
      chat:   'POST /api/chat',
      seed:   'POST /api/chat/seed',
    },
  })
})

app.use((req, res) => res.status(404).json({ error: 'Route not found.' }))
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err)
  res.status(500).json({ error: 'Internal server error.' })
})

app.listen(PORT, () => {
  console.log('\nTP Chatbot API running on http://localhost:' + PORT)
  console.log('Chat endpoint: POST http://localhost:' + PORT + '/api/chat\n')
})
