export default function GalaxyBackground() {
  return (
    <>
      <div className="galaxy-stars" />
      {/* Shooting stars */}
      <div className="shooting-star" />
      <div className="shooting-star" />
      <div className="shooting-star" />
      {/* Classic meteors */}
      <div className="meteor" />
      <div className="meteor" />
      <div className="meteor" />
      <div
        className="nebula-blob"
        style={{
          top: '-10%',
          right: '-10%',
          background: 'radial-gradient(circle, #7b2cff, transparent 60%)',
        }}
      />
      <div
        className="nebula-blob"
        style={{
          bottom: '-15%',
          left: '-10%',
          background: 'radial-gradient(circle, #22d3ee, transparent 60%)',
          opacity: 0.25,
        }}
      />
      <div
        className="nebula-blob"
        style={{
          top: '40%',
          left: '50%',
          width: 400,
          height: 400,
          transform: 'translateX(-50%)',
          background: 'radial-gradient(circle, #ec4899, transparent 60%)',
          opacity: 0.18,
        }}
      />
    </>
  )
}
