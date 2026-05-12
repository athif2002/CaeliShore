import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
const lawnImg   = '/images/WhatsApp Image 2025-12-19 at 20.08.39 (4).jpeg'
const stageImg  = '/images/WhatsApp Image 2025-12-19 at 20.08.39 (5).jpeg'
const gardenImg = '/images/WhatsApp Image 2025-12-19 at 20.08.38 (1).jpeg'

const spaces = [
  {
    id: 'lawn',
    title: 'The Open Lawn',
    description: 'Three acres of manicured green stretching to the riverside — the ultimate blank canvas for celebrations of any scale.',
    area: 'Up to 500 guests',
    img: lawnImg,
    alt: 'Wide open lawn with coconut palms and river beyond',
  },
  {
    id: 'stage',
    title: 'The River Stage',
    description: 'A striking hand-tiled platform beside the water, where a lone tree stands as a living centrepiece for ceremonies.',
    area: 'Intimate to 200 guests',
    img: stageImg,
    alt: 'Tiled stage platform with tree and river views',
  },
  {
    id: 'garden',
    title: 'Garden Promenade',
    description: 'Stone-paved pathways wind past heritage architecture and lush gardens, perfect for cocktail hours and garden parties.',
    area: 'Flexible layout',
    img: gardenImg,
    alt: 'Stone pathway through garden with heritage building',
  },
]

function SpaceCard({ space, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-sm cursor-pointer"
      style={{ aspectRatio: '3/4' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <img
        src={space.img}
        alt={space.alt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
        style={{ transform: hovered ? 'scale(1.07)' : 'scale(1)' }}
      />

      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />

      {/* Hover gradient intensifier */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-green-deep/80 to-transparent transition-opacity duration-500"
        style={{ opacity: hovered ? 1 : 0 }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-7">
        {/* Area badge */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
          transition={{ duration: 0.3 }}
          className="mb-3"
        >
          <span className="inline-block font-body text-[9px] tracking-[0.3em] text-amber uppercase px-3 py-1 border border-amber/50">
            {space.area}
          </span>
        </motion.div>

        <h3 className="font-display font-light text-ivory text-3xl md:text-4xl leading-tight tracking-tight">
          {space.title}
        </h3>

        <motion.p
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 12 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="font-body font-light text-ivory/75 text-sm leading-relaxed mt-3"
        >
          {space.description}
        </motion.p>

        <motion.div
          animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -10 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="flex items-center gap-2 mt-4"
        >
          <span className="font-body text-xs font-medium tracking-widest text-amber uppercase">
            Discover
          </span>
          <svg className="w-4 h-4 text-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function Spaces() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="spaces" className="bg-charcoal py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        {/* Header */}
        <div ref={titleRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-medium tracking-[0.35em] text-amber uppercase mb-4"
            >
              The Grounds
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-light text-ivory leading-[1.05]"
              style={{ fontSize: 'clamp(36px, 4.5vw, 62px)' }}
            >
              Spaces That<br />
              <em className="italic text-amber-light">Breathe</em>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-body font-light text-ivory/50 text-sm leading-relaxed max-w-xs"
          >
            Three distinct spaces — each shaped by the river, the palms, and the Kerala sky.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-5">
          {spaces.map((space, i) => (
            <SpaceCard key={space.id} space={space} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
