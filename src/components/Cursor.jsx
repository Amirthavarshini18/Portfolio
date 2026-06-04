import { useEffect, useRef } from 'react'

export default function Cursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)
  const pos = useRef({ fx: 0, fy: 0, mx: 0, my: 0 })

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current

    const onMove = (e) => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
      cursor.style.left = e.clientX + 'px'
      cursor.style.top = e.clientY + 'px'
    }
    document.addEventListener('mousemove', onMove)

    let animId
    const animate = () => {
      pos.current.fx += (pos.current.mx - pos.current.fx) * 0.12
      pos.current.fy += (pos.current.my - pos.current.fy) * 0.12
      follower.style.left = pos.current.fx + 'px'
      follower.style.top = pos.current.fy + 'px'
      animId = requestAnimationFrame(animate)
    }
    animate()

    const grow = () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2)'
      follower.style.transform = 'translate(-50%,-50%) scale(1.5)'
    }
    const shrink = () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)'
      follower.style.transform = 'translate(-50%,-50%) scale(1)'
    }
    const interactables = document.querySelectorAll('a, button, .skill-chip, .project-card')
    interactables.forEach(el => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  )
}
