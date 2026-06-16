import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useGalaxyData from '../hooks/useGalaxyData'
import activitiesSeed from '../data/activities'
import projectsSeed from '../data/projects'
import extracurricularSeed from '../data/extracurricular'
import growthSeed from '../data/growth'
import pklSeed from '../data/pkl'

/**
 * GalaxyControlPanel — floating CRUD panel.
 * Mengikuti sistem CRUD dari project Reactt (tambah, edit, hapus, state)
 * dengan tampilan disesuaikan tema Galaxy: glassmorphism + neon glow.
 */

const DATASETS = [
  { key: 'activities', label: 'Activities', seed: activitiesSeed },
  { key: 'projects', label: 'Projects', seed: projectsSeed },
  { key: 'extracurricular', label: 'Extracurricular', seed: extracurricularSeed },
  { key: 'growth', label: 'Growth', seed: growthSeed },
  { key: 'pkl', label: 'PKL', seed: pklSeed },
]

export default function GalaxyControlPanel() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(DATASETS[0].key)

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ y: { duration: 4, repeat: Infinity, ease: 'easeInOut' } }}
        aria-label="Open Galaxy Control Panel"
        style={{
          position: 'fixed',
          right: 22,
          bottom: 22,
          zIndex: 80,
          padding: '12px 18px',
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 11,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: '#02020a',
          background: 'linear-gradient(120deg,#67e8f9,#a78bfa)',
          border: '1px solid rgba(255,255,255,0.25)',
          borderRadius: 999,
          cursor: 'pointer',
          boxShadow: '0 18px 50px rgba(123,44,255,0.55), 0 0 24px rgba(103,232,249,0.4)',
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span style={{ fontSize: 14 }}>✦</span> Galaxy Control Panel
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 90,
              background: 'rgba(2,2,10,0.65)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 16,
            }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.94, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 20 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: 'min(960px, 100%)',
                maxHeight: '90vh',
                overflowY: 'auto',
                borderRadius: 22,
                padding: 28,
                background:
                  'linear-gradient(160deg, rgba(20,12,40,0.85), rgba(8,4,24,0.92))',
                border: '1px solid rgba(167,139,250,0.35)',
                boxShadow:
                  '0 30px 100px rgba(123,44,255,0.45), inset 0 0 60px rgba(103,232,249,0.06)',
                color: '#fafafa',
                fontFamily: "'Inter Tight', sans-serif",
                position: 'relative',
              }}
            >
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                style={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  width: 36,
                  height: 36,
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.15)',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: 16,
                }}
              >
                ✕
              </button>

              <div
                style={{
                  fontSize: 11,
                  letterSpacing: '0.4em',
                  textTransform: 'uppercase',
                  color: '#67e8f9',
                  marginBottom: 8,
                  fontFamily: 'Orbitron, sans-serif',
                }}
              >
                ◉ Galaxy Control Panel
              </div>
              <h2
                className="glow-text"
                style={{
                  margin: 0,
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: 26,
                  letterSpacing: '0.05em',
                }}
              >
                Aira's Universe Manager
              </h2>
              <p style={{ marginTop: 8, color: 'rgba(230,232,255,0.7)', fontSize: 13.5 }}>
                Kelola data Activities, Projects, Extracurricular, Growth, dan PKL.
                Perubahan otomatis tersimpan & ter-update tanpa reload.
              </p>

              {/* dataset tabs */}
              <div
                style={{
                  marginTop: 22,
                  display: 'flex',
                  gap: 8,
                  flexWrap: 'wrap',
                }}
              >
                {DATASETS.map((d) => {
                  const isActive = active === d.key
                  return (
                    <button
                      key={d.key}
                      onClick={() => setActive(d.key)}
                      style={{
                        padding: '8px 16px',
                        borderRadius: 999,
                        fontFamily: 'Space Grotesk, sans-serif',
                        fontSize: 12,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        background: isActive
                          ? 'linear-gradient(120deg,#7b2cff,#22d3ee)'
                          : 'rgba(255,255,255,0.04)',
                        color: isActive ? '#02020a' : 'rgba(230,232,255,0.75)',
                        border: isActive
                          ? '1px solid rgba(255,255,255,0.4)'
                          : '1px solid rgba(255,255,255,0.1)',
                        fontWeight: 600,
                        transition: 'all .25s ease',
                      }}
                    >
                      {d.label}
                    </button>
                  )
                })}
              </div>

              {active === 'pkl' ? (
                <PKLLockedPortal />
              ) : (
                <DatasetEditor key={active} datasetKey={active}
                  seed={DATASETS.find((d) => d.key === active).seed} />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function DatasetEditor({ datasetKey, seed }) {
  const { items, add, update, remove, reset } = useGalaxyData(datasetKey, seed)
  const [editId, setEditId] = useState(null)
  const emptyForm = { title: '', description: '', image: '', date: '', source: 'github' }
  const [form, setForm] = useState(emptyForm)
  const [imgError, setImgError] = useState('')

  const startEdit = (item) => {
    setEditId(item.id)
    setForm({
      title: item.title || '',
      description: item.description || '',
      image: item.image || '',
      date: item.date || '',
      source: item.source || 'github',
    })
    setImgError('')
  }

  const resetForm = () => {
    setEditId(null)
    setForm(emptyForm)
    setImgError('')
  }

  const onPickImage = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setImgError('File harus berupa gambar.')
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setImgError('Ukuran maksimal 2 MB.')
      return
    }
    setImgError('')
    const reader = new FileReader()
    reader.onload = () => setForm((f) => ({ ...f, image: reader.result }))
    reader.readAsDataURL(file)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    if (editId != null) {
      update(editId, form)
    } else {
      add({ ...form })
    }
    resetForm()
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: 12,
    border: '1px solid rgba(167,139,250,0.25)',
    background: 'rgba(255,255,255,0.04)',
    color: '#fafafa',
    fontSize: 13.5,
    fontFamily: "'Inter Tight', sans-serif",
    outline: 'none',
  }

  const filteredCount = useMemo(() => items.length, [items])

  return (
    <div style={{ marginTop: 22 }}>
      {/* form */}
      <form
        onSubmit={onSubmit}
        style={{
          display: 'grid',
          gap: 12,
          padding: 18,
          borderRadius: 16,
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          backdropFilter: 'blur(16px)',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <input
            style={{ ...inputStyle, borderColor: form.title.trim() ? 'rgba(167,139,250,0.25)' : 'rgba(236,72,153,0.45)' }}
            placeholder="Title (wajib)"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            style={inputStyle}
            placeholder="Date (e.g. 2026)"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
        </div>
        <div>
          <label
            style={{
              display: 'block',
              fontSize: 11,
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'rgba(230,232,255,0.55)',
              marginBottom: 8,
            }}
          >
            Foto (opsional · max 2MB)
          </label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="file"
              accept="image/*"
              onChange={onPickImage}
              style={{
                flex: 1,
                minWidth: 220,
                padding: '10px 12px',
                borderRadius: 12,
                border: '1px solid rgba(167,139,250,0.25)',
                background: 'rgba(255,255,255,0.04)',
                color: '#fafafa',
                fontSize: 12,
                fontFamily: "'Inter Tight', sans-serif",
              }}
            />
            {form.image && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <img
                  src={form.image}
                  alt="preview"
                  style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 8, border: '1px solid rgba(167,139,250,0.4)' }}
                />
                <button
                  type="button"
                  onClick={() => setForm({ ...form, image: '' })}
                  style={{
                    padding: '6px 10px',
                    borderRadius: 999,
                    background: 'transparent',
                    border: '1px solid rgba(236,72,153,0.4)',
                    color: '#f9a8d4',
                    cursor: 'pointer',
                    fontSize: 11,
                  }}
                >
                  Hapus
                </button>
              </div>
            )}
          </div>
          {imgError && (
            <div style={{ marginTop: 6, fontSize: 11, color: '#f9a8d4' }}>{imgError}</div>
          )}
        </div>
        <textarea
          style={{ ...inputStyle, minHeight: 80, resize: 'vertical' }}
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="submit"
            style={{
              padding: '12px 22px',
              borderRadius: 12,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: '0.05em',
              color: '#02020a',
              background: 'linear-gradient(135deg,#a78bfa,#67e8f9)',
              boxShadow: '0 12px 30px rgba(167,139,250,0.4)',
            }}
          >
            {editId != null ? 'Save changes' : 'Add entry'}
          </button>
          {editId != null && (
            <button
              type="button"
              onClick={resetForm}
              style={{
                padding: '12px 18px',
                borderRadius: 12,
                background: 'transparent',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#fff',
                cursor: 'pointer',
                fontSize: 13,
              }}
            >
              Cancel
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (confirm('Reset to default seed data?')) {
                reset()
                resetForm()
              }
            }}
            style={{
              marginLeft: 'auto',
              padding: '12px 16px',
              borderRadius: 12,
              background: 'transparent',
              border: '1px solid rgba(236,72,153,0.4)',
              color: '#f9a8d4',
              cursor: 'pointer',
              fontSize: 12,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            Reset
          </button>
        </div>
      </form>

      {/* list */}
      <div
        style={{
          marginTop: 18,
          fontSize: 11,
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color: 'rgba(230,232,255,0.5)',
        }}
      >
        {filteredCount} entr{filteredCount === 1 ? 'y' : 'ies'} in orbit
      </div>

      <div style={{ display: 'grid', gap: 10, marginTop: 12 }}>
        {items.length === 0 && (
          <div
            style={{
              padding: 26,
              textAlign: 'center',
              border: '1px dashed rgba(255,255,255,0.12)',
              borderRadius: 14,
              color: 'rgba(230,232,255,0.5)',
              fontStyle: 'italic',
            }}
          >
            Belum ada entri. Tambah yang pertama ✦
          </div>
        )}
        {items.map((it) => (
          <motion.div
            key={it.id}
            layout
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              padding: '14px 18px',
              borderRadius: 14,
              border: '1px solid rgba(167,139,250,0.2)',
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.015))',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            {it.image && (
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 12,
                  overflow: 'hidden',
                  flexShrink: 0,
                  border: '1px solid rgba(167,139,250,0.45)',
                  boxShadow: '0 0 18px rgba(123,44,255,0.35)',
                  background: '#02020a',
                }}
              >
                <img
                  src={it.image}
                  alt={it.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(ev) => { ev.currentTarget.style.display = 'none' }}
                />
              </div>
            )}
            <div style={{ flex: 1, minWidth: 220 }}>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: '0.3em',
                  color: '#67e8f9',
                  textTransform: 'uppercase',
                  marginBottom: 4,
                }}
              >
                {it.date || '—'}
              </div>
              <div style={{ fontWeight: 600, fontSize: 15, color: '#fff' }}>
                {it.title}
              </div>
              <div
                style={{
                  fontSize: 13,
                  color: 'rgba(230,232,255,0.65)',
                  marginTop: 2,
                }}
              >
                {it.description}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={() => startEdit(it)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  background: 'transparent',
                  border: '1px solid rgba(103,232,249,0.5)',
                  color: '#67e8f9',
                  cursor: 'pointer',
                  fontSize: 12,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Edit
              </button>
              <button
                onClick={() => remove(it.id)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 999,
                  background: 'rgba(236,72,153,0.15)',
                  border: '1px solid rgba(236,72,153,0.5)',
                  color: '#f9a8d4',
                  cursor: 'pointer',
                  fontSize: 12,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                }}
              >
                Hapus
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

// PKL Locked Dimension Portal — visual only (no unlock, no form)
function PKLLockedPortal() {
  const stars = Array.from({ length: 26 }, (_, i) => ({
    id: i,
    left: (i * 47) % 100,
    top: (i * 31) % 100,
    delay: (i % 6) * 0.4,
    size: 1 + (i % 3),
  }))
  return (
    <div
      style={{
        marginTop: 28,
        position: 'relative',
        borderRadius: 22,
        overflow: 'hidden',
        padding: '60px 28px',
        textAlign: 'center',
        background:
          'radial-gradient(circle at 50% 40%, rgba(123,44,255,0.18), rgba(2,2,10,0.92))',
        border: '1px solid rgba(167,139,250,0.25)',
        minHeight: 420,
      }}
    >
      {/* floating stars */}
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
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* lock with glow + pulse */}
      <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* orbit rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 220, height: 220,
            borderRadius: '50%',
            border: '1px dashed rgba(167,139,250,0.5)',
          }}
        >
          <span style={{ position: 'absolute', top: -4, left: '50%', width: 8, height: 8, borderRadius: '50%', background: '#a78bfa', boxShadow: '0 0 12px #a78bfa', transform: 'translateX(-50%)' }} />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: 280, height: 280,
            borderRadius: '50%',
            border: '1px dashed rgba(34,211,238,0.35)',
          }}
        >
          <span style={{ position: 'absolute', top: -3, left: '50%', width: 6, height: 6, borderRadius: '50%', background: '#67e8f9', boxShadow: '0 0 10px #67e8f9', transform: 'translateX(-50%)' }} />
        </motion.div>

        {/* pulsing lock */}
        <motion.div
          animate={{ scale: [1, 1.06, 1], boxShadow: [
            '0 0 50px rgba(167,139,250,0.5), 0 0 90px rgba(34,211,238,0.3)',
            '0 0 80px rgba(167,139,250,0.85), 0 0 130px rgba(34,211,238,0.55)',
            '0 0 50px rgba(167,139,250,0.5), 0 0 90px rgba(34,211,238,0.3)',
          ] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 130, height: 130,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 30% 30%, #2a1768, #0a0420 70%)',
            border: '2px solid rgba(167,139,250,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', zIndex: 2,
          }}
        >
          {/* SVG padlock */}
          <svg width="58" height="62" viewBox="0 0 58 62" fill="none" style={{ filter: 'drop-shadow(0 0 14px #a78bfa)' }}>
            <path d="M14 26 V18 a15 15 0 0 1 30 0 V26" stroke="#67e8f9" strokeWidth="3" fill="none" strokeLinecap="round" />
            <rect x="8" y="26" width="42" height="32" rx="6" fill="#0a0420" stroke="#a78bfa" strokeWidth="2" />
            <circle cx="29" cy="40" r="4" fill="#67e8f9" />
            <rect x="27" y="40" width="4" height="10" fill="#67e8f9" />
          </svg>
        </motion.div>
      </div>

      <div style={{ marginTop: 36, fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#a78bfa', fontFamily: 'Orbitron, sans-serif' }}>
        ◉ Sealed Sector
      </div>
      <h3
        className="glow-text"
        style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(22px, 3.4vw, 30px)', letterSpacing: '0.08em', margin: '14px 0 8px' }}
      >
        PKL · Locked Dimension
      </h3>
      <p style={{ maxWidth: 460, margin: '0 auto', fontSize: 13.5, color: 'rgba(230,232,255,0.7)', fontFamily: "'Inter Tight', sans-serif" }}>
        Portal sealed — Coming Soon. Dimensi PKL akan terbuka saat misi magang Aira dimulai.
      </p>

      {/* ===== Decorative cosmic preview content (not editable) ===== */}
      <div style={{ position: 'relative', zIndex: 2, marginTop: 56, display: 'grid', gap: 22 }}>
        {/* Mission ETA panel */}
        <div
          className="glass glass-glow"
          style={{
            padding: '22px 26px',
            border: '1px solid rgba(167,139,250,0.35)',
            borderRadius: 18,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 16,
            textAlign: 'left',
          }}
        >
          {[
            { k: 'Mission', v: 'PKL · 2026' },
            { k: 'Sector', v: 'TBD' },
            { k: 'Crew', v: 'Aira ✦' },
            { k: 'ETA', v: 'Coming Soon' },
          ].map((it) => (
            <div key={it.k}>
              <div style={{ fontSize: 9, letterSpacing: '0.32em', textTransform: 'uppercase', color: '#67e8f9', fontFamily: 'Orbitron, sans-serif' }}>
                ◉ {it.k}
              </div>
              <div style={{ marginTop: 6, fontFamily: 'Orbitron, sans-serif', fontSize: 14, color: '#fff', letterSpacing: '0.06em' }}>
                {it.v}
              </div>
            </div>
          ))}
        </div>

        {/* Pre-launch checklist */}
        <div
          style={{
            padding: '22px 26px',
            borderRadius: 18,
            border: '1px dashed rgba(167,139,250,0.35)',
            background: 'linear-gradient(160deg, rgba(255,255,255,0.025), rgba(255,255,255,0.008))',
            textAlign: 'left',
          }}
        >
          <div style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#a78bfa', fontFamily: 'Orbitron, sans-serif', marginBottom: 12 }}>
            ◉ Pre-Launch Checklist
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {[
              { icon: '◐', label: 'Charging curiosity reactor', state: 'standby' },
              { icon: '◑', label: 'Calibrating mission compass', state: 'standby' },
              { icon: '◒', label: 'Provisioning skill modules', state: 'standby' },
              { icon: '◓', label: 'Awaiting host industry signal', state: 'sealed' },
            ].map((s) => (
              <div key={s.label} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px', borderRadius: 12,
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.06)',
                opacity: 0.75,
              }}>
                <span style={{ fontSize: 16, color: '#67e8f9' }}>{s.icon}</span>
                <span style={{ flex: 1, fontSize: 13, color: 'rgba(230,232,255,0.75)', fontFamily: "'Inter Tight', sans-serif" }}>{s.label}</span>
                <span style={{
                  fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase',
                  padding: '4px 10px', borderRadius: 999,
                  border: '1px solid rgba(167,139,250,0.3)',
                  color: s.state === 'sealed' ? '#f9a8d4' : '#a78bfa',
                  background: 'rgba(167,139,250,0.05)',
                }}>
                  {s.state}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Manifesto / quote */}
        <div
          style={{
            padding: '24px 28px',
            borderRadius: 18,
            border: '1px solid rgba(34,211,238,0.25)',
            background: 'radial-gradient(circle at 80% 0%, rgba(34,211,238,0.12), transparent 60%), linear-gradient(160deg, rgba(20,12,40,0.6), rgba(8,4,24,0.65))',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#67e8f9', fontFamily: 'Orbitron, sans-serif', marginBottom: 14 }}>
            ◈ Explorer's Manifesto
          </div>
          <p style={{
            margin: 0,
            fontFamily: 'Orbitron, sans-serif',
            fontSize: 'clamp(14px, 1.6vw, 17px)',
            lineHeight: 1.55,
            letterSpacing: '0.04em',
            color: '#fff',
          }}>
            "Setiap dimensi yang belum terbuka<br />
            adalah perjalanan yang sedang menunggu<br />
            keberanian untuk dimulai."
          </p>
          <div style={{ marginTop: 14, fontSize: 11, letterSpacing: '0.3em', color: '#a78bfa', fontFamily: 'Space Grotesk, sans-serif', textTransform: 'uppercase' }}>
            — Aira's Galaxy
          </div>
        </div>
      </div>
    </div>
  )
}