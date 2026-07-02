import React from 'react'
import { navLinks } from '../data/content'

const footerLinks = {
  Product: ['Features', 'Pricing', 'Case Studies', 'Changelog'],
  Resources: ['Blog', 'Documentation', 'Guides', 'Support'],
  Company: ['About', 'Careers', 'Press', 'Legal'],
}

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-sun-400 rounded-lg flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 4h5v5H2zM9 7h5v5H9z" fill="#1A1A2E"/>
                </svg>
              </div>
              <span className="font-display font-bold text-xl tracking-tight">Flowy</span>
            </div>
            <p className="font-body text-sm text-white/50 leading-relaxed max-w-xs mb-5">
              We design and build digital products that grow businesses. Remote-first, worldwide reach.
            </p>
            <div className="flex gap-3">
              {['𝕏', 'in', '▶', '◎'].map(icon => (
                <button key={icon} className="w-9 h-9 rounded-lg border border-white/10 text-white/50 hover:border-sun-400 hover:text-sun-400 transition-all duration-200 flex items-center justify-center font-bold text-sm">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="md:col-span-2">
              <h5 className="font-display font-semibold text-sm text-white/80 tracking-wider uppercase mb-4">{group}</h5>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="font-body text-sm text-white/40 hover:text-white transition-colors duration-200">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="md:col-span-2">
            <h5 className="font-display font-semibold text-sm text-white/80 tracking-wider uppercase mb-4">Subscribe</h5>
            <p className="font-body text-xs text-white/40 mb-3 leading-relaxed">Monthly tips on design, growth, and startups.</p>
            <form onSubmit={e => e.preventDefault()} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-white/5 border border-white/10 text-white placeholder-white/30 px-3 py-2.5 rounded-xl text-sm font-body focus:outline-none focus:border-sun-400 transition-colors"
              />
              <button type="submit" className="bg-sun-400 text-ink font-display font-bold text-sm py-2.5 rounded-xl hover:bg-sun-500 transition-colors duration-200">
                Subscribe →
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30">© {new Date().getFullYear()} Flowy Studio. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy', 'Terms', 'Cookies'].map(l => (
              <a key={l} href="#" className="font-body text-xs text-white/30 hover:text-white/60 transition-colors duration-200">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
