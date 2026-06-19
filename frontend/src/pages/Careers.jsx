import { motion } from 'framer-motion'

export default function Careers() {
  return (
    <div className="pt-16">
      <section className="bg-tp-dark py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-tp-red text-sm font-semibold uppercase tracking-widest">Careers</span>
            <h1 className="text-5xl font-black text-white mt-3 mb-5">Join the TP Family</h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              500,000+ employees across 170 countries. A culture built on purpose,
              growth, and belonging. Find your place at TP.
            </p>
            <a
              href="https://www.tp.com/en-us/careers/job-opportunities/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 bg-tp-red text-white px-8 py-3.5 rounded-full font-bold hover:bg-red-700 transition-colors"
            >
              View Open Positions
            </a>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-black text-tp-dark text-center mb-12">Why Work at TP?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🌱', title: 'Growth Opportunities', desc: 'Clear career paths with continuous learning and upskilling programs.' },
              { icon: '🌍', title: 'Global Community', desc: 'Work with colleagues from 170+ countries in a diverse, inclusive culture.' },
              { icon: '🏠', title: 'Work from Home', desc: 'Flexible remote options available across many roles globally.' },
              { icon: '🎉', title: 'For Fun Festival', desc: 'Annual celebration of our people, culture, and achievements.' },
              { icon: '💪', title: 'Wellness Benefits', desc: 'Comprehensive health coverage and wellbeing programs for all employees.' },
              { icon: '🤝', title: 'Strong Values', desc: 'A company that stands for integrity, innovation, commitment, and empathy.' },
            ].map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 bg-tp-gray rounded-2xl"
              >
                <div className="text-3xl mb-3">{b.icon}</div>
                <h3 className="font-bold text-tp-dark mb-2">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
