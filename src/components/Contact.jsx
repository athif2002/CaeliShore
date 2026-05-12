import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { LocationMap } from '@/components/ui/expand-map'

const eventTypes = [
  'Wedding & Reception',
  'Corporate Retreat',
  'Birthday Celebration',
  'Anniversary',
  'Family Gathering',
  'Private Dinner',
  'Other',
]

const inputClass = `
  w-full font-body text-sm font-light text-charcoal bg-transparent
  border-b border-charcoal/25 focus:border-green-deep
  py-3 px-0 outline-none transition-colors duration-300
  placeholder:text-charcoal/35
`

const labelClass = `font-body text-[10px] font-medium tracking-[0.25em] text-charcoal/50 uppercase`

export default function Contact() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' })

  const [form, setForm] = useState({
    name: '', email: '', phone: '', eventType: '', date: '', guests: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-ivory-dark py-24 md:py-36 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-charcoal/15 to-transparent" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #1B3A2A, transparent 70%)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <div className="grid md:grid-cols-[1fr_1.4fr] gap-16 md:gap-24">

          {/* Left — info */}
          <div ref={titleRef}>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-body text-xs font-medium tracking-[0.35em] text-amber uppercase mb-5"
            >
              Get in Touch
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-light text-charcoal leading-[1.05]"
              style={{ fontSize: 'clamp(36px, 4vw, 58px)' }}
            >
              Let's Create<br />
              <em className="italic text-green-deep">Something Beautiful</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={titleInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="font-body font-light text-charcoal/60 text-sm leading-relaxed mt-6 max-w-xs"
            >
              Tell us about your vision and we'll craft an experience that makes
              the most of this extraordinary space by the river.
            </motion.p>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-12 space-y-6"
            >
              {[
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                  ),
                  label: 'Phone',
                  value: '+91 98765 43210',
                },
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  ),
                  label: 'Email',
                  value: 'hello@caelishore.com',
                },
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  ),
                  label: 'Location',
                  value: 'Riverside, Kerala, India',
                },
              ].map(({ icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="mt-0.5 text-amber shrink-0">{icon}</div>
                  <div>
                    <p className="font-body text-[9px] tracking-[0.25em] text-charcoal/40 uppercase mb-0.5">{label}</p>
                    <p className="font-body text-sm font-light text-charcoal/80">{value}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Interactive location map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10"
            >
              <LocationMap
                location="Feroke, Kozhikode, Kerala"
                coordinates="11.1710° N, 75.8170° E"
              />
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-14 h-14 border border-amber/40 flex items-center justify-center mb-6">
                  <svg className="w-6 h-6 text-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 className="font-display font-light text-charcoal text-3xl mb-3">
                  Thank you, {form.name.split(' ')[0]}
                </h3>
                <p className="font-body font-light text-charcoal/55 text-sm leading-relaxed max-w-xs">
                  We've received your enquiry. Our team will be in touch within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={set('name')}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Email</label>
                    <input
                      type="email"
                      required
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={set('email')}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Phone</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={set('phone')}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Event Type</label>
                    <select
                      value={form.eventType}
                      onChange={set('eventType')}
                      className={`${inputClass} cursor-pointer appearance-none`}
                    >
                      <option value="" disabled>Select event type</option>
                      {eventTypes.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className={labelClass}>Expected Date</label>
                    <input
                      type="date"
                      value={form.date}
                      onChange={set('date')}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Guest Count</label>
                    <input
                      type="number"
                      placeholder="Approx. number"
                      value={form.guests}
                      onChange={set('guests')}
                      className={inputClass}
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className={labelClass}>Your Vision</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your event — the vibe, the vision, the dream..."
                    value={form.message}
                    onChange={set('message')}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full font-body text-sm font-medium tracking-widest uppercase py-4 bg-green-deep text-ivory hover:bg-green-mid transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-green-mid active:scale-[0.99] mt-2"
                >
                  Send Enquiry
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
