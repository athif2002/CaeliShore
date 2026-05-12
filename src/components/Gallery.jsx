import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
const img1 = '/images/WhatsApp Image 2025-12-19 at 20.08.40 (1).jpeg'
const img2 = '/images/WhatsApp Image 2025-12-19 at 20.08.39 (3).jpeg'
const img3 = '/images/WhatsApp Image 2025-12-19 at 20.08.39 (4).jpeg'
const img4 = '/images/WhatsApp Image 2025-12-19 at 20.08.39 (5).jpeg'
const img5 = '/images/WhatsApp Image 2025-12-19 at 20.08.38 (1).jpeg'

const images = [
  { src: img1, alt: 'Golden hour by the riverside — chairs, tea, and a Marshall speaker',  span: 'row-span-2' },
  { src: img3, alt: 'Wide open lawn stretching to the river with coconut palms',            span: 'row-span-1' },
  { src: img4, alt: 'Tiled stage platform with a lone tree and river beyond',               span: 'row-span-1' },
  { src: img2, alt: 'Red sun setting over the river through silhouetted palm trees',        span: 'row-span-2' },
  { src: img5, alt: 'Stone pathway through the garden with heritage architecture',          span: 'row-span-1' },
]

function GalleryItem({ image, index, onClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden cursor-pointer rounded-sm ${image.span}`}
      style={{ minHeight: image.span === 'row-span-2' ? '400px' : '200px' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(index)}
    >
      <img
        src={image.src}
        alt={image.alt}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
        style={{ transform: hovered ? 'scale(1.07)' : 'scale(1)' }}
      />

      {/* Hover overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-400"
        style={{
          opacity: hovered ? 1 : 0,
          background: 'linear-gradient(to top, rgba(27,58,42,0.7), rgba(201,122,58,0.15) 60%, transparent)',
        }}
      />

      {/* Border on hover */}
      <div
        className="absolute inset-0 transition-opacity duration-300 rounded-sm pointer-events-none"
        style={{
          opacity: hovered ? 1 : 0,
          boxShadow: 'inset 0 0 0 1.5px rgba(201,122,58,0.6)',
        }}
      />

      {/* Zoom icon */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
        style={{ opacity: hovered ? 1 : 0 }}
      >
        <div className="w-10 h-10 border border-ivory/60 flex items-center justify-center">
          <svg className="w-4 h-4 text-ivory" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65zM10 7v6m3-3H7" />
          </svg>
        </div>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' })
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const prev = () => setLightboxIndex((i) => (i - 1 + images.length) % images.length)
  const next = () => setLightboxIndex((i) => (i + 1) % images.length)

  return (
    <section id="gallery" className="bg-ivory py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-16">

        {/* Header */}
        <div ref={titleRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-medium tracking-[0.35em] text-amber uppercase mb-4"
            >
              The Space
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-light text-charcoal leading-[1.05]"
              style={{ fontSize: 'clamp(36px, 4.5vw, 62px)' }}
            >
              Seen Through the<br />
              <em className="italic text-green-deep">Light of Kerala</em>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={titleInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="font-body font-light text-charcoal/50 text-sm max-w-xs"
          >
            Every corner, every hour of the day — the grounds hold a different kind of beauty.
          </motion.p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-[200px_200px_200px_200px] gap-3 md:gap-4"
          style={{ gridAutoRows: '200px' }}>
          {images.map((image, i) => (
            <GalleryItem key={i} image={image} index={i} onClick={setLightboxIndex} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-5xl max-h-[85vh] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].alt}
                className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-2xl"
              />

              {/* Close */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-charcoal-mid border border-ivory/20 flex items-center justify-center text-ivory/70 hover:text-ivory transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Prev / Next */}
              <button
                onClick={prev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-10 h-10 border border-ivory/30 flex items-center justify-center text-ivory/70 hover:text-ivory hover:border-ivory/60 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-10 h-10 border border-ivory/30 flex items-center justify-center text-ivory/70 hover:text-ivory hover:border-ivory/60 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>

              {/* Counter */}
              <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-body text-xs tracking-widest text-ivory/40">
                {lightboxIndex + 1} / {images.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
