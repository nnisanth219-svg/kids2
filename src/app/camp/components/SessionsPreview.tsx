'use client';

const sessions = [
  {
    name: 'Spring Discovery',
    dates: 'April 7 – April 18',
    duration: '2 weeks',
    ages: 'Ages 6–10',
    spots: 8,
    totalSpots: 40,
    color: '#F0F5ED',
    accent: '#5E7A52',
    tag: 'Perfect for beginners',
  },
  {
    name: 'Summer Summit',
    dates: 'June 9 – June 27',
    duration: '3 weeks',
    ages: 'Ages 8–14',
    spots: 4,
    totalSpots: 48,
    color: '#E8F4F4',
    accent: '#0D7377',
    tag: 'Limited spots remaining',
  },
  {
    name: 'Adventure Plus',
    dates: 'July 7 – August 1',
    duration: '4 weeks',
    ages: 'Ages 10–16',
    spots: 12,
    totalSpots: 36,
    color: '#FFF0F0',
    accent: '#E85555',
    tag: 'Advanced program',
  },
];

export default function SessionsPreview() {
  return (
    <section className="py-16 px-6" style={{ background: '#FDFCF8' }}>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 animate-on-scroll will-animate">
          <div>
            <div className="badge-camp mb-3" style={{ background: '#E8F4F4', color: '#0D7377' }}>
              ◆ &nbsp; 2026 Season
            </div>
            <h2 className="font-display font-bold text-3xl" style={{ color: '#1A1A2E' }}>
              Find your session
            </h2>
            <p className="text-sm mt-1" style={{ color: '#7A7A8E', fontFamily: 'JetBrains Mono, monospace' }}>
              Early registration opens January · Deposit secures your spot
            </p>
          </div>
          <a href="#handbook" className="btn-secondary text-sm whitespace-nowrap">
            View Full Calendar →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-on-scroll will-animate stagger-1">
          {sessions?.map((s, i) => {
            const fillPct = Math.round(((s?.totalSpots - s?.spots) / s?.totalSpots) * 100);
            return (
              <div
                key={i}
                className="rounded-2xl p-5 border transition-all duration-300 hover:-translate-y-1 hover:shadow-medium"
                style={{ background: s?.color, borderColor: `${s?.accent}18` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="font-display font-semibold text-lg" style={{ color: s?.accent }}>{s?.name}</div>
                    <div className="font-mono-camp text-xs mt-0.5" style={{ color: '#7A7A8E' }}>{s?.duration} · {s?.ages}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-semibold text-base" style={{ color: '#1A1A2E' }}>{s?.spots}</div>
                    <div className="font-mono-camp text-xs" style={{ color: '#7A7A8E' }}>spots left</div>
                  </div>
                </div>
                <div className="font-medium text-sm mb-4" style={{ color: '#1A1A2E' }}>{s?.dates}</div>
                {/* Fill bar */}
                <div className="mb-4">
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(13,115,119,0.08)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${fillPct}%`,
                        background: fillPct > 85 ? '#FF6B6B' : fillPct > 70 ? '#F59E0B' : s?.accent,
                      }}
                    />
                  </div>
                  <div className="font-mono-camp text-xs mt-1" style={{ color: '#7A7A8E' }}>
                    {fillPct}% enrolled
                  </div>
                </div>
                {/* Tag */}
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
                  style={{ background: `${s?.accent}12`, color: s?.accent, fontFamily: 'JetBrains Mono, monospace' }}>
                  {s?.tag}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}