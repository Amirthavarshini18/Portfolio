import { useEffect, useRef } from 'react'

const categories = [
  {
    icon: 'fas fa-laptop-code', title: 'Frontend',
    skills: [
      { icon: 'fab fa-react', name: 'React' },
      { icon: 'fab fa-html5', name: 'HTML5' },
      { icon: 'fab fa-css3-alt', name: 'CSS3' },
      { icon: 'fab fa-js', name: 'JavaScript' },
      { icon: 'fas fa-wind', name: 'Tailwind' },
    ]
  },
  {
    icon: 'fas fa-server', title: 'Backend',
    skills: [
      { icon: 'fab fa-java', name: 'Java' },
      { icon: 'fas fa-leaf', name: 'Spring Boot' },
      { icon: 'fab fa-python', name: 'Python' },
      { icon: 'fab fa-node-js', name: 'Node.js' },
      { icon: 'fas fa-fire', name: 'FastAPI' },
    ]
  },
  {
    icon: 'fas fa-database', title: 'Database & Tools',
    skills: [
      { icon: 'fas fa-database', name: 'MySQL' },
      { icon: 'fas fa-leaf', name: 'MongoDB' },
      { icon: 'fab fa-git-alt', name: 'Git' },
      { icon: 'fab fa-docker', name: 'Docker' },
      { icon: 'fab fa-linux', name: 'Linux' },
    ]
  },
]

export default function Skills() {
  const refs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 150)
          observer.unobserve(e.target)
        }
      })
    }, { threshold: 0.1 })
    refs.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Skills</span>
          <h2 className="section-title">Tech Stack</h2>
        </div>
        <div className="skills-content">
          {categories.map((cat, i) => (
            <div key={i} className="skill-category reveal" ref={el => refs.current[i] = el}>
              <h3 className="skill-cat-title"><i className={cat.icon} /> {cat.title}</h3>
              <div className="skill-grid">
                {cat.skills.map(s => (
                  <div key={s.name} className="skill-chip">
                    <i className={s.icon} /> {s.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
