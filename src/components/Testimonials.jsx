import React, { useState } from 'react'
import { testimonials } from '../data/content'
import useReveal from '../hooks/useReveal'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const ref = useReveal()

  return (
    <section id="testimonials" ref={ref} className="py-20 md:py-28 bg-teal-soft/20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="section-tag reveal">Social proof</span>
          <h2 className="section-title reveal reveal-delay-1">What our clients say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              onClick={() => setActive(i)}
              className={`reveal reveal-delay-${i + 1} card cursor-pointer border-2 transition-all duration-300 ${active === i ? 'border-sun-400 shadow-yellow' : 'border-transparent'}`}
            >
              <div className="flex gap-0.5 mb-4">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#F5C400">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                ))}
              </div>
              <p className="font-body text-sm text-ink-light leading-relaxed mb-5 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3 border-t border-warm-gray pt-4">
                <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-sun-300" />
                <div>
                  <p className="font-display font-bold text-sm text-ink">{t.name}</p>
                  <p className="font-body text-xs text-ink-light">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${active === i ? 'w-6 h-2.5 bg-ink' : 'w-2.5 h-2.5 bg-ink/20 hover:bg-ink/40'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
