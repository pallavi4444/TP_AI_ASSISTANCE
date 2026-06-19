import { Link } from 'react-router-dom'

const footerLinks = {
  'Why TP?': [
    { label: 'About TP', href: '/about' },
    { label: 'Leadership', href: '/about#leadership' },
    { label: 'Awards', href: '/about#awards' },
    { label: 'Newsroom', href: '/about#news' },
  ],
  'Services': [
    { label: 'AI Solutions', href: '/services#ai' },
    { label: 'Customer Service', href: '/services#cx' },
    { label: 'Trust & Safety', href: '/services#trust' },
    { label: 'Analytics', href: '/services#analytics' },
  ],
  'Careers': [
    { label: 'Job Opportunities', href: '/careers' },
    { label: 'Work from Home', href: '/careers#remote' },
    { label: 'Our Values', href: '/careers#values' },
    { label: 'For Fun Festival', href: '/careers#festival' },
  ],
  'Company': [
    { label: 'Investors', href: '/about#investors' },
    { label: 'Sustainability', href: '/about#sustainability' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Privacy Policy', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-tp-dark text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center mb-4">
              <span className="text-white font-black text-2xl tracking-tight">tp</span>
              <span className="w-2 h-2 rounded-full bg-tp-red ml-0.5 mb-3" />
            </div>
            <p className="text-sm leading-relaxed text-gray-500">
              Global leader in digital business services, combining AI with human empathy
              for the world's leading brands.
            </p>
            <div className="flex gap-3 mt-6">
              {['LinkedIn', 'Twitter', 'YouTube'].map((s) => (
                <a key={s} href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-tp-red/50 hover:bg-tp-red/10 transition-colors text-xs font-bold text-gray-400 hover:text-white">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="text-white font-semibold text-sm mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-sm text-gray-500 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} Teleperformance SE. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-gray-600">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
