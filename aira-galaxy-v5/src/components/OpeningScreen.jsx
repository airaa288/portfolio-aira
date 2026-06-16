import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'

/**
 * OpeningScreen — halaman pembuka sebelum masuk ke Home.
 * Klik tombol "Enter Universe" akan memicu portal warp + transisi sinematik ke Home.
 */
export default function OpeningScreen({ onEnter }) {
  const [warping, setWarping] = useState(false)

  const triggerEnter = () => {
    if (warping) return
    setWarping(true)
    // wait for portal warp before signaling completion
    setTimeout(() => onEnter?.(), 1300)
  }

  // ESC / Enter shortcut
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Enter') triggerEnter()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [warping])

  const stars = useMemo(
    () =>
      Array.from({ length: 70 }).map(() => ({
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        delay: Math.random() * 4,
        dur: Math.random() * 3 + 2,
      })),
    []
  )

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(18px)' }}
      transition={{ duration: 1.1, ease: [0.7, 0, 0.3, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 24,
        background:
          'radial-gradient(circle at 30% 20%, rgba(123,44,255,0.35), transparent 55%),' +
          'radial-gradient(circle at 70% 80%, rgba(34,211,238,0.25), transparent 55%),' +
          'radial-gradient(circle at 50% 50%, rgba(236,72,153,0.18), transparent 60%),' +
          'linear-gradient(180deg,#02020a 0%,#05021a 50%,#02020a 100%)',
        overflow: 'hidden',
      }}
    >
      {/* nebula stars */}
      {stars.map((s, i) => (
        <motion.span
          key={i}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: s.dur, delay: s.delay, repeat: Infinity }}
          style={{
            position: 'absolute',
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            borderRadius: '50%',
            background: '#fff',
            boxShadow: '0 0 6px rgba(255,255,255,0.8)',
          }}
        />
      ))}

      {/* orbiting planet */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          width: 'min(620px, 90vw)',
          height: 'min(620px, 90vw)',
          border: '1px dashed rgba(199,184,255,0.18)',
          borderRadius: '50%',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: -8,
            left: '50%',
            width: 16,
            height: 16,
            borderRadius: '50%',
            background: 'radial-gradient(circle,#67e8f9,#7b2cff)',
            boxShadow: '0 0 22px #7b2cff',
            transform: 'translateX(-50%)',
          }}
        />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 11,
          letterSpacing: '0.5em',
          color: '#22d3ee',
          textTransform: 'uppercase',
          marginBottom: 22,
          position: 'relative',
        }}
      >
        ◉ Entering Aira's Galaxy
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.45, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="glow-text"
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 'clamp(34px, 7vw, 80px)',
          fontWeight: 900,
          letterSpacing: '0.05em',
          lineHeight: 1.08,
          margin: 0,
          position: 'relative',
        }}
      >
        Welcome to<br /> Aira's Galaxy
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.8 }}
        style={{
          marginTop: 22,
          fontFamily: 'Poppins, sans-serif',
          fontSize: 15,
          color: 'rgba(230,232,255,0.78)',
          maxWidth: 540,
          position: 'relative',
        }}
      >
        Sebuah dimensi pribadi milik <strong style={{ color: '#fff' }}>Aira</strong> —
        tempat kreativitas, desain, dan teknologi bertemu.
      </motion.p>

      <motion.button
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(123,44,255,0.7)' }}
        whileTap={{ scale: 0.97 }}
        onClick={triggerEnter}
        style={{
          marginTop: 36,
          padding: '14px 34px',
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 13,
          letterSpacing: '0.35em',
          textTransform: 'uppercase',
          color: '#02020a',
          background: 'linear-gradient(120deg,#67e8f9,#a78bfa,#ec4899)',
          border: 'none',
          borderRadius: 999,
          cursor: 'pointer',
          boxShadow: '0 12px 50px rgba(123,44,255,0.45)',
          position: 'relative',
        }}
      >
        Enter Universe
      </motion.button>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 220 }}
        transition={{ delay: 1.6, duration: 1.4, ease: 'easeInOut' }}
        style={{
          marginTop: 28,
          height: 2,
          background:
            'linear-gradient(90deg, transparent, #7b2cff, #22d3ee, transparent)',
          borderRadius: 999,
        }}
      />

      {/* Portal warp overlay — triggered when user clicks Enter Universe */}
      <AnimatePresence>
        {warping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
              zIndex: 5,
            }}
          >
            {/* expanding portal ring */}
            <motion.div
              initial={{ scale: 0.05, opacity: 0.9 }}
              animate={{ scale: 18, opacity: 0 }}
              transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }}
              style={{
                width: 240,
                height: 240,
                borderRadius: '50%',
                border: '2px solid rgba(103,232,249,0.85)',
                boxShadow: '0 0 80px rgba(123,44,255,0.85), inset 0 0 80px rgba(34,211,238,0.6)',
                background: 'radial-gradient(circle, rgba(103,232,249,0.35), rgba(123,44,255,0.18) 40%, transparent 70%)',
              }}
            />
            {/* core flash */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.4, 30], opacity: [0, 1, 0] }}
              transition={{ duration: 1.2, ease: 'easeOut', times: [0, 0.4, 1] }}
              style={{
                position: 'absolute',
                width: 120,
                height: 120,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #fff, #67e8f9 30%, #7b2cff 65%, transparent 80%)',
                filter: 'blur(2px)',
              }}
            />
            {/* warp streaks */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.8, 0] }}
              transition={{ duration: 1.2 }}
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 28px, rgba(255,255,255,0.18) 30px, transparent 32px)',
                mixBlendMode: 'screen',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
