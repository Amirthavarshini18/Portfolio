import { useEffect, useRef } from 'react'

const education = [
  {
    icon: 'fas fa-graduation-cap',
    degree: 'B.E. Computer Science Engineering',
    school: 'Sri Eshwar College of Engineering (SECE)',
    years: '2024 – 2028',
    gpa: 'CGPA: 7.76',
  },
  {
    icon: 'fas fa-school',
    degree: 'Higher Secondary Certificate (HSC)',
    school: 'Subbiah Central School',
    years: '2022 – 2024',
    gpa: 'Score: 74%',
  },
  {
    icon: 'fas fa-book',
    degree: 'Secondary School Leaving Certificate (SSLC)',
    school: 'Subbiah Central School',
    years: '2021 – 2022',
    gpa: 'Score: 84%',
  },
]

export default function Education() {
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
    <section id="education" className="education section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Education</span>
          <h2 className="section-title">Academic Background</h2>
        </div>
        <div className="edu-grid">
          {education.map((edu, i) => (
            <div key={i} className="edu-card glass-card reveal" ref={el => refs.current[i] = el}>
              <div className="edu-icon"><i className={edu.icon} /></div>
              <div className="edu-info">
                <h3 className="edu-degree">{edu.degree}</h3>
                <span className="edu-school">{edu.school}</span>
                <div className="edu-meta">
                  <span><i className="fas fa-calendar" /> {edu.years}</span>
                  <span className="edu-gpa"><i className="fas fa-star" /> {edu.gpa}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
