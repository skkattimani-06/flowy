import React from 'react'
import { stats } from '../data/content'
import useReveal from '../hooks/useReveal'

export default function WhyUs() {
  const ref = useReveal()

  return (
    <section id="about" ref={ref} className="py-20 md:py-28 bg-sun-400 overflow-hidden relative">
      {/* Decorative dash marks — inspired by ref image */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({length: 18}).map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/20 rounded-full"
            style={{
              width: `${Math.random() * 30 + 8}px`,
              height: '3px',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 50}%`,
              transform: `rotate(${Math.random() * 40 - 20}deg)`,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — image */}
          <div className="relative flex justify-center reveal">
            <div className="relative w-72 sm:w-80">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&q=80"
                alt="Confident professional"
                className="w-full rounded-3xl shadow-2xl border-4 border-white"
              />
              {/* Arch deco */}
              <div className="absolute -top-5 -right-5 w-20 h-20 border-4 border-ink rounded-t-full border-b-0" />
              <div className="absolute -bottom-3 -left-3 w-12 h-12 bg-ink rounded-xl flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
            </div>
          </div>

          {/* Right — content */}
          <div>
            <span className="section-tag bg-ink text-sun-300 reveal">Why us?</span>

            <div className="space-y-8 mt-4">
              {stats.map((s, i) => (
                <div key={s.label} className={`reveal reveal-delay-${i + 1} flex gap-5 items-start`}>
                  <div className="flex-shrink-0">
                    <span className="font-display text-4xl md:text-5xl font-extrabold text-ink leading-none">{s.value}</span>
                  </div>
                  <div className="border-l-2 border-ink/20 pl-5">
                    <h4 className="font-display font-bold text-lg text-ink mb-1">{s.label}</h4>
                    <p className="font-body text-sm text-ink/70 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 reveal reveal-delay-4">
              <a href="#contact" className="btn-primary shadow-lg">
                Work with us →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
