import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

/* ─── Planet definitions ──────────────────────────────────────── */
const planets = [
  {
    to: '/about',
    label: 'About',
    desc: 'Personal Galaxy',
    ring: '#4fc3f7',
    size: 104,
    // Earth — vivid blue ocean, green continents, white clouds
    layers: [
      // cloud wisps
      'radial-gradient(ellipse 65% 16% at 44% 26%, rgba(255,255,255,0.28) 0%, transparent 100%)',
      'radial-gradient(ellipse 42% 12% at 70% 52%, rgba(255,255,255,0.2) 0%, transparent 100%)',
      'radial-gradient(ellipse 32% 10% at 20% 70%, rgba(255,255,255,0.18) 0%, transparent 100%)',
      // continents — greens and browns
      'radial-gradient(ellipse 30% 24% at 40% 44%, rgba(46,160,46,0.85) 0%, transparent 65%)',
      'radial-gradient(ellipse 22% 18% at 64% 56%, rgba(38,140,38,0.75) 0%, transparent 65%)',
      'radial-gradient(ellipse 18% 14% at 74% 30%, rgba(160,110,50,0.6) 0%, transparent 65%)',
      'radial-gradient(ellipse 14% 10% at 28% 35%, rgba(50,170,50,0.7) 0%, transparent 65%)',
      // polar ice caps — bright white
      'radial-gradient(ellipse 60% 22% at 50% 2%,  rgba(230,248,255,0.75) 0%, transparent 80%)',
      'radial-gradient(ellipse 50% 16% at 50% 98%, rgba(230,248,255,0.65) 0%, transparent 80%)',
      // ocean base — vivid blue
      'radial-gradient(circle at 50% 50%, #2196f3 0%, #1565c0 40%, #0d47a1 70%, #0a2d6e 100%)',
    ],
    shadow: '0 0 60px rgba(79,195,247,0.65), 0 0 120px rgba(79,195,247,0.2), inset -24px -24px 50px rgba(0,0,60,0.55), inset 8px 8px 20px rgba(255,255,255,0.2)',
    atmosphere: 'rgba(79,195,247,0.38)',
    glowColor: 'rgba(79,195,247,0.5)',
  },
  {
    to: '/activities',
    label: 'Activities',
    desc: 'Memory Constellation',
    ring: '#ff8a65',
    size: 96,
    // Mars — warm rust/terracotta, NOT dark
    layers: [
      // dust haze
      'radial-gradient(ellipse 80% 25% at 50% 38%, rgba(220,140,80,0.25) 0%, transparent 100%)',
      // terrain variation — warm tones only
      'radial-gradient(ellipse 45% 32% at 62% 48%, rgba(185,80,40,0.5) 0%, transparent 70%)',
      'radial-gradient(ellipse 35% 25% at 32% 42%, rgba(160,70,35,0.45) 0%, transparent 70%)',
      // subtle craters — slightly darker rust, NOT black
      'radial-gradient(circle at 66% 38%, rgba(120,45,20,0.4) 0%, rgba(120,45,20,0) 8%)',
      'radial-gradient(circle at 30% 56%, rgba(110,40,18,0.35) 0%, rgba(110,40,18,0) 6%)',
      'radial-gradient(circle at 74% 65%, rgba(115,42,19,0.3) 0%, rgba(115,42,19,0) 5%)',
      // polar ice cap — white/cream
      'radial-gradient(ellipse 45% 16% at 50% 2%, rgba(245,230,215,0.65) 0%, transparent 80%)',
      // base — warm rust, stays bright
      'radial-gradient(circle at 50% 50%, #ef6c00 0%, #d84315 30%, #bf360c 60%, #8d2c0a 100%)',
    ],
    shadow: '0 0 60px rgba(255,138,101,0.65), 0 0 120px rgba(255,138,101,0.2), inset -24px -24px 50px rgba(60,8,0,0.55), inset 8px 8px 20px rgba(255,180,140,0.2)',
    atmosphere: 'rgba(255,138,101,0.3)',
    glowColor: 'rgba(255,138,101,0.5)',
  },
  {
    to: '/projects',
    label: 'Projects',
    desc: 'Digital Space Station',
    ring: '#ffcc80',
    size: 116,
    // Jupiter — banded gas giant, great spot
    layers: [
      'radial-gradient(circle at 32% 28%, rgba(255,245,210,0.3) 0%, transparent 32%)',
      // great red spot
      'radial-gradient(ellipse 13% 9% at 63% 53%, rgba(190,65,35,0.75) 0%, transparent 100%)',
      // light bands
      'repeating-linear-gradient(180deg, rgba(245,200,145,0.38) 0px, rgba(245,200,145,0.38) 8px, transparent 8px, transparent 17px)',
      // dark bands
      'repeating-linear-gradient(180deg, transparent 0px, transparent 5px, rgba(165,85,35,0.48) 5px, rgba(165,85,35,0.48) 13px, transparent 13px, transparent 21px)',
      // equatorial bright band
      'radial-gradient(ellipse 100% 20% at 50% 50%, rgba(255,225,165,0.25) 0%, transparent 100%)',
      // base
      'radial-gradient(circle at 50% 50%, #ffa726 0%, #f57c00 30%, #e65100 60%, #bf360c 100%)',
    ],
    shadow: '0 0 70px rgba(255,204,128,0.65), 0 0 140px rgba(255,204,128,0.2), inset -24px -24px 50px rgba(50,15,0,0.6), inset 8px 8px 20px rgba(255,220,170,0.18)',
    atmosphere: 'rgba(255,204,128,0.32)',
    glowColor: 'rgba(255,204,128,0.5)',
    saturnRing: true,
    saturnRingColor: 'rgba(255,204,128,0.6)',
  },
  {
    to: '/growth',
    label: 'Growth',
    desc: 'Future Journey',
    ring: '#81d4fa',
    size: 100,
    // Neptune — deep vivid blue, storm bands
    layers: [
      'radial-gradient(circle at 33% 28%, rgba(160,220,255,0.25) 0%, transparent 35%)',
      // storm vortex
      'radial-gradient(ellipse 18% 13% at 68% 43%, rgba(10,40,160,0.65) 0%, transparent 100%)',
      // cloud bands
      'repeating-linear-gradient(185deg, rgba(30,110,210,0.38) 0px, rgba(30,110,210,0.38) 11px, rgba(10,55,170,0.22) 11px, rgba(10,55,170,0.22) 22px, rgba(55,140,220,0.32) 22px, rgba(55,140,220,0.32) 33px)',
      // equatorial glow
      'radial-gradient(ellipse 100% 24% at 50% 50%, rgba(80,170,255,0.2) 0%, transparent 100%)',
      // polar glow
      'radial-gradient(ellipse 55% 22% at 50% 4%, rgba(130,210,255,0.35) 0%, transparent 80%)',
      // base — vivid deep blue
      'radial-gradient(circle at 50% 50%, #1e88e5 0%, #1565c0 28%, #0d47a1 55%, #0a2d7a 100%)',
    ],
    shadow: '0 0 65px rgba(129,212,250,0.65), 0 0 130px rgba(129,212,250,0.2), inset -24px -24px 50px rgba(0,8,55,0.65), inset 8px 8px 20px rgba(100,185,255,0.18)',
    atmosphere: 'rgba(129,212,250,0.35)',
    glowColor: 'rgba(129,212,250,0.55)',
  },
]

/* ─── Single Planet component ─────────────────────────────────── */
function Planet({ p, ringDuration }) {
  return (
    <Link
      to={p.to}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none', color: 'inherit', pointerEvents: 'auto' }}
      className="orbit-planet-link"
    >
      <motion.div
        whileHover={{ scale: 1.18 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        {/* atmosphere halo */}
        <div aria-hidden style={{
          position: 'absolute',
          width: p.size + 28,
          height: p.size + 28,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${p.atmosphere} 0%, transparent 68%)`,
          pointerEvents: 'none',
        }} />

        {/* Saturn-style ring — SVG ellipse, stays clipped */}
        {p.saturnRing && (
          <svg
            aria-hidden
            style={{ position: 'absolute', width: p.size * 2.1, height: p.size * 0.55, pointerEvents: 'none', zIndex: 1, left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
            viewBox="0 0 210 55"
          >
            {/* back half (behind planet) */}
            <ellipse cx="105" cy="27.5" rx="100" ry="14"
              fill="none" stroke="rgba(255,204,128,0.28)" strokeWidth="7"
              strokeDasharray="314 0"
              clipPath="url(#ring-back)"
            />
            {/* front half (in front of planet) */}
            <ellipse cx="105" cy="27.5" rx="100" ry="14"
              fill="none" stroke="rgba(255,204,128,0.58)" strokeWidth="5"
              clipPath="url(#ring-front)"
            />
            {/* inner ring line */}
            <ellipse cx="105" cy="27.5" rx="82" ry="11"
              fill="none" stroke="rgba(255,220,160,0.3)" strokeWidth="2"
              clipPath="url(#ring-front)"
            />
            <defs>
              <clipPath id="ring-back">
                <rect x="0" y="0" width="210" height="27.5"/>
              </clipPath>
              <clipPath id="ring-front">
                <rect x="0" y="27.5" width="210" height="27.5"/>
              </clipPath>
            </defs>
          </svg>
        )}

        {/* planet sphere */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 55, ease: 'linear', repeat: Infinity }}
          style={{
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            position: 'relative',
            overflow: 'hidden',
            background: p.layers.join(', '),
            boxShadow: p.shadow,
            zIndex: 2,
          }}
        >
          {/* terminator shadow (day/night line) */}
          <div aria-hidden style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: 'radial-gradient(circle at 72% 68%, rgba(0,0,0,0.55) 0%, transparent 58%)',
            pointerEvents: 'none',
          }} />
          {/* specular highlight */}
          <div aria-hidden style={{
            position: 'absolute',
            top: '10%', left: '14%',
            width: '34%', height: '24%',
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, rgba(255,255,255,0.32) 0%, transparent 80%)',
            pointerEvents: 'none',
          }} />
        </motion.div>
      </motion.div>

      {/* label */}
      <div style={{
        marginTop: 12,
        padding: '6px 14px',
        borderRadius: 999,
        background: 'rgba(2,2,10,0.6)',
        border: `1px solid ${p.ring}55`,
        backdropFilter: 'blur(10px)',
        textAlign: 'center',
        minWidth: 100,
      }}>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 12, letterSpacing: '0.12em', color: '#fff' }}>{p.label}</div>
        <div style={{ fontSize: 9, letterSpacing: '0.2em', color: 'rgba(230,232,255,0.55)', textTransform: 'uppercase', marginTop: 2 }}>{p.desc}</div>
      </div>
    </Link>
  )
}

/* ─── Main PlanetNav ──────────────────────────────────────────── */
export default function PlanetNav() {
  const [paused, setPaused] = useState(false)

  const rings = [
    { radius: 230, duration: 70,  planets: [planets[0], planets[2]] },
    { radius: 330, duration: 100, planets: [planets[1], planets[3]] },
  ]

  return (
    <div>
      {/* ── Desktop orbit stage ── */}
      <div className="orbit-stage">
        <div style={{ position: 'relative', width: '100%', height: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

          {/* ── orbit rings (visible) ── */}
          {rings.map((ring, idx) => (
            <div key={`orbit-ring-${idx}`} style={{
              position: 'absolute',
              width: ring.radius * 2,
              height: ring.radius * 2,
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              borderRadius: '50%',
              pointerEvents: 'none',
              zIndex: 1,
            }}>
              {/* outer glow ring */}
              <div style={{
                position: 'absolute', inset: -2, borderRadius: '50%',
                border: `1px solid ${idx === 0 ? 'rgba(79,195,247,0.18)' : 'rgba(255,204,128,0.15)'}`,
                boxShadow: `0 0 18px ${idx === 0 ? 'rgba(79,195,247,0.12)' : 'rgba(255,204,128,0.1)'}`,
              }} />
              {/* main orbit line */}
              <div style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                border: `1px solid ${idx === 0 ? 'rgba(167,139,250,0.35)' : 'rgba(167,139,250,0.28)'}`,
              }} />
              {/* inner subtle ring */}
              <div style={{
                position: 'absolute', inset: 3, borderRadius: '50%',
                border: `1px solid ${idx === 0 ? 'rgba(103,232,249,0.08)' : 'rgba(255,204,128,0.07)'}`,
              }} />
            </div>
          ))}

          {/* ── central sun ── */}
          <div style={{ position: 'relative', zIndex: 4 }}>
            {/* outer corona — large soft glow */}
            <motion.div aria-hidden
              animate={{ scale: [1, 1.22, 1], opacity: [0.3, 0.55, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', inset: -52, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,200,60,0.28) 0%, rgba(255,120,20,0.12) 50%, transparent 75%)',
                pointerEvents: 'none',
              }}
            />
            {/* inner corona */}
            <motion.div aria-hidden
              animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute', inset: -24, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(255,230,100,0.45) 0%, rgba(255,160,40,0.2) 55%, transparent 75%)',
                pointerEvents: 'none',
              }}
            />
            {/* sun sphere — bright yellow-white centre, orange edge */}
            <motion.div
              animate={{ scale: [1, 1.04, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                width: 114, height: 114, borderRadius: '50%',
                background: [
                  'radial-gradient(circle at 38% 32%, rgba(255,255,240,0.9) 0%, transparent 28%)',
                  'radial-gradient(circle at 50% 50%, #fffde7 0%, #ffe082 18%, #ffb300 38%, #ff8f00 58%, #e65100 80%, #bf360c 100%)',
                ].join(', '),
                boxShadow: [
                  '0 0 0 4px rgba(255,230,80,0.25)',
                  '0 0 40px rgba(255,220,60,0.9)',
                  '0 0 90px rgba(255,160,30,0.7)',
                  '0 0 160px rgba(255,100,20,0.45)',
                  '0 0 260px rgba(255,80,10,0.2)',
                ].join(', '),
                position: 'relative', overflow: 'hidden',
              }}
            >
              {/* granulation texture */}
              <div aria-hidden style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                background: [
                  'radial-gradient(ellipse 55% 18% at 50% 75%, rgba(230,80,10,0.35) 0%, transparent 100%)',
                  'radial-gradient(circle at 68% 28%, rgba(255,255,200,0.3) 0%, transparent 35%)',
                  'radial-gradient(circle at 28% 62%, rgba(255,200,80,0.2) 0%, transparent 30%)',
                ].join(', '),
                pointerEvents: 'none',
              }} />
            </motion.div>
          </div>

          {/* ── orbiting planets ── */}
          {rings.map((ring, idx) => (
            <div key={`ring-${idx}`} style={{
              position: 'absolute',
              width: ring.radius * 2,
              height: ring.radius * 2,
              top: '50%', left: '50%',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
              zIndex: 3,
            }}>
              <motion.div
                animate={{ rotate: paused ? 0 : 360 }}
                transition={{ duration: ring.duration, repeat: Infinity, ease: 'linear' }}
                style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
              >
                {ring.planets.map((p, i) => {
                  const angle = (360 / ring.planets.length) * i
                  return (
                    <div
                      key={p.to}
                      onMouseEnter={() => setPaused(true)}
                      onMouseLeave={() => setPaused(false)}
                      style={{
                        position: 'absolute',
                        top: '50%', left: '50%',
                        transform: `rotate(${angle}deg) translate(${ring.radius}px) rotate(-${angle}deg)`,
                        pointerEvents: 'auto',
                      }}
                    >
                      <motion.div
                        animate={{ rotate: paused ? 0 : -360 }}
                        transition={{ duration: ring.duration, repeat: Infinity, ease: 'linear' }}
                        style={{ transform: 'translate(-50%, -50%)', pointerEvents: 'auto' }}
                      >
                        <Planet p={p} ringDuration={ring.duration} />
                      </motion.div>
                    </div>
                  )
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Mobile fallback grid ── */}
      <div className="orbit-fallback" style={{
        display: 'none',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: 22, marginTop: 10,
      }}>
        {planets.map((p) => (
          <div key={p.to} style={{ display: 'flex', justifyContent: 'center' }}>
            <Planet p={p} />
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 760px) {
          .orbit-stage { display: none; }
          .orbit-fallback { display: grid !important; }
        }
      `}</style>
    </div>
  )
}
