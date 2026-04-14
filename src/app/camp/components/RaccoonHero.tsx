'use client';

import { useEffect, useRef } from 'react';

export default function RaccoonHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const eyeLeftRef = useRef<SVGCircleElement>(null);
  const eyeRightRef = useRef<SVGCircleElement>(null);
  const raccoonRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!raccoonRef.current) return;
      const rect = raccoonRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / window.innerWidth;
      const dy = (e.clientY - cy) / window.innerHeight;
      const maxShift = 3;

      if (eyeLeftRef.current) {
        eyeLeftRef.current.setAttribute('cx', String(88 + dx * maxShift));
        eyeLeftRef.current.setAttribute('cy', String(118 + dy * maxShift));
      }
      if (eyeRightRef.current) {
        eyeRightRef.current.setAttribute('cx', String(112 + dx * maxShift));
        eyeRightRef.current.setAttribute('cy', String(118 + dy * maxShift));
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="relative flex items-end justify-center">
      {/* Parallax mountains behind raccoon */}
      <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
        {/* Back mountains - lightest lavender */}
        <svg
          viewBox="0 0 400 260"
          className="absolute bottom-0 w-full max-w-lg parallax-bg"
          data-parallax-speed="0.2"
          style={{ opacity: 0.6 }}
        >
          <polygon points="0,260 60,100 120,180 180,60 240,140 300,80 360,160 400,90 400,260" fill="#EDE9F8" />
        </svg>
        {/* Mid mountains */}
        <svg
          viewBox="0 0 400 260"
          className="absolute bottom-0 w-full max-w-lg parallax-bg"
          data-parallax-speed="0.4"
          style={{ opacity: 0.75 }}
        >
          <polygon points="0,260 40,140 100,200 160,100 220,170 280,110 340,180 400,120 400,260" fill="#D4CCF2" />
        </svg>
        {/* Front treeline */}
        <svg
          viewBox="0 0 400 260"
          className="absolute bottom-0 w-full max-w-lg parallax-bg"
          data-parallax-speed="0.6"
        >
          {/* Triangular pine trees */}
          {[20, 50, 80, 340, 365, 385].map((x, i) => (
            <g key={i} transform={`translate(${x}, 0)`}>
              <polygon points="0,260 15,200 30,260" fill="#2D5016" />
              <polygon points="5,215 15,175 25,215" fill="#4A7A28" />
              <polygon points="8,185 15,155 22,185" fill="#4A7A28" />
            </g>
          ))}
          <polygon points="0,260 400,260 400,235 0,235" fill="#B8A9E8" opacity="0.35" />
        </svg>
      </div>

      {/* Raccoon SVG */}
      <svg
        ref={raccoonRef}
        viewBox="0 0 200 220"
        className="relative z-10 w-56 h-56 md:w-72 md:h-72 drop-shadow-xl"
        style={{ filter: 'drop-shadow(0 12px 24px rgba(91,58,140,0.25))' }}
      >
        {/* Body */}
        <ellipse cx="100" cy="185" rx="45" ry="30" fill="#8B7355" />
        {/* Stripe on body */}
        <ellipse cx="100" cy="182" rx="20" ry="14" fill="#6B5535" />

        {/* Left arm - waving */}
        <g style={{ transformOrigin: '60px 160px', animation: 'wiggle 2.5s ease-in-out infinite' }}>
          <ellipse cx="52" cy="155" rx="14" ry="9" fill="#8B7355" transform="rotate(-30 52 155)" />
          <circle cx="44" cy="148" r="8" fill="#8B7355" />
          {/* Paw fingers */}
          <circle cx="40" cy="144" r="3" fill="#6B5535" />
          <circle cx="44" cy="142" r="3" fill="#6B5535" />
          <circle cx="48" cy="143" r="3" fill="#6B5535" />
        </g>

        {/* Right arm holding s'more */}
        <ellipse cx="148" cy="155" rx="14" ry="9" fill="#8B7355" transform="rotate(30 148 155)" />
        <circle cx="156" cy="148" r="8" fill="#8B7355" />

        {/* S'more on stick */}
        <g style={{ animation: 'smore-drip 3s ease-in-out infinite' }}>
          <line x1="160" y1="148" x2="172" y2="128" stroke="#8B5E3C" strokeWidth="2.5" strokeLinecap="round" />
          {/* Graham cracker bottom */}
          <rect x="164" y="118" width="16" height="10" rx="2" fill="#D4A055" />
          {/* Marshmallow */}
          <rect x="163" y="108" width="18" height="12" rx="4" fill="#FFF8F0" />
          {/* Chocolate */}
          <rect x="165" y="113" width="14" height="5" rx="1" fill="#8B4513" />
          {/* Graham cracker top */}
          <rect x="164" y="100" width="16" height="10" rx="2" fill="#D4A055" />
          {/* Chocolate drip */}
          <path d="M168 118 Q168 124 166 128" stroke="#5C2E00" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Sparkle */}
          <circle cx="185" cy="105" r="2" fill="#F5D547" />
          <circle cx="190" cy="112" r="1.5" fill="#F5D547" />
          <circle cx="183" cy="115" r="1" fill="#F5D547" />
        </g>

        {/* Head */}
        <circle cx="100" cy="105" r="52" fill="#C4A882" />

        {/* Ear triangles */}
        <polygon points="58,62 70,90 46,90" fill="#8B7355" />
        <polygon points="142,62 154,90 130,90" fill="#8B7355" />
        {/* Inner ears */}
        <polygon points="60,68 70,88 50,88" fill="#E8A0A0" />
        <polygon points="140,68 150,88 130,88" fill="#E8A0A0" />

        {/* Raccoon mask */}
        <ellipse cx="82" cy="108" rx="18" ry="15" fill="#3D2B1A" />
        <ellipse cx="118" cy="108" rx="18" ry="15" fill="#3D2B1A" />
        {/* Bridge */}
        <rect x="95" y="104" width="10" height="8" rx="4" fill="#3D2B1A" />

        {/* Hexagon eye frames */}
        <polygon points="82,97 88,94 94,97 94,104 88,107 82,104" fill="#5B3A8C" />
        <polygon points="106,97 112,94 118,97 118,104 112,107 106,104" fill="#5B3A8C" />

        {/* Eye whites */}
        <polygon points="83,98.5 88,96 93,98.5 93,103 88,105.5 83,103" fill="white" />
        <polygon points="107,98.5 112,96 117,98.5 117,103 112,105.5 107,103" fill="white" />

        {/* Pupils - these move with cursor */}
        <circle ref={eyeLeftRef} cx="88" cy="100.5" r="3.5" fill="#2C1A4A" />
        <circle ref={eyeRightRef} cx="112" cy="100.5" r="3.5" fill="#2C1A4A" />

        {/* Eye shine */}
        <circle cx="89.5" cy="99" r="1.2" fill="white" />
        <circle cx="113.5" cy="99" r="1.2" fill="white" />

        {/* Nose */}
        <ellipse cx="100" cy="118" rx="5" ry="3.5" fill="#3D2B1A" />

        {/* Cheek blush */}
        <ellipse cx="72" cy="118" rx="9" ry="6" fill="#E8A0A0" opacity="0.5" />
        <ellipse cx="128" cy="118" rx="9" ry="6" fill="#E8A0A0" opacity="0.5" />

        {/* Smile */}
        <path d="M93 124 Q100 130 107 124" stroke="#3D2B1A" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* Friendship bracelet on wrist (right arm area) */}
        <rect x="150" y="146" width="14" height="5" rx="2.5" fill="#F5D547" />
        <rect x="151" y="147" width="3" height="3" rx="1" fill="#B8A9E8" />
        <rect x="155" y="147" width="3" height="3" rx="1" fill="#E8A0A0" />
        <rect x="159" y="147" width="3" height="3" rx="1" fill="#A8D8EA" />
      </svg>

      {/* Floating sparkles */}
      <div className="absolute top-8 left-12 animate-float-slow" style={{ animationDelay: '0.5s' }}>
        <svg width="20" height="20" viewBox="0 0 20 20">
          <polygon points="10,2 11.8,8.2 18,10 11.8,11.8 10,18 8.2,11.8 2,10 8.2,8.2" fill="#F5D547" />
        </svg>
      </div>
      <div className="absolute top-16 right-10 animate-float-slow" style={{ animationDelay: '1.2s' }}>
        <svg width="14" height="14" viewBox="0 0 14 14">
          <polygon points="7,1 8.3,5.7 13,7 8.3,8.3 7,13 5.7,8.3 1,7 5.7,5.7" fill="#B8A9E8" />
        </svg>
      </div>
      <div className="absolute bottom-20 left-8 animate-float-slow" style={{ animationDelay: '0.8s' }}>
        <svg width="10" height="10" viewBox="0 0 10 10">
          <circle cx="5" cy="5" r="4" fill="#A8D8EA" />
        </svg>
      </div>
    </div>
  );
}