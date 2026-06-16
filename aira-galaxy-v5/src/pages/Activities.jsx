import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import CardImage from '../components/CardImage'
import useGalaxyData from '../hooks/useGalaxyData'
import activitiesSeed from '../data/activities'
import { isNew } from '../lib/isNew'
import KIR1 from '../assets/KIR.png'
import KIR2 from '../assets/KIR (2).png'
import Pramuka1 from '../assets/Pramuka.png'
import Pramuka2 from '../assets/Pramuka.jpeg'
import Saka1 from '../assets/Saka Bhayangkara.png'
import Saka2 from '../assets/Saka Bhayangkara (2).png'

const memories = [
  { img: KIR1,    title: 'KIR — Karya Ilmiah Remaja',    tag: 'Riset · Eksplorasi',   desc: 'Momen riset bersama tim KIR. Belajar merumuskan ide menjadi karya ilmiah yang bermakna.' },
  { img: Pramuka1,title: 'SANKAR 65 — Pasukan Inti',      tag: 'Disiplin · Leadership', desc: 'Latihan rutin Pramuka SANKAR 65. Membangun mental, kekompakan, dan kepemimpinan.' },
  { img: Saka1,   title: 'Saka Bhayangkara Purbalingga',  tag: 'Bela Negara · Sosial',  desc: 'Kegiatan Saka Bhayangkara — pengabdian masyarakat dan latihan keterampilan bela negara.' },
  { img: KIR2,    title: 'KIR — Diskusi Tim',             tag: 'Kolaborasi',            desc: 'Sesi diskusi penelitian — bagian penting dari proses kreatif KIR.' },
  { img: Pramuka2,title: 'Kegiatan Pramuka',              tag: 'Outdoor',               desc: 'Aktivitas lapangan Pramuka — alam menjadi ruang belajar yang berbeda.' },
  { img: Saka2,   title: 'Saka Bhayangkara — Aksi',       tag: 'Komunitas',             desc: 'Aksi nyata Saka Bhayangkara dalam kegiatan sosial bersama masyarakat.' },
]

const SLOTS = [
  { x: 12, y: 18, size: 230 },
  { x: 56, y: 8,  size: 200 },
  { x: 78, y: 30, size: 220 },
  { x: 8,  y: 52, size: 210 },
  { x: 40, y: 42, size: 240 },
  { x: 70, y: 60, size: 215 },
  { x: 22, y: 78, size: 205 },
  { x: 55, y: 80, size: 220 },
  { x: 85, y: 78, size: 200 },
  { x: 35, y: 16, size: 195 },
  { x: 12, y: 38, size: 200 },
  { x: 64, y: 38, size: 210 },
]

/* deterministic background stars for the stage */
const BG_STARS = Array.from({ length: 110 }, (_, i) => ({
  id: i,
  x: (i * 53 + 7)  % 100,
  y: (i * 37 + 11) % 100,
  r: 0.5 + (i % 4) * 0.4,
  delay: (i % 7) * 0.35,
  dur: 2 + (i % 6) * 0.55,
  color: i % 5 === 0 ? '#67e8f9' : i % 8 === 0 ? '#a78bfa' : i % 11 === 0 ? '#ec4899' : '#fff',
}))

/* warp speed streaks across the stage */
const WARPS = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  y:   (i * 47) % 98 + 1,
  x:   (i * 31) % 60,
  len: 4 + (i % 6) * 3.5,
  op:  0.08 + (i % 5) * 0.06,
  color: i % 3 === 0 ? '#67e8f9' : i % 3 === 1 ? '#a78bfa' : '#fff',
}))

/* tag accent colours */
const TAG_COLORS = ['#22d3ee', '#a78bfa', '#ec4899', '#67e8f9', '#fbbf24', '#7b2cff']
const tagColor = (i) => TAG_COLORS[i % TAG_COLORS.length]

export default function Activities() {
  const [active, setActive]     = useState(null)
  const [hoverIdx, setHoverIdx] = useState(null)
  const { items: dynamicItems } = useGalaxyData('activities', activitiesSeed)
  const seedIds  = new Set(activitiesSeed.map((s) => s.id))
  const newItems = dynamicItems.filter((it) => !seedIds.has(it.id))

  const allMemories = useMemo(() => {
    const base = memories.map((m, i) => ({ ...m, _id: `m-${i}` }))
    const fromCrud = newItems.map((it) => ({
      img: it.image || '',
      title: it.title,
      tag: it.date || 'New Memory',
      desc: it.description || '',
      _id: `c-${it.id}`,
      isNewBadge: isNew(it),
    }))
    return [...base, ...fromCrud]
  }, [newItems])

  const placed = allMemories.map((m, i) => ({ ...m, slot: SLOTS[i % SLOTS.length], i }))

  return (
    <div className="container" style={{ paddingTop: 60, paddingBottom: 100, position: 'relative' }}>
      <SectionHeader
        tag="Memory Constellation"
        title="Activities & Memories"
        subtitle="Setiap memori adalah bintang. Klik untuk melihat ceritanya lebih dekat."
      />

      {newItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#67e8f9', marginBottom: 18, fontFamily: 'Space Grotesk, sans-serif' }}
        >
          <motion.span
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{ width: 6, height: 6, borderRadius: '50%', background: '#67e8f9', boxShadow: '0 0 8px #67e8f9', display: 'inline-block' }}
          />
          ✦ {newItems.length} memori baru ditambahkan dari Control Panel
        </motion.div>
      )}

      {/* ── Desktop scatter constellation map ── */}
      <div
        className="memory-stage"
        style={{
          position: 'relative', width: '100%', height: 1100, marginTop: 30,
          borderRadius: 24,
          background: 'linear-gradient(160deg, #06021a 0%, #080320 30%, #030d1f 60%, #060118 100%)',
          border: '1px solid rgba(167,139,250,0.18)',
          overflow: 'hidden',
          boxShadow: '0 0 80px rgba(123,44,255,0.12), inset 0 0 120px rgba(123,44,255,0.06)',
        }}
      >
        {/* animated nebula orbs — Framer Motion breathing */}
        <motion.div aria-hidden
          animate={{ opacity: [0.18, 0.38, 0.18], scale: [1, 1.12, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: '5%', left: '2%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(123,44,255,0.28), transparent 65%)', pointerEvents: 'none', zIndex: 0 }}
        />
        <motion.div aria-hidden
          animate={{ opacity: [0.14, 0.3, 0.14], scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{ position: 'absolute', top: '40%', right: '3%', width: 380, height: 380, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.22), transparent 65%)', pointerEvents: 'none', zIndex: 0 }}
        />
        <motion.div aria-hidden
          animate={{ opacity: [0.12, 0.26, 0.12], scale: [1, 1.1, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          style={{ position: 'absolute', bottom: '8%', left: '25%', width: 340, height: 340, borderRadius: '50%', background: 'radial-gradient(circle, rgba(236,72,153,0.2), transparent 65%)', pointerEvents: 'none', zIndex: 0 }}
        />
        <motion.div aria-hidden
          animate={{ opacity: [0.1, 0.22, 0.1], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
          style={{ position: 'absolute', top: '20%', right: '30%', width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(167,139,250,0.18), transparent 65%)', pointerEvents: 'none', zIndex: 0 }}
        />
        {/* stage background stars */}
        {BG_STARS.map((s) => (
          <motion.span
            key={s.id}
            aria-hidden
            animate={{ opacity: [0.15, 1, 0.15], scale: [1, 1.6, 1] }}
            transition={{ duration: s.dur, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              left: `${s.x}%`, top: `${s.y}%`,
              width: s.r * 2, height: s.r * 2,
              borderRadius: '50%',
              background: s.color,
              boxShadow: `0 0 ${s.r * 8}px ${s.color}`,
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
        ))}

        {/* ── SVG background layer: grid + nebula + aurora + warps ── */}
        <svg
          aria-hidden
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
        >
          <defs>
            {/* large nebula centre */}
            <radialGradient id="nb-c" cx="50%" cy="45%" r="55%">
              <stop offset="0%"   stopColor="#7b2cff" stopOpacity="0.18"/>
              <stop offset="45%"  stopColor="#4f46e5" stopOpacity="0.08"/>
              <stop offset="100%" stopColor="#000"    stopOpacity="0"/>
            </radialGradient>
            {/* nebula top-left */}
            <radialGradient id="nb-tl" cx="8%" cy="12%" r="40%">
              <stop offset="0%"   stopColor="#7b2cff" stopOpacity="0.22"/>
              <stop offset="100%" stopColor="#000"    stopOpacity="0"/>
            </radialGradient>
            {/* nebula top-right */}
            <radialGradient id="nb-tr" cx="92%" cy="10%" r="38%">
              <stop offset="0%"   stopColor="#22d3ee" stopOpacity="0.18"/>
              <stop offset="100%" stopColor="#000"    stopOpacity="0"/>
            </radialGradient>
            {/* nebula mid-right */}
            <radialGradient id="nb-mr" cx="95%" cy="55%" r="35%">
              <stop offset="0%"   stopColor="#ec4899" stopOpacity="0.14"/>
              <stop offset="100%" stopColor="#000"    stopOpacity="0"/>
            </radialGradient>
            {/* nebula bottom-left */}
            <radialGradient id="nb-bl" cx="5%" cy="90%" r="38%">
              <stop offset="0%"   stopColor="#22d3ee" stopOpacity="0.16"/>
              <stop offset="100%" stopColor="#000"    stopOpacity="0"/>
            </radialGradient>
            {/* nebula bottom-right */}
            <radialGradient id="nb-br" cx="88%" cy="88%" r="36%">
              <stop offset="0%"   stopColor="#a78bfa" stopOpacity="0.15"/>
              <stop offset="100%" stopColor="#000"    stopOpacity="0"/>
            </radialGradient>
            {/* aurora horizontal band */}
            <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#7b2cff" stopOpacity="0"/>
              <stop offset="20%"  stopColor="#7b2cff" stopOpacity="0.12"/>
              <stop offset="50%"  stopColor="#22d3ee" stopOpacity="0.16"/>
              <stop offset="80%"  stopColor="#ec4899" stopOpacity="0.1"/>
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0"/>
            </linearGradient>
            {/* second aurora band */}
            <linearGradient id="aurora2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#22d3ee" stopOpacity="0"/>
              <stop offset="30%"  stopColor="#22d3ee" stopOpacity="0.1"/>
              <stop offset="60%"  stopColor="#a78bfa" stopOpacity="0.13"/>
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/>
            </linearGradient>
          </defs>

          {/* nebula fills */}
          <rect x="0" y="0" width="100" height="100" fill="url(#nb-c)"/>
          <rect x="0" y="0" width="100" height="100" fill="url(#nb-tl)"/>
          <rect x="0" y="0" width="100" height="100" fill="url(#nb-tr)"/>
          <rect x="0" y="0" width="100" height="100" fill="url(#nb-mr)"/>
          <rect x="0" y="0" width="100" height="100" fill="url(#nb-bl)"/>
          <rect x="0" y="0" width="100" height="100" fill="url(#nb-br)"/>

          {/* aurora bands */}
          <rect x="0" y="30" width="100" height="18" fill="url(#aurora)"  opacity="0.9"/>
          <rect x="0" y="62" width="100" height="14" fill="url(#aurora2)" opacity="0.8"/>

          {/* perspective grid — horizontal lines */}
          {Array.from({ length: 18 }, (_, i) => {
            const y   = 5 + i * 5.3
            const op  = 0.04 + (i % 3) * 0.025
            return <line key={`gh${i}`} x1="0" y1={y} x2="100" y2={y} stroke="#a78bfa" strokeWidth="0.15" strokeOpacity={op}/>
          })}
          {/* perspective grid — vertical lines */}
          {Array.from({ length: 24 }, (_, i) => {
            const x  = i * 4.3
            const op = 0.03 + (i % 4) * 0.02
            return <line key={`gv${i}`} x1={x} y1="0" x2={x} y2="100" stroke="#67e8f9" strokeWidth="0.12" strokeOpacity={op}/>
          })}

          {/* warp speed streaks */}
          {WARPS.map((w) => (
            <line key={w.id}
              x1={w.x} y1={w.y} x2={w.x + w.len} y2={w.y}
              stroke={w.color} strokeWidth="0.25" strokeOpacity={w.op} strokeLinecap="round"
            />
          ))}

          {/* subtle diagonal accent lines */}
          <line x1="0"  y1="0"   x2="30" y2="100" stroke="#7b2cff" strokeWidth="0.1" strokeOpacity="0.06"/>
          <line x1="70" y1="0"   x2="100" y2="100" stroke="#22d3ee" strokeWidth="0.1" strokeOpacity="0.05"/>
          <line x1="0"  y1="100" x2="40" y2="0"   stroke="#ec4899" strokeWidth="0.1" strokeOpacity="0.04"/>
        </svg>

        {/* SVG constellation lines */}
        <svg
          width="100%" height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}
        >
          <defs>
            <filter id="line-glow">
              <feGaussianBlur stdDeviation="0.4" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          {placed.map((m, i) => {
            const next  = placed[(i + 1) % placed.length]
            const isLit = hoverIdx === i || hoverIdx === (i + 1) % placed.length
            return (
              <line
                key={i}
                x1={m.slot.x}    y1={m.slot.y}
                x2={next.slot.x} y2={next.slot.y}
                stroke={isLit ? '#67e8f9' : 'rgba(167,139,250,0.2)'}
                strokeWidth={isLit ? 0.22 : 0.09}
                filter={isLit ? 'url(#line-glow)' : undefined}
                style={{ transition: 'all .35s ease' }}
              />
            )
          })}
          {/* dot at each node position */}
          {placed.map((m, i) => {
            const isLit = hoverIdx === i
            return (
              <circle
                key={`dot-${i}`}
                cx={m.slot.x} cy={m.slot.y} r={isLit ? 0.7 : 0.4}
                fill={isLit ? '#67e8f9' : 'rgba(167,139,250,0.5)'}
                style={{ transition: 'all .3s ease', filter: isLit ? 'drop-shadow(0 0 1.5px #67e8f9)' : 'none' }}
              />
            )
          })}
        </svg>

        {/* memory cards */}
        {placed.map((m) => {
          const tc = tagColor(m.i)
          return (
            <motion.button
              key={m._id}
              onClick={() => setActive(m)}
              onMouseEnter={() => setHoverIdx(m.i)}
              onMouseLeave={() => setHoverIdx(null)}
              initial={{ opacity: 0, scale: 0.88, y: 12 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: (m.i % 6) * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.06, y: -6 }}
              className="glass glass-glow memory-star"
              style={{
                position: 'absolute',
                top: `${m.slot.y}%`,
                left: `${m.slot.x}%`,
                transform: 'translate(-50%, -50%)',
                width: m.slot.size,
                padding: 0,
                border: `1px solid ${hoverIdx === m.i ? tc + '66' : 'rgba(167,139,250,0.25)'}`,
                background: 'linear-gradient(160deg, rgba(14,6,36,0.92), rgba(4,2,16,0.96))',
                borderRadius: 18,
                overflow: 'hidden',
                cursor: 'pointer',
                textAlign: 'left',
                zIndex: hoverIdx === m.i ? 10 : 2,
                boxShadow: hoverIdx === m.i
                  ? `0 20px 60px ${tc}33, 0 0 0 1px ${tc}44, inset 0 0 30px ${tc}08`
                  : '0 8px 32px rgba(123,44,255,0.18)',
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              {/* top accent bar — unique colour per card */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2, zIndex: 3,
                background: `linear-gradient(90deg, ${tc}, #22d3ee, transparent)`,
                opacity: hoverIdx === m.i ? 1 : 0.55,
                transition: 'opacity 0.3s',
              }} />

              {/* image */}
              <div style={{ position: 'relative' }}>
                <CardImage src={m.img} alt={m.title} height={130} radius={0} seed={m.i} />

                {/* image overlay on hover */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: `linear-gradient(180deg, transparent 40%, rgba(4,2,16,0.85) 100%)`,
                  pointerEvents: 'none',
                }} />

                {/* tag badge */}
                <div style={{
                  position: 'absolute', top: 10, left: 10,
                  fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: tc, background: 'rgba(2,2,10,0.72)',
                  padding: '4px 9px', borderRadius: 999,
                  border: `1px solid ${tc}55`,
                  fontFamily: 'Space Grotesk, sans-serif',
                  backdropFilter: 'blur(8px)',
                  display: 'flex', alignItems: 'center', gap: 5,
                }}>
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: tc, boxShadow: `0 0 5px ${tc}`, display: 'inline-block' }} />
                  {m.tag}
                </div>

                {m.isNewBadge && (
                  <span style={{
                    position: 'absolute', top: 10, right: 10,
                    fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase',
                    background: 'linear-gradient(120deg,#22d3ee,#a78bfa)',
                    color: '#02020a', padding: '3px 8px', borderRadius: 999, fontWeight: 700,
                    boxShadow: '0 0 10px rgba(34,211,238,0.5)',
                  }}>NEW</span>
                )}
              </div>

              {/* card body */}
              <div style={{ padding: '12px 14px 16px', position: 'relative' }}>
                {/* scan-line on hover */}
                {hoverIdx === m.i && (
                  <motion.div
                    aria-hidden
                    initial={{ scaleX: 0, opacity: 0 }} animate={{ scaleX: 1, opacity: 1 }}
                    style={{
                      position: 'absolute', top: 0, left: 14, right: 14, height: 1,
                      background: `linear-gradient(90deg, transparent, ${tc}66, transparent)`,
                      transformOrigin: 'left',
                    }}
                  />
                )}
                <h3 style={{
                  fontFamily: 'Orbitron, sans-serif', fontSize: 13,
                  letterSpacing: '0.05em', marginBottom: 5, color: '#fff', lineHeight: 1.35,
                }}>{m.title}</h3>
                <p style={{ fontSize: 11.5, color: 'rgba(230,232,255,0.6)', lineHeight: 1.55 }}>
                  {m.desc.length > 70 ? m.desc.slice(0, 68) + '…' : m.desc}
                </p>
                {/* footer hint */}
                <div style={{
                  marginTop: 10, paddingTop: 8,
                  borderTop: '1px solid rgba(167,139,250,0.1)',
                  display: 'flex', justifyContent: 'flex-end',
                  fontSize: 10, color: tc, letterSpacing: '0.1em',
                  opacity: hoverIdx === m.i ? 1 : 0,
                  transition: 'opacity 0.25s ease',
                  fontFamily: 'Space Grotesk, sans-serif',
                }}>
                  Lihat detail →
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* ── Mobile grid fallback ── */}
      <div
        className="memory-grid-fallback"
        style={{ display: 'none', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20, marginTop: 30 }}
      >
        {placed.map((m) => {
          const tc = tagColor(m.i)
          return (
            <motion.button
              key={m._id + '-m'}
              onClick={() => setActive(m)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (m.i % 4) * 0.07 }}
              whileHover={{ y: -6 }}
              className="glass glass-glow"
              style={{
                padding: 0, border: `1px solid ${tc}33`,
                background: 'linear-gradient(160deg, rgba(14,6,36,0.92), rgba(4,2,16,0.96))',
                borderRadius: 18, overflow: 'hidden', textAlign: 'left', cursor: 'pointer',
                boxShadow: '0 8px 32px rgba(123,44,255,0.18)',
              }}
            >
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${tc}, #22d3ee, transparent)`, opacity: 0.7 }} />
              <div style={{ position: 'relative' }}>
                <CardImage src={m.img} alt={m.title} height={130} radius={0} seed={m.i} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, rgba(4,2,16,0.85) 100%)', pointerEvents: 'none' }} />
                <div style={{
                  position: 'absolute', top: 10, left: 10,
                  fontSize: 9, letterSpacing: '0.22em', textTransform: 'uppercase',
                  color: tc, background: 'rgba(2,2,10,0.72)',
                  padding: '4px 9px', borderRadius: 999, border: `1px solid ${tc}55`,
                  fontFamily: 'Space Grotesk, sans-serif',
                  display: 'flex', alignItems: 'center', gap: 5,
                }}>
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: tc, display: 'inline-block' }} />
                  {m.tag}
                </div>
              </div>
              <div style={{ padding: '12px 14px 16px' }}>
                <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 13, color: '#fff', marginBottom: 5, lineHeight: 1.35 }}>{m.title}</h3>
                <p style={{ fontSize: 11.5, color: 'rgba(230,232,255,0.6)', lineHeight: 1.55 }}>
                  {m.desc.length > 80 ? m.desc.slice(0, 78) + '…' : m.desc}
                </p>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* ── Modal ── */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setActive(null)}
            style={{
              position: 'fixed', inset: 0,
              background: 'rgba(2,2,10,0.88)',
              backdropFilter: 'blur(24px)',
              zIndex: 80,
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass glass-glow"
              style={{
                width: '100%', maxWidth: 720,
                padding: 0, overflow: 'hidden', borderRadius: 24,
                border: `1px solid ${tagColor(active.i)}44`,
                background: 'linear-gradient(160deg, rgba(14,6,36,0.97), rgba(4,2,16,0.99))',
                boxShadow: `0 0 80px ${tagColor(active.i)}22, 0 40px 100px rgba(0,0,0,0.6)`,
                position: 'relative',
              }}
            >
              {/* top accent bar */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2, zIndex: 3,
                background: `linear-gradient(90deg, ${tagColor(active.i)}, #22d3ee, #ec4899)`,
              }} />

              {/* corner glows */}
              <div aria-hidden style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: '50%', background: `radial-gradient(circle, ${tagColor(active.i)}22, transparent 70%)`, pointerEvents: 'none', zIndex: 0 }} />
              <div aria-hidden style={{ position: 'absolute', bottom: -40, left: -40, width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.12), transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

              {/* image */}
              <div style={{ position: 'relative' }}>
                <CardImage src={active.img} alt={active.title} height={360} radius={0} seed={active.i} />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(180deg, transparent 45%, rgba(4,2,16,0.95) 100%)',
                  pointerEvents: 'none',
                }} />
                {/* tag on image */}
                <div style={{
                  position: 'absolute', bottom: 20, left: 28,
                  fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase',
                  color: tagColor(active.i),
                  fontFamily: 'Space Grotesk, sans-serif',
                  display: 'flex', alignItems: 'center', gap: 7,
                }}>
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    style={{ width: 6, height: 6, borderRadius: '50%', background: tagColor(active.i), boxShadow: `0 0 8px ${tagColor(active.i)}`, display: 'inline-block' }}
                  />
                  {active.tag}
                </div>
              </div>

              {/* content */}
              <div style={{ padding: '24px 28px 28px', position: 'relative', zIndex: 1 }}>
                <h3
                  className="glow-text"
                  style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 22, marginBottom: 14, lineHeight: 1.25 }}
                >{active.title}</h3>
                <p style={{ fontSize: 14.5, color: 'rgba(230,232,255,0.72)', lineHeight: 1.8 }}>{active.desc}</p>
                <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => setActive(null)}
                    className="btn-ghost"
                    style={{ fontSize: 12, letterSpacing: '0.1em' }}
                  >Close ✕</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .memory-star {
          transition: border-color 0.3s ease, box-shadow 0.3s ease !important;
        }
        @media (max-width: 900px) {
          .memory-stage { display: none !important; }
          .memory-grid-fallback { display: grid !important; }
        }
      `}</style>
    </div>
  )
}
