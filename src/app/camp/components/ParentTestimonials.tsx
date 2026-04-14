'use client';

import AppImage from '@/components/ui/AppImage';

const testimonials = [
{
  name: 'Sarah Mitchell',
  role: 'Parent of two participants',
  location: 'Portland, OR',
  years: '4th season',
  quote: "The transformation in my children after each session is remarkable. They return more confident, more capable, and with stories that last us through the winter. It's an investment in who they're becoming.",
  avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
  altText: 'Professional woman with warm smile',
  stars: 5,
  highlight: 'Investment in who they become',
  color: '#E8F4F4'
},
{
  name: 'James & Lisa Park',
  role: 'First-time parents',
  location: 'Denver, CO',
  years: 'First season',
  quote: "We were apprehensive about sending our daughter on a multi-day hike. The staff's communication and preparation put us at ease. She returned with new friends and a sense of accomplishment we couldn't have given her ourselves.",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
  altText: 'Professional couple smiling',
  stars: 5,
  highlight: 'Sense of accomplishment',
  color: '#F0F5ED'
},
{
  name: 'Elena Rodriguez',
  role: 'Grandparent sponsor',
  location: 'San Diego, CA',
  years: '3rd season',
  quote: "I gift these experiences to my grandchildren because memories matter more than toys. My oldest grandson still talks about the night he learned to identify constellations. That was three years ago.",
  avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
  altText: 'Grandmother with warm expression',
  stars: 5,
  highlight: 'Memories over toys',
  color: '#FFF0F0'
},
{
  name: 'David Chen',
  role: 'Working parent',
  location: 'Seattle, WA',
  years: '2nd season',
  quote: "Finding quality summer programming that aligns with work schedules is challenging. The flexible options here made it possible, and the daily photo updates were the highlight of my lunch breaks.",
  avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  altText: 'Professional man with friendly demeanor',
  stars: 5,
  highlight: 'Flexible for working parents',
  color: '#E8F8FF'
}];

function StarRating({ count }: {count: number;}) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) =>
      <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#FF6B6B">
          <polygon points="7,1 8.5,5 13,5.5 9.5,8.5 10.5,13 7,10.5 3.5,13 4.5,8.5 1,5.5 5.5,5" />
        </svg>
      )}
    </div>);
}

export default function ParentTestimonials() {
  return (
    <section id="reviews" className="py-20 px-6 relative overflow-hidden"
    style={{ background: 'linear-gradient(180deg, #FDFCF8 0%, #E8F4F4 60%, #FDFCF8 100%)' }}>
      {/* Decorative blobs */}
      <div className="absolute top-20 -left-20 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-20"
      style={{ background: '#0D7377' }} />
      <div className="absolute bottom-20 -right-20 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-15"
      style={{ background: '#FF6B6B' }} />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14 animate-on-scroll will-animate">
          <div className="badge-camp mb-4 mx-auto" style={{ background: 'white', color: '#0D7377' }}>
            ◆ &nbsp; Family Stories
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4" style={{ color: '#1A1A2E', lineHeight: 1.1 }}>
            From families who took<br />
            <span className="text-gradient-ocean">the leap with us</span>
          </h2>
          <p className="text-lg" style={{ color: '#4A4A5E' }}>
            Genuine experiences from parents, grandparents, and guardians.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-on-scroll will-animate stagger-1">
          {testimonials.map((t, i) =>
          <div
            key={i}
            className="testimonial-card"
            style={{ background: t.color, border: `1px solid rgba(13,115,119,0.1)` }}>
            
              {/* Top row */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
                    <AppImage
                    src={t.avatar}
                    alt={t.altText}
                    width={44}
                    height={44}
                    className="object-cover w-full h-full" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-sm" style={{ color: '#1A1A2E' }}>{t.name}</div>
                    <div className="font-mono-camp text-xs" style={{ color: '#7A7A8E' }}>{t.role}</div>
                    <div className="font-mono-camp text-xs" style={{ color: '#7A7A8E' }}>{t.location}</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <StarRating count={t.stars} />
                  <div className="font-mono-camp text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(13,115,119,0.08)', color: '#0D7377' }}>
                    {t.years}
                  </div>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="font-display italic text-base leading-relaxed mb-3" style={{ color: '#1A1A2E' }}>
                "{t.quote}"
              </blockquote>

              {/* Highlight pill */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
            style={{ background: 'rgba(255,107,107,0.12)', color: '#0D7377' }}>
                <span>◆</span> "{t.highlight}"
              </div>
            </div>
          )}
        </div>

        {/* Social proof bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-8 animate-on-scroll will-animate stagger-2">
          {[
          { number: '96%', label: 'Return rate annually' },
          { number: '2,400+', label: 'Youth served since 2015' },
          { number: '4.9★', label: 'Average parent rating' },
          { number: '42', label: 'States represented' }].
          map((stat, i) =>
          <div key={i} className="text-center">
              <div className="font-display font-semibold text-3xl" style={{ color: '#0D7377' }}>{stat.number}</div>
              <div className="font-mono-camp text-xs mt-1" style={{ color: '#7A7A8E' }}>{stat.label}</div>
            </div>
          )}
        </div>
      </div>
    </section>);
}