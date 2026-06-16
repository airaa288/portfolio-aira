import { useState } from 'react'
import { motion } from 'framer-motion'

// Each constellation: array of {x,y} (percent within its panel)
const CONSTELLATIONS = [
  {
    name: 'Memori',
    color: '#67e8f9',
    points: [
      { x: 10, y: 60 }, { x: 30, y: 30 }, { x: 50, y: 55 },
      { x: 70, y: 25 }, { x: 88, y: 60 }, { x: 60, y: 80 },
    ],
  },
  {
    name: 'Mimpi',
    color: '#a78bfa',
    points: [
      { x: 15, y: 30 }, { x: 35, y: 65 }, { x: 55, y: 40 },
      { x: 75, y: 70 }, { x: 90, y: 35 },
    ],
  },
  {
    name: 'Belajar',
    color: '#f9a8d4',
    points: [
      { x: 12, y: 50 }, { x: 28, y: 25 }, { x: 45, y: 55 },
      { x: 60, y: 30 }, { x: 78, y: 60 }, { x: 90, y: 40 },
    ],
  },
  {
    name: 'Eksplorasi',
    color: '#86efac',
    points: [
      { x: 10, y: 40 }, { x: 28, y: 70 }, { x: 50, y: 35 },
      { x: 72, y: 65 }, { x: 90, y: 45 },
    ],
  },
]

export default function ConstellationFooter() {
  const [hover, setHover] = useState(null)
  return (
    <section style={{ marginTop: 30, paddingBottom: 40 }}>
      <div
        style={{
          fontSize: 11,
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: '#67e8f9',
          textAlign: 'center',
          marginBottom: 22,
          fontFamily: 'Space Grotesk, sans-serif',
        }}
      >
        ✦ Constellation Field
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 18,
        }}
      >
        {CONSTELLATIONS.map((c) => {
          const isHover = hover === c.name
          return (
            <motion.div
              key={c.name}
              onMouseEnter={() => setHover(c.name)}
              onMouseLeave={() => setHover(null)}
              whileHover={{ y: -4 }}
              className="glass"
              style={{
                position: 'relative',
                height: 170,
                borderRadius: 18,
                overflow: 'hidden',
                cursor: 'pointer',
                border: `1px solid ${isHover ? c.color + '88' : 'rgba(167,139,250,0.18)'}`,
                transition: 'border .3s ease',
              }}
            >
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* connecting lines */}
                {c.points.slice(0, -1).map((p, i) => {
                  const n = c.points[i + 1]
                  return (
                    <line
                      key={i}
                      x1={p.x} y1={p.y} x2={n.x} y2={n.y}
                      stroke={c.color}
                      strokeWidth="0.3"
                      opacity={isHover ? 0.9 : 0.3}
                      style={{ transition: 'opacity .35s ease' }}
                    />
                  )
                })}
                {/* stars */}
                {c.points.map((p, i) => (
                  <circle
                    key={i}
                    cx={p.x} cy={p.y}
                    r={isHover ? 1.2 : 0.8}
                    fill="#fff"
                    style={{
                      filter: `drop-shadow(0 0 ${isHover ? 4 : 2}px ${c.color})`,
                      transition: 'all .3s ease',
                    }}
                  >
                    <animate
                      attributeName="opacity"
                      values="0.4;1;0.4"
                      dur={`${2 + (i % 3)}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}
              </svg>
              <motion.div
                animate={{ opacity: isHover ? 1 : 0.55, y: isHover ? -2 : 0 }}
                style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 14,
                  right: 14,
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: 13,
                  letterSpacing: '0.18em',
                  color: c.color,
                  textShadow: `0 0 12px ${c.color}66`,
                }}
              >
                ✦ {c.name}
              </motion.div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
