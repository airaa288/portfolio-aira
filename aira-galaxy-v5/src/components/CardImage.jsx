import { useState } from 'react'

/**
 * Universal image renderer with cosmic gradient fallback.
 * Handles external URLs, base64/blob, and missing/broken images.
 */
export default function CardImage({ src, alt, height = 150, radius = 12, seed = 0 }) {
  const [errored, setErrored] = useState(false)
  const showFallback = !src || errored

  // pick gradient by seed for variety
  const gradients = [
    'radial-gradient(circle at 30% 30%, #7b2cff 0%, #22d3ee 60%, #02020a 100%)',
    'radial-gradient(circle at 70% 30%, #ec4899 0%, #a78bfa 55%, #02020a 100%)',
    'radial-gradient(circle at 40% 60%, #22d3ee 0%, #4f46e5 60%, #02020a 100%)',
    'radial-gradient(circle at 60% 50%, #f9a8d4 0%, #7b2cff 60%, #02020a 100%)',
  ]
  const grad = gradients[(seed | 0) % gradients.length]

  return (
    <div
      style={{
        width: '100%',
        height,
        borderRadius: radius,
        overflow: 'hidden',
        marginBottom: 14,
        border: '1px solid rgba(167,139,250,0.25)',
        position: 'relative',
        background: grad,
      }}
    >
      {!showFallback && (
        <img
          src={src}
          alt={alt || ''}
          loading="lazy"
          onError={() => setErrored(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      )}
      {showFallback && (
        <>
          {/* tiny floating stars */}
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              style={{
                position: 'absolute',
                top: `${(i * 37) % 80 + 6}%`,
                left: `${(i * 53) % 88 + 4}%`,
                width: 2,
                height: 2,
                borderRadius: '50%',
                background: '#fff',
                opacity: 0.7,
                boxShadow: '0 0 6px #fff',
              }}
            />
          ))}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 24,
              color: 'rgba(255,255,255,0.85)',
              textShadow: '0 0 14px rgba(167,139,250,0.7)',
              letterSpacing: '0.3em',
            }}
          >
            ✦
          </div>
        </>
      )}
    </div>
  )
}
