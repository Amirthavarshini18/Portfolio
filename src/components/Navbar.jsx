import { useEffect, useState } from 'react'

const links = ['home','about','experience','projects','skills','education','contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = document.querySelectorAll('section[id]')
      let current = 'home'
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 80) current = s.id })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">
        <a className="nav-logo" onClick={() => scrollTo('home')} style={{cursor:'pointer'}}>
          AV<span className="logo-dot">.</span>
        </a>
        <ul className="nav-links" style={menuOpen ? {display:'flex',flexDirection:'column',position:'absolute',top:'70px',left:0,width:'100%',background:'rgba(5,8,16,0.97)',padding:'20px 24px',borderBottom:'1px solid rgba(255,255,255,0.08)'} : {}}>
          {links.map(l => (
            <li key={l}>
              <button className={`nav-link${active === l ? ' active' : ''}`} onClick={() => scrollTo(l)}>
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </button>
            </li>
          ))}
        </ul>
        <button className="nav-hamburger" id="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}
