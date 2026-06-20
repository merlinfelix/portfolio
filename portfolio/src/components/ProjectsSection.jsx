import { motion } from 'framer-motion'

const CERTIFICATES = [
  {
    title: 'IBM Cloud & AI',
    type: 'Certificate',
    desc: 'IBM certified — Cloud computing fundamentals and AI application development with Watson services.',
    tags: ['IBM', 'Cloud', 'AI'],
    file: '/certificates/merlin_ibm(certificate).pdf',
    icon: '◈',
  },
  {
    title: 'IBM Badge',
    type: 'Badge',
    desc: 'Professional badge earned for completing IBM cloud training modules and practical assessments.',
    tags: ['IBM', 'Badge', 'Cloud'],
    file: '/certificates/merlin_ibm(badge).pdf',
    icon: '⬢',
  },
  {
    title: 'MongoDB',
    type: 'Badge',
    desc: 'MongoDB database certification — CRUD operations, aggregation pipelines, and data modeling.',
    tags: ['MongoDB', 'NoSQL', 'Database'],
    file: '/certificates/mango_db(badge).pdf',
    icon: '⊡',
  },
  {
    title: 'Web Development',
    type: 'Certificate',
    desc: 'Comprehensive web development program covering HTML, CSS, JavaScript, and modern frameworks.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    file: '/certificates/webdev_certificate(jayram).pdf',
    icon: '◇',
  },
  {
    title: 'E-Commerce Platform',
    type: 'Certificate',
    desc: 'E-commerce systems design — payment integration, product management, and user authentication.',
    tags: ['E-Commerce', 'Full Stack'],
    file: '/certificates/ECOM_certificate.pdf',
    icon: '◆',
  },
  {
    title: 'Carbon Accounting',
    type: 'Certificate',
    desc: 'Ukletz certified — Carbon footprint analysis, sustainability metrics, and environmental reporting.',
    tags: ['Sustainability', 'Ukletz'],
    file: '/certificates/ukletz_certificate(Carbon Accounting) (1).pdf',
    icon: '⟐',
  },
  {
    title: 'C Programming',
    type: 'Certificate',
    desc: 'Ukletz certified — Core C programming, data structures, pointers, and memory management.',
    tags: ['C', 'Programming', 'Ukletz'],
    file: '/certificates/ukletz_certificate(c).pdf',
    icon: '▸',
  },
  {
    title: 'Entrepreneurship',
    type: 'Certificate',
    desc: 'Ukletz entrepreneurship program — Business planning, startup methodology, and market analysis.',
    tags: ['Business', 'Startup', 'Ukletz'],
    file: '/certificates/ukletz_certificate(enterpreneur).pdf',
    icon: '▹',
  },
]

const FEATURED_PROJECT = {
  title: 'Fraud Detection System',
  type: 'Project',
  desc: 'An intelligent fraud detection system leveraging machine learning algorithms to identify and flag suspicious transactions in real-time. Built with Python, featuring data preprocessing, model training, and a demonstration interface.',
  tags: ['Python', 'Machine Learning', 'Data Science', 'Analytics'],
  icon: '⊞',
  features: [
    'Real-time transaction analysis',
    'ML-powered anomaly detection',
    'Interactive demo interface',
    'Data visualization dashboard',
  ]
}

export default function ProjectsSection() {
  return (
    <section className="projects section" id="projects">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="level-tag">&#9655; LVL 03</div>
        <h2 className="section-title">PROJECTS & CERTIFICATES</h2>
        <p className="section-subtitle">&#9671; Documented achievements and completed builds</p>
      </motion.div>

      <div className="projects-grid">
        {/* Featured Project */}
        <motion.div
          className="project-card featured holo-glow"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="project-featured-left">
            <div className="project-card-header" style={{ padding: 0, marginBottom: 16 }}>
              <span className="project-card-type">&#9733; Featured Project</span>
            </div>
            <h3 className="project-card-title">{FEATURED_PROJECT.title}</h3>
            <p className="project-card-desc">{FEATURED_PROJECT.desc}</p>
            <div className="project-card-tags" style={{ marginTop: 16 }}>
              {FEATURED_PROJECT.tags.map(tag => (
                <span key={tag} className="project-tag">&#9671; {tag}</span>
              ))}
            </div>
          </div>
          <div className="project-featured-right">
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'rgba(234,246,255,0.4)', letterSpacing: '2px', marginBottom: 16 }}>
              KEY FEATURES
            </div>
            {FEATURED_PROJECT.features.map((feat, idx) => (
              <div key={idx} style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.95rem',
                color: 'rgba(234,246,255,0.6)',
                padding: '10px 0',
                borderBottom: '1px solid rgba(0,217,255,0.06)',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}>
                <span style={{ color: 'var(--electric-cyan)', fontSize: '0.7rem' }}>&#9655;</span>
                {feat}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certificate Cards */}
        {CERTIFICATES.map((cert, idx) => (
          <motion.a
            key={cert.title}
            className="project-card holo-glow"
            href={cert.file}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            whileHover={{ y: -4 }}
          >
            <div className="project-card-header">
              <span className="project-card-type">{cert.type}</span>
              <span className="project-card-icon">{cert.icon}</span>
            </div>
            <div className="project-card-body">
              <h3 className="project-card-title">{cert.title}</h3>
              <p className="project-card-desc">{cert.desc}</p>
            </div>
            <div className="project-card-footer">
              <div className="project-card-tags">
                {cert.tags.map(tag => (
                  <span key={tag} className="project-tag">&#9671; {tag}</span>
                ))}
              </div>
              <span className="project-card-link">
                VIEW &#9655;
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
