import React, { useState } from 'react'
import useReveal from '../hooks/useReveal'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const ref = useReveal()

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3500)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" ref={ref} className="py-20 md:py-28 bg-off-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <span className="section-tag reveal">Get in touch</span>
            <h2 className="section-title reveal reveal-delay-1">
              Ready to start<br />your project?
            </h2>
            <p className="font-body text-ink-light mt-4 mb-8 leading-relaxed reveal reveal-delay-2">
              Tell us about your goals, your timeline, and your budget. We'll come back to you within 24 hours with a plan.
            </p>

            <div className="space-y-4 reveal reveal-delay-3">
              {[
                { icon: '📧', label: 'Email', val: 'hello@flowy.studio' },
                { icon: '📍', label: 'Location', val: 'Remote-first · Worldwide' },
                { icon: '🕐', label: 'Response time', val: 'Within 24 hours' },
              ].map(c => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-sun-300/50 rounded-xl flex items-center justify-center text-lg">{c.icon}</div>
                  <div>
                    <p className="font-body text-xs text-ink-light">{c.label}</p>
                    <p className="font-display font-semibold text-sm text-ink">{c.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-3xl p-7 sm:p-10 shadow-card reveal reveal-delay-2 border-2 border-warm-gray">
            {sent ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-teal-soft/30 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✅</div>
                <h3 className="font-display font-bold text-xl text-ink mb-2">Message sent!</h3>
                <p className="font-body text-ink-light text-sm">We'll be in touch within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className="font-body text-xs font-medium text-ink-light uppercase tracking-wider block mb-1.5">Your Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handle}
                    required
                    placeholder="Jane Smith"
                    className="w-full bg-warm-gray border-2 border-transparent text-ink placeholder-ink-light/50 px-4 py-3 rounded-xl text-sm font-body focus:outline-none focus:border-sun-400 transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="font-body text-xs font-medium text-ink-light uppercase tracking-wider block mb-1.5">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handle}
                    required
                    placeholder="jane@company.com"
                    className="w-full bg-warm-gray border-2 border-transparent text-ink placeholder-ink-light/50 px-4 py-3 rounded-xl text-sm font-body focus:outline-none focus:border-sun-400 transition-colors duration-200"
                  />
                </div>
                <div>
                  <label className="font-body text-xs font-medium text-ink-light uppercase tracking-wider block mb-1.5">Tell us about your project</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handle}
                    required
                    rows={4}
                    placeholder="We're looking to redesign our platform and need..."
                    className="w-full bg-warm-gray border-2 border-transparent text-ink placeholder-ink-light/50 px-4 py-3 rounded-xl text-sm font-body focus:outline-none focus:border-sun-400 transition-colors duration-200 resize-none"
                  />
                </div>
                <button type="submit" className="w-full btn-yellow justify-center py-3.5 shadow-yellow text-base">
                  Get a quote →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
