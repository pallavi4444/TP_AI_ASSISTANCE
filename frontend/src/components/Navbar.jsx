import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  {
    label: 'Why TP?',
    href: '/about',
    dropdown: [
      { label: 'About TP', href: '/about' },
      { label: 'Leadership', href: '/about#leadership' },
      { label: 'Awards & Recognition', href: '/about#awards' },
      { label: 'Newsroom', href: '/about#news' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    dropdown: [
      { label: 'AI Solutions', href: '/services#ai' },
      { label: 'Customer Service', href: '/services#cx' },
      { label: 'Trust & Safety', href: '/services#trust' },
      { label: 'Back-Office Support', href: '/services#backoffice' },
      { label: 'Advanced Analytics', href: '/services#analytics' },
    ],
  },
  {
    label: 'Industries',
    href: '/services#industries',
    dropdown: [
      { label: 'Technology', href: '/services#tech' },
      { label: 'Healthcare', href: '/services#health' },
      { label: 'Banking & Finance', href: '/services#finance' },
      { label: 'Retail & E-commerce', href: '/services#retail' },
      { label: 'Gaming', href: '/services#gaming' },
    ],
  },
  { label: 'Careers', href: '/careers', dropdown: [] },
  { label: 'Contact', href: '/contact', dropdown: [] },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOpenMenu(null)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center">
              <span className="text-tp-dark font-black text-2xl tracking-tight">tp</span>
              <span className="w-2 h-2 rounded-full bg-tp-red ml-0.5 mb-3"></span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.dropdown.length && setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  to={item.href}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center gap-1 ${
                    location.pathname === item.href
                      ? 'text-tp-red'
                      : 'text-tp-text hover:text-tp-red'
                  }`}
                >
                  {item.label}
                  {item.dropdown.length > 0 && (
                    <svg className="w-3 h-3 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </Link>
                <AnimatePresence>
                  {openMenu === item.label && item.dropdown.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50"
                    >
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.href}
                          className="block px-4 py-2.5 text-sm text-tp-text hover:text-tp-red hover:bg-tp-gray transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className="bg-tp-red text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-red-700 transition-colors"
            >
              Get in touch
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 rounded-md text-tp-text"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <Link
                    to={item.href}
                    className="block px-3 py-2.5 text-sm font-medium text-tp-text hover:text-tp-red rounded-md hover:bg-tp-gray transition-colors"
                  >
                    {item.label}
                  </Link>
                  {item.dropdown.map((sub) => (
                    <Link
                      key={sub.label}
                      to={sub.href}
                      className="block pl-6 pr-3 py-2 text-sm text-gray-500 hover:text-tp-red transition-colors"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              ))}
              <Link
                to="/contact"
                className="block mt-3 bg-tp-red text-white px-4 py-2.5 rounded-full text-sm font-semibold text-center"
              >
                Get in touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
