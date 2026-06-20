import { useState } from 'react'
import { motion } from 'framer-motion'

const CONTACT_DETAILS = [
  {
    icon: '\u25C7',
    label: 'IDENTIFIER',
    value: 'Merlin F',
    type: 'text',
  },
  {
    icon: '\u25C8',
    label: 'COMM CHANNEL',
    value: 'merlinfelix2605@gmail.com',
    href: 'mailto:merlinfelix2605@gmail.com',
    type: 'link',
  },
  {
    icon: '\u25B7',
    label: 'DIRECT LINE',
    value: '+91 9025070694',
    href: 'tel:+919025070694',
    type: 'link',
  },
  {
    icon: '\u2B21',
    label: 'LOCATION',
    value: 'India',
    type: 'text',
  },
]

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailtoUrl = `mailto:merlinfelix2605@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`
    window.open(mailtoUrl)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section className="contact section" id="contact">
      <div className="contact-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="level-tag" style={{ borderColor: 'rgba(255, 0, 64, 0.4)', color: '#ff4080', background: 'rgba(255, 0, 64, 0.08)' }}>
            &#9733; BOSS ENCOUNTER
          </div>
          <h2 className="section-title">INITIATE CONTACT</h2>
          <p className="section-subtitle">&#9671; Establish a communication link to begin collaboration</p>
        </motion.div>


        {/* Two-Column Contact Layout */}
        <div className="contact-split">

          {/* LEFT — Contact Info Showcase */}
          <motion.div
            className="contact-info-panel holo-glow"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="contact-info-header">
              <span className="contact-info-tag">{'\u25C6'} DEVELOPER PROFILE</span>
            </div>

            {/* Profile Info */}
            <div className="contact-profile-section">
              <div className="contact-avatar-name">Merlin F</div>
              <div className="contact-avatar-role">Full Stack Developer</div>
            </div>

            {/* Contact Details */}
            <div className="contact-details-list">
              {CONTACT_DETAILS.map((detail, idx) => (
                <motion.div
                  key={detail.label}
                  className="contact-detail-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                >
                  <span className="contact-detail-icon">{detail.icon}</span>
                  <div className="contact-detail-content">
                    <span className="contact-detail-label">{detail.label}</span>
                    {detail.type === 'link' ? (
                      <a href={detail.href} className="contact-detail-value contact-detail-link">
                        {detail.value}
                      </a>
                    ) : (
                      <span className="contact-detail-value">{detail.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Status */}
            <div className="contact-availability">
              <span className="contact-avail-dot"></span>
              AVAILABLE FOR PROJECTS
            </div>
          </motion.div>

          {/* RIGHT — Contact Form Terminal */}
          <motion.div
            className="contact-terminal holo-glow"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="terminal-dot"></span>
                <span className="terminal-dot"></span>
                <span className="terminal-dot"></span>
              </div>
              <span className="terminal-title">COMM_LINK_v2.0</span>
              <span className="terminal-title" style={{ opacity: 0.3 }}>&#9673; SECURE</span>
            </div>

            <div className="terminal-body">
              <div className="terminal-line">
                <span className="prompt">root@merlin:~$</span> establishing secure connection...
              </div>
              <div className="terminal-line">
                <span className="prompt">root@merlin:~$</span> connection established. Ready for input.
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-name">Identifier</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      className="form-input"
                      placeholder="Enter your name..."
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="contact-email">Comm Channel</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      className="form-input"
                      placeholder="your.email@domain.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-subject">Subject Line</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    className="form-input"
                    placeholder="Mission objective..."
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">Transmission</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    placeholder="Enter your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  className="submit-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={submitted}
                >
                  {submitted ? '\u2611 TRANSMISSION SENT' : '\u25B7 TRANSMIT MESSAGE'}
                </motion.button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
