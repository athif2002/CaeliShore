import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const events = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <path d="M24 8c-4 0-8 3-8 8s4 8 8 8 8-3 8-8-4-8-8-8z" strokeLinecap="round"/>
        <path d="M8 40c0-8 7-14 16-14s16 6 16 14" strokeLinecap="round"/>
        <path d="M32 20l3 3 6-6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Weddings & Receptions',
    description: 'Exchange vows under open skies with the river as your witness. From intimate ceremonies to grand receptions, Caeli Shore turns your wedding day into a timeless memory.',
    tags: ['Ceremonies', 'Receptions', 'Mehendi Events'],
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <rect x="8" y="16" width="32" height="22" rx="2" strokeLinecap="round"/>
        <path d="M16 16V12a8 8 0 0116 0v4" strokeLinecap="round"/>
        <path d="M24 26v4M20 30h8" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Corporate Retreats',
    description: 'Step away from boardrooms and into nature. Our riverside grounds offer the perfect backdrop for team offsite meetings, leadership retreats, and corporate celebrations.',
    tags: ['Team Offsites', 'Launches', 'Conferences'],
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <circle cx="24" cy="24" r="16" strokeLinecap="round"/>
        <path d="M16 28s2-4 8-4 8 4 8 4" strokeLinecap="round"/>
        <circle cx="18" cy="20" r="2" fill="currentColor" stroke="none"/>
        <circle cx="30" cy="20" r="2" fill="currentColor" stroke="none"/>
      </svg>
    ),
    title: 'Social Celebrations',
    description: 'Birthdays, anniversaries, family reunions — every milestone deserves a setting as extraordinary as the occasion. Celebrate surrounded by palms, sunsets, and the river.',
    tags: ['Birthdays', 'Anniversaries', 'Family Gatherings'],
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-10 h-10">
        <path d="M24 8v6M34 12l-4 4M38 24h-6M34 36l-4-4M24 38v-6M14 36l4-4M10 24h6M14 12l4 4" strokeLinecap="round"/>
        <circle cx="24" cy="24" r="6" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Private Gatherings',
    description: 'An exclusive sunset evening for two, a curated dinner for twenty, or a private pool-side gathering — Caeli Shore offers bespoke experiences crafted around you.',
    tags: ['Sunset Evenings', 'Private Dinners', 'Intimate Events'],
  },
]

function EventCard({ event, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="group relative p-8 border border-ivory/10 hover:border-amber/50 bg-green-mid/20 hover:bg-green-mid/40 transition-all duration-400 rounded-sm cursor-default"
    >
      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-sm"
        style={{ background: 'radial-gradient(ellipse at top left, rgba(201,122,58,0.08), transparent 70%)' }} />

      <div className="relative">
        {/* Icon */}
        <div className="text-amber/70 group-hover:text-amber transition-colors duration-300 mb-6">
          {event.icon}
        </div>

        {/* Title */}
        <h3 className="font-display font-light text-ivory text-2xl leading-tight mb-3 group-hover:text-amber-light transition-colors duration-300">
          {event.title}
        </h3>

        {/* Description */}
        <p className="font-body font-light text-ivory/55 text-sm leading-relaxed">
          {event.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-6">
          {event.tags.map(tag => (
            <span
              key={tag}
              className="font-body text-[9px] tracking-[0.2em] uppercase text-amber/60 group-hover:text-amber/80 transition-colors duration-300 px-2.5 py-1 border border-amber/20 group-hover:border-amber/40"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Events() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="events" className="bg-green-deep py-24 md:py-36 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #C97A3A, transparent 70%)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-8"
        style={{ background: 'radial-gradient(circle, #4A6B7A, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-16">

        {/* Header */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="font-body text-xs font-medium tracking-[0.35em] text-amber uppercase mb-4"
          >
            Every Occasion
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-light text-ivory leading-[1.05]"
            style={{ fontSize: 'clamp(36px, 4.5vw, 62px)' }}
          >
            Crafted for Every<br />
            <em className="italic text-amber-light">Kind of Gathering</em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-body font-light text-ivory/50 text-sm max-w-md mx-auto mt-5"
          >
            From the grandest celebrations to the most intimate evenings — the river holds them all.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-5">
          {events.map((event, i) => (
            <EventCard key={event.title} event={event} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center mt-14"
        >
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="font-body text-sm font-medium tracking-widest uppercase px-10 py-4 border border-amber text-amber hover:bg-amber hover:text-charcoal transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber active:scale-[0.98]"
          >
            Plan Your Event
          </button>
        </motion.div>
      </div>
    </section>
  )
}
