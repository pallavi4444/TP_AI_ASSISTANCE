let embedder = null

async function getEmbedder() {
  if (!embedder) {
    console.log('Loading embedding model (downloading ~30MB on first run)...')
    const { pipeline } = await import('@xenova/transformers')
    embedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2')
    console.log('Embedding model ready.')
  }
  return embedder
}

async function embed(text) {
  const extractor = await getEmbedder()
  const output = await extractor(text, { pooling: 'mean', normalize: true })
  return Array.from(output.data)
}

module.exports = { embed }
