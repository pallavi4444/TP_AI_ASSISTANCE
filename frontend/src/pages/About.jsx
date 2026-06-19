import { motion } from 'framer-motion'

export default function About() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="bg-tp-dark py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-tp-red text-sm font-semibold uppercase tracking-widest">Why TP?</span>
            <h1 className="text-5xl font-black text-white mt-3 mb-5">
              Good is never good enough
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
              TP (Teleperformance) is the global leader in digital business services,
              with more than 40 years of experience helping the world's leading brands
              create meaningful connections with their customers — across 170 countries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black text-tp-dark text-center mb-12">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🤝', title: 'Integrity', desc: 'We do what we say. Our commitment is our bond.' },
              { icon: '💡', title: 'Innovation', desc: 'We challenge the status quo with bold new ideas.' },
              { icon: '🌍', title: 'Commitment', desc: 'Deep dedication to our clients, people, and planet.' },
              { icon: '❤️', title: 'Empathy', desc: 'Human understanding at the heart of everything we do.' },
            ].map((v) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-tp-gray rounded-2xl"
              >
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-tp-dark mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="py-20 px-6 bg-tp-gray">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black text-tp-dark text-center mb-12">Leadership</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Daniel Julien', title: 'Chairman & CEO', flag: '🇫🇷' },
              { name: 'Bhupender Singh', title: 'CEO — TP India & South Asia', flag: '🇮🇳' },
              { name: 'Olivier Rigaudy', title: 'Chief Financial Officer', flag: '🇫🇷' },
            ].map((l) => (
              <div key={l.name} className="bg-white rounded-2xl p-6 border border-gray-100 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-tp-dark flex items-center justify-center text-2xl flex-shrink-0">
                  {l.flag}
                </div>
                <div>
                  <div className="font-bold text-tp-dark">{l.name}</div>
                  <div className="text-sm text-gray-500">{l.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
