import { motion } from 'framer-motion'

export default function CosmicHorizon() {
  const stars = Array.from({ length: 22 }, (_, i) => ({
    id: i,
    left: (i * 53) % 100,
    top: (i * 37) % 70,
    delay: (i % 7) * 0.4,
    size: 1 + (i % 3),
  }))
  return (
    <section style={{ position: 'relative', marginTop: 80, height: 220, overflow: 'hidden' }}>
      {/* twinkle stars */}
      {stars.map((s) => (
        <motion.span
          key={s.id}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2 + (s.id % 4), repeat: Infinity, delay: s.delay }}
          style={{
            position: 'absolute',
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: '#fff',
            boxShadow: `0 0 ${4 + s.size * 2}px #fff`,
          }}
        />
      ))}

      {/* horizon line gradient */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 90,
          height: 2,
          background:
            'linear-gradient(90deg, transparent, rgba(123,44,255,0.6) 30%, rgba(34,211,238,0.8) 50%, rgba(123,44,255,0.6) 70%, transparent)',
          filter: 'blur(0.4px)',
          boxShadow: '0 0 18px rgba(34,211,238,0.5)',
        }}
      />

      {/* planet surface curve */}
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
        style={{ position: 'absolute', left: 0, right: 0, bottom: 0, width: '100%', height: 110 }}
      >
        <defs>
          <linearGradient id="planetSurfaceGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(123,44,255,0.45)" />
            <stop offset="100%" stopColor="rgba(2,2,10,0.95)" />
          </linearGradient>
          <linearGradient id="rimGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(34,211,238,0)" />
            <stop offset="50%" stopColor="rgba(34,211,238,0.85)" />
            <stop offset="100%" stopColor="rgba(34,211,238,0)" />
          </linearGradient>
        </defs>
        <path
          d="M0,90 Q300,10 600,30 T1200,90 L1200,220 L0,220 Z"
          fill="url(#planetSurfaceGrad)"
        />
        <path
          d="M0,90 Q300,10 600,30 T1200,90"
          fill="none"
          stroke="url(#rimGlow)"
          strokeWidth="2"
        />
      </svg>
    </section>
  )
}
