import React, { useState, useEffect } from 'react'
import { navLinks } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-off-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-ink rounded-lg flex items-center justify-center group-hover:bg-teal-deep transition-colors duration-200">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h5v5H2zM9 7h5v5H9z" fill="#FFD700"/>
                <path d="M2 10h3v3H2zM11 2h3v3h-3z" fill="white" opacity="0.6"/>
              </svg>
            </div>
            <span className="font-display font-bold text-xl text-ink tracking-tight">Flowy</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`font-body text-sm px-4 py-2 rounded-full transition-all duration-200 ${
                  i === 0
                    ? 'bg-ink text-white font-medium'
                    : 'text-ink-light hover:text-ink hover:bg-warm-gray'
                }`}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <a href="#contact" className="btn-yellow text-sm shadow-yellow-sm">
              Contact Us
              <span className="animate-bounce-x">→</span>
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-warm-gray transition-colors duration-200"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-ink rounded transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-ink rounded transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-ink rounded transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 bg-off-white border-t border-warm-gray ${open ? 'max-h-80' : 'max-h-0'}`}>
        <nav className="max-w-6xl mx-auto px-5 py-4 flex flex-col gap-1">
          {navLinks.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="font-body text-base py-3 px-4 rounded-xl text-ink-light hover:text-ink hover:bg-warm-gray transition-colors duration-200"
            >
              {link}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-yellow mt-2 justify-center">
            Contact Us →
          </a>
        </nav>
      </div>
    </header>
  )
}
