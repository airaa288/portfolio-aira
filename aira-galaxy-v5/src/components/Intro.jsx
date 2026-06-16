import { motion } from 'framer-motion'
import { useEffect } from 'react'

export default function Intro({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3600)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08, filter: 'blur(20px)' }}
      transition={{ duration: 1.2, ease: [0.7, 0, 0.3, 1] }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        background:
          'radial-gradient(circle at 50% 50%, rgba(123,44,255,0.25), #02020a 70%)',
        padding: 24,
      }}
    >
      {/* warp lines */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0.2] }}
        transition={{ duration: 3 }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'repeating-radial-gradient(circle at 50% 50%, transparent 0, transparent 80px, rgba(255,255,255,0.04) 81px, transparent 82px)',
        }}
      />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 11,
          letterSpacing: '0.5em',
          color: '#22d3ee',
          textTransform: 'uppercase',
          marginBottom: 24,
        }}
      >
        ◉ Initializing Universe
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="glow-text"
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 'clamp(36px, 7vw, 84px)',
          fontWeight: 900,
          letterSpacing: '0.05em',
          lineHeight: 1.1,
          margin: 0,
        }}
      >
        Welcome To<br /> Aira's Galaxy
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        style={{
          marginTop: 24,
          fontFamily: 'Poppins, sans-serif',
          fontSize: 15,
          color: 'rgba(230,232,255,0.75)',
          maxWidth: 520,
        }}
      >
        Menjelajahi dunia digital melalui kreativitas, desain, dan teknologi.
      </motion.p>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 220 }}
        transition={{ delay: 2.0, duration: 1.4, ease: 'easeInOut' }}
        style={{
          marginTop: 36,
          height: 2,
          background: 'linear-gradient(90deg, transparent, #7b2cff, #22d3ee, transparent)',
          borderRadius: 999,
        }}
      />
    </motion.div>
  )
}
