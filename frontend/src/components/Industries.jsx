import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const industries = [
  { icon: '💻', label: 'Technology', href: '/services#tech' },
  { icon: '🏦', label: 'Banking & Finance', href: '/services#finance' },
  { icon: '🏥', label: 'Healthcare', href: '/services#health' },
  { icon: '🛒', label: 'Retail & E-commerce', href: '/services#retail' },
  { icon: '🎮', label: 'Gaming', href: '/services#gaming' },
  { icon: '✈️', label: 'Travel & Hospitality', href: '/services#travel' },
  { icon: '📡', label: 'Communications', href: '/services#comms' },
  { icon: '⚡', label: 'Energy & Utilities', href: '/services#energy' },
  { icon: '🚗', label: 'Automotive', href: '/services#auto' },
  { icon: '🎬', label: 'Media', href: '/services#media' },
  { icon: '🏛️', label: 'Government', href: '/services#gov' },
  { icon: '🛡️', label: 'Insurance', href: '/services#insurance' },
]

export default function Industries() {
  return (
    <section className="py-24 bg-tp-gray">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-tp-red text-sm font-semibold uppercase tracking-widest">Industries</span>
          <h2 className="text-4xl lg:text-5xl font-black text-tp-dark mt-3 mb-4">
            Built for your sector
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Deep industry expertise across 12+ verticals, with solutions tailored
            to the unique challenges of each.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={ind.href}
                className="group flex items-center gap-3 bg-white rounded-xl p-4 border border-gray-100 hover:border-tp-red/30 hover:shadow-md transition-all"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">{ind.icon}</span>
                <span className="text-sm font-semibold text-tp-dark group-hover:text-tp-red transition-colors">{ind.label}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
