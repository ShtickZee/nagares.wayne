import React, { useState, useEffect } from 'react'
import { FileText, Menu, X } from 'lucide-react'

interface NavbarProps {
  onOpenResume: () => void
}

const NAV_LINKS = [
  { href: '#niyosense', label: 'NiyoSense' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Background' },
  { href: '#contact', label: 'Contact' },
]

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-hairline py-3'
          : 'bg-white/75 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a href="#about" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-plum text-white flex items-center justify-center font-heading font-bold text-sm tracking-tight group-hover:bg-plum-hover transition-colors">
            W
          </div>
          <span className="font-heading font-semibold text-sm tracking-tight text-ink">
            Wayne Nagares
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm text-ink-muted">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-plum transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-plum hover:bg-plum-hover text-white font-medium text-xs transition-colors shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg border border-hairline bg-white text-ink-muted hover:text-plum"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-b border-hairline px-6 py-4 flex flex-col gap-3 text-sm font-medium text-ink-muted"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 hover:text-plum transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
