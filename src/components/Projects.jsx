import React from 'react'
import { projects } from '../data/content'
import useReveal from '../hooks/useReveal'

export default function Projects() {
  const ref = useReveal()

  return (
    <section id="projects" ref={ref} className="py-20 md:py-28 bg-off-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <div>
            <span className="section-tag reveal">Portfolio</span>
            <h2 className="section-title reveal reveal-delay-1">See Our Projects</h2>
            <p className="font-body text-ink-light mt-3 max-w-sm reveal reveal-delay-2">
              Every brand is unique. Here's a look at how we solve real problems for real businesses.
            </p>
          </div>
          <a href="#" className="reveal reveal-delay-2 btn-outline self-start sm:self-auto text-sm">
            See All Projects →
          </a>
        </div>

        <div className="space-y-6">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`reveal reveal-delay-${i + 1} group flex flex-col sm:flex-row gap-6 bg-white rounded-2xl p-5 sm:p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-0.5`}
            >
              {/* Image */}
              <div className="flex-shrink-0 w-full sm:w-44 md:w-52 h-40 sm:h-auto rounded-xl overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center">
                <span className={`self-start font-body text-xs font-medium px-3 py-1 rounded-full mb-3 text-ink ${p.tagColor}`}>
                  {p.tag}
                </span>
                <h3 className="font-display font-bold text-lg md:text-xl text-ink mb-2 group-hover:text-teal-deep transition-colors duration-200">
                  {p.title}
                </h3>
                <p className="font-body text-sm text-ink-light leading-relaxed mb-4">{p.desc}</p>
                <a
                  href="#"
                  className="self-start inline-flex items-center gap-2 font-display font-semibold text-sm text-ink border-b-2 border-sun-400 pb-0.5 hover:text-teal-deep hover:border-teal-deep transition-colors duration-200 group/link"
                >
                  See Full Project
                  <span className="transition-transform duration-200 group-hover/link:translate-x-1">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
