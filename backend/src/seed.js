require('dotenv').config({ path: require('path').join(__dirname, '../.env') })
const { seedKnowledge } = require('./services/chromaService')
const tpKnowledge = require('./data/tpKnowledge')

async function main() {
  console.log('Seeding ChromaDB with TP knowledge base...')
  console.log(tpKnowledge.length + ' documents to embed and store\n')
  try {
    const count = await seedKnowledge(tpKnowledge)
    console.log('\nDone! ' + count + ' documents seeded into ChromaDB.')
    console.log('Start the backend now: npm run dev')
    process.exit(0)
  } catch (err) {
    console.error('\nSeeding failed:', err.message)
    console.error('\nMake sure ChromaDB is running:')
    console.error('  pip3 install chromadb')
    console.error('  chroma run --host localhost --port 8000')
    process.exit(1)
  }
}
main()
