import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
const sunsetImg = '/images/WhatsApp Image 2025-12-19 at 20.08.39 (3).jpeg'

const stats = [
  { value: '3',     unit: 'Acres',   label: 'of Open Grounds'      },
  { value: '360°',  unit: '',        label: 'Riverside Views'       },
  { value: '500+',  unit: 'Guests',  label: 'Capacity'             },
]

function FadeUp({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative bg-ivory py-24 md:py-36 overflow-hidden">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 60px, #1B3A2A 60px, #1B3A2A 61px),
                            repeating-linear-gradient(90deg, transparent, transparent 60px, #1B3A2A 60px, #1B3A2A 61px)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">

          {/* Text column */}
          <div>
            <FadeUp delay={0}>
              <p className="font-body text-xs font-medium tracking-[0.35em] text-amber uppercase mb-5">
                Our Story
              </p>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2 className="font-display font-light text-charcoal leading-[1.05] text-balance"
                style={{ fontSize: 'clamp(40px, 5vw, 68px)' }}>
                A Living Canvas<br />
                <em className="italic text-green-deep">by the River</em>
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="mt-8 space-y-5 font-body font-light text-charcoal/70 text-base leading-relaxed">
                <p>
                  Nestled along the tranquil banks of the river, Caeli Shore is more than
                  an event venue — it is a living, breathing landscape that transforms
                  every occasion into a memory etched in golden light.
                </p>
                <p>
                  Three acres of lush lawns, towering coconut palms, and the timeless
                  rhythm of the river create a setting unlike any other. Whether you
                  envision an intimate gathering at dusk or a grand celebration under
                  open skies, this space holds it beautifully.
                </p>
                <p>
                  From our signature tiled stage platform — where a lone banyan tree
                  stands sentinel beside the water — to the winding stone pathways and
                  heritage architecture, every corner of Caeli Shore tells a story.
                </p>
              </div>
            </FadeUp>

            {/* Stats */}
            <FadeUp delay={0.35}>
              <div className="flex gap-8 mt-12 pt-10 border-t border-charcoal/10">
                {stats.map(({ value, unit, label }) => (
                  <div key={label} className="flex flex-col">
                    <span className="font-display text-4xl font-light text-green-deep leading-none">
                      {value}
                      {unit && <span className="text-xl ml-0.5">{unit}</span>}
                    </span>
                    <span className="font-body text-xs font-medium tracking-wider text-charcoal/50 uppercase mt-1.5">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </FadeUp>
          </div>

          {/* Image column */}
          <FadeUp delay={0.15}>
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -top-4 -right-4 w-full h-full border border-amber/30 rounded-sm" />

              <div className="relative overflow-hidden rounded-sm shadow-[0_20px_60px_rgba(27,58,42,0.25)]">
                <img
                  src={sunsetImg}
                  alt="Caeli Shore at sunset — river view through palm trees"
                  className="w-full h-[500px] md:h-[620px] object-cover object-center hover:scale-105 transition-transform duration-700"
                />
                {/* Color treatment */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-green-deep/40" />
                <div className="absolute inset-0 mix-blend-multiply opacity-20"
                  style={{ background: 'radial-gradient(circle at 30% 70%, #C97A3A, transparent 60%)' }} />
              </div>

              {/* Float tag */}
              <div className="absolute -bottom-5 -left-5 bg-charcoal px-5 py-3 shadow-lg">
                <p className="font-body text-[10px] tracking-[0.3em] text-amber uppercase">Riverside · Kerala</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
