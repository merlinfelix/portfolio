export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="holo-line" style={{ marginBottom: 30 }}></div>
      <div className="footer-inner">
        <div className="footer-left">
          <div className="footer-status">
            <span className="footer-status-dot"></span>
            SYSTEM ONLINE
          </div>
          <span className="footer-copy">
            &#9671; {currentYear} MERLIN. All systems operational.
          </span>
        </div>

        <div className="footer-links">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            &#9670; GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            &#9670; LinkedIn
          </a>
          <a
            href="mailto:merlin@example.com"
            className="footer-link"
          >
            &#9670; Email
          </a>
        </div>
      </div>
    </footer>
  )
}
