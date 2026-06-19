import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const services = [
  {
    icon: '🤖',
    title: 'AI Solutions',
    subtitle: 'TP.ai FAB Suite',
    desc: 'Next-gen AI tools — FAB Connect, FAB Assist, FAB Growth, FAB Collect — built to automate and elevate every customer touchpoint.',
    href: '/services#ai',
    color: 'from-rose-500 to-tp-red',
  },
  {
    icon: '💬',
    title: 'Customer Service',
    subtitle: 'End-to-End CX',
    desc: 'Omnichannel customer support powered by human empathy and AI efficiency, across voice, chat, email, and social.',
    href: '/services#cx',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: '🛡️',
    title: 'Trust & Safety',
    subtitle: 'Content Moderation',
    desc: 'Protect your brand and users with industry-leading trust and safety operations at global scale.',
    href: '/services#trust',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    subtitle: 'Consulting',
    desc: "Turn data into decisive action with TP's analytics and business transformation consulting services.",
    href: '/services#analytics',
    color: 'from-violet-500 to-purple-600',
  },
  {
    icon: '🏥',
    title: 'Healthcare Support',
    subtitle: 'Specialized',
    desc: 'Compliant, compassionate healthcare customer operations for providers, payers, and life sciences.',
    href: '/services#health',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: '🌐',
    title: 'Multilingual Hubs',
    subtitle: 'Delivery Model',
    desc: 'Global delivery from strategic locations offering 265+ languages and local cultural expertise.',
    href: '/services#multilingual',
    color: 'from-orange-500 to-amber-500',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Services() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-tp-red text-sm font-semibold uppercase tracking-widest">Our Services</span>
          <h2 className="text-4xl lg:text-5xl font-black text-tp-dark mt-3 mb-4">
            Everything your CX needs
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From AI automation to human-powered support — TP delivers end-to-end
            solutions across every industry and channel.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((svc) => (
            <motion.div key={svc.title} variants={cardVariants}>
              <Link
                to={svc.href}
                className="group block h-full bg-tp-light rounded-2xl p-6 border border-gray-100 hover:border-tp-red/30 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.color} flex items-center justify-center text-xl mb-5 group-hover:scale-110 transition-transform`}>
                  {svc.icon}
                </div>
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{svc.subtitle}</div>
                <h3 className="text-lg font-bold text-tp-dark mb-2 group-hover:text-tp-red transition-colors">{svc.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{svc.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-tp-red text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 border-2 border-tp-red text-tp-red px-8 py-3 rounded-full font-semibold text-sm hover:bg-tp-red hover:text-white transition-all"
          >
            View All Services
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
