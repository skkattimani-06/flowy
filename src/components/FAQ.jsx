import React, { useState } from 'react'
import { faqs } from '../data/content'
import useReveal from '../hooks/useReveal'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const ref = useReveal()

  return (
    <section id="faq" ref={ref} className="py-20 md:py-28 bg-warm-gray">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="lg:sticky lg:top-28">
            <span className="section-tag reveal">FAQ</span>
            <h2 className="section-title reveal reveal-delay-1">Questions we get all the time</h2>
            <p className="font-body text-ink-light mt-4 leading-relaxed reveal reveal-delay-2">
              Still have something on your mind? Reach out — we respond within one business day.
            </p>
            <a href="#contact" className="btn-yellow mt-6 inline-flex reveal reveal-delay-3">
              Ask us anything →
            </a>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={faq.q}
                className={`reveal reveal-delay-${i % 3 + 1} bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 ${open === i ? 'border-sun-400 shadow-yellow' : 'border-transparent shadow-card'}`}
              >
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-display font-semibold text-sm md:text-base text-ink">{faq.q}</span>
                  <span className={`flex-shrink-0 w-7 h-7 rounded-full border-2 border-ink flex items-center justify-center font-bold text-ink transition-all duration-300 ${open === i ? 'bg-ink text-white rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-40' : 'max-h-0'}`}>
                  <p className="font-body text-sm text-ink-light leading-relaxed px-5 pb-5">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
