export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span className="footer-logo">AV<span className="logo-dot">.</span></span>
        <p className="footer-text">Designed &amp; Built by Amirtha Varshini &copy; {new Date().getFullYear()}</p>
        <div className="footer-socials">
          <a href="https://github.com/Amirthavarshini18" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fab fa-github" />
          </a>
          <a href="https://www.linkedin.com/in/amirtha-varshini-nj" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fab fa-linkedin" />
          </a>
          <a href="mailto:amirthavarshini920@gmail.com" aria-label="Email">
            <i className="fas fa-envelope" />
          </a>
        </div>
      </div>
    </footer>
  )
}
