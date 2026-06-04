import { useEffect, useRef } from 'react'

function Counter({ target }) {
  const ref = useRef(null)
  const animated = useRef(false)

  useEffect(() => {
    const el = ref.current
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true
        let count = 0
        const step = Math.ceil(target / 40)
        const timer = setInterval(() => {
          count = Math.min(count + step, target)
          el.textContent = count
          if (count >= target) clearInterval(timer)
        }, 40)
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])

  return <span ref={ref} className="stat-num">0</span>
}

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">
      <div className="hero-bg-gradient" />
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot" />
          Available for Opportunities
        </div>
        <h1 className="hero-title">
          <span className="title-line">Hi, I'm</span>
          <span className="title-name gradient-text">Amirtha Varshini</span>
          <span className="title-role">CS Engineer &amp; Full-Stack Developer</span>
        </h1>
        <p className="hero-desc">
          I craft elegant digital experiences — from robust backends to pixel-perfect frontends.
          Passionate about building products that make a difference.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
            View My Work <i className="fas fa-arrow-right" />
          </button>
          <button className="btn btn-ghost" onClick={() => scrollTo('contact')}>Get In Touch</button>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <Counter target={10} /><span className="stat-plus">+</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <Counter target={15} /><span className="stat-plus">+</span>
            <span className="stat-label">Technologies</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <Counter target={3} /><span className="stat-plus">+</span>
            <span className="stat-label">Years Learning</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-orb orb-1" />
        <div className="hero-orb orb-2" />
        <div className="hero-orb orb-3" />
      </div>

      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
