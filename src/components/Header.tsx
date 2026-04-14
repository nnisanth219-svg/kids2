'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Programs', href: '#activities' },
    { label: 'Safety', href: '#safety' },
    { label: 'Stories', href: '#reviews' },
    { label: 'Schedule', href: '#handbook' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-2.5 bg-sand/90 backdrop-blur-xl border-b border-ocean-pale shadow-soft'
          : 'py-4 bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0D7377, #14A0A5)' }}>
              {/* Mountain peak icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 4L4 20H20L12 4Z" fill="#FDFCF8"/>
                <path d="M12 8L8 16H16L12 8Z" fill="#0D7377"/>
                <circle cx="12" cy="12" r="2" fill="#FF6B6B"/>
              </svg>
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-coral rounded-full border-2 border-sand animate-pulse" />
          </div>
          <span
            className="font-display font-semibold text-lg tracking-tight"
            style={{ color: '#0D7377' }}
          >
            Summit Trails
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-ocean-pale"
              style={{ color: '#4A4A5E' }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#0D7377';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = '#4A4A5E';
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#handbook"
            className="btn-primary text-sm hidden sm:inline-flex"
            style={{ padding: '0.5rem 1.25rem', fontSize: '0.875rem' }}
          >
            <span>→</span>
            Get the Guide
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg transition-colors hover:bg-ocean-pale"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            style={{ color: '#0D7377' }}
          >
            <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
              {menuOpen ? (
                <>
                  <line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="18" y1="4" x2="4" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1="3" y1="7" x2="19" y2="7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="17" x2="19" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-sand/95 backdrop-blur-xl border-t border-ocean-pale px-6 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-3 rounded-lg text-sm font-medium transition-colors hover:bg-ocean-pale"
              style={{ color: '#4A4A5E' }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#handbook"
            className="btn-primary text-sm mt-2 justify-center"
            style={{ padding: '0.75rem 1.25rem' }}
            onClick={() => setMenuOpen(false)}
          >
            → Get the Guide
          </a>
        </div>
      </div>
    </header>
  );
}