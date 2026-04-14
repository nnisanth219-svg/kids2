'use client';

import { useState } from 'react';
import AppImage from '@/components/ui/AppImage';

const trails = [
{
  id: 'expedition',
  label: 'Expedition Team',
  icon: '◆',
  color: '#0D7377',
  accent: '#084749',
  bgFrom: '#14A0A5',
  bgTo: '#0D7377',
  image: "https://images.unsplash.com/photo-1624049321569-f483adecb8fa",
  altText: 'Young adventurers hiking through forest trails',
  activities: ['Multi-day hiking trips', 'Wilderness navigation', 'Survival skills', 'Team challenges'],
  quote: '"I never knew I could hike 10 miles until I tried." — Jordan, age 13',
  span: 'col-span-2',
  height: 'h-80'
},
{
  id: 'creative',
  label: 'Creative Studio',
  icon: '◆',
  color: '#FF6B6B',
  accent: '#E85555',
  bgFrom: '#FF8E8E',
  bgTo: '#FF6B6B',
  image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f",
  altText: 'Children engaged in outdoor art activities',
  activities: ['Nature photography', 'Environmental art', 'Digital storytelling', 'Music composition'],
  quote: '"My nature photos are hanging in our living room now." — Alex, age 11',
  span: 'col-span-1',
  height: 'h-80'
},
{
  id: 'discovery',
  label: 'Discovery Lab',
  icon: '◆',
  color: '#87A878',
  accent: '#5E7A52',
  bgFrom: '#A8C499',
  bgTo: '#87A878',
  image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
  altText: 'Kids exploring nature with magnifying glasses',
  activities: ['Wildlife tracking', 'Stream ecology', 'Botany walks', 'Astronomy nights'],
  quote: '"We found 12 different bird species in one morning!" — Riley, age 10',
  span: 'col-span-1',
  height: 'h-72'
},
{
  id: 'adventure',
  label: 'Adventure Base',
  icon: '◆',
  color: '#14A0A5',
  accent: '#0D7377',
  bgFrom: '#E8F4F4',
  bgTo: '#14A0A5',
  image: "https://images.unsplash.com/photo-1527631746610-bca00a040d60",
  altText: 'Campers at outdoor base camp',
  activities: ['Rock climbing basics', 'Ropes courses', 'Orienteering', 'Camp craft'],
  quote: '"The ropes course scared me, but I finished it." — Sam, age 12',
  span: 'col-span-2',
  height: 'h-72'
}];

function SaveButton({ trailId, label }: {trailId: string; label: string}) {
  const [saved, setSaved] = useState(false);
  return (
    <button
      className={`save-btn mt-4 ${saved ? 'saved' : ''}`}
      onClick={() => setSaved(!saved)}
      aria-label={saved ? `Saved ${label}` : `Save ${label}`}>
      {saved ? '✓' : '+'} {saved ? 'Saved to My List' : `Save ${label}`}
    </button>);
}

export default function ActivityTrails() {
  const [activeTrail, setActiveTrail] = useState<string | null>(null);

  return (
    <section id="activities" className="py-20 px-6 relative" style={{ background: 'linear-gradient(180deg, #FDFCF8 0%, #E8F4F4 100%)' }}>
      {/* Section header */}
      <div className="max-w-5xl mx-auto mb-12 text-center animate-on-scroll will-animate">
        <div className="badge-camp mb-4 mx-auto" style={{ background: '#E8F4F4', color: '#0D7377' }}>
          ◆ &nbsp; Choose Your Path
        </div>
        <h2 className="font-display font-bold text-4xl md:text-5xl mb-4" style={{ color: '#1A1A2E', lineHeight: 1.1 }}>
          Four ways to explore,<br />
          <span className="text-gradient-ocean">infinite memories</span>
        </h2>
        <p className="text-lg max-w-xl mx-auto" style={{ color: '#4A4A5E' }}>
          Every program is designed to challenge, inspire, and build confidence that lasts a lifetime.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 animate-on-scroll will-animate stagger-2">
        {trails.map((trail) =>
        <div
          key={trail.id}
          className={`trail-card ${trail.span === 'col-span-2' ? 'md:col-span-2' : ''} ${trail.height} relative`}
          onMouseEnter={() => setActiveTrail(trail.id)}
          onMouseLeave={() => setActiveTrail(null)}>
          
            {/* Background image */}
            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              <AppImage
              src={trail.image}
              alt={trail.altText}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ transform: activeTrail === trail.id ? 'scale(1.05)' : 'scale(1)', transition: 'transform 0.6s ease' }} />
            
              {/* Color overlay */}
              <div
              className="absolute inset-0 opacity-30"
              style={{ background: `linear-gradient(135deg, ${trail.bgFrom}88, ${trail.bgTo}AA)` }} />
            
              {/* Dark gradient for text */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,115,119,0.85) 0%, rgba(13,115,119,0.1) 50%, transparent 100%)' }} />
            </div>

            {/* Trail label (always visible) */}
            <div className="absolute top-4 left-4 trail-label z-10">
              <div className="glass-camp rounded-full px-3 py-1.5 flex items-center gap-2">
                <span style={{ color: trail.color }}>{trail.icon}</span>
                <span className="font-display font-semibold text-sm" style={{ color: '#1A1A2E' }}>{trail.label}</span>
              </div>
            </div>

            {/* Activities list */}
            <div className="absolute bottom-4 left-4 right-4 z-10">
              <div className={`transition-all duration-400 ${activeTrail === trail.id ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
            style={{ transition: 'all 0.3s ease' }}>
                <ul className="space-y-1">
                  {trail.activities.slice(0, 2).map((act) =>
                <li key={act} className="flex items-center gap-2 text-sm font-medium" style={{ color: 'rgba(253,252,248,0.9)' }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#FF6B6B' }} />
                      {act}
                    </li>
                )}
                </ul>
              </div>

              {/* Quote on hover */}
              <div className="kid-quote" style={{ background: 'transparent', position: 'relative', padding: 0, transform: 'none', borderRadius: 0 }}>
                <p className="font-display italic text-sm" style={{ color: 'rgba(253,252,248,0.95)', fontStyle: 'italic' }}>
                  {trail.quote}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Save micro-conversions */}
      <div className="max-w-5xl mx-auto mt-8 flex flex-wrap gap-3 justify-center animate-on-scroll will-animate stagger-3">
        {trails.map((trail) =>
        <SaveButton key={trail.id} trailId={trail.id} label={trail.label} />
        )}
      </div>

      {/* Shape divider */}
      <div className="mt-16 -mb-20 relative z-10 pointer-events-none">
        <svg viewBox="0 0 1440 80" className="w-full" preserveAspectRatio="none">
          <path d="M0,80 L0,40 L120,20 L240,50 L360,15 L480,45 L600,10 L720,40 L840,18 L960,45 L1080,22 L1200,48 L1320,25 L1440,50 L1440,80 Z"
          fill="#FDFCF8" />
        </svg>
      </div>
    </section>);


}