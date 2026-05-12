import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { TextRotate } from '@/components/ui/text-rotate'

const heroImg = '/images/WhatsApp Image 2025-12-19 at 20.08.40 (1).jpeg'

const rotatingPhrases = [
  'Meets the Sky',
  'Tells a Story',
  'Sets the Stage',
  'Comes Alive',
  'Holds Your Dream',
]

export default function Hero() {
  const ref = useRef(null)
  const [offsetY, setOffsetY] = useState(0)

  useEffect(() => {
    const onScroll = () => setOffsetY(window.scrollY)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section ref={ref} className="relative w-full h-screen overflow-hidden">
      {/* Parallax background image */}
      <div
        className="absolute inset-0"
        style={{ transform: `translateY(${offsetY * 0.3}px) scale(1.1)` }}
      >
        <img
          src={heroImg}
          alt="Caeli Shore riverside at golden hour"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/40 via-transparent to-transparent" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-20 md:pb-28 px-6 md:px-16 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xs font-medium tracking-[0.35em] text-amber uppercase mb-6"
          >
            A Riverside Event Space · Kerala
          </motion.p>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-light text-ivory leading-[0.95] tracking-tighter"
            style={{ fontSize: 'clamp(52px, 7.5vw, 100px)' }}
          >
            Where the River
            <br />
            <span className="block overflow-hidden leading-none">
              <TextRotate
                texts={rotatingPhrases}
                mainClassName="italic font-light text-amber-light"
                elementLevelClassName="italic font-light"
                staggerDuration={0.025}
                staggerFrom="last"
                rotationInterval={3200}
                transition={{ type: 'spring', damping: 28, stiffness: 350 }}
              />
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-body font-light text-ivory/70 text-base md:text-lg leading-relaxed max-w-xl mt-6"
          >
            A riverside canvas for every occasion — where golden sunsets and
            the gentle sound of water set the stage for unforgettable moments.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <button
              onClick={() => scrollTo('#spaces')}
              className="font-body text-sm font-medium tracking-widest uppercase px-8 py-4 bg-amber text-charcoal hover:bg-amber-light transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-light active:scale-[0.98]"
            >
              Explore the Space
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="font-body text-sm font-medium tracking-widest uppercase px-8 py-4 border border-ivory/50 text-ivory hover:border-ivory hover:bg-ivory/10 transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ivory active:scale-[0.98]"
            >
              Book an Event
            </button>
          </motion.div>
        </div>

        {/* Scroll chevron */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-2"
        >
          <span className="font-body text-[9px] tracking-[0.3em] text-ivory/40 uppercase rotate-90 mb-2">Scroll</span>
          <svg
            className="w-5 h-5 text-ivory/50 animate-[chevronBounce_2s_ease-in-out_infinite]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
