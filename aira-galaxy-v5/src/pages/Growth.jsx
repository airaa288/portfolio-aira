import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import CardImage from '../components/CardImage'
import useGalaxyData from '../hooks/useGalaxyData'
import growthSeed from '../data/growth'
import pklSeed from '../data/pkl'
import magangImg from '../assets/magang-galaxy.jpg'
import { isNew } from '../lib/isNew'

/* ─── Holographic PKL Banner Image ───────────────────────────── */
function PklBannerImage({ height = 140, radius = 12, seed = 0 }) {
  const uid = `pkl-${seed}`

  const palettes = [
    { a: '#7b2cff', b: '#22d3ee', c: '#a78bfa', d: '#ec4899' },
    { a: '#22d3ee', b: '#4f46e5', c: '#67e8f9', d: '#7b2cff' },
    { a: '#ec4899', b: '#7b2cff', c: '#f9a8d4', d: '#22d3ee' },
  ]
  const pal = palettes[seed % palettes.length]

  const stars = Array.from({ length: 28 }, (_, i) => ({
    cx: ((i * 37 + seed * 13) % 96) + 2,
    cy: ((i * 53 + seed * 7)  % 96) + 2,
    r:  0.4 + (i % 3) * 0.35,
    op: 0.4 + (i % 5) * 0.12,
  }))

  const warps = Array.from({ length: 14 }, (_, i) => ({
    y:   5 + i * 6.8,
    x1:  ((i * 17 + seed * 9) % 40),
    len: 8 + (i % 5) * 6,
    op:  0.12 + (i % 4) * 0.07,
    color: i % 3 === 0 ? pal.b : i % 3 === 1 ? pal.a : pal.c,
  }))

  const streams = [
    { d: `M-5,72 C15,${30+seed*2} 45,${85-seed} 105,${45+seed}`,  color: pal.a, w: 1.2, op: 0.6 },
    { d: `M-5,45 C25,${20+seed}   60,${75-seed} 105,${35+seed*2}`, color: pal.b, w: 0.9, op: 0.5 },
    { d: `M-5,88 C30,${55+seed}   65,${92-seed} 105,${60+seed}`,   color: pal.c, w: 0.7, op: 0.4 },
    { d: `M10,0  C${35+seed},55   75,${25+seed} 105,${78-seed}`,   color: pal.d, w: 0.6, op: 0.3 },
    { d: `M-5,20 C20,${60+seed}   55,${10+seed} 105,${55-seed}`,   color: pal.b, w: 0.5, op: 0.25 },
  ]

  const hexCols = 7, hexRows = 5, hexR = 7
  const hexes = []
  for (let row = 0; row < hexRows; row++) {
    for (let col = 0; col < hexCols; col++) {
      const x = col * hexR * 1.75 + (row % 2) * hexR * 0.875 + 4
      const y = row * hexR * 1.52 + 4
      if (x < 100 && y < 100) hexes.push({ x, y })
    }
  }
  const hexPath = (cx, cy, r) => {
    const pts = Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 180) * (60 * i - 30)
      return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`
    })
    return `M${pts.join('L')}Z`
  }

  const nodes = [
    { cx: 18, cy: 58, r: 2.2, color: pal.b },
    { cx: 42, cy: 72, r: 2.8, color: pal.a },
    { cx: 63, cy: 40, r: 2,   color: pal.c },
    { cx: 80, cy: 62, r: 2.4, color: pal.b },
    { cx: 30, cy: 30, r: 1.8, color: pal.d },
    { cx: 72, cy: 22, r: 1.6, color: pal.a },
    { cx: 90, cy: 80, r: 2,   color: pal.c },
  ]

  return (
    <div style={{
      width: '100%', height, borderRadius: radius,
      overflow: 'hidden', position: 'relative',
      border: `1px solid ${pal.a}44`,
      background: 'linear-gradient(145deg, #04011a 0%, #080320 35%, #020b1a 65%, #060118 100%)',
    }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        aria-hidden>
        <defs>
          <radialGradient id={`nc-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor={pal.a} stopOpacity="0.22" />
            <stop offset="50%"  stopColor={pal.b} stopOpacity="0.1" />
            <stop offset="100%" stopColor="#000"  stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`ntl-${uid}`} cx="10%" cy="15%" r="45%">
            <stop offset="0%"   stopColor={pal.a} stopOpacity="0.28" />
            <stop offset="100%" stopColor="#000"  stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`nbr-${uid}`} cx="90%" cy="85%" r="45%">
            <stop offset="0%"   stopColor={pal.b} stopOpacity="0.24" />
            <stop offset="100%" stopColor="#000"  stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`au-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor={pal.a} stopOpacity="0" />
            <stop offset="30%"  stopColor={pal.a} stopOpacity="0.18" />
            <stop offset="60%"  stopColor={pal.b} stopOpacity="0.22" />
            <stop offset="100%" stopColor={pal.b} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`sc-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor={pal.b} stopOpacity="0" />
            <stop offset="50%"  stopColor={pal.b} stopOpacity="0.7" />
            <stop offset="100%" stopColor={pal.b} stopOpacity="0" />
          </linearGradient>
          <filter id={`ng-${uid}`} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id={`sg-${uid}`} x="-10%" y="-50%" width="120%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id={`hg-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="0.6" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <clipPath id={`cp-${uid}`}>
            <rect x="0" y="0" width="100" height="100"/>
          </clipPath>
          <style>{`
            @keyframes scan-${uid} {
              0%   { transform:translateY(-4px); opacity:0 }
              8%   { opacity:1 }
              92%  { opacity:0.7 }
              100% { transform:translateY(104px); opacity:0 }
            }
            @keyframes pulse-${uid} {
              0%,100% { opacity:0.5 } 50% { opacity:1 }
            }
          `}</style>
        </defs>

        <g clipPath={`url(#cp-${uid})`}>
          <rect x="0" y="0" width="100" height="100" fill={`url(#nc-${uid})`}/>
          <rect x="0" y="0" width="100" height="100" fill={`url(#ntl-${uid})`}/>
          <rect x="0" y="0" width="100" height="100" fill={`url(#nbr-${uid})`}/>
          <rect x="0" y="38" width="100" height="24" fill={`url(#au-${uid})`} opacity="0.7"/>

          {hexes.map((h, i) => (
            <path key={i} d={hexPath(h.x, h.y, hexR)}
              fill="none"
              stroke={i % 3 === 0 ? pal.a : i % 3 === 1 ? pal.b : pal.c}
              strokeWidth="0.25"
              strokeOpacity={0.06 + (i % 4) * 0.03}
              filter={`url(#hg-${uid})`}
            />
          ))}

          {warps.map((w, i) => (
            <line key={i} x1={w.x1} y1={w.y} x2={w.x1 + w.len} y2={w.y}
              stroke={w.color} strokeWidth="0.35" strokeOpacity={w.op} strokeLinecap="round"/>
          ))}

          {streams.map((s, i) => (
            <g key={i}>
              <path d={s.d} fill="none" stroke={s.color}
                strokeWidth={s.w * 2.5} strokeOpacity={s.op * 0.35}
                filter={`url(#sg-${uid})`}/>
              <path d={s.d} fill="none" stroke={s.color}
                strokeWidth={s.w} strokeOpacity={s.op}/>
            </g>
          ))}

          {stars.map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r}
              fill="#fff" fillOpacity={s.op}
              style={{ animation: `pulse-${uid} ${2.5 + (i % 4) * 0.7}s ease-in-out ${(i % 6) * 0.4}s infinite` }}
            />
          ))}

          {nodes.map((n, i) => (
            <g key={i} filter={`url(#ng-${uid})`}
              style={{ animation: `pulse-${uid} ${2 + (i % 3) * 0.8}s ease-in-out ${i * 0.3}s infinite` }}>
              <circle cx={n.cx} cy={n.cy} r={n.r + 3.5} fill="none"
                stroke={n.color} strokeWidth="0.3" strokeOpacity="0.25"/>
              <circle cx={n.cx} cy={n.cy} r={n.r + 1.5} fill="none"
                stroke={n.color} strokeWidth="0.4" strokeOpacity="0.45"/>
              <circle cx={n.cx} cy={n.cy} r={n.r} fill={n.color} fillOpacity="0.95"/>
            </g>
          ))}

          <path d="M3,11 L3,3 L11,3"     fill="none" stroke={pal.a} strokeWidth="0.9" strokeOpacity="0.8" strokeLinecap="round"/>
          <path d="M89,3 L97,3 L97,11"   fill="none" stroke={pal.b} strokeWidth="0.9" strokeOpacity="0.8" strokeLinecap="round"/>
          <path d="M3,89 L3,97 L11,97"   fill="none" stroke={pal.b} strokeWidth="0.9" strokeOpacity="0.8" strokeLinecap="round"/>
          <path d="M89,97 L97,97 L97,89" fill="none" stroke={pal.a} strokeWidth="0.9" strokeOpacity="0.8" strokeLinecap="round"/>

          <circle cx="50" cy="50" r="22" fill="none" stroke={pal.a} strokeWidth="0.35" strokeOpacity="0.3"  strokeDasharray="5 3.5"/>
          <circle cx="50" cy="50" r="15" fill="none" stroke={pal.b} strokeWidth="0.3"  strokeOpacity="0.35" strokeDasharray="3 4"/>
          <circle cx="50" cy="50" r="8"  fill="none" stroke={pal.c} strokeWidth="0.25" strokeOpacity="0.4"  strokeDasharray="2 3"/>
          <circle cx="50" cy="50" r="1.5" fill={pal.b} fillOpacity="0.7" filter={`url(#ng-${uid})`}/>

          <line x1="50" y1="24" x2="50" y2="34" stroke={pal.b} strokeWidth="0.3" strokeOpacity="0.35"/>
          <line x1="50" y1="66" x2="50" y2="76" stroke={pal.b} strokeWidth="0.3" strokeOpacity="0.35"/>
          <line x1="24" y1="50" x2="34" y2="50" stroke={pal.b} strokeWidth="0.3" strokeOpacity="0.35"/>
          <line x1="66" y1="50" x2="76" y2="50" stroke={pal.b} strokeWidth="0.3" strokeOpacity="0.35"/>

          <text x="50" y="53.5" textAnchor="middle" dominantBaseline="middle"
            fontFamily="'Orbitron',monospace" fontSize="4.8" letterSpacing="2.5"
            fill={pal.b} fillOpacity="0.65" filter={`url(#ng-${uid})`}>PKL</text>

          <rect x="0" y="0" width="100" height="1.2"
            fill={`url(#sc-${uid})`}
            style={{ animation: `scan-${uid} 4.5s linear infinite` }}/>
        </g>
      </svg>

      <motion.div aria-hidden
        animate={{ opacity: [0.35, 0.7, 0.35], scale: [1, 1.15, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '-20%', left: '-10%',
          width: '55%', height: '55%', borderRadius: '50%',
          background: `radial-gradient(circle, ${pal.a}44, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />
      <motion.div aria-hidden
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        style={{
          position: 'absolute', bottom: '-15%', right: '-10%',
          width: '50%', height: '50%', borderRadius: '50%',
          background: `radial-gradient(circle, ${pal.b}3a, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />

      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, transparent, ${pal.a}cc, ${pal.b}cc, transparent)`,
      }}/>
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 1,
        background: `linear-gradient(90deg, transparent, ${pal.b}88, transparent)`,
      }}/>
    </div>
  )
}

export default function Growth() {
  const { items: dynamicItems } = useGalaxyData('growth', growthSeed)
  const seedIds = new Set(growthSeed.map((s) => s.id))
  const newItems = dynamicItems.filter((it) => !seedIds.has(it.id))
  const { items: pklItems } = useGalaxyData('pkl', pklSeed)

  return (
    <div className="container" style={{ paddingTop: 60, paddingBottom: 100 }}>
      <SectionHeader
        tag="Future Journey"
        title="Growth Dimension"
        subtitle="Ruang untuk catatan masa depan — PKL, kompetisi, dan misi yang menanti."
        align="center"
      />

      {/* PKL — COMING SOON GALAXY PORTAL */}
      <section
        style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: 80,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass glass-glow"
          style={{
            padding: '56px 36px',
            maxWidth: 720,
            width: '100%',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 28,
          }}
        >
          {/* portal */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            style={{
              width: 220,
              height: 220,
              margin: '0 auto 28px',
              borderRadius: '50%',
              background:
                'conic-gradient(from 0deg, #7b2cff, #22d3ee, #ec4899, #4f46e5, #7b2cff)',
              filter: 'blur(2px)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 14,
                borderRadius: '50%',
                backgroundImage: `url(${magangImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: 'inset 0 0 80px rgba(2,2,10,0.85), inset 0 0 60px rgba(123,44,255,0.45)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: 'Orbitron, sans-serif',
                fontSize: 12,
                letterSpacing: '0.4em',
                color: '#67e8f9',
              }}
            >
              PORTAL
            </div>
          </motion.div>

          <div
            style={{
              fontSize: 10,
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: '#a78bfa',
              marginBottom: 12,
            }}
          >
            ◉ PKL · Coming Soon
          </div>
          <h3
            className="glow-text"
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 'clamp(26px, 4vw, 40px)',
              fontWeight: 700,
              letterSpacing: '0.05em',
              margin: 0,
            }}
          >
            Future Journey Is Waiting…
          </h3>
          <p style={{ marginTop: 18, fontSize: 14.5, maxWidth: 460, marginLeft: 'auto', marginRight: 'auto' }}>
            Bagian PKL belum dibuka. Portal ini akan aktif saat Aira memulai
            pengalaman magang berikutnya — sebuah dimensi baru yang sedang menanti.
          </p>
        </motion.div>
      </section>

      {/* PKL ENTRIES (CRUD via Galaxy Control Panel) */}
      {pklItems.length > 0 && (
        <section style={{ marginBottom: 80 }}>
          <SectionHeader
            tag="PKL Logbook"
            title="Catatan Magang"
            subtitle="Catatan & milestone PKL — bisa diatur lewat Galaxy Control Panel."
          />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
            }}
          >
            {pklItems.map((it, i) => (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
                className="glass glass-glow"
                style={{ padding: 20, borderRadius: 16, position: 'relative' }}
              >
                {isNew(it) && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 14,
                      right: 14,
                      fontSize: 9,
                      letterSpacing: '0.25em',
                      textTransform: 'uppercase',
                      background: 'linear-gradient(120deg,#22d3ee,#a78bfa)',
                      color: '#02020a',
                      padding: '3px 9px',
                      borderRadius: 999,
                      fontWeight: 700,
                    }}
                  >
                    NEW
                  </span>
                )}
                <PklBannerImage height={140} radius={12} seed={i} />
                <div style={{ fontSize: 10, letterSpacing: '0.3em', color: '#67e8f9', textTransform: 'uppercase', marginBottom: 6, marginTop: 14 }}>
                  {it.date || '—'}
                </div>
                <h4 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 15, marginBottom: 6, color: '#fff' }}>{it.title}</h4>
                <p style={{ fontSize: 13, color: 'rgba(230,232,255,0.7)' }}>{it.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* TIMELINE */}
      <section>
        <SectionHeader
          tag="Trajectory"
          title="Galaxy Timeline"
          subtitle="Lintasan perjalanan — dari hari ini menuju misi-misi berikutnya."
        />
        <div style={{ position: 'relative', paddingLeft: 30 }}>
          <div
            style={{
              position: 'absolute',
              left: 8,
              top: 0,
              bottom: 0,
              width: 2,
              background: 'linear-gradient(180deg, #7b2cff, #22d3ee, transparent)',
              borderRadius: 999,
            }}
          />
          {[
            { y: '2024', t: 'Memulai SMK', d: 'Masuk SMK Negeri 1 Purbalingga jurusan RPL.' },
            { y: '2025', t: 'Eksplorasi Web & Design', d: 'Belajar HTML, CSS, JS, React, dan UI/UX di Figma.' },
            { y: '2026', t: 'Cinematic Galaxy Portfolio', d: 'Membangun portfolio interaktif berbasis React.' },
            { y: 'Soon', t: 'PKL & Misi Baru', d: 'Menanti kesempatan magang dan kolaborasi profesional.' },
          ].map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              style={{ position: 'relative', marginBottom: 28 }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: -28,
                  top: 8,
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, #fff, #7b2cff)',
                  boxShadow: '0 0 16px rgba(123,44,255,0.7)',
                }}
              />
              <div className="glass" style={{ padding: 20, borderRadius: 16 }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.3em',
                    textTransform: 'uppercase',
                    color: '#67e8f9',
                    marginBottom: 6,
                  }}
                >
                  {it.y}
                </div>
                <h4 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 16, marginBottom: 6 }}>
                  {it.t}
                </h4>
                <p style={{ fontSize: 13.5 }}>{it.d}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DYNAMIC DATA dari Galaxy Control Panel */}
      {newItems.length > 0 && (
        <section style={{ marginTop: 60 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#67e8f9', marginBottom: 18 }}>
            ✦ Entri Baru dari Control Panel
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
            {newItems.map((it, i) => (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass glass-glow"
                style={{ padding: 20, borderRadius: 16, position: 'relative' }}
              >
                {isNew(it) && (
                  <span style={{
                    position: 'absolute', top: 14, right: 14,
                    fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase',
                    background: 'linear-gradient(120deg,#22d3ee,#a78bfa)',
                    color: '#02020a', padding: '3px 9px', borderRadius: 999, fontWeight: 700, zIndex: 2,
                  }}>NEW</span>
                )}
                <CardImage src={it.image} alt={it.title} height={140} radius={12} seed={i} />
                <div style={{ fontSize: 10, letterSpacing: '0.3em', color: '#67e8f9', textTransform: 'uppercase', marginBottom: 6 }}>{it.date || '—'}</div>
                <h4 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 15, marginBottom: 6, color: '#fff' }}>{it.title}</h4>
                <p style={{ fontSize: 13, color: 'rgba(230,232,255,0.7)' }}>{it.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer
        style={{
          marginTop: 90,
          paddingTop: 30,
          borderTop: '1px solid rgba(123,44,255,0.2)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 14,
          fontSize: 12,
          color: 'rgba(230,232,255,0.5)',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          fontFamily: 'Space Grotesk, sans-serif',
        }}
      >
        <span>© 2026 · Aira's Galaxy</span>
        <span>Crafted with cosmic curiosity ✦</span>
      </footer>
    </div>
  )
}
