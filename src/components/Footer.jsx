import { motion } from 'framer-motion'

const navLinks = [
  { label: 'About',   href: '#about'   },
  { label: 'Spaces',  href: '#spaces'  },
  { label: 'Events',  href: '#events'  },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" strokeLinecap="round"/>
        <circle cx="12" cy="12" r="4" strokeLinecap="round"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: 'WhatsApp',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
        <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  const navTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className="bg-charcoal relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber/30 to-transparent" />

      {/* Top section */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-16 pb-10">
        <div className="flex flex-col md:flex-row justify-between gap-10 items-start">

          {/* Brand */}
          <div>
            <button onClick={scrollToTop} className="flex flex-col items-start leading-none group mb-4">
              <span className="font-display text-3xl font-light tracking-widest text-ivory group-hover:text-amber-light transition-colors duration-300">
                CAELI
              </span>
              <span className="font-body text-[9px] font-medium tracking-[0.45em] text-amber uppercase -mt-0.5">
                SHORE
              </span>
            </button>
            <p className="font-body font-light text-ivory/40 text-xs leading-relaxed max-w-[200px]">
              A riverside canvas for every occasion, Kerala.
            </p>
          </div>

          {/* Nav links */}
          <div className="flex flex-col gap-3">
            <p className="font-body text-[9px] tracking-[0.3em] text-ivory/30 uppercase mb-1">Navigate</p>
            {navLinks.map(({ label, href }) => (
              <button
                key={label}
                onClick={() => navTo(href)}
                className="font-body text-xs font-light tracking-wider text-ivory/50 hover:text-ivory text-left transition-colors duration-200"
              >
                {label}
              </button>
            ))}
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-3">
            <p className="font-body text-[9px] tracking-[0.3em] text-ivory/30 uppercase mb-1">Reach Us</p>
            <p className="font-body text-xs font-light text-ivory/50">hello@caelishore.com</p>
            <p className="font-body text-xs font-light text-ivory/50">+91 98765 43210</p>
            <p className="font-body text-xs font-light text-ivory/50">Riverside, Kerala, India</p>
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-3">
            <p className="font-body text-[9px] tracking-[0.3em] text-ivory/30 uppercase mb-1">Follow Along</p>
            <div className="flex gap-3">
              {socials.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="w-9 h-9 border border-ivory/15 flex items-center justify-center text-ivory/40 hover:text-amber hover:border-amber/50 transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ivory/8 max-w-7xl mx-auto px-6 md:px-16 py-6 flex flex-col md:flex-row justify-between items-center gap-3">
        <p className="font-body text-[10px] tracking-[0.2em] text-ivory/25 uppercase">
          © 2025 Caeli Shore. All rights reserved.
        </p>
        <p className="font-body text-[10px] tracking-wider text-ivory/20">
          Designed with intention · Kerala, India
        </p>
      </div>
    </footer>
  )
}
