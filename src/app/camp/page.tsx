'use client';

import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ActivityTrails from './components/ActivityTrails';
import SafetyTrust from './components/SafetyTrust';
import ParentTestimonials from './components/ParentTestimonials';
import HandbookCTA from './components/HandbookCTA';
import SessionsPreview from './components/SessionsPreview';

export default function SummitPage() {
  /* ─── Scroll animations ─── */
  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll.will-animate');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <>
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <main>
        {/* ─── HERO ─── */}
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #E8F4F4 0%, #FDFCF8 60%, #F5F0E8 100%)' }}>
          {/* Atmospheric shapes */}
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full blur-3xl opacity-25 pointer-events-none animate-morph"
          style={{ background: '#14A0A5' }} />
          <div className="absolute bottom-32 right-10 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none animate-morph"
          style={{ background: '#FF6B6B', animationDelay: '4s' }} />
          <div className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full blur-3xl opacity-15 pointer-events-none"
          style={{ background: '#87A878' }} />

          {/* Badge with spinning ring */}
          <div className="relative mb-8 animate-on-scroll will-animate">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="absolute w-full h-full animate-star-spin" viewBox="0 0 80 80">
                <path
                  id="hero-curve"
                  d="M 40,40 m -30,0 a 30,30 0 1,1 60,0 a 30,30 0 1,1 -60,0"
                  fill="transparent" />
                <text style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '8px', fill: '#0D7377', fontWeight: 500, letterSpacing: '1.5px' }}>
                  <textPath href="#hero-curve">
                    ◆ YOUTH ADVENTURE ACADEMY ◆ EST 2015 ◆
                  </textPath>
                </text>
              </svg>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: '#0D7377' }}>
                ◆
              </div>
            </div>
          </div>

          {/* Hero illustration - abstract mountains */}
          <div className="relative mb-10 animate-on-scroll will-animate stagger-1">
            <svg width="200" height="160" viewBox="0 0 200 160" fill="none" className="drop-shadow-lg">
              {/* Background mountains */}
              <path d="M0 160 L40 80 L80 120 L120 60 L160 100 L200 70 L200 160 Z" fill="#E8F4F4"/>
              <path d="M0 160 L50 90 L100 130 L150 80 L200 110 L200 160 Z" fill="#D4EDE8"/>
              {/* Main mountain */}
              <path d="M60 160 L100 40 L140 160 Z" fill="#0D7377"/>
              <path d="M85 160 L100 80 L115 160 Z" fill="#14A0A5"/>
              {/* Sun */}
              <circle cx="160" cy="50" r="20" fill="#FF6B6B" opacity="0.9"/>
              {/* Trees */}
              <path d="M20 160 L30 130 L40 160 Z" fill="#87A878"/>
              <path d="M160 160 L170 135 L180 160 Z" fill="#87A878"/>
            </svg>
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 animate-float-slow">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="#FF6B6B">
                <polygon points="12,2 15,9 22,9 16,14 18,22 12,17 6,22 8,14 2,9 9,9"/>
              </svg>
            </div>
            <div className="absolute -bottom-2 -left-6 animate-float-slow" style={{ animationDelay: '1s' }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="#14A0A5">
                <circle cx="8" cy="8" r="6"/>
              </svg>
            </div>
          </div>

          {/* Headline */}
          <h1
            className="font-display font-bold text-center animate-bounce-gentle animate-on-scroll will-animate stagger-2"
            style={{
              fontSize: 'clamp(2.25rem, 6vw, 4rem)',
              lineHeight: 1.1,
              color: '#1A1A2E',
              maxWidth: '700px',
              letterSpacing: '-0.02em'
            }}>
            Where Kids Discover{' '}
            <span className="text-gradient-ocean">Confidence</span>{' '}
            in the Wild
          </h1>

          {/* Subheadline */}
          <p
            className="text-center text-lg mt-5 max-w-lg animate-on-scroll will-animate stagger-3"
            style={{ color: '#4A4A5E', lineHeight: 1.6 }}>
            Outdoor adventures that build resilience, friendships, and memories that outlast any summer. For ages 6-16.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mt-8 animate-on-scroll will-animate stagger-4">
            <a href="#handbook" className="btn-primary text-base">
              <span>→</span>
              Get the Parent Guide
            </a>
            <a href="#activities" className="btn-secondary text-base">
              <span>→</span>
              Explore Programs
            </a>
          </div>

          {/* Social proof strip */}
          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-5 animate-on-scroll will-animate stagger-5">
            
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2">
                {[
                { src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80", alt: 'Parent' },
                { src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d", alt: 'Parent' },
                { src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2", alt: 'Parent' }].
                map((avatar, i) =>
                <div key={i} className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <img src={avatar?.src} alt={avatar?.alt} className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-medium shadow-sm"
                style={{ background: '#0D7377', color: 'white', fontFamily: 'JetBrains Mono, monospace' }}>
                  +2k
                </div>
              </div>
              <div>
                <div className="flex gap-0.5">
                  {[...Array(5)]?.map((_, i) =>
                  <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#FF6B6B">
                      <polygon points="6,1 7.2,4.5 11,4.8 8.2,7.2 9,11 6,9 3,11 3.8,7.2 1,4.8 4.8,4.5" />
                    </svg>
                  )}
                </div>
                <p className="font-mono-camp text-xs mt-0.5" style={{ color: '#7A7A8E' }}>
                  2,400+ adventurers · 96% return
                </p>
              </div>
            </div>

            <div className="h-6 w-px hidden sm:block" style={{ background: 'rgba(13,115,119,0.2)' }} />

            <div className="flex items-center gap-2 font-mono-camp text-xs" style={{ color: '#7A7A8E' }}>
              <span className="w-2 h-2 rounded-full bg-sage animate-pulse" />
              Licensed & Insured · Est. 2015
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float-slow">
            <span className="font-mono-camp text-xs" style={{ color: '#7A7A8E' }}>scroll to explore</span>
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M10 4 L10 16 M5 11 L10 16 L15 11" stroke="#0D7377" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </section>

        {/* ─── SHAPE DIVIDER ─── */}
        <div className="relative -mt-1 z-10 pointer-events-none" aria-hidden="true">
          <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none" style={{ display: 'block' }}>
            <path d="M0,0 L0,30 Q180,60 360,30 Q540,0 720,30 Q900,60 1080,30 Q1260,0 1440,30 L1440,0 Z"
            fill="#FDFCF8" />
          </svg>
        </div>

        {/* ─── ACTIVITY TRAILS ─── */}
        <ActivityTrails />

        {/* ─── SESSIONS PREVIEW ─── */}
        <SessionsPreview />

        {/* ─── SAFETY & TRUST ─── */}
        <SafetyTrust />

        {/* ─── TESTIMONIALS ─── */}
        <ParentTestimonials />

        {/* ─── LEAD MAGNET CTA ─── */}
        <HandbookCTA />
      </main>
      <Footer />
    </>);


}