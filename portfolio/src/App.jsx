import { useState, useCallback, useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

const PAGES = [
  { id: 'home', label: 'Home', level: null, component: 'hero' },
  { id: 'introduction', label: 'Introduction', level: 'LVL 01', component: 'hero' },
  { id: 'skills', label: 'Skills', level: 'LVL 02', component: 'skills' },
  { id: 'projects', label: 'Projects', level: 'LVL 03', component: 'projects' },
  { id: 'contact', label: 'Contact', level: 'BOSS', component: 'contact' },
]

const pageVariants = {
  initial: (direction) => ({
    opacity: 0,
    scale: 0.92,
    filter: 'blur(12px) brightness(2)',
    y: direction > 0 ? 60 : -60,
  }),
  animate: {
    opacity: 1,
    scale: 1,
    filter: 'blur(0px) brightness(1)',
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: (direction) => ({
    opacity: 0,
    scale: 1.06,
    filter: 'blur(8px) brightness(0.5)',
    y: direction > 0 ? -80 : 80,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(0)
  const [direction, setDirection] = useState(1)
  const containerRef = useRef(null)

  // Reset page container scroll position whenever the page changes
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0
    }
  }, [currentPage])

  const navigateTo = useCallback((pageIndex) => {
    if (pageIndex === currentPage) return
    setDirection(pageIndex > currentPage ? 1 : -1)
    setCurrentPage(pageIndex)
  }, [currentPage])

  const goNext = useCallback(() => {
    if (currentPage < PAGES.length - 1) {
      setDirection(1)
      setCurrentPage(prev => prev + 1)
    }
  }, [currentPage])

  const goPrev = useCallback(() => {
    if (currentPage > 0) {
      setDirection(-1)
      setCurrentPage(prev => prev - 1)
    }
  }, [currentPage])

  const renderPage = () => {
    switch (currentPage) {
      case 0:
        return <HeroSection key="home" onNavigate={goNext} isHomePage={true} />
      case 1:
        return <HeroSection key="introduction" onNavigate={goNext} isHomePage={false} />
      case 2:
        return <SkillsSection key="skills" />
      case 3:
        return <ProjectsSection key="projects" />
      case 4:
        return (
          <div key="contact">
            <ContactSection />
            <Footer />
          </div>
        )
      default:
        return <HeroSection key="home" onNavigate={goNext} isHomePage={true} />
    }
  }

  // Active level label if not on home screen
  const activeLevel = PAGES[currentPage]?.level

  return (
    <>
      {/* Blueprint Grid Background */}
      <div className="blueprint-grid" aria-hidden="true"></div>

      {/* Scanning Line Overlay */}
      <div className="scan-overlay" aria-hidden="true"></div>

      {/* Glitch transition flash */}
      <AnimatePresence>
        <motion.div
          key={`glitch-${currentPage}`}
          className="page-transition-flash"
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </AnimatePresence>

      {/* Navigation */}
      <Navbar
        pages={PAGES}
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      {/* Floating Level Label (repositioned under logo/name) */}
      {activeLevel && (
        <div className="navbar-level-tag">
          ▷ {activeLevel}
        </div>
      )}

      {/* Page Progress Indicator */}
      <div className="page-progress-track">
        {PAGES.map((page, idx) => (
          <button
            key={page.id}
            className={`page-progress-dot${idx === currentPage ? ' active' : ''}${idx < currentPage ? ' completed' : ''}`}
            onClick={() => navigateTo(idx)}
            aria-label={`Go to ${page.label}`}
          >
            <span className="page-progress-dot-inner" />
            <span className="page-progress-label">{page.level || 'HOME'}</span>
          </button>
        ))}
        <div
          className="page-progress-line"
          style={{ '--progress': `${(currentPage / (PAGES.length - 1)) * 100}%` }}
        />
      </div>

      {/* Page Content with Transitions */}
      <main className="page-container" ref={containerRef}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentPage}
            className="page-wrapper"
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Arrows */}
      {currentPage > 0 && (
        <button className="page-nav-arrow page-nav-prev" onClick={goPrev} aria-label="Previous page">
          <span className="arrow-icon">&#9665;</span>
          <span className="arrow-label">PREV</span>
        </button>
      )}
      {currentPage < PAGES.length - 1 && (
        <button className="page-nav-arrow page-nav-next" onClick={goNext} aria-label="Next page">
          <span className="arrow-label">NEXT</span>
          <span className="arrow-icon">&#9655;</span>
        </button>
      )}
    </>
  )
}
