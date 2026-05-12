import type React from "react"
import { useState, useRef } from "react"
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from "framer-motion"

interface LocationMapProps {
  location?: string
  coordinates?: string
  className?: string
}

export function LocationMap({
  location = "Feroke, Kozhikode, Kerala",
  coordinates = "11.1710° N, 75.8170° E",
  className,
}: LocationMapProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-50, 50], [6, -6])
  const rotateY = useTransform(mouseX, [-50, 50], [-6, 6])

  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 })
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    mouseX.set(e.clientX - centerX)
    mouseY.set(e.clientY - centerY)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
    setIsHovered(false)
  }

  const mapSrc =
    "https://www.openstreetmap.org/export/embed.html?bbox=75.7970%2C11.1510%2C75.8370%2C11.1910&layer=mapnik&marker=11.1710%2C75.8170"

  return (
    <motion.div
      ref={containerRef}
      className={`relative cursor-pointer select-none inline-block ${className}`}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <motion.div
        className="relative overflow-hidden rounded-xl border border-white/10"
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
          transformStyle: "preserve-3d",
          background: "#1B3A2A",
          width: 240,
          height: 130,
        }}
        animate={{
          width: isExpanded ? 340 : 240,
          height: isExpanded ? 270 : 130,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 35 }}
      >
        {/* Map iframe — always mounted, fades in when expanded */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{ opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <iframe
            src={mapSrc}
            className="w-full h-full border-0 pointer-events-none"
            title="Caeli Shore location"
            loading="lazy"
            style={{ filter: "sepia(20%) saturate(90%) brightness(95%)" }}
          />
          {/* Gradient fade at bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-green-deep/90 to-transparent" />
        </motion.div>

        {/* Collapsed state — topographic + river pattern */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: isExpanded ? 0 : 1 }}
          transition={{ duration: 0.3 }}
        >
          {/* Topo contour lines */}
          <svg width="100%" height="100%" className="absolute inset-0 opacity-20">
            <defs>
              <pattern id="topo" width="60" height="30" patternUnits="userSpaceOnUse">
                <path d="M 0 15 Q 15 5 30 15 Q 45 25 60 15" fill="none" stroke="#C97A3A" strokeWidth="0.7" />
                <path d="M 0 25 Q 15 15 30 25 Q 45 35 60 25" fill="none" stroke="#4A6B7A" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#topo)" />
          </svg>
          {/* Radial glow behind pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(201,122,58,0.15) 0%, transparent 70%)" }} />
          {/* Location pin */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%] flex flex-col items-center">
            <svg width="20" height="24" viewBox="0 0 24 28" fill="none">
              <path d="M12 0C7.58 0 4 3.58 4 8c0 6 8 16 8 16s8-10 8-16c0-4.42-3.58-8-8-8z" fill="#C97A3A" />
              <circle cx="12" cy="8" r="3" fill="#1B3A2A" />
            </svg>
            <div className="w-px h-3 bg-amber/30" />
            <div className="w-1 h-1 rounded-full bg-amber/40" />
          </div>
        </motion.div>

        {/* Always-visible overlay content */}
        <div className="relative z-10 h-full flex flex-col justify-between p-4">
          {/* Top row */}
          <div className="flex items-start justify-between">
            <motion.div animate={{ opacity: isExpanded ? 0 : 1 }} transition={{ duration: 0.3 }}>
              <svg
                width="16" height="16" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                className="text-amber/70"
              >
                <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                <line x1="9" x2="9" y1="3" y2="18" />
                <line x1="15" x2="15" y1="6" y2="21" />
              </svg>
            </motion.div>

            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/10 backdrop-blur-sm">
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-amber"
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="text-[9px] font-medium text-amber/80 tracking-widest uppercase">Live</span>
            </div>
          </div>

          {/* Bottom info */}
          <div className="space-y-1">
            <motion.h3
              className="text-ivory font-medium text-sm tracking-tight drop-shadow-sm"
              animate={{ x: isHovered ? 3 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              {location}
            </motion.h3>

            <AnimatePresence>
              {isExpanded && (
                <motion.p
                  className="text-amber/70 text-[10px] font-mono"
                  initial={{ opacity: 0, y: -6, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -6, height: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {coordinates}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.div
              className="h-px bg-gradient-to-r from-amber/60 via-amber/30 to-transparent"
              initial={{ scaleX: 0.3, originX: 0 }}
              animate={{ scaleX: isHovered || isExpanded ? 1 : 0.3 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>
      </motion.div>

      {/* Click hint */}
      <motion.p
        className="absolute -bottom-6 left-0 text-[10px] text-charcoal/40 whitespace-nowrap"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered && !isExpanded ? 1 : 0, y: isHovered ? 0 : 4 }}
        transition={{ duration: 0.2 }}
      >
        Click to expand map
      </motion.p>
    </motion.div>
  )
}
