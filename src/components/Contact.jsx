import { useEffect, useRef, useState } from 'react'

const contactItems = [
  { icon: 'fas fa-phone', label: 'Phone', value: '+91 73392 46139', href: 'tel:+917339246139' },
  { icon: 'fas fa-envelope', label: 'Personal Email', value: 'amirthavarshini920@gmail.com', href: 'mailto:amirthavarshini920@gmail.com' },
  { icon: 'fas fa-envelope-open-text', label: 'Official Email', value: 'amirthavarshini.nj2024cse@sece.ac.in', href: 'mailto:amirthavarshini.nj2024cse@sece.ac.in' },
  { icon: 'fab fa-linkedin', label: 'LinkedIn', value: 'linkedin.com/in/amirtha-varshini-nj', href: 'https://www.linkedin.com/in/amirtha-varshini-nj', external: true },
  { icon: 'fab fa-github', label: 'GitHub', value: 'github.com/Amirthavarshini18', href: 'https://github.com/Amirthavarshini18', external: true },
]

export default function Contact() {
  const refs = useRef([])
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 100)
          observer.unobserve(e.target)
        }
      })
    }, { threshold: 0.1 })
    refs.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }, 3000)
  }

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Contact</span>
          <h2 className="section-title">Let's Connect</h2>
          <p className="section-sub">Have an idea or opportunity? I'd love to hear from you.</p>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal" ref={el => refs.current[0] = el}>
            {contactItems.map((item, i) => (
              <div key={i} className="contact-item glass-card">
                <i className={item.icon} />
                <div>
                  <span className="ci-label">{item.label}</span>
                  <a
                    href={item.href}
                    className="ci-value"
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                  >
                    {item.value}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <form
            className="contact-form glass-card reveal"
            ref={el => refs.current[1] = el}
            onSubmit={handleSubmit}
          >
            <div className="form-group">
              <input
                type="text" id="name" placeholder="Your Name" required
                value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <input
                type="email" id="email" placeholder="Your Email" required
                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              />
            </div>
            <div className="form-group">
              <textarea
                id="message" rows="5" placeholder="Your Message" required
                value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary full-width"
              style={submitted ? { background: 'linear-gradient(135deg,#10b981,#059669)' } : {}}
            >
              {submitted
                ? <><i className="fas fa-check" /> Message Sent!</>
                : <><i className="fas fa-paper-plane" /> Send Message</>
              }
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
