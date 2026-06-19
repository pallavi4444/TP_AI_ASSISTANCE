import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="pt-16">
      <section className="bg-tp-dark py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="text-tp-red text-sm font-semibold uppercase tracking-widest">Contact</span>
            <h1 className="text-5xl font-black text-white mt-3 mb-5">Let's talk</h1>
            <p className="text-gray-400 text-lg">
              Ready to elevate your customer experience? Our experts are here to help.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="text-2xl font-black text-tp-dark mb-6">Send us a message</h2>
            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                <div className="text-4xl mb-3">✅</div>
                <h3 className="font-bold text-emerald-700 text-lg mb-1">Message Sent!</h3>
                <p className="text-emerald-600 text-sm">A TP expert will reach out to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { key: 'name', label: 'Full Name', type: 'text', placeholder: 'Jane Smith' },
                  { key: 'email', label: 'Work Email', type: 'email', placeholder: 'jane@company.com' },
                  { key: 'company', label: 'Company', type: 'text', placeholder: 'Your Company' },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-semibold text-tp-dark mb-1.5">{field.label}</label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.key]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      required
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-tp-text placeholder-gray-400 focus:outline-none focus:border-tp-red/50 focus:ring-2 focus:ring-tp-red/10 transition-all"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-semibold text-tp-dark mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your CX challenges..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-tp-text placeholder-gray-400 focus:outline-none focus:border-tp-red/50 focus:ring-2 focus:ring-tp-red/10 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-tp-red text-white py-3.5 rounded-xl font-bold text-sm hover:bg-red-700 transition-colors"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="space-y-6">
            <h2 className="text-2xl font-black text-tp-dark">Get in touch</h2>
            {[
              { icon: '🌐', title: 'Global HQ', detail: '69, rue de la Victoire, 75009 Paris, France' },
              { icon: '📧', title: 'Email', detail: 'contact@teleperformance.com' },
              { icon: '📞', title: 'Phone', detail: '+33 1 53 32 66 66' },
              { icon: '💼', title: 'Investor Relations', detail: 'investor.relations@teleperformance.com' },
            ].map((info) => (
              <div key={info.title} className="flex items-start gap-4 p-4 bg-tp-gray rounded-2xl">
                <span className="text-2xl">{info.icon}</span>
                <div>
                  <div className="font-semibold text-tp-dark text-sm">{info.title}</div>
                  <div className="text-gray-500 text-sm mt-0.5">{info.detail}</div>
                </div>
              </div>
            ))}
            <div className="bg-tp-dark rounded-2xl p-6">
              <p className="text-white font-semibold mb-1">💬 Try the AI Assistant</p>
              <p className="text-gray-400 text-sm">Click the chat button in the bottom-right corner for instant answers about TP's services, careers, and more.</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
