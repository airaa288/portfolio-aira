import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import profile from '../assets/profile.png'
import hero from '../assets/hero.png'
import useGalaxyData from '../hooks/useGalaxyData'
import extracurricularSeed from '../data/extracurricular'
import { isNew } from '../lib/isNew'

const skills = [
  { name: 'HTML', orbit: 0, size: 56 },
  { name: 'CSS', orbit: 0, size: 56 },
  { name: 'JavaScript', orbit: 1, size: 60 },
  { name: 'React', orbit: 1, size: 64 },
  { name: 'Fullstack', orbit: 2, size: 60 },
  { name: 'Figma', orbit: 2, size: 58 },
  { name: 'Blender', orbit: 2, size: 58 },
  { name: 'UI Design', orbit: 1, size: 58 },
  { name: 'Frontend', orbit: 0, size: 58 },
]

const ekskul = [
  { n: 'KIR', d: 'Karya Ilmiah Remaja — eksplorasi penelitian dan ide ilmiah.', icon: '⚛︎' },
  { n: 'SANKAR 65', d: 'Pasukan inti pramuka SMEGA — disiplin, kepemimpinan, kerja sama.', icon: '⚜︎' },
  { n: 'Saka Bhayangkara', d: 'Satuan Karya Bhayangkara Purbalingga — bela negara & sosial.', icon: '✦' },
]

export default function About() {
  const { items: dynamicEkskul } = useGalaxyData('extracurricular', extracurricularSeed)
  const seedEkskulIds = new Set(extracurricularSeed.map((s) => s.id))
  const newEkskul = dynamicEkskul.filter((it) => !seedEkskulIds.has(it.id))

  return (
    <div className="container" style={{ paddingTop: 60, paddingBottom: 100 }}>
      <SectionHeader
        tag="About Dimension"
        title="Personal Galaxy"
        subtitle="Sebuah dimensi pribadi — siapa Aira, di mana ia tumbuh, dan apa yang ia jelajahi."
      />

      {/* HERO ABOUT */}
      <section
        className="about-hero"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,0.9fr) minmax(0,1.1fr)',
          gap: 40,
          marginBottom: 80,
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            aspectRatio: '4/5',
          }}
        >
          {/* ── Opsi D: Hologram ID Card ── */}

          {/* ambient glow behind card */}
          <div aria-hidden style={{
            position: 'absolute', inset: '-8%',
            background: 'radial-gradient(ellipse at 50% 50%, rgba(123,44,255,0.3), rgba(34,211,238,0.15) 50%, transparent 75%)',
            filter: 'blur(32px)', zIndex: 0, pointerEvents: 'none',
          }} />

          {/* card container */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'relative', zIndex: 2,
              width: '88%', maxWidth: 320,
              borderRadius: 20,
              background: 'linear-gradient(160deg, rgba(14,6,36,0.95) 0%, rgba(4,2,16,0.98) 100%)',
              border: '1px solid rgba(103,232,249,0.35)',
              boxShadow: '0 0 50px rgba(123,44,255,0.4), 0 0 100px rgba(34,211,238,0.12), inset 0 0 40px rgba(123,44,255,0.08)',
              overflow: 'hidden',
            }}
          >
            {/* top accent bar */}
            <div style={{
              height: 3,
              background: 'linear-gradient(90deg, #7b2cff, #22d3ee, #ec4899)',
            }} />

            {/* scan-line animation */}
            <motion.div aria-hidden
              animate={{ y: ['-100%', '600%'] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
              style={{
                position: 'absolute', left: 0, right: 0, height: 2,
                background: 'linear-gradient(90deg, transparent, rgba(103,232,249,0.5), transparent)',
                pointerEvents: 'none', zIndex: 10,
              }}
            />

            {/* header row */}
            <div style={{
              padding: '14px 18px 10px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div style={{ fontSize: 9, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#67e8f9', fontFamily: 'Space Grotesk, sans-serif' }}>
                ◉ ID · VERIFIED
              </div>
              <motion.div
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                style={{ width: 7, height: 7, borderRadius: '50%', background: '#22d3ee', boxShadow: '0 0 8px #22d3ee' }}
              />
            </div>

            {/* photo area */}
            <div style={{ position: 'relative', margin: '0 18px', borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(103,232,249,0.2)' }}>
              <img
                src={profile}
                alt="Aira Lintang Calista"
                style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', objectPosition: 'top', display: 'block', filter: 'saturate(1.1) contrast(1.05)' }}
              />
              {/* holographic overlay */}
              <div aria-hidden style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(160deg, rgba(103,232,249,0.12) 0%, transparent 40%, rgba(123,44,255,0.15) 100%)',
                mixBlendMode: 'screen', pointerEvents: 'none',
              }} />
              {/* scan-lines texture */}
              <div aria-hidden style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(103,232,249,0.025) 3px, rgba(103,232,249,0.025) 4px)',
                pointerEvents: 'none',
              }} />
              {/* bottom gradient fade */}
              <div aria-hidden style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '35%',
                background: 'linear-gradient(180deg, transparent, rgba(4,2,16,0.9))',
                pointerEvents: 'none',
              }} />
              {/* name overlay on photo */}
              <div style={{
                position: 'absolute', bottom: 12, left: 14, right: 14,
              }}>
                <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 13, color: '#fff', letterSpacing: '0.06em', textShadow: '0 0 12px rgba(103,232,249,0.8)' }}>
                  Almira L. Calista
                </div>
                <div style={{ fontSize: 9, color: '#67e8f9', letterSpacing: '0.25em', textTransform: 'uppercase', marginTop: 3, fontFamily: 'Space Grotesk, sans-serif' }}>
                  XI RPL 1 · SMKN 1 Purbalingga
                </div>
              </div>
            </div>

            {/* data readout rows */}
            <div style={{ padding: '14px 18px 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Role',   value: 'Fullstack Explorer',  color: '#a78bfa' },
                { label: 'Focus',  value: 'Web · UI/UX · 3D',    color: '#67e8f9' },
                { label: 'Status', value: 'Active · 2026',        color: '#22d3ee' },
              ].map((row) => (
                <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 9, color: 'rgba(230,232,255,0.35)', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'Space Grotesk, sans-serif', width: 44, flexShrink: 0 }}>{row.label}</span>
                  <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
                  <span style={{ fontSize: 11, color: row.color, fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}>{row.value}</span>
                </div>
              ))}

              {/* holographic barcode strip */}
              <div style={{ marginTop: 6, height: 18, borderRadius: 4, overflow: 'hidden', opacity: 0.4 }}>
                <div style={{
                  height: '100%',
                  backgroundImage: 'repeating-linear-gradient(90deg, #7b2cff 0px, #7b2cff 2px, transparent 2px, transparent 5px, #22d3ee 5px, #22d3ee 6px, transparent 6px, transparent 9px)',
                }} />
              </div>
            </div>

            {/* bottom accent */}
            <div style={{ height: 2, background: 'linear-gradient(90deg, #22d3ee, #7b2cff, transparent)' }} />
          </motion.div>

          {/* corner bracket decorations outside card */}
          {[
            { top: '2%',  left: '4%',  border: 'top left' },
            { top: '2%',  right: '4%', border: 'top right' },
            { bottom: '2%', left: '4%', border: 'bottom left' },
            { bottom: '2%', right: '4%', border: 'bottom right' },
          ].map((pos, i) => (
            <div key={i} aria-hidden style={{
              position: 'absolute', ...pos,
              width: 18, height: 18,
              borderTop:    pos.border.includes('top')    ? '2px solid rgba(103,232,249,0.5)' : 'none',
              borderBottom: pos.border.includes('bottom') ? '2px solid rgba(103,232,249,0.5)' : 'none',
              borderLeft:   pos.border.includes('left')   ? '2px solid rgba(103,232,249,0.5)' : 'none',
              borderRight:  pos.border.includes('right')  ? '2px solid rgba(103,232,249,0.5)' : 'none',
              zIndex: 3, pointerEvents: 'none',
            }} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <h3
            style={{
              fontFamily: 'Orbitron, sans-serif',
              fontSize: 28,
              marginBottom: 18,
              letterSpacing: '0.04em',
            }}
            className="glow-text"
          >
            Hello, I'm Aira ✦
          </h3>
          <p style={{ fontSize: 15.5, marginBottom: 16 }}>
            Saya adalah siswi kelas <strong style={{ color: '#fff' }}>XI RPL 1</strong> yang suka
            mencoba hal-hal baru dalam dunia teknologi dan kreativitas digital.
          </p>
          <p style={{ fontSize: 15.5, marginBottom: 16 }}>
            Saya tertarik pada pengembangan website fullstack, desain UI/UX menggunakan
            <strong style={{ color: '#fff' }}> Figma</strong>, serta pembuatan animasi dan visual
            menggunakan <strong style={{ color: '#fff' }}>Blender</strong>.
          </p>
          <p style={{ fontSize: 15.5 }}>
            Setiap proyek adalah perjalanan kecil di galaksi yang lebih besar — saya percaya bahwa
            kreativitas dan ketekunan akan membentuk arah yang jelas.
          </p>

          <div
            style={{
              marginTop: 30,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(140px,1fr))',
              gap: 12,
            }}
          >
            {[
              { k: 'Nama', v: 'Almira L. Calista' },
              { k: 'Kelas', v: 'XI RPL 1' },
              { k: 'Sekolah', v: 'SMKN 1 Purbalingga' },
              { k: 'Fokus', v: 'Web · UI · 3D' },
            ].map((it) => (
              <div
                key={it.k}
                className="glass"
                style={{ padding: '14px 16px', borderRadius: 14 }}
              >
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: '0.3em',
                    color: '#67e8f9',
                    textTransform: 'uppercase',
                  }}
                >
                  {it.k}
                </div>
                <div style={{ fontSize: 14, marginTop: 4, color: '#fff' }}>{it.v}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SCHOOL — DIGITAL INFO STATION */}
      <section style={{ marginBottom: 90 }}>
        <SectionHeader
          tag="Digital Info Station"
          title="SMK Negeri 1 Purbalingga"
          subtitle="Stasiun digital tempat petualangan ini bermula."
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass glass-glow"
          style={{
            padding: 36,
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,1fr)',
            gap: 30,
            alignItems: 'center',
          }}
        >
          <div>
            <p style={{ fontSize: 15.5, marginBottom: 18 }}>
              <strong style={{ color: '#fff' }}>SMK Negeri 1 Purbalingga</strong>, atau yang akrab
              disapa <em style={{ color: '#67e8f9' }}>SMEGA</em>, adalah salah satu sekolah menengah
              kejuruan favorit dan tertua di Kabupaten Purbalingga. Berdiri sejak tahun{' '}
              <strong style={{ color: '#fff' }}>1968</strong> (sebelumnya bernama SMEA Negeri 1
              Purbalingga).
            </p>
            <p style={{ fontSize: 14.5 }}>
              Aira mengambil jurusan{' '}
              <strong style={{ color: '#a78bfa' }}>Rekayasa Perangkat Lunak (RPL)</strong> —
              jurusan yang fokus pada pembelajaran teknologi dan software development modern.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
              {['Est. 1968', 'SMEGA', 'RPL', 'Software Dev', 'Purbalingga'].map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    padding: '6px 12px',
                    border: '1px solid rgba(34,211,238,0.4)',
                    color: '#67e8f9',
                    borderRadius: 999,
                    fontFamily: 'Space Grotesk, sans-serif',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div
            style={{
              position: 'relative',
              borderRadius: 16,
              overflow: 'hidden',
              border: '1px solid rgba(123,44,255,0.45)',
              boxShadow:
                '0 20px 60px rgba(123,44,255,0.35), 0 0 32px rgba(103,232,249,0.25), inset 0 0 40px rgba(167,139,250,0.18)',
              aspectRatio: '4/3',
            }}
          >
            {/* foto sekolah asli — REPLACE placeholder */}
            <img
              src={hero}
              alt="SMK Negeri 1 Purbalingga — foto sekolah"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: 'saturate(1.08) contrast(1.04)',
              }}
            />
            {/* gradient overlay agar menyatu dengan tema galaxy */}
            <div
              aria-hidden
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(160deg, rgba(123,44,255,0.18) 0%, rgba(2,2,10,0) 45%, rgba(34,211,238,0.18) 100%)',
                pointerEvents: 'none',
              }}
            />
            {/* glow tipis di tepi */}
            <div
              aria-hidden
              style={{
                position: 'absolute',
                inset: 0,
                boxShadow: 'inset 0 0 60px rgba(123,44,255,0.35)',
                borderRadius: 16,
                pointerEvents: 'none',
              }}
            />
          </div>
        </motion.div>
      </section>

      {/* EXTRACURRICULAR CONSTELLATION */}
      <section style={{ marginBottom: 90 }}>
        <SectionHeader
          tag="Extracurricular Constellation"
          title="Stars in My Sky"
          subtitle="Tiga konstelasi yang membentuk pengalaman dan karakter."
        />
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px,1fr))',
            gap: 22,
          }}
        >
          {ekskul.map((e, i) => (
            <motion.div
              key={e.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass glass-glow"
              style={{ padding: 28, position: 'relative', overflow: 'hidden' }}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  fontSize: 42,
                  marginBottom: 16,
                  display: 'inline-block',
                  filter: 'drop-shadow(0 0 12px rgba(123,44,255,0.6))',
                  color: '#c7b8ff',
                }}
              >
                {e.icon}
              </motion.div>
              <h3
                style={{
                  fontFamily: 'Orbitron, sans-serif',
                  fontSize: 18,
                  letterSpacing: '0.08em',
                  marginBottom: 8,
                }}
              >
                {e.n}
              </h3>
              <p style={{ fontSize: 13.5 }}>{e.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* DYNAMIC EKSKUL dari Control Panel */}
      {newEkskul.length > 0 && (
        <section style={{ marginTop: 40 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#67e8f9', marginBottom: 16 }}>
            ✦ Ekstrakurikuler Baru
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            {newEkskul.map((it) => (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass glass-glow"
                style={{ padding: 20, borderRadius: 16, position: 'relative' }}
              >
                {isNew(it) && (
                  <span style={{
                    position: 'absolute', top: 12, right: 12,
                    fontSize: 9, letterSpacing: '0.25em', textTransform: 'uppercase',
                    background: 'linear-gradient(120deg,#22d3ee,#a78bfa)',
                    color: '#02020a', padding: '3px 9px', borderRadius: 999, fontWeight: 700,
                  }}>NEW</span>
                )}
                <div style={{ fontSize: 22, marginBottom: 8 }}>✦</div>
                <h4 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 14, marginBottom: 6, color: '#fff' }}>{it.title}</h4>
                <p style={{ fontSize: 13, color: 'rgba(230,232,255,0.65)' }}>{it.description}</p>
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* ORBIT SKILL SYSTEM */}
      <section>
        <SectionHeader
          tag="Orbit Skill System"
          title="Skills in Orbit"
          subtitle="Setiap skill mengorbit pada lintasannya — bertumbuh perlahan dan konsisten."
          align="center"
        />
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: 620,
            margin: '0 auto',
            aspectRatio: '1/1',
          }}
          className="orbit-system"
        >
          {/* central core */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%,-50%)',
              width: 110,
              height: 110,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 30%, #fff, #c7b8ff 40%, #7b2cff 100%)',
              boxShadow: '0 0 60px rgba(123,44,255,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Orbitron, sans-serif',
              fontWeight: 900,
              color: '#0a0a1f',
              fontSize: 14,
              letterSpacing: '0.15em',
              zIndex: 5,
            }}
          >
            CORE
          </div>

          {[1, 2, 3].map((r) => (
            <div
              key={r}
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: `${33 * r}%`,
                height: `${33 * r}%`,
                transform: 'translate(-50%,-50%)',
                border: '1px dashed rgba(123,44,255,0.25)',
                borderRadius: '50%',
              }}
            />
          ))}

          {[0, 1, 2].map((orbit) => {
            const items = skills.filter((s) => s.orbit === orbit)
            const radiusPct = 16.5 + orbit * 16.5
            const duration = 22 + orbit * 12
            return (
              <motion.div
                key={orbit}
                animate={{ rotate: 360 }}
                transition={{ duration, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: `${radiusPct * 2}%`,
                  height: `${radiusPct * 2}%`,
                  transform: 'translate(-50%,-50%)',
                }}
              >
                {items.map((s, i) => {
                  const angle = (360 / items.length) * i
                  return (
                    <motion.div
                      key={s.name}
                      animate={{ rotate: -360 }}
                      transition={{ duration, repeat: Infinity, ease: 'linear' }}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        width: s.size,
                        height: s.size,
                        marginLeft: -s.size / 2,
                        marginTop: -s.size / 2,
                        transform: `rotate(${angle}deg) translateX(${radiusPct * 100}%) rotate(-${angle}deg)`,
                      }}
                    >
                      <div
                        className="glass skill-chip"
                        style={{
                          width: '100%',
                          height: '100%',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 10,
                          fontFamily: 'Space Grotesk, sans-serif',
                          fontWeight: 700,
                          color: '#fff',
                          textAlign: 'center',
                          padding: 4,
                          letterSpacing: '0.05em',
                          background:
                            'radial-gradient(circle at 30% 30%, rgba(103,232,249,0.35), rgba(123,44,255,0.25) 60%, rgba(8,4,24,0.85))',
                          boxShadow: '0 0 22px rgba(34,211,238,0.45), inset 0 0 12px rgba(167,139,250,0.4)',
                          border: '1px solid rgba(103,232,249,0.6)',
                          transition: 'transform .3s ease, box-shadow .3s ease',
                          cursor: 'default',
                        }}
                      >
                        {s.name}
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>
            )
          })}
        </div>

        <style>{`
          @media (max-width: 860px) {
            .about-hero { grid-template-columns: 1fr !important; }
            .orbit-system { max-width: 380px; }
          }
          .skill-chip:hover { transform: scale(1.18); box-shadow: 0 0 22px rgba(103,232,249,0.7) !important; }
        `}</style>
      </section>

      {/* ── PERSONALITY CONSTELLATION ── */}
      <section style={{ marginTop: 90 }}>
        <SectionHeader
          tag="Personality Constellation"
          title="Siapa Aira?"
          subtitle="Lima bintang yang membentuk karakter dan cara Aira melihat dunia."
          align="center"
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 20,
          marginTop: 36,
        }}>
          {[
            {
              label: 'Penasaran',
              en: 'Curious',
              desc: 'Selalu ingin tahu cara kerja sesuatu — dari kode sampai cerita di balik layar.',
              icon: '🔭',
              color: '#67e8f9',
              stars: 5,
            },
            {
              label: 'Kreatif',
              en: 'Creative',
              desc: 'Suka mengubah ide abstrak jadi sesuatu yang bisa dilihat, dirasakan, dan dinikmati.',
              icon: '✦',
              color: '#a78bfa',
              stars: 5,
            },
            {
              label: 'Pantang Menyerah',
              en: 'Persistent',
              desc: 'Kalau sudah mulai sesuatu, susah berhenti — bahkan saat jalannya tidak mulus.',
              icon: '🌙',
              color: '#ec4899',
              stars: 4,
            },
            {
              label: 'Tech-Savvy',
              en: 'Tech-Savvy',
              desc: 'Nyaman banget di dunia digital — teknologi bukan hambatan, tapi teman eksplorasi.',
              icon: '⚡',
              color: '#fbbf24',
              stars: 4,
            },
            {
              label: 'Estetis',
              en: 'Aesthetic',
              desc: 'Detail visual itu penting. Warna, layout, dan nuansa selalu jadi perhatian utama.',
              icon: '🎨',
              color: '#f9a8d4',
              stars: 5,
            },
          ].map((trait, i) => (
            <motion.div
              key={trait.en}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.09 }}
              whileHover={{ y: -7 }}
              className="glass glass-glow"
              style={{
                padding: '24px 22px',
                borderRadius: 20,
                border: `1px solid ${trait.color}33`,
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(160deg, rgba(14,6,36,0.9), rgba(4,2,16,0.95))',
              }}
            >
              {/* top accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, transparent, ${trait.color}, transparent)`,
              }} />
              {/* corner glow */}
              <div aria-hidden style={{
                position: 'absolute', top: -20, right: -20, width: 80, height: 80,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${trait.color}22, transparent 70%)`,
                pointerEvents: 'none',
              }} />

              {/* icon */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  fontSize: 32, marginBottom: 14,
                  filter: `drop-shadow(0 0 10px ${trait.color})`,
                }}
              >
                {trait.icon}
              </motion.div>

              {/* label */}
              <div style={{ marginBottom: 4 }}>
                <span style={{
                  fontFamily: 'Orbitron, sans-serif', fontSize: 14,
                  color: '#fff', letterSpacing: '0.04em',
                }}>{trait.label}</span>
                <span style={{
                  fontSize: 10, color: `${trait.color}99`,
                  letterSpacing: '0.2em', marginLeft: 8,
                  fontFamily: 'Space Grotesk, sans-serif',
                  textTransform: 'uppercase',
                }}>{trait.en}</span>
              </div>

              {/* star rating */}
              <div style={{ display: 'flex', gap: 3, marginBottom: 12 }}>
                {Array.from({ length: 5 }, (_, si) => (
                  <motion.span
                    key={si}
                    animate={si < trait.stars ? { opacity: [0.6, 1, 0.6] } : {}}
                    transition={{ duration: 2, repeat: Infinity, delay: si * 0.2 }}
                    style={{
                      fontSize: 10,
                      color: si < trait.stars ? trait.color : 'rgba(255,255,255,0.15)',
                      filter: si < trait.stars ? `drop-shadow(0 0 4px ${trait.color})` : 'none',
                    }}
                  >★</motion.span>
                ))}
              </div>

              <p style={{ fontSize: 12.5, color: 'rgba(230,232,255,0.65)', lineHeight: 1.65 }}>
                {trait.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FUN FACTS + QUOTE ── */}
      <section style={{ marginTop: 90 }}>
        <SectionHeader
          tag="Signal Pribadi"
          title="Fun Facts"
          subtitle="Hal-hal kecil yang bikin Aira jadi Aira."
          align="center"
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, marginTop: 36 }}>
          {[
            { icon: '🎵', fact: 'Hampir selalu dengerin musik sambil ngerjain tugas — tanpa musik, fokusnya entah ke mana.' },
            { icon: '🌀', fact: 'Pelupa tingkat dewa. Bisa lupa naruh sesuatu padahal baru beberapa menit yang lalu.' },
            { icon: '🚀', fact: 'Suka banget explore hal baru — meskipun ujungnya bisa berakhir baik atau jadi pelajaran pahit.' },
            { icon: '🎬', fact: 'Drakor bisa jadi marathon seharian penuh. Sekali mulai, susah berhenti sebelum tamat.' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="glass"
              style={{
                padding: '20px 22px',
                borderRadius: 18,
                border: '1px solid rgba(167,139,250,0.2)',
                background: 'linear-gradient(135deg, rgba(14,6,36,0.85), rgba(4,2,16,0.92))',
                display: 'flex', gap: 16, alignItems: 'flex-start',
                position: 'relative', overflow: 'hidden',
              }}
            >
              <div aria-hidden style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 1,
                background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.3), transparent)',
              }} />
              <div style={{
                fontSize: 28, flexShrink: 0, lineHeight: 1,
                filter: 'drop-shadow(0 0 8px rgba(167,139,250,0.5))',
              }}>{item.icon}</div>
              <p style={{ fontSize: 13.5, color: 'rgba(230,232,255,0.75)', lineHeight: 1.7, margin: 0 }}>
                {item.fact}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ marginTop: 48, position: 'relative' }}
        >
          <div className="glass glass-glow" style={{
            padding: '40px 44px',
            borderRadius: 24,
            border: '1px solid rgba(167,139,250,0.3)',
            background: 'linear-gradient(135deg, rgba(14,6,36,0.92), rgba(4,2,16,0.97))',
            position: 'relative', overflow: 'hidden',
            textAlign: 'center',
          }}>
            {/* decorative corner glows */}
            <div aria-hidden style={{ position: 'absolute', top: -40, left: -40, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(123,44,255,0.2), transparent 70%)', pointerEvents: 'none' }} />
            <div aria-hidden style={{ position: 'absolute', bottom: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.15), transparent 70%)', pointerEvents: 'none' }} />

            {/* top accent */}
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: 'linear-gradient(90deg, transparent, #a78bfa, #67e8f9, transparent)' }} />

            {/* quote mark */}
            <div style={{
              fontFamily: 'Georgia, serif', fontSize: 72, lineHeight: 0.8,
              color: 'rgba(167,139,250,0.25)', marginBottom: 20,
              userSelect: 'none',
            }}>"</div>

            <p style={{
              fontSize: 16, lineHeight: 1.9,
              color: 'rgba(230,232,255,0.85)',
              fontStyle: 'italic',
              maxWidth: 680, margin: '0 auto',
              position: 'relative', zIndex: 1,
            }}>
              Alam mengajarimu bertahan, cerita mengajarimu memahami makna, dan setiap perjalanan
              membentukmu menjadi seseorang yang kuat tanpa menghilangkan hangatnya hati.
            </p>

            <div style={{
              marginTop: 24, display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: 12,
            }}>
              <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, transparent, rgba(167,139,250,0.5))' }} />
              <span style={{
                fontSize: 12, color: '#a78bfa',
                fontFamily: 'Space Grotesk, sans-serif',
                letterSpacing: '0.15em',
              }}>Almira L. Calista ✨</span>
              <div style={{ width: 40, height: 1, background: 'linear-gradient(90deg, rgba(167,139,250,0.5), transparent)' }} />
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
