import React from 'react'
import { logos } from '../data/content'

export default function LogoBar() {
  return (
    <section className="bg-ink py-5 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between gap-6 flex-wrap">
          <span className="font-body text-xs text-white/40 tracking-widest uppercase whitespace-nowrap">Trusted by</span>
          <div className="flex items-center gap-8 sm:gap-12 flex-wrap">
            {logos.map(logo => (
              <span key={logo} className="font-display font-bold text-white/50 hover:text-white/90 transition-colors duration-200 text-sm sm:text-base cursor-default select-none">
                {logo === 'monday' ? (
                  <span className="flex items-center gap-1"><span className="text-sun-400">■</span> monday</span>
                ) : logo === 'PayPal' ? (
                  <span className="text-blue-400">Pay<span className="text-blue-300">Pal</span></span>
                ) : logo === 'shopify' ? (
                  <span className="flex items-center gap-1">🛍 {logo}</span>
                ) : logo === 'slack' ? (
                  <span className="flex items-center gap-1"># {logo}</span>
                ) : (
                  logo
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
