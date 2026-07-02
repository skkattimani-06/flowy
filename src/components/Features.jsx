import React from 'react'
import { features } from '../data/content'
import useReveal from '../hooks/useReveal'

export default function Features() {
  const ref = useReveal()

  return (
    <section id="services" ref={ref} className="py-20 md:py-28 bg-off-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="section-tag reveal">What we do</span>
          <h2 className="section-title reveal reveal-delay-1">
            Save time managing your<br className="hidden sm:block" /> business with our services
          </h2>
          <p className="font-body text-ink-light mt-4 leading-relaxed reveal reveal-delay-2">
            We handle design, development, and growth — so you can focus on what matters most: your customers and your vision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`reveal reveal-delay-${i + 1} group relative rounded-2xl p-8 border-2 border-transparent hover:border-sun-300 transition-all duration-300 cursor-default overflow-hidden ${f.color}`}
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-card mb-5 group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>

              <h3 className="font-display font-bold text-xl text-ink mb-3">{f.title}</h3>
              <p className="font-body text-sm text-ink-light leading-relaxed">{f.desc}</p>

              {/* Hover arrow */}
              <div className="mt-5 flex items-center gap-2 font-display font-semibold text-sm text-ink opacity-0 group-hover:opacity-100 transition-all duration-200 translate-x-0 group-hover:translate-x-1">
                Learn more <span>→</span>
              </div>

              {/* Corner decoration */}
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-white/20 rounded-full" />
              <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-white/10 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
