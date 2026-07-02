import React from 'react'

const ArrowCircle = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <circle cx="11" cy="11" r="10.5" stroke="currentColor" strokeWidth="1.5"/>
    <path d="M8 11h6M11 8l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-16 bg-off-white">
      {/* Decorative blobs */}
      <div className="absolute top-24 right-0 w-96 h-96 bg-sun-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-teal-soft/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
        {/* Text */}
        <div style={{animationDelay:'0s'}} className="animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-sun-300/40 text-ink text-sm font-body font-medium px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-teal-deep rounded-full animate-pulse" />
            We're currently taking new clients
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-ink leading-[1.05] tracking-tight mb-6">
            Grow Your<br />
            Business<br />
            <span className="relative inline-block">
              With Us
              <span className="ml-3 inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-ink text-ink hover:bg-ink hover:text-white transition-all duration-200 cursor-pointer align-middle">
                <ArrowCircle />
              </span>
            </span>
          </h1>

          <p className="font-body text-ink-light text-base md:text-lg leading-relaxed max-w-sm mb-8">
            An agency built for businesses and organizations that want to move fast, look sharp, and win online.
          </p>

          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="btn-yellow shadow-yellow">
              Get Started
              <span className="animate-bounce-x">→</span>
            </a>
            <a href="#projects" className="btn-outline">
              See Our Work
            </a>
          </div>

          {/* Trust row */}
          <div className="flex items-center gap-4 mt-10">
            <div className="flex -space-x-3">
              {[
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&q=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&q=80',
                'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=40&q=80',
              ].map((src, i) => (
                <img key={i} src={src} alt="" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
              ))}
            </div>
            <div>
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(s => (
                  <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="#F5C400"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ))}
              </div>
              <p className="font-body text-xs text-ink-light mt-0.5">Trusted by <strong className="text-ink">86+ clients</strong></p>
            </div>
          </div>
        </div>

        {/* Hero visual */}
        <div className="relative flex justify-center lg:justify-end" style={{animationDelay:'0.2s'}}>
          {/* Main image card */}
          <div className="relative animate-float">
            <div className="w-64 h-72 sm:w-72 sm:h-80 md:w-80 md:h-96 rounded-3xl overflow-hidden shadow-card-hover border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80"
                alt="Team at work"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Arch accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-t-full border-4 border-sun-400 border-b-0 opacity-80" />

            {/* Floating badge — projects */}
            <div className="absolute -left-10 sm:-left-14 top-8 bg-white rounded-2xl shadow-card p-3 flex items-center gap-2.5 animate-float-slow">
              <div className="w-8 h-8 bg-teal-soft rounded-xl flex items-center justify-center text-white text-sm">✦</div>
              <div>
                <p className="font-display font-bold text-sm text-ink leading-none">32+</p>
                <p className="font-body text-xs text-ink-light">Projects Done</p>
              </div>
            </div>

            {/* Floating badge — rating */}
            <div className="absolute -right-4 sm:-right-10 bottom-10 bg-sun-300 rounded-2xl shadow-yellow p-3 flex items-center gap-2.5">
              <div className="w-8 h-8 bg-ink rounded-xl flex items-center justify-center text-white text-sm">★</div>
              <div>
                <p className="font-display font-bold text-sm text-ink leading-none">5.0 Rating</p>
                <p className="font-body text-xs text-ink-light">86 reviews</p>
              </div>
            </div>

            {/* Second photo — offset */}
            <div className="absolute -bottom-6 -left-8 sm:-left-16 w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-white shadow-card rotate-3">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&q=80"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Decorative arrows */}
          <div className="absolute bottom-4 right-0 flex flex-col gap-2 opacity-40">
            {[1,2,3].map(i => (
              <div key={i} className="w-5 h-0.5 bg-ink-light rounded" style={{width: `${i * 14}px`}} />
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5">
        <span className="font-body text-xs text-ink-light tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-ink-light/40 to-transparent" />
      </div>
    </section>
  )
}
