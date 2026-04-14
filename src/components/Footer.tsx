export default function Footer() {
  return (
    <footer className="border-t py-8 px-6" style={{ borderColor: 'rgba(13,115,119,0.1)', background: '#FDFCF8' }}>
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5">
        {/* Logo + Copyright */}
        <div className="flex items-center gap-2">
          <span className="font-display font-semibold text-lg" style={{ color: '#0D7377' }}>Summit Trails</span>
          <span className="font-mono-camp text-xs" style={{ color: '#7A7A8E' }}>© 2026</span>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {[
            { label: 'Programs', href: '#activities' },
            { label: 'Safety', href: '#safety' },
            { label: 'Guide', href: '#handbook' },
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: '#7A7A8E' }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#0D7377')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = '#7A7A8E')}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Social */}
        <div className="flex items-center gap-2.5">
          {[
            { label: 'Instagram', icon: '◆' },
            { label: 'YouTube', icon: '▶' },
          ].map((s) => (
            <a
              key={s.label}
              href="#"
              aria-label={s.label}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all duration-200 hover:scale-105"
              style={{ background: 'rgba(13,115,119,0.08)', color: '#0D7377' }}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}