# TP Website Replica + AI Chatbot

A full-stack replica of tp.com with an AI-powered RAG chatbot.

## Stack
- Frontend: React + Vite + Tailwind CSS + Framer Motion + React Router
- Backend: Node.js + Express + ChromaDB + OpenRouter (LLM) + @xenova/transformers (embeddings)

## Quick Start

### Terminal 1 — ChromaDB
```bash
pip install chromadb
chroma run --host localhost --port 8000
```

### Terminal 2 — Backend
```bash
cd backend
# Open .env and paste your OPENROUTER_API_KEY (free at https://openrouter.ai)
npm install
node src/seed.js     # seed ChromaDB with TP knowledge (run once)
npm run dev          # API at http://localhost:5000
```

### Terminal 3 — Frontend
```bash
cd frontend
npm install
npm run dev          # App at http://localhost:5173
```

## Chatbot Features
- Floating widget (bottom-right)
- Open / Close with animation
- Typing indicator
- Chat history
- Suggested questions
- Streaming responses (SSE)
- Source references
- RAG: ChromaDB vector search → context → LLM
