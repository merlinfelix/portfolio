import { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SKILL_CATEGORIES = [
  {
    icon: '◇',
    title: 'Frontend',
    skills: [
      { name: 'HTML / CSS', percent: 90 },
      { name: 'JavaScript', percent: 85 },
      { name: 'React.js', percent: 80 },
      { name: 'Responsive Design', percent: 85 },
    ]
  },
  {
    icon: '⬡',
    title: 'Backend',
    skills: [
      { name: 'Node.js', percent: 70 },
      { name: 'Python', percent: 75 },
      { name: 'MongoDB', percent: 72 },
      { name: 'REST APIs', percent: 75 },
    ]
  },
  {
    icon: '⊞',
    title: 'Tools & Cloud',
    skills: [
      { name: 'Git / GitHub', percent: 80 },
      { name: 'IBM Cloud', percent: 65 },
      { name: 'VS Code', percent: 90 },
      { name: 'C Programming', percent: 70 },
    ]
  },
]

const TECH_STACK = [
  { symbol: '◆', label: 'React' },
  { symbol: '▸', label: 'Node.js' },
  { symbol: '⊡', label: 'MongoDB' },
  { symbol: '◇', label: 'Python' },
  { symbol: '⬢', label: 'JavaScript' },
  { symbol: '║', label: 'HTML5' },
  { symbol: '═', label: 'CSS3' },
  { symbol: '⟐', label: 'Git' },
  { symbol: '◈', label: 'IBM Cloud' },
  { symbol: '▹', label: 'C Lang' },
]

function SkillBar({ name, percent, delay = 0 }) {
  const barRef = useRef(null)
  const isInView = useInView(barRef, { once: true, margin: '-50px' })

  return (
    <div className="skill-item" ref={barRef}>
      <div className="skill-info">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{percent}%</span>
      </div>
      <div className="skill-bar">
        <div
          className={`skill-bar-fill${isInView ? ' animate' : ''}`}
          style={{
            '--skill-width': `${percent}%`,
            transitionDelay: `${delay}s`
          }}
        />
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section className="skills section" id="skills" ref={sectionRef}>
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="level-tag">&#9655; LVL 02</div>
        <h2 className="section-title">SKILL MATRIX</h2>
        <p className="section-subtitle">&#9671; Technologies and competencies acquired through training and projects</p>
      </motion.div>

      <div className="skills-grid">
        {SKILL_CATEGORIES.map((cat, catIdx) => (
          <motion.div
            key={cat.title}
            className="skill-category holo-glow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: catIdx * 0.15 }}
          >
            <div className="corner-decor top-left"></div>
            <div className="corner-decor top-right"></div>
            <div className="corner-decor bottom-left"></div>
            <div className="corner-decor bottom-right"></div>

            <div className="skill-category-icon">{cat.icon}</div>
            <h3 className="skill-category-title">{cat.title}</h3>
            {cat.skills.map((skill, skillIdx) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                percent={skill.percent}
                delay={catIdx * 0.15 + skillIdx * 0.1}
              />
            ))}
          </motion.div>
        ))}
      </div>

      {/* Tech Stack Icons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <div className="tech-stack-grid">
          {TECH_STACK.map((tech, idx) => (
            <motion.div
              key={tech.label}
              className="tech-icon"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="tech-icon-symbol">{tech.symbol}</span>
              <span className="tech-icon-label">{tech.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
