'use strict';
'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Paul Water',
      role: 'Homeowner, Manhattan',
      review: 'I had a critical sewer drain backup late on a Friday night, and Plumbing Spl came to the rescue. The plumber arrived in 30 minutes, diagnosed the issue instantly, and fixed the main clog. Their upfront quote was perfectly accurate. Absolutely flawless work!',
      stars: 5
    },
    {
      name: 'Sarah Jenkins',
      role: 'Property Manager',
      review: 'We have utilized their commercial plumbing services for three of our apartment complexes. They are extremely thorough, responsive, and provide detailed reports. Having a team that never charges extra for overtime is a lifesaver!',
      stars: 5
    },
    {
      name: 'Michael Miller',
      role: 'Business Owner, Brooklyn',
      review: 'Excellent service! They installed a brand new tankless water heater in our commercial kitchen. Prompt, friendly, and very neat. The pricing was completely transparent and they cleaned up everything before leaving.',
      stars: 5
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const current = reviews[activeIndex];

  return (
    <section className="section" style={{
      position: 'relative',
      backgroundImage: 'linear-gradient(rgba(0, 43, 73, 0.92), rgba(0, 43, 73, 0.92)), url("/images/project_bathroom.png")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: 'var(--white)',
      padding: '7rem 0',
      textAlign: 'center'
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '850px' }}>
        {/* Quote Icon decorative */}
        <div style={{
          color: 'var(--secondary)',
          display: 'inline-flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(255, 180, 0, 0.1)',
          borderRadius: '50%',
          padding: '1.25rem',
          marginBottom: '2rem'
        }}>
          <Quote size={32} />
        </div>

        {/* Stars */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginBottom: '1.5rem' }}>
          {[...Array(current.stars)].map((_, i) => (
            <Star key={i} size={18} fill="var(--secondary)" color="var(--secondary)" />
          ))}
        </div>

        {/* Carousel Content */}
        <div style={{ minHeight: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{
            fontSize: 'clamp(1.15rem, 3vw, 1.45rem)',
            fontStyle: 'italic',
            lineHeight: '1.7',
            color: 'rgba(255,255,255,0.95)',
            marginBottom: '2.5rem',
            animation: 'fadeInUp 0.4s ease forwards'
          }}
          key={activeIndex} /* Key force-re-renders for anim */
          >
            &ldquo;{current.review}&rdquo;
          </p>
        </div>

        {/* Client identity */}
        <div style={{ marginBottom: '2.5rem' }}>
          {/* Avatar placeholder circle */}
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--secondary)',
            color: 'var(--primary)',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            fontFamily: 'Outfit',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 0.75rem',
            boxShadow: 'var(--shadow-md)',
            border: '2px solid var(--white)'
          }}>
            {current.name.split(' ').map(n => n[0]).join('')}
          </div>
          <h4 style={{ color: 'var(--white)', fontFamily: 'Outfit', fontSize: '1.25rem', fontWeight: '800' }}>
            {current.name}
          </h4>
          <span style={{ color: 'var(--secondary)', fontSize: '0.85rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {current.role}
          </span>
        </div>

        {/* Navigation Arrow buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
          <button
            onClick={handlePrev}
            style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'var(--white)',
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--secondary)'; e.currentTarget.style.color = 'var(--primary)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--white)'; }}
          >
            <ArrowLeft size={18} />
          </button>
          
          <button
            onClick={handleNext}
            style={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'var(--white)',
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'var(--transition)'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--secondary)'; e.currentTarget.style.color = 'var(--primary)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'var(--white)'; }}
          >
            <ArrowRight size={18} />
          </button>
        </div>

      </div>
    </section>
  );
}
