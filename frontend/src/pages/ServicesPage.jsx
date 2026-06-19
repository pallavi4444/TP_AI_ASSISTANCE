import { motion } from 'framer-motion'

const aiProducts = [
  { name: 'FAB Connect', desc: 'Omnichannel AI customer connection platform.' },
  { name: 'FAB Assist', desc: 'AI-powered agent assist & knowledge management.' },
  { name: 'FAB Growth', desc: 'Revenue generation through AI-driven sales.' },
  { name: 'FAB Collect', desc: 'Intelligent collections with empathy-led AI.' },
  { name: 'Dataservices', desc: 'High-quality data labeling and AI training.' },
]

const cxServices = [
  { name: 'Customer Service', desc: 'Omnichannel support at global scale.' },
  { name: 'Revenue-as-a-Service', desc: 'Turn customer service into revenue.' },
  { name: 'Trust & Safety', desc: 'Content moderation and brand protection.' },
  { name: 'Collection Services', desc: 'Empathy-first collections.' },
  { name: 'Back-Office Support', desc: 'Efficient business process outsourcing.' },
]

export default function ServicesPage() {
  return (
    <div className="pt-16">
      <section className="bg-tp-dark py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-tp-red text-sm font-semibold uppercase tracking-widest">Services</span>
            <h1 className="text-5xl font-black text-white mt-3 mb-5">Solutions for every challenge</h1>
            <p className="text-gray-400 text-lg">
              From AI automation to specialized industry support — TP's full-service portfolio
              covers every dimension of the modern customer journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* AI Solutions */}
      <section id="ai" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-tp-red flex items-center justify-center text-white text-lg">🤖</div>
            <div>
              <h2 className="text-2xl font-black text-tp-dark">AI Solutions — TP.ai FAB Suite</h2>
              <p className="text-gray-500 text-sm">Next-generation AI built for CX</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {aiProducts.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-tp-gray rounded-2xl p-5 border border-gray-100"
              >
                <div className="font-bold text-tp-dark mb-1">{p.name}</div>
                <div className="text-gray-500 text-sm">{p.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CX Services */}
      <section id="cx" className="py-20 px-6 bg-tp-gray">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white text-lg">💬</div>
            <div>
              <h2 className="text-2xl font-black text-tp-dark">End-to-End CX Services</h2>
              <p className="text-gray-500 text-sm">Human-powered, AI-enhanced support</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cxServices.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white rounded-2xl p-5 border border-gray-100"
              >
                <div className="font-bold text-tp-dark mb-1">{s.name}</div>
                <div className="text-gray-500 text-sm">{s.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
