import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import ArrowIcon from '../ui/ArrowIcon'

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    // Purana 'site-header' class, background wapas aayega
    <header className="site-header">
      
          {/* Logo Section */}
      <Link 
        className="flex-shrink-0 hover:scale-105 transition-transform duration-200 select-none group" 
        to="/" 
        aria-label="Nikita Soni, home" 
        onClick={closeMenu}
      >
        <div className="text-2xl font-black tracking-tight flex flex-col" style={{ fontFamily: 'var(--font)' }}>
          {/* Gradient Text Effect (g-text class jaisa) */}
          <span className="bg-gradient-to-r from-[#06B6D4] to-[#8B5CF6] bg-clip-text text-transparent">
            NIKITA SONI
          </span>
          {/* Agar aapko subtitle chahiye to ye rahega, warna is line ko hata sakte ho */}
          <small className="text-[9px] text-gray-400 font-semibold tracking-[0.2em] mt-0.5">
            FRONTEND DEVELOPER
          </small>
        </div>
      </Link>

      <button
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        type="button"
      >
        <span />
        <span />
      </button>

      {/* Navigation Menu */}
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        
        <NavLink 
          to="/" 
          end 
          onClick={closeMenu}
          className={({ isActive }) => `relative group text-[13px] font-medium tracking-wider uppercase pb-1 transition-colors ${isActive ? 'text-[#06B6D4]' : 'hover:text-[#06B6D4]'}`}
        >
          Home
          <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#06B6D4] transition-all duration-300 group-hover:w-full"></span>
        </NavLink>
        
        <NavLink 
          to="/about" 
          onClick={closeMenu}
          className={({ isActive }) => `relative group text-[13px] font-medium tracking-wider uppercase pb-1 transition-colors ${isActive ? 'text-[#06B6D4]' : 'hover:text-[#06B6D4]'}`}
        >
          About
          <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#06B6D4] transition-all duration-300 group-hover:w-full"></span>
        </NavLink>
        
        <NavLink 
          to="/skills" 
          onClick={closeMenu}
          className={({ isActive }) => `relative group text-[13px] font-medium tracking-wider uppercase pb-1 transition-colors ${isActive ? 'text-[#06B6D4]' : 'hover:text-[#06B6D4]'}`}
        >
          Skills
          <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#06B6D4] transition-all duration-300 group-hover:w-full"></span>
        </NavLink>
        
        <NavLink 
          to="/projects" 
          onClick={closeMenu}
          className={({ isActive }) => `relative group text-[13px] font-medium tracking-wider uppercase pb-1 transition-colors ${isActive ? 'text-[#06B6D4]' : 'hover:text-[#06B6D4]'}`}
        >
          Projects
          <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#06B6D4] transition-all duration-300 group-hover:w-full"></span>
        </NavLink>
        
        <NavLink 
          to="/experience" 
          onClick={closeMenu}
          className={({ isActive }) => `relative group text-[13px] font-medium tracking-wider uppercase pb-1 transition-colors ${isActive ? 'text-[#06B6D4]' : 'hover:text-[#06B6D4]'}`}
        >
          Experience
          <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-[#06B6D4] transition-all duration-300 group-hover:w-full"></span>
        </NavLink>
        
        {/* Contact Button: Hover pe Purple bg, Purple Box, White Text */}
        <NavLink 
          className={({ isActive }) => `nav-contact ml-4 px-5 py-2.5 rounded-lg text-[13px] font-bold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 
          ${isActive 
            ? 'bg-[#8B5CF6] text-white border border-[#8B5CF6] shadow-[0_0_15px_rgba(139,92,246,0.5)]' 
            : 'bg-[#1E293B] text-white border border-white/5 hover:bg-[#8B5CF6] hover:border-[#8B5CF6] hover:shadow-[0_0_15px_rgba(139,92,246,0.5)] hover:text-white'}`}
          to="/contact" 
          onClick={closeMenu}
        >
          Contact <ArrowIcon diagonal />
        </NavLink>
      </nav>
    </header>
  )
}

export default SiteHeader