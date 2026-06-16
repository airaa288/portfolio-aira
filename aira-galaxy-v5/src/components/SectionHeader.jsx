import { motion } from 'framer-motion'

export default function SectionHeader({ tag, title, subtitle, align = 'left' }) {
  return (
    <div style={{ textAlign: align, marginBottom: 40 }}>
      {tag && <div className="section-tag" style={{ justifyContent: align === 'center' ? 'center' : 'flex-start' }}>{tag}</div>}
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        style={{
          fontFamily: 'Orbitron, sans-serif',
          fontSize: 'clamp(28px, 4vw, 44px)',
          fontWeight: 700,
          letterSpacing: '0.04em',
          lineHeight: 1.1,
          margin: 0,
        }}
        className="glow-text"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <p
          style={{
            marginTop: 14,
            fontSize: 15,
            maxWidth: 640,
            marginLeft: align === 'center' ? 'auto' : 0,
            marginRight: align === 'center' ? 'auto' : 0,
            color: 'rgba(230,232,255,0.7)',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
