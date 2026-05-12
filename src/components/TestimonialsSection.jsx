import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Testimonials } from '@/components/ui/unique-testimonial'

export default function TestimonialsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="testimonials" className="bg-ivory py-24 md:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-charcoal/10 to-transparent" />

      <div className="max-w-3xl mx-auto px-6 md:px-16" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-4"
        >
          <p className="font-body text-xs font-medium tracking-[0.35em] text-amber uppercase mb-4">
            Voices from Caeli Shore
          </p>
          <h2
            className="font-display font-light text-charcoal leading-tight"
            style={{ fontSize: 'clamp(32px, 3.5vw, 50px)' }}
          >
            Stories That Live On
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Testimonials />
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-charcoal/10 to-transparent" />
    </section>
  )
}
