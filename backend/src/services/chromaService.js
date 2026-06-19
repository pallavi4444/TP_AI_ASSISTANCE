const { ChromaClient } = require('chromadb')
const { embed } = require('./embedService')

const COLLECTION_NAME = process.env.CHROMA_COLLECTION || 'tp_knowledge'

let collection = null

async function getCollection() {
  if (!collection) {
    const client = new ChromaClient({
      //path: `http://${process.env.CHROMA_HOST || '127.0.0.1'}:${process.env.CHROMA_PORT || '8000'}`,
      path: 'http://localhost:8000',
    })
    collection = await client.getOrCreateCollection({ name: COLLECTION_NAME })
  }
  return collection
}

async function seedKnowledge(docs) {
  const col = await getCollection()
  const ids = docs.map((d) => d.id)
  const texts = docs.map((d) => d.text)
  const metadatas = docs.map((d) => ({ source: d.source }))

  console.log('Embedding ' + docs.length + ' documents (first run downloads model ~30MB)...')
  const embeddings = []
  for (let i = 0; i < texts.length; i++) {
    process.stdout.write('\r  ' + (i + 1) + '/' + docs.length + ' embedded')
    embeddings.push(await embed(texts[i]))
  }
  console.log('\n')

  try { await col.delete({ ids }) } catch (_) {}
  await col.add({ ids, embeddings, documents: texts, metadatas })
  console.log('Seeded ' + docs.length + ' documents into collection "' + COLLECTION_NAME + '".')
  return docs.length
}

async function queryKnowledge(query, topK = 3) {
  const col = await getCollection()
  const queryEmbedding = await embed(query)
  const results = await col.query({
    queryEmbeddings: [queryEmbedding],
    nResults: topK,
    include: ['documents', 'metadatas', 'distances'],
  })
  const docs = []
  if (results.documents?.[0]) {
    for (let i = 0; i < results.documents[0].length; i++) {
      docs.push({
        text: results.documents[0][i],
        source: results.metadatas[0][i]?.source || 'TP Knowledge Base',
        distance: results.distances?.[0]?.[i] ?? 1,
      })
    }
  }
  return docs
}

module.exports = { seedKnowledge, queryKnowledge }
