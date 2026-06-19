import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-tp-dark overflow-hidden flex items-center">
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-tp-navy via-tp-dark to-transparent opacity-80" />
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-tp-red/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-tp-red/10 border border-tp-red/30 text-tp-red text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-tp-red animate-pulse" />
            Global Leader in Digital Business Services
          </motion.span>

          <h1 className="text-5xl lg:text-7xl font-black text-white leading-[1.05] mb-6">
            Human{' '}
            <span className="text-gradient">empathy</span>
            {' '}meets{' '}
            <span className="text-gradient">AI</span>{' '}power
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
            TP combines advanced AI technology with human empathy to deliver
            simpler, faster, and safer customer experience solutions for the
            world's leading brands — across 170 countries.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/services"
              className="bg-tp-red text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-red-700 transition-all hover:shadow-lg hover:shadow-tp-red/30"
            >
              Explore Services
            </Link>
            <Link
              to="/contact"
              className="border border-white/20 text-white px-7 py-3.5 rounded-full font-semibold text-sm hover:bg-white/10 transition-all"
            >
              Get in Touch
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
            {[
              { value: '170+', label: 'Countries' },
              { value: '500K+', label: 'Employees' },
              { value: '1,000+', label: 'Clients' },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-black text-white">{stat.value}</div>
                <div className="text-gray-400 text-xs font-medium uppercase tracking-wider mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — floating cards */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
          className="hidden lg:block relative h-96"
        >
          {/* Main card */}
          <div className="absolute top-0 right-0 w-72 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-tp-red flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <div className="text-white font-semibold text-sm">TP.ai FAB Suite</div>
                <div className="text-gray-400 text-xs">AI-Powered Solutions</div>
              </div>
            </div>
            <div className="space-y-2">
              {['FAB Connect', 'FAB Assist', 'FAB Growth', 'FAB Collect'].map((s) => (
                <div key={s} className="flex items-center gap-2 text-gray-300 text-xs">
                  <div className="w-1.5 h-1.5 rounded-full bg-tp-red" />
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Floating card 2 */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="absolute bottom-8 left-0 w-60 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5"
          >
            <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">Customer Satisfaction</div>
            <div className="text-3xl font-black text-white">98.7%</div>
            <div className="mt-3 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-[98.7%] bg-gradient-to-r from-tp-red to-rose-400 rounded-full" />
            </div>
          </motion.div>

          {/* Badge */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
            className="absolute top-36 left-8 bg-tp-red text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg shadow-tp-red/40"
          >
            #1 Global CX Partner
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
