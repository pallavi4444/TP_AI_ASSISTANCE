import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let startTime = null
    const numericEnd = parseFloat(end)
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * numericEnd))
      if (progress < 1) requestAnimationFrame(animate)
      else setCount(numericEnd)
    }
    requestAnimationFrame(animate)
  }, [inView, end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const stats = [
  { value: '170', suffix: '+', label: 'Countries & Territories', desc: 'A truly global footprint' },
  { value: '500', suffix: 'K+', label: 'Employees Worldwide', desc: 'Human talent at scale' },
  { value: '1000', suffix: '+', label: 'Clients Served', desc: "World's leading brands" },
  { value: '265', suffix: '+', label: 'Languages Supported', desc: "Speak your customer's language" },
  { value: '98', suffix: '%', label: 'Client Satisfaction', desc: 'Consistently excellent' },
  { value: '40', suffix: '+', label: 'Years of Excellence', desc: 'Trusted since 1978' },
]

export default function Stats() {
  return (
    <section className="py-24 bg-tp-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(227,0,27,0.4) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-tp-red text-sm font-semibold uppercase tracking-widest">By the Numbers</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mt-3">
            The scale that matters
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-tp-red/40 transition-colors"
            >
              <div className="text-4xl lg:text-5xl font-black text-white mb-1">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
              <div className="text-gray-400 text-xs">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
