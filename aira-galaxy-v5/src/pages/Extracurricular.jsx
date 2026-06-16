import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import useGalaxyData from '../hooks/useGalaxyData'
import extracurricularSeed from '../data/extracurricular'
import { isNew } from '../lib/isNew'

const accentPool = ['#67e8f9', '#a78bfa', '#f9a8d4', '#86efac', '#ffcc80']

// accent & extra fields for seed IDs
const SEED_META = {
  1: { icon: '⚛︎', accent: '#67e8f9', role: 'Anggota Riset', since: '2024', achievements: 4 },
  2: { icon: '⚜︎', accent: '#ffcc80', role: 'Pasukan Inti',  since: '2024', achievements: 6 },
  3: { icon: '✦',   accent: '#a78bfa', role: 'Anggota Aktif', since: '2025', achievements: 3 },
}

export default function Extracurricular() {
  const { items } = useGalaxyData('extracurricular', extracurricularSeed)

  // Merge: semua items dari storage (termasuk seed yang sudah diedit),
  // enriched dengan meta visual (icon, accent, role, dll)
  const merged = items.map((it, i) => {
    const meta = SEED_META[it.id] || {
      icon: '✦',
      accent: accentPool[(i + 2) % accentPool.length],
      role: 'Anggota',
      since: it.date || '—',
      achievements: 0,
    }
    
    // Melakukan pengecekan dan penggantian title jika nilainya 'SANKAR 45' menjadi 'SANKAR 65'
    const updatedTitle = it.title === 'SANKAR 45' ? 'SANKAR 65' : it.title;

    return {
      ...meta,
      ...it,
      title:        updatedTitle,
      icon:         it.icon         || meta.icon,
      accent:       meta.accent,
      role:         it.role         || meta.role,
      since:        it.date         || meta.since,
      achievements: it.achievements ?? meta.achievements,
    }
  })
  const [active, setActive] = useState(null)

  return (
    <div className="container" style={{ paddingTop: 60, paddingBottom: 100 }}>
      <SectionHeader
        tag="Cosmic Badge Collection"
        title="Stars in My Sky"
        subtitle="Holographic ID + scout patch — koleksi konstelasi ekstrakurikuler Aira."
        align="center"
      />

      {/* cosmic ornament strip */}
      <div aria-hidden style={{
        position: 'relative',
        height: 60, marginTop: 8, marginBottom: 8,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{
          position: 'absolute', left: 0, right: 0, top: '50%',
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.5), rgba(34,211,238,0.5), rgba(236,72,153,0.5), transparent)',
        }} />
        {[0,1,2,3,4].map((i) => (
          <motion.span
            key={i}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.15, 0.9] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
            style={{
              position: 'relative', margin: '0 22px',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 14,
              color: ['#a78bfa','#67e8f9','#ec4899','#67e8f9','#a78bfa'][i],
              filter: `drop-shadow(0 0 10px ${['#a78bfa','#67e8f9','#ec4899','#67e8f9','#a78bfa'][i]})`,
            }}
          >✦</motion.span>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginTop: 65 }}>
        {merged.map((e, i) => (
          <motion.button
            key={e.id}
            onClick={() => setActive(e)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (i % 6) * 0.08 }}
            whileHover={{ y: -8 }}
            className="ekskul-card glass glass-glow"
            style={{
              padding: 0,
              border: `1px solid ${e.accent}55`,
              borderRadius: 22,
              overflow: 'hidden',
              position: 'relative',
              background: 'linear-gradient(160deg, rgba(20,12,40,0.85), rgba(8,4,24,0.92))',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            {/* holographic shimmer strip */}
            <div className="holo-strip" style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 3,
              background: `linear-gradient(90deg, transparent, ${e.accent}, #fff, ${e.accent}, transparent)`,
              backgroundSize: '200% 100%',
            }} />

            {isNew(e) && (
              <span style={{ position: 'absolute', top: 14, right: 14, zIndex: 3, fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase', background: 'linear-gradient(120deg,#22d3ee,#a78bfa)', color: '#02020a', padding: '3px 9px', borderRadius: 999, fontWeight: 700 }}>NEW</span>
            )}

            {/* SCOUT PATCH BADGE */}
            <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 32 }}>
              <div style={{
                width: 130, height: 130, borderRadius: '50%',
                background: `radial-gradient(circle at 30% 30%, ${e.accent}33, transparent 70%), conic-gradient(from 0deg, ${e.accent}, #fff2, ${e.accent})`,
                padding: 4,
                boxShadow: `0 0 30px ${e.accent}66`,
                position: 'relative',
              }}>
                {/* dashed bordir ring */}
                <div style={{
                  position: 'absolute', inset: -4, borderRadius: '50%',
                  border: `1.5px dashed ${e.accent}aa`,
                }} />
                <div style={{
                  width: '100%', height: '100%', borderRadius: '50%',
                  background: '#02020a',
                  border: `2px solid ${e.accent}88`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  overflow: 'hidden', position: 'relative',
                }}>
                  {e.image ? (
                    <img src={e.image} alt={e.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={(ev) => { ev.target.style.display='none' }}/>
                  ) : (
                    <span style={{ fontSize: 48, color: e.accent, filter: `drop-shadow(0 0 12px ${e.accent})` }}>{e.icon || '✦'}</span>
                  )}
                </div>
              </div>
            </div>

            {/* ID CARD INFO */}
            <div style={{ padding: '22px 24px 24px' }}>
              <div style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: e.accent, marginBottom: 6 }}>
                ◉ MEMBER ID · {String(e.id).padStart(4, '0')}
              </div>
              <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 18, letterSpacing: '0.06em', color: '#fff', margin: 0 }}>{e.title}</h3>
              <p style={{ fontSize: 12.5, color: 'rgba(230,232,255,0.65)', marginTop: 8, lineHeight: 1.5 }}>{e.description}</p>

              <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, paddingTop: 14, borderTop: `1px dashed ${e.accent}33` }}>
                <Stat label="Role" value={e.role} />
                <Stat label="Since" value={e.since} />
                <Stat label="Awards" value={e.achievements} />
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            style={{ position: 'fixed', inset: 0, background: 'rgba(2,2,10,0.85)', backdropFilter: 'blur(20px)', zIndex: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              onClick={(ev) => ev.stopPropagation()}
              className="glass glass-glow"
              style={{ maxWidth: 600, width: '100%', padding: 32, borderRadius: 24, border: `1px solid ${active.accent}66` }}
            >
              <div style={{ fontSize: 10, letterSpacing: '0.3em', color: active.accent, textTransform: 'uppercase', marginBottom: 8 }}>◉ Member Card</div>
              <h3 className="glow-text" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 24, marginBottom: 12 }}>{active.title}</h3>
              <p style={{ fontSize: 14, color: 'rgba(230,232,255,0.65)' }}>{active.description}</p>
              <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                <Stat label="Role" value={active.role} />
                <Stat label="Since" value={active.since} />
                <Stat label="Awards" value={active.achievements} />
              </div>
              <button onClick={() => setActive(null)} className="btn-ghost" style={{ marginTop: 22 }}>Close ✕</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .ekskul-card:hover .holo-strip {
          animation: holoShift 2.4s linear infinite;
          height: 5px !important;
        }
        @keyframes holoShift {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 9, letterSpacing: '0.25em', color: 'rgba(230,232,255,0.5)', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 13, color: '#fff', marginTop: 4 }}>{value}</div>
    </div>
  )
}