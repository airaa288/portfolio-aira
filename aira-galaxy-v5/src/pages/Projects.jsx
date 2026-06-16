import { useEffect, useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import CardImage from '../components/CardImage'
import useGalaxyData from '../hooks/useGalaxyData'
import projectsSeed from '../data/projects'
import { isNew } from '../lib/isNew'

/* ─── language colour map ─────────────────────────────────────── */
const LANG_COLOR = {
  JavaScript: '#f7df1e', TypeScript: '#3178c6', Python: '#3572A5',
  HTML: '#e34c26', CSS: '#563d7c', Vue: '#41b883', React: '#61dafb',
  'Jupyter Notebook': '#da5b0b', PHP: '#4F5D95', Java: '#b07219',
  'C++': '#f34b7d', Go: '#00ADD8', Rust: '#dea584', Shell: '#89e051',
}
const langColor = (l) => LANG_COLOR[l] || '#a78bfa'

export default function Projects() {
  const [repos, setRepos]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const [filter, setFilter]   = useState('All')
  const [hovered, setHovered] = useState(null)

  const { items: dynamicItems } = useGalaxyData('projects', projectsSeed)
  const seedIds     = new Set(projectsSeed.map((s) => s.id))
  const customItems = dynamicItems.filter((it) => !seedIds.has(it.id))

  useEffect(() => {
    fetch('https://api.github.com/users/airaa288/repos')
      .then((res) => { if (!res.ok) throw new Error('Gagal fetch'); return res.json() })
      .then((data) => {
        const sorted = [...data].sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
        setRepos(sorted); setLoading(false)
      })
      .catch(() => { setError('Gagal memuat repositori dari GitHub.'); setLoading(false) })
  }, [])

  /* unique languages for filter pills */
  const languages = useMemo(() => {
    const langs = repos.map((r) => r.language).filter(Boolean)
    return ['All', ...Array.from(new Set(langs))]
  }, [repos])

  const filtered = filter === 'All' ? repos : repos.filter((r) => r.language === filter)

  /* deterministic starfield */
  const stars = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: (i * 53) % 100,
    top:  (i * 37) % 100,
    size: 1 + (i % 3) * 0.6,
    delay: (i % 7) * 0.3,
    color: i % 5 === 0 ? '#67e8f9' : i % 7 === 0 ? '#a78bfa' : '#fff',
  }))

  return (
    <div className="container" style={{ paddingTop: 60, paddingBottom: 100, position: 'relative' }}>

      {/* ── starfield ── */}
      <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
        {stars.map((s) => (
          <motion.span
            key={s.id}
            animate={{ opacity: [0.15, 0.95, 0.15], scale: [1, 1.4, 1] }}
            transition={{ duration: 3 + (s.id % 4), repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
            style={{
              position: 'absolute', left: `${s.left}%`, top: `${s.top}%`,
              width: s.size, height: s.size, borderRadius: '50%',
              background: s.color,
              boxShadow: `0 0 ${s.size * 4}px ${s.color}`,
            }}
          />
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <SectionHeader
          tag="Digital Space Station"
          title="Project Universe"
          subtitle="Setiap repositori adalah hologram terminal — terhubung langsung dengan GitHub Aira."
        />

        {/* ── GITHUB HEADER BANNER ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass glass-glow"
          style={{
            padding: '32px 36px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 20, marginBottom: 36,
            border: '1px solid rgba(167,139,250,0.4)',
            background: 'linear-gradient(135deg, rgba(123,44,255,0.14) 0%, rgba(8,4,24,0.94) 55%, rgba(34,211,238,0.08) 100%)',
            boxShadow: '0 0 70px rgba(123,44,255,0.3), 0 0 140px rgba(34,211,238,0.07)',
            position: 'relative', overflow: 'hidden', borderRadius: 20,
          }}
        >
          {/* animated scan-line */}
          <motion.div
            aria-hidden
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', repeatDelay: 4 }}
            style={{ position: 'absolute', left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, rgba(103,232,249,0.5), transparent)', pointerEvents: 'none', zIndex: 0 }}
          />
          {/* corner glows */}
          <div aria-hidden style={{ position: 'absolute', top: -50, right: -50, width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.2), transparent 70%)', pointerEvents: 'none' }} />
          <div aria-hidden style={{ position: 'absolute', bottom: -40, left: -40, width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(123,44,255,0.22), transparent 70%)', pointerEvents: 'none' }} />

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <motion.span
                animate={{ opacity: [1, 0.2, 1], boxShadow: ['0 0 8px #22d3ee', '0 0 20px #22d3ee', '0 0 8px #22d3ee'] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ width: 8, height: 8, borderRadius: '50%', background: '#22d3ee', display: 'inline-block' }}
              />
              <span style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#67e8f9', fontFamily: 'Space Grotesk, sans-serif' }}>Live Connection</span>
            </div>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 22, letterSpacing: '0.06em', lineHeight: 1.3 }}>
              github.com / <span style={{ color: '#a78bfa', textShadow: '0 0 24px rgba(167,139,250,0.7)' }}>airaa288</span>
            </div>
            <div style={{ fontSize: 13, color: 'rgba(230,232,255,0.6)', marginTop: 6, fontFamily: 'Space Grotesk, sans-serif' }}>
              {loading
                ? <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><LoadingDots /> Connecting to space station…</span>
                : error
                  ? <span style={{ color: '#f87171' }}>⚠ {error}</span>
                  : <span>
                      <span style={{ color: '#a78bfa', fontWeight: 700 }}>{repos.length}</span> repositori publik ·{' '}
                      <span style={{ color: '#67e8f9', fontWeight: 600 }}>{languages.length - 1}</span> bahasa ·{' '}
                      diurutkan dari yang terbaru
                    </span>
              }
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, position: 'relative', zIndex: 1 }}>
            {/* total repos badge */}
            {!loading && !error && (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
                style={{
                  display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'flex-end',
                }}
              >
                {[
                  { label: 'Repos', value: repos.length, color: '#a78bfa' },
                  { label: 'Stars', value: repos.reduce((s, r) => s + r.stargazers_count, 0), color: '#fbbf24' },
                  { label: 'Forks', value: repos.reduce((s, r) => s + r.forks_count, 0), color: '#67e8f9' },
                ].map((stat) => (
                  <div key={stat.label} style={{
                    textAlign: 'center', padding: '8px 16px', borderRadius: 12,
                    background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                  }}>
                    <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 18, color: stat.color, fontWeight: 700 }}>{stat.value}</div>
                    <div style={{ fontSize: 10, color: 'rgba(230,232,255,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            )}
            <a href="https://github.com/airaa288" target="_blank" rel="noreferrer" className="btn-cosmic">
              Visit GitHub →
            </a>
          </div>
        </motion.div>

        {/* ── LANGUAGE FILTER PILLS ── */}
        {!loading && !error && languages.length > 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}
          >
            {languages.map((lang) => (
              <motion.button
                key={lang}
                onClick={() => setFilter(lang)}
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
                style={{
                  padding: '6px 16px', borderRadius: 999, cursor: 'pointer',
                  fontFamily: 'Space Grotesk, sans-serif', fontSize: 12,
                  letterSpacing: '0.06em', border: 'none', outline: 'none',
                  transition: 'all 0.25s ease',
                  background: filter === lang
                    ? `linear-gradient(135deg, ${langColor(lang)}33, ${langColor(lang)}55)`
                    : 'rgba(255,255,255,0.05)',
                  color: filter === lang ? '#fff' : 'rgba(230,232,255,0.55)',
                  boxShadow: filter === lang
                    ? `0 0 16px ${langColor(lang)}55, inset 0 0 0 1px ${langColor(lang)}88`
                    : 'inset 0 0 0 1px rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}
              >
                {lang !== 'All' && (
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: langColor(lang), boxShadow: `0 0 6px ${langColor(lang)}`, display: 'inline-block', flexShrink: 0 }} />
                )}
                {lang}
                {lang !== 'All' && (
                  <span style={{ fontSize: 10, color: 'rgba(230,232,255,0.4)', marginLeft: 2 }}>
                    {repos.filter((r) => r.language === lang).length}
                  </span>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* ── LOADING ── */}
        {loading && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="glass"
            style={{ padding: 80, textAlign: 'center', color: 'rgba(230,232,255,0.6)', fontFamily: 'Space Grotesk, sans-serif', letterSpacing: '0.15em', borderRadius: 18 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              style={{ display: 'inline-block', fontSize: 36, marginBottom: 20, color: '#a78bfa' }}
            >◉</motion.div>
            <div style={{ fontSize: 14 }}>Memuat hologram repositori…</div>
          </motion.div>
        )}

        {/* ── REPO GRID ── */}
        {!loading && !error && (
          <AnimatePresence mode="popLayout">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px,1fr))', gap: 20 }}
            >
              {filtered.map((r, i) => (
                <RepoCard
                  key={r.id}
                  repo={r}
                  index={i}
                  isHovered={hovered === r.id}
                  onHover={setHovered}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {/* ── CUSTOM ENTRIES ── */}
        {customItems.length > 0 && (
          <section style={{ marginTop: 72 }}>
            <motion.div
              initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28 }}
            >
              <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, transparent, #67e8f9)' }} />
              <div style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#67e8f9', fontFamily: 'Space Grotesk, sans-serif', whiteSpace: 'nowrap' }}>
                ✦ Project Custom
              </div>
              <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg, #67e8f9, transparent)' }} />
            </motion.div>
            <CustomGrid items={customItems} />
          </section>
        )}
      </div>
    </div>
  )
}

/* ─── RepoCard ────────────────────────────────────────────────── */
function RepoCard({ repo: r, index: i, isHovered, onHover }) {
  const color = langColor(r.language)
  return (
    <motion.a
      href={r.html_url} target="_blank" rel="noreferrer"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: (i % 8) * 0.055 }}
      whileHover={{ y: -10, scale: 1.015 }}
      onHoverStart={() => onHover(r.id)}
      onHoverEnd={() => onHover(null)}
      className="glass glass-glow repo-card"
      style={{
        padding: 24, textDecoration: 'none', color: 'inherit',
        display: 'flex', flexDirection: 'column', gap: 14,
        minHeight: 230, position: 'relative', overflow: 'hidden',
        border: `1px solid ${isHovered ? `${color}55` : 'rgba(167,139,250,0.3)'}`,
        background: 'linear-gradient(160deg, rgba(18,10,38,0.9), rgba(6,3,20,0.96))',
        boxShadow: isHovered
          ? `0 20px 60px ${color}33, 0 0 0 1px ${color}44, inset 0 0 40px ${color}0a`
          : '0 12px 36px rgba(123,44,255,0.18), inset 0 0 24px rgba(103,232,249,0.04)',
        borderRadius: 18,
        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
      }}
    >
      {/* top accent bar — language colour */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${color}, #22d3ee, #ec4899)`, opacity: isHovered ? 1 : 0.65, transition: 'opacity 0.3s' }} />

      {/* scan-line on hover */}
      {isHovered && (
        <motion.div
          aria-hidden
          initial={{ y: '-100%' }} animate={{ y: '300%' }}
          transition={{ duration: 1.2, ease: 'linear' }}
          style={{ position: 'absolute', left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${color}88, transparent)`, pointerEvents: 'none', zIndex: 0 }}
        />
      )}

      {/* inner corner glow */}
      <div aria-hidden style={{ position: 'absolute', top: -24, right: -24, width: 90, height: 90, borderRadius: '50%', background: `radial-gradient(circle, ${color}22, transparent 70%)`, pointerEvents: 'none', transition: 'opacity 0.3s', opacity: isHovered ? 1 : 0.5 }} />

      {/* header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#67e8f9', fontFamily: 'Space Grotesk, sans-serif', display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ color: '#a78bfa' }}>▸</span> Hologram
        </div>
        <div style={{ display: 'flex', gap: 10, fontSize: 11, color: 'rgba(230,232,255,0.5)' }}>
          <span title="Stars" style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <span style={{ color: '#fbbf24' }}>★</span> {r.stargazers_count}
          </span>
          <span title="Forks" style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <span style={{ color: '#67e8f9' }}>⑂</span> {r.forks_count}
          </span>
        </div>
      </div>

      {/* repo name */}
      <h3 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 15, letterSpacing: '0.05em', margin: 0, color: '#fff', lineHeight: 1.4, position: 'relative', zIndex: 1 }}>
        {r.name}
      </h3>

      {/* description */}
      <p style={{ fontSize: 13, color: 'rgba(230,232,255,0.65)', flex: 1, lineHeight: 1.7, position: 'relative', zIndex: 1 }}>
        {r.description || <span style={{ fontStyle: 'italic', color: 'rgba(230,232,255,0.3)' }}>Tanpa deskripsi — masih dalam misi rahasia.</span>}
      </p>

      {/* footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 10, borderTop: '1px solid rgba(167,139,250,0.12)', position: 'relative', zIndex: 1 }}>
        <span style={{
          fontSize: 11, padding: '4px 12px', borderRadius: 999,
          background: `${color}18`, border: `1px solid ${color}44`,
          color: '#e2d9ff', letterSpacing: '0.05em',
          fontFamily: 'Space Grotesk, sans-serif',
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, boxShadow: `0 0 6px ${color}`, display: 'inline-block' }} />
          {r.language || '—'}
        </span>
        <motion.span
          animate={isHovered ? { x: [0, 4, 0] } : {}}
          transition={{ duration: 0.6, repeat: isHovered ? Infinity : 0 }}
          style={{ fontSize: 11, color: '#67e8f9', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: 4 }}
        >
          Open →
        </motion.span>
      </div>
    </motion.a>
  )
}

/* ─── LoadingDots ─────────────────────────────────────────────── */
function LoadingDots() {
  return (
    <span style={{ display: 'inline-flex', gap: 3, alignItems: 'center' }}>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.2, 1, 0.2], y: [0, -3, 0] }}
          transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.2, ease: 'easeInOut' }}
          style={{ width: 4, height: 4, borderRadius: '50%', background: '#67e8f9', display: 'inline-block' }}
        />
      ))}
    </span>
  )
}

/* ─── CustomGrid ──────────────────────────────────────────────── */
function CustomGrid({ items }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 20 }}>
      {items.map((it, i) => (
        <motion.div
          key={it.id}
          initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5, delay: (i % 6) * 0.07 }}
          whileHover={{ y: -7, boxShadow: '0 24px 60px rgba(123,44,255,0.3), 0 0 0 1px rgba(167,139,250,0.5)' }}
          className="glass glass-glow"
          style={{
            padding: 22, borderRadius: 18, position: 'relative',
            border: '1px solid rgba(167,139,250,0.3)',
            background: 'linear-gradient(160deg, rgba(18,10,38,0.9), rgba(6,3,20,0.96))',
            overflow: 'hidden',
            transition: 'box-shadow 0.3s ease',
          }}
        >
          {/* top accent bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, #ec4899, #a78bfa, #22d3ee)', opacity: 0.7 }} />

          {isNew(it) && (
            <motion.span
              animate={{ boxShadow: ['0 0 8px rgba(34,211,238,0.4)', '0 0 18px rgba(34,211,238,0.8)', '0 0 8px rgba(34,211,238,0.4)'] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                position: 'absolute', top: 14, right: 14, zIndex: 2,
                fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase',
                background: 'linear-gradient(120deg,#22d3ee,#a78bfa)',
                color: '#02020a', padding: '3px 9px', borderRadius: 999, fontWeight: 700,
              }}
            >NEW</motion.span>
          )}

          <CardImage src={it.image} alt={it.title} height={140} radius={12} seed={i} />
          <div style={{ fontSize: 10, letterSpacing: '0.3em', color: '#67e8f9', textTransform: 'uppercase', marginBottom: 6, marginTop: 4, fontFamily: 'Space Grotesk, sans-serif' }}>{it.date || '—'}</div>
          <h4 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 15, marginBottom: 8, color: '#fff', lineHeight: 1.4 }}>{it.title}</h4>
          <p style={{ fontSize: 13, color: 'rgba(230,232,255,0.7)', lineHeight: 1.65 }}>{it.description}</p>
        </motion.div>
      ))}
    </div>
  )
}
