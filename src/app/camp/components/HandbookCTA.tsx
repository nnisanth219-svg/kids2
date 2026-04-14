'use client';

import { useState } from 'react';

const ageRanges = [
  '6–8 years',
  '9–11 years',
  '12–14 years',
  '15+ years',
];

export default function HandbookCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', age: '', email: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.email) return;
    setSubmitted(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="handbook" className="py-20 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0D7377 0%, #14A0A5 50%, #87A878 100%)' }} />
        {/* Geometric decorations */}
        <svg className="absolute top-0 left-0 w-full h-full opacity-8" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <polygon points="0,0 200,0 0,200" fill="white" />
          <polygon points="800,0 800,300 500,0" fill="white" />
          <polygon points="0,600 300,600 0,300" fill="white" />
          <polygon points="800,600 800,400 600,600" fill="white" />
          <polygon points="350,150 450,150 400,50" fill="white" />
          <polygon points="250,400 350,400 300,500" fill="white" />
        </svg>
        {/* Floating shapes */}
        <div className="absolute top-12 right-16 w-16 h-16 rounded-full opacity-15 animate-float-slow"
          style={{ background: '#FF6B6B' }} />
        <div className="absolute bottom-16 left-20 w-12 h-12 opacity-10 animate-float-slow"
          style={{ background: '#FDFCF8', animationDelay: '1.5s' }} />
      </div>

      <div className="max-w-xl mx-auto relative z-10 text-center">
        {/* Badge */}
        <div className="badge-camp mb-6 mx-auto" style={{ background: 'rgba(255,107,107,0.2)', color: '#FF6B6B', border: '1px solid rgba(255,107,107,0.3)' }}>
          ◆ &nbsp; Free Resource
        </div>

        {!submitted ? (
          <>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-4" style={{ lineHeight: 1.15 }}>
              Get the Parent Guide
            </h2>
            <p className="text-base mb-8 text-white/80">
              Complete preparation handbook covering packing essentials, program details, and what to expect — sent directly to your inbox.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-white/70 mb-1.5 text-left" style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="First name"
                    required
                    className="camp-input"
                    style={{ background: 'rgba(253,252,248,0.95)' }}
                    aria-label="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/70 mb-1.5 text-left" style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Child's Age
                  </label>
                  <select
                    name="age"
                    value={form.age}
                    onChange={handleChange}
                    required
                    className="camp-input"
                    style={{ background: 'rgba(253,252,248,0.95)' }}
                    aria-label="Child age range"
                  >
                    <option value="" disabled>Select age</option>
                    {ageRanges.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-white/70 mb-1.5 text-left" style={{ fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="camp-input"
                  style={{ background: 'rgba(253,252,248,0.95)' }}
                  aria-label="Email address"
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center text-base mt-2" style={{ padding: '0.875rem', fontFamily: 'Space Grotesk, system-ui, sans-serif', fontWeight: 600, fontSize: '1rem' }}>
                <span>→</span>
                Send Me the Guide
              </button>
            </form>
            <p className="text-white/50 text-xs mt-4" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              No spam. One email with the guide. Unsubscribe anytime.
            </p>
          </>
        ) : (
          /* Success state */
          <div className="py-8 animate-on-scroll">
            <div className="text-6xl mb-5 animate-float-slow">◆</div>
            <h2 className="font-display font-bold text-3xl text-white mb-4">
              Check your inbox, {form.name}!
            </h2>
            <p className="text-white/80 text-base mb-5">
              The Parent Guide is on its way to{' '}
              <span className="font-medium" style={{ color: '#FF6B6B' }}>{form.email}</span>.
            </p>
            <p className="text-white/60 text-sm">
              Popular sessions for {form.age} fill quickly. Early registration opens January 15.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium"
              style={{ background: 'rgba(255,107,107,0.15)', color: '#FF6B6B', border: '1px solid rgba(255,107,107,0.25)', fontFamily: 'JetBrains Mono, monospace' }}>
              ◆ Early registration opens soon
            </div>
          </div>
        )}
      </div>
    </section>
  );
}