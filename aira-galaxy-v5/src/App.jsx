import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Home from './pages/Home'
import About from './pages/About'
import Activities from './pages/Activities'
import Extracurricular from './pages/Extracurricular'
import Projects from './pages/Projects'
import Growth from './pages/Growth'
import Navbar from './components/Navbar'
import GalaxyBackground from './components/GalaxyBackground'
import Intro from './components/Intro'
import OpeningScreen from './components/OpeningScreen'
import GalaxyControlPanel from './components/GalaxyControlPanel'

function App() {
  const location = useLocation()

  // Opening screen — wajib klik tombol "Enter Universe"
  const [openingDone, setOpeningDone] = useState(() => {
    if (typeof window === 'undefined') return false
    return sessionStorage.getItem('openingDone') === '1'
  })

  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === 'undefined') return false
    return sessionStorage.getItem('introDone') === '1'
  })

  useEffect(() => {
    if (openingDone) sessionStorage.setItem('openingDone', '1')
  }, [openingDone])

  useEffect(() => {
    if (introDone) sessionStorage.setItem('introDone', '1')
  }, [introDone])

  return (
    <>
      <GalaxyBackground />

      <AnimatePresence mode="wait">
        {!openingDone && (
          <OpeningScreen key="opening" onEnter={() => setOpeningDone(true)} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {openingDone && !introDone && (
          <Intro key="intro" onDone={() => setIntroDone(true)} />
        )}
      </AnimatePresence>

      {openingDone && introDone && (
        <>
          <Navbar />
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/activities" element={<Activities />} />
                <Route path="/extracurricular" element={<Extracurricular />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/growth" element={<Growth />} />
                {/* legacy compat */}
                <Route path="/project" element={<Projects />} />
              </Routes>
            </motion.div>
          </AnimatePresence>

          {/* Floating CRUD panel — sistem dari Reactt, tampilan Galaxy */}
          <GalaxyControlPanel />
        </>
      )}
    </>
  )
}

export default App
