import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import HolographicScene from './HolographicScene'

export default function HeroSection({ onNavigate, isHomePage }) {
  const [titleText, setTitleText] = useState('')
  const fullTitle = 'Full Stack Developer'
  const titleIdx = useRef(0)

  useEffect(() => {
    if (isHomePage) return // No typing title on home screen, keep it minimal
    titleIdx.current = 0
    setTitleText('')
    const interval = setInterval(() => {
      if (titleIdx.current < fullTitle.length) {
        setTitleText(fullTitle.slice(0, titleIdx.current + 1))
        titleIdx.current++
      } else {
        clearInterval(interval)
      }
    }, 80)
    return () => clearInterval(interval)
  }, [isHomePage])

  if (isHomePage) {
    // Elegant, minimal, futuristic landing screen
    return (
      <section className="hero section home-page-hero" id="hero">
        <div className="hero-canvas">
          <HolographicScene />
        </div>
        <motion.div
          className="hero-content hero-content--centered"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <div className="home-display-panel holo-glow">
            <div className="corner-decor top-left"></div>
            <div className="corner-decor top-right"></div>
            <div className="corner-decor bottom-left"></div>
            <div className="corner-decor bottom-right"></div>

            <div className="hero-status">
              <span className="status-dot"></span>
              SYSTEM ONLINE
            </div>

            <h1 className="hero-name main-gate-title">
              MERLIN
            </h1>

            <p className="hero-desc home-gate-desc">
              Welcome to my portfolio website. Explore my developer levels, skill matrices, projects, and connect directly.
            </p>

            <div className="hero-cta-group">
              <button className="holo-btn enter-btn" onClick={onNavigate}>
                <span className="enter-btn-glitch" data-text="▷ ENTER SITE">▷ ENTER SITE</span>
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    )
  }

  // Introduction Page
  return (
    <section className="hero section intro-page-hero" id="hero">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0 }}
      >
        {/* Left side profile card decoration */}
        <motion.div 
          className="intro-profile-card holo-glow"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="corner-decor top-left"></div>
          <div className="corner-decor top-right"></div>
          <div className="corner-decor bottom-left"></div>
          <div className="corner-decor bottom-right"></div>
          
          <div className="intro-card-inner">
            <div className="cyber-avatar-placeholder">
              <span className="avatar-icon-dec">⬡</span>
            </div>
            <div className="intro-badge">LVL 01 — CLASS: DEV</div>
            <h2 className="intro-card-name">MERLIN</h2>
            <div className="holo-line" style={{ margin: '15px 0' }}></div>
            <div className="intro-stat-row">
              <span className="stat-key">SYS_LOC:</span>
              <span className="stat-val">India</span>
            </div>
            <div className="intro-stat-row">
              <span className="stat-key">STATUS:</span>
              <span className="stat-val active-status">READY_FOR_WORK</span>
            </div>
          </div>
        </motion.div>

        {/* Right side Text Content */}
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="level-tag">&#9655; LVL 01</div>
          
          <h2 className="section-title intro-title">
            <span className="cyan">&lt;</span> Introduction <span className="cyan">/&gt;</span>
          </h2>

          <div className="hero-title intro-sub">
            {titleText}
            <span className="hero-typing-cursor"></span>
          </div>

          <p className="hero-desc">
            I am a passionate Full Stack Developer specializing in crafting interactive, high-performance web applications, AI-driven tools, and data analytics dashboards. I love bridges between aesthetics and functional clean code.
          </p>

          <div className="hero-cta-group">
            <button className="holo-btn" onClick={onNavigate}>
              &#9655; View Skills Matrix
            </button>
            <a
              href="/certificates/merlin_resume (1).pdf"
              className="holo-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              &#9112; Download Resume
            </a>
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">9+</div>
              <div className="hero-stat-label">Certificates</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">5+</div>
              <div className="hero-stat-label">Projects</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">10+</div>
              <div className="hero-stat-label">Technologies</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
