'use client'
import { useState, useEffect } from 'react'

const links = ['about', 'skills', 'projects', 'achievements', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#2a2a2a]' : 'bg-transparent'
      }`}
    >
      <span className="text-accent font-semibold text-lg tracking-wide">YB</span>
      <div className="flex gap-8">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            className="text-sm text-[#888] hover:text-white transition-colors capitalize"
          >
            {link}
          </button>
        ))}
      </div>
    </nav>
  )
}
