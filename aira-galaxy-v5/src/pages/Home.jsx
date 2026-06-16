import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PlanetNav from '../components/PlanetNav'
import SectionHeader from '../components/SectionHeader'
import CosmicHorizon from '../components/CosmicHorizon'
import ConstellationFooter from '../components/ConstellationFooter'
import profile from '../assets/profile.png'

export default function Home() {
  return (
    <div className="container" style={{ paddingTop: 60, paddingBottom: 100 }}>
      {/* HERO */}
      <section
        style={{
          minHeight: '70vh',
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1.4fr) minmax(0,1fr)',
          gap: 60,
          alignItems: 'center',
        }}
        className="hero-grid"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="section-tag"
          >
            Central Galaxy · 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="glow-text"
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 'clamp(44px, 7vw, 88px)',
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '0.02em',
              margin: 0,
            }}
          >
            Almira <br />
            Lintang Calista
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            style={{
              marginTop: 24,
              fontSize: 16,
              maxWidth: 540,
              color: 'rgba(230,232,255,0.7)',
            }}
          >
            Siswi <strong style={{ color: '#fff' }}>XI RPL 1</strong> SMK Negeri 1 Purbalingga.
            Menjelajahi semesta digital melalui kode, desain UI/UX, dan visualisasi 3D.
            Selamat datang di galaksi pribadi Aira.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 36 }}
          >
            {['Fullstack Explorer', 'UI/UX Designer', 'Creative Student'].map((r) => (
              <span
                key={r}
                className="glass"
                style={{
                  padding: '10px 18px',
                  borderRadius: 999,
                  fontSize: 12,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  fontFamily: 'Space Grotesk, sans-serif',
                  color: '#c7b8ff',
                }}
              >
                ✦ {r}
              </span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            style={{ display: 'flex', gap: 14, marginTop: 36, flexWrap: 'wrap' }}
          >
            <Link to="/projects" className="btn-cosmic">Explore Projects →</Link>
            <Link to="/about" className="btn-ghost">About Galaxy</Link>
          </motion.div>
        </div>

        {/* ── Opsi A: Holographic Sphere ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          {/* deep nebula glow behind */}
          <div aria-hidden style={{
            position: 'absolute', width: 420, height: 420, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(123,44,255,0.35) 0%, rgba(34,211,238,0.18) 45%, transparent 70%)',
            filter: 'blur(40px)', pointerEvents: 'none',
          }} />

          {/* outer orbit ring 1 — slow spin */}
          <motion.div aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute', width: 360, height: 360, borderRadius: '50%',
              border: '1px solid rgba(103,232,249,0.3)',
              boxShadow: '0 0 18px rgba(103,232,249,0.12)',
              pointerEvents: 'none',
            }}
          >
            {/* orbit dot */}
            <div style={{
              position: 'absolute', top: -5, left: '50%', marginLeft: -5,
              width: 10, height: 10, borderRadius: '50%',
              background: '#67e8f9', boxShadow: '0 0 14px #67e8f9, 0 0 28px #67e8f9',
            }} />
          </motion.div>

          {/* outer orbit ring 2 — counter spin, tilted */}
          <motion.div aria-hidden
            animate={{ rotate: -360 }}
            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute', width: 320, height: 320, borderRadius: '50%',
              border: '1px solid rgba(167,139,250,0.25)',
              transform: 'rotateX(60deg)',
              pointerEvents: 'none',
            }}
          >
            <div style={{
              position: 'absolute', top: -4, left: '50%', marginLeft: -4,
              width: 8, height: 8, borderRadius: '50%',
              background: '#a78bfa', boxShadow: '0 0 12px #a78bfa',
            }} />
          </motion.div>

          {/* inner orbit ring 3 */}
          <motion.div aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute', width: 280, height: 280, borderRadius: '50%',
              border: '1px dashed rgba(236,72,153,0.2)',
              pointerEvents: 'none',
            }}
          >
            <div style={{
              position: 'absolute', bottom: -4, left: '50%', marginLeft: -4,
              width: 8, height: 8, borderRadius: '50%',
              background: '#ec4899', boxShadow: '0 0 12px #ec4899',
            }} />
          </motion.div>

          {/* conic spinning border ring around photo */}
          <motion.div aria-hidden
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute', width: 248, height: 248, borderRadius: '50%',
              background: 'conic-gradient(from 0deg, #7b2cff, #22d3ee, #ec4899, #a78bfa, #67e8f9, #7b2cff)',
              filter: 'blur(1.5px)',
              pointerEvents: 'none',
            }}
          />

          {/* photo sphere */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'relative', width: 236, height: 236, borderRadius: '50%',
              overflow: 'hidden', zIndex: 2,
              border: '3px solid rgba(255,255,255,0.08)',
              boxShadow: '0 0 60px rgba(123,44,255,0.6), 0 0 120px rgba(34,211,238,0.25)',
            }}
          >
            <img
              src={profile}
              alt="Aira Lintang Calista"
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(1.1) contrast(1.05)' }}
            />
            {/* holographic shimmer overlay */}
            <div aria-hidden style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(103,232,249,0.2) 0%, transparent 40%, rgba(236,72,153,0.15) 100%)',
              mixBlendMode: 'screen', pointerEvents: 'none',
            }} />
            {/* scan-line effect */}
            <div aria-hidden style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(103,232,249,0.03) 3px, rgba(103,232,249,0.03) 4px)',
              pointerEvents: 'none',
            }} />
          </motion.div>

          {/* floating micro-stars */}
          {[
            { angle: 15,  dist: 175, color: '#67e8f9', size: 5 },
            { angle: 80,  dist: 165, color: '#a78bfa', size: 4 },
            { angle: 145, dist: 180, color: '#ec4899', size: 5 },
            { angle: 210, dist: 170, color: '#67e8f9', size: 3 },
            { angle: 270, dist: 178, color: '#fbbf24', size: 4 },
            { angle: 330, dist: 168, color: '#a78bfa', size: 5 },
          ].map((s, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
              transition={{ duration: 2 + i * 0.4, repeat: Infinity, delay: i * 0.3 }}
              style={{
                position: 'absolute',
                width: s.size, height: s.size, borderRadius: '50%',
                background: s.color, boxShadow: `0 0 ${s.size * 3}px ${s.color}`,
                left: `calc(50% + ${Math.cos((s.angle * Math.PI) / 180) * s.dist}px)`,
                top:  `calc(50% + ${Math.sin((s.angle * Math.PI) / 180) * s.dist}px)`,
                marginLeft: -s.size / 2, marginTop: -s.size / 2,
                zIndex: 3,
              }}
            />
          ))}

          {/* "You are the centre" label */}
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50%)',
              fontSize: 9, letterSpacing: '0.35em', textTransform: 'uppercase',
              color: '#67e8f9', fontFamily: 'Space Grotesk, sans-serif',
              whiteSpace: 'nowrap', zIndex: 4,
            }}
          >
            ◉ Central Star
          </motion.div>
        </motion.div>
      </section>

      {/* PLANET NAV */}
      <section style={{ marginTop: 100 }}>
        <SectionHeader
          tag="Planet Navigation"
          title="Choose Your Dimension"
          subtitle="Setiap planet adalah dimensi berbeda — pilih satu untuk memulai perjalanan."
          align="center"
        />
        <PlanetNav />
      </section>

      {/* COSMIC HORIZON + CONSTELLATION FOOTER */}
      <CosmicHorizon />
      <ConstellationFooter />


      {/* QUICK STATS */}
      <section style={{ marginTop: 100 }}>
        <div
          className="glass glass-glow"
          style={{
            padding: 36,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 28,
            textAlign: 'center',
          }}
        >
          {[
            { v: 'XI', l: 'RPL 1' },
            { v: '03', l: 'Ekstrakurikuler' },
            { v: '∞', l: 'Curiosity' },
            { v: '2026', l: 'Edition' },
          ].map((s) => (
            <div key={s.l}>
              <div
                className="glow-text"
                style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: 48,
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                }}
              >
                {s.v}
              </div>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'rgba(230,232,255,0.6)',
                  marginTop: 6,
                }}
              >
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </div>
  )
}
