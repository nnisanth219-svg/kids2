'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'How do you help children adjust to being away from home?',
    a: "Our team specializes in supporting first-time adventurers. We use a gentle approach that acknowledges feelings while building confidence. Most children settle in within 48-72 hours. We communicate with parents daily during the first week and are always available for urgent concerns.",
  },
  {
    q: 'What are your staff-to-participant ratios?',
    a: 'We maintain a 1:5 ratio across all programs. Expedition teams have 2 instructors for every 8 participants. All staff undergo extensive training in outdoor safety, youth development, and emergency protocols.',
  },
  {
    q: 'How do you accommodate dietary needs and allergies?',
    a: "Our kitchen team handles vegetarian, vegan, gluten-free, dairy-free, and allergy-specific meals daily. Serious allergies are documented in our system and communicated to all instructors. We've successfully supported participants with complex dietary requirements for over a decade.",
  },
  {
    q: 'What is your communication policy during programs?',
    a: "We use a balanced approach — limited direct contact helps children build independence, while regular updates keep parents informed. You'll receive daily photo galleries, weekly progress reports, and immediate notification of any concerns. Emergency contact is available 24/7.",
  },
  {
    q: "What if my child has never done outdoor activities before?",
    a: 'Nearly half of our participants are first-time adventurers. Our programs are designed to meet children where they are, with progressive skill building and plenty of encouragement. Many parents tell us their child came home transformed.',
  },
];

const trustPillars = [
  {
    icon: '◆',
    title: '1:5 Staff Ratio',
    detail: 'Small groups ensure every child receives individual attention and support.',
    color: '#E8F4F4',
    accent: '#0D7377',
  },
  {
    icon: '◆',
    title: 'Medical Support',
    detail: 'Certified wilderness first responders on every expedition, with evacuation protocols in place.',
    color: '#F0F5ED',
    accent: '#5E7A52',
  },
  {
    icon: '◆',
    title: 'Allergy-Safe Meals',
    detail: 'Comprehensive allergen management with dedicated preparation areas.',
    color: '#FFF0F0',
    accent: '#E85555',
  },
  {
    icon: '◆',
    title: 'Daily Updates',
    detail: 'Photo galleries and progress reports sent to parents every evening.',
    color: '#E8F8FF',
    accent: '#2D7DA8',
  },
  {
    icon: '◆',
    title: 'Licensed & Insured',
    detail: 'Full compliance with state regulations and comprehensive liability coverage.',
    color: '#F8F0FF',
    accent: '#7B52B8',
  },
  {
    icon: '◆',
    title: 'Confidence Building',
    detail: 'Our supportive approach helps even hesitant participants thrive and grow.',
    color: '#FFF8F0',
    accent: '#8B5E3C',
  },
];

export default function SafetyTrust() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section id="safety" className="py-20 px-6" style={{ background: '#FDFCF8' }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14 animate-on-scroll will-animate">
          <div className="badge-camp mb-4 mx-auto" style={{ background: '#E8F4F4', color: '#0D7377' }}>
            ◆ &nbsp; Safety & Trust
          </div>
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4" style={{ color: '#1A1A2E', lineHeight: 1.1 }}>
            Every parent worry,<br />
            <span className="text-gradient-ocean">addressed with care</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: '#4A4A5E' }}>
            We understand the leap of faith you're taking. Here's how we earn your trust every day.
          </p>
        </div>

        {/* Trust pillars */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-14 animate-on-scroll will-animate stagger-1">
          {trustPillars?.map((pillar, i) => (
            <div
              key={i}
              className="rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
              style={{ background: pillar?.color, border: `1px solid ${pillar?.accent}15` }}
            >
              <div className="text-xl mb-3" style={{ color: pillar?.accent }}>{pillar?.icon}</div>
              <h3 className="font-display font-semibold text-base mb-1.5" style={{ color: pillar?.accent }}>
                {pillar?.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: '#4A4A5E' }}>
                {pillar?.detail}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="animate-on-scroll will-animate stagger-2">
          <h3 className="font-display font-bold text-2xl mb-6" style={{ color: '#1A1A2E' }}>
            Common questions from parents
          </h3>
          <div className="space-y-3">
            {faqs?.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden border transition-all duration-200"
                style={{
                  borderColor: openFaq === i ? '#14A0A5' : 'rgba(13,115,119,0.12)',
                  background: openFaq === i ? '#E8F4F4' : 'white',
                }}
              >
                <button
                  className="w-full flex items-center justify-between p-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span className="font-display font-semibold text-base pr-4" style={{ color: '#1A1A2E' }}>
                    {faq?.q}
                  </span>
                  <span
                    className="text-xl font-light flex-shrink-0 transition-transform duration-300"
                    style={{
                      color: '#0D7377',
                      transform: openFaq === i ? 'rotate(45deg)' : 'rotate(0deg)',
                    }}
                  >
                    +
                  </span>
                </button>
                <div className={`faq-content ${openFaq === i ? 'open' : ''}`}>
                  <div className="faq-inner">
                    <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: '#4A4A5E' }}>
                      {faq?.a}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save micro-conversion */}
        <div className="mt-8 flex justify-center animate-on-scroll will-animate stagger-3">
          <button
            className="save-btn"
            onClick={(e) => {
              const btn = e?.currentTarget;
              btn?.classList?.add('saved');
              btn.textContent = '✓ Safety Guide Saved';
            }}
          >
            + Save Safety Guide
          </button>
        </div>
      </div>
    </section>
  );
}