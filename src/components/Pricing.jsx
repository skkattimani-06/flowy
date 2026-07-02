import React, { useState } from 'react'
import { plans } from '../data/content'
import useReveal from '../hooks/useReveal'

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  const ref = useReveal()

  return (
    <section id="pricing" ref={ref} className="py-20 md:py-28 bg-off-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <span className="section-tag reveal">Pricing</span>
          <h2 className="section-title reveal reveal-delay-1">Simple, transparent pricing</h2>
          <p className="font-body text-ink-light mt-4 reveal reveal-delay-2">
            No hidden fees. No surprises. Just great work at a fair price.
          </p>
          <div className="inline-flex items-center gap-3 mt-6 bg-warm-gray rounded-full p-1 reveal reveal-delay-3">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-1.5 rounded-full font-body text-sm font-medium transition-all duration-200 ${!annual ? 'bg-white text-ink shadow-sm' : 'text-ink-light'}`}
            >
              Per project
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-1.5 rounded-full font-body text-sm font-medium transition-all duration-200 ${annual ? 'bg-white text-ink shadow-sm' : 'text-ink-light'}`}
            >
              Retainer <span className="text-teal-deep font-semibold ml-1">−20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`reveal reveal-delay-${i + 1} relative rounded-2xl p-8 transition-all duration-300 ${
                plan.highlight
                  ? 'bg-ink text-white shadow-2xl scale-[1.02] border-2 border-sun-400'
                  : 'bg-white border-2 border-warm-gray hover:border-sun-300 hover:shadow-card-hover'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-sun-400 text-ink font-display font-bold text-xs px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <p className={`font-display font-semibold text-sm mb-2 ${plan.highlight ? 'text-sun-300' : 'text-teal-deep'}`}>{plan.name}</p>
              <div className="flex items-baseline gap-1 mb-2">
                <span className={`font-display font-extrabold text-4xl ${plan.highlight ? 'text-white' : 'text-ink'}`}>{plan.price}</span>
                {plan.period && <span className={`font-body text-sm ${plan.highlight ? 'text-white/60' : 'text-ink-light'}`}>{plan.period}</span>}
              </div>
              <p className={`font-body text-sm mb-6 leading-relaxed ${plan.highlight ? 'text-white/70' : 'text-ink-light'}`}>{plan.desc}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map(f => (
                  <li key={f} className={`flex items-start gap-2.5 font-body text-sm ${plan.highlight ? 'text-white/90' : 'text-ink-light'}`}>
                    <span className={`mt-0.5 flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center ${plan.highlight ? 'bg-sun-400' : 'bg-teal-soft'}`}>
                      <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke={plan.highlight ? '#1A1A2E' : 'white'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center py-3 rounded-full font-display font-bold text-sm transition-all duration-200 active:scale-95 ${
                  plan.highlight
                    ? 'bg-sun-400 text-ink hover:bg-sun-500 shadow-yellow'
                    : 'bg-ink text-white hover:bg-ink-light'
                }`}
              >
                {plan.name === 'Scale' ? 'Get a quote →' : 'Get started →'}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
