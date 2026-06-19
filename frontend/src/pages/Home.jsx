import Hero from '../components/Hero'
import Services from '../components/Services'
import Stats from '../components/Stats'
import Industries from '../components/Industries'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Stats />
      <Industries />

      {/* CTA Banner */}
      <section className="py-24 bg-tp-red relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`, backgroundSize: '32px 32px' }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-5">
              Ready to transform your CX?
            </h2>
            <p className="text-red-100 text-lg mb-8 max-w-xl mx-auto">
              Join 1,000+ world-leading brands who trust TP to deliver exceptional
              customer experiences at global scale.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-tp-red px-8 py-3.5 rounded-full font-bold text-sm hover:bg-red-50 transition-colors"
              >
                Talk to an Expert
              </Link>
              <Link
                to="/services"
                className="border-2 border-white/40 text-white px-8 py-3.5 rounded-full font-bold text-sm hover:bg-white/10 transition-colors"
              >
                Explore Solutions
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}
