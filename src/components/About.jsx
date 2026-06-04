import { useEffect, useRef } from 'react'

export default function About() {
  const revealRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 100)
          observer.unobserve(e.target)
        }
      })
    }, { threshold: 0.12 })
    revealRefs.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const addRef = (el) => { if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el) }

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">About</span>
          <h2 className="section-title">About Me</h2>
        </div>
        <div className="about-grid">
          <div className="about-image-wrap reveal" ref={addRef}>
            <div className="about-img-photo">
              <img src="/profile.jpg" alt="Amirtha Varshini" />
            </div>
            <div className="about-img-ring" />
            <div className="about-img-badge glass-card">
              <i className="fas fa-code" />
              <span>Clean Coder</span>
            </div>
          </div>
          <div className="about-text reveal" ref={addRef}>
            <p className="about-intro">
              I am Amirtha Varshini N J, a Computer Science Engineering student with a passion for transforming ideas into impactful solutions through technology. My interests span across software development, artificial intelligence, full-stack web development, and problem-solving, where I enjoy building applications that address real-world challenges.
            </p>
            <p>
              Beyond technical expertise, I am deeply involved in leadership, communication, and community building. I have developed strong public speaking, networking, team management, and marketing skills. I enjoy connecting with people, understanding their perspectives, and creating meaningful collaborations that drive growth and innovation.
            </p>
            <p>
              As a developer, I have worked on projects ranging from AI-powered applications and sentiment analysis systems to educational platforms and agricultural technology solutions. I am constantly exploring emerging technologies, experimenting with new frameworks, and challenging myself to learn beyond the classroom.
            </p>
            <p>
              I believe that the most powerful solutions are created when technical excellence meets effective communication, creativity, and empathy. Whether I am developing software, leading a team, mentoring peers, or presenting on stage, my goal remains the same — to create value, inspire others, and make a lasting impact through both technology and leadership.
            </p>
            <div className="about-tags">
              {['Problem Solver', 'Team Leader', 'Fast Learner', 'Public Speaker', 'Detail Oriented', 'Open Source Enthusiast'].map(t => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <a
              href="/resume.png"
              target="_blank"
              rel="noopener noreferrer"
              download="Amirtha_Varshini_Resume.png"
              className="btn btn-primary"
            >
              <i className="fas fa-download" /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
