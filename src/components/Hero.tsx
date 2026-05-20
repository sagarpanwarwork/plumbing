'use strict';
'use client';

import React from 'react';
import Image from 'next/image';
import { CheckCircle2, ChevronRight } from 'lucide-react';

export default function Hero() {
  const highlights = [
    'Upfront Flat Rate Pricing',
    'Never An Overtime Charge',
    'Courteous, Uniformed Professionals'
  ];

  return (
    <section id="home" className="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Main Hero Container */}
      <div style={{
        background: 'linear-gradient(135deg, hsl(207, 100%, 8%) 0%, hsl(207, 100%, 15%) 100%)',
        color: 'var(--white)',
        padding: '5rem 0 3rem',
        position: 'relative'
      }}>
        {/* Subtle overlay decorative grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.05,
          backgroundImage: 'radial-gradient(var(--secondary) 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }} />

        <div className="container grid grid-2" style={{ alignItems: 'center', position: 'relative', zIndex: 2 }}>
          {/* Hero Left Content */}
          <div className="animate-fade-in" style={{ paddingRight: '1rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(255, 180, 0, 0.1)',
              border: '1px solid rgba(255, 180, 0, 0.2)',
              color: 'var(--secondary)',
              padding: '0.4rem 1rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.85rem',
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              marginBottom: '1.5rem'
            }}>
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--secondary)' }}></span>
              Trusted Plumbing Experts
            </div>

            <h1 style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              color: 'var(--white)',
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              textTransform: 'uppercase'
            }}>
              PLUMBING SERVICE <br />
              <span style={{
                color: 'var(--secondary)',
                display: 'inline-block',
                backgroundColor: 'rgba(255,180,0,0.08)',
                padding: '0.2rem 0.8rem',
                border: '1px solid rgba(255,180,0,0.15)',
                borderRadius: 'var(--radius-sm)',
                marginTop: '0.5rem'
              }}>DRAIN CLEANING</span>
            </h1>

            {/* Checklist */}
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              {highlights.map((text, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.1rem' }}>
                  <CheckCircle2 size={22} className="check-icon" style={{ color: 'var(--secondary)', flexShrink: 0 }} />
                  <span style={{ fontWeight: '500', opacity: 0.95 }}>{text}</span>
                </li>
              ))}
            </ul>

            {/* Hero CTA Button */}
            <div>
              <a href="#contact" className="btn btn-primary" style={{
                padding: '1.1rem 2.25rem',
                fontSize: '1.1rem',
                borderRadius: 'var(--radius-md)'
              }}>
                REQUEST AN APPOINTMENT
                <ChevronRight size={18} />
              </a>
            </div>
          </div>

          {/* Hero Right Image */}
          <div style={{
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            {/* Visual glow backdrop */}
            <div style={{
              position: 'absolute',
              width: '80%',
              height: '80%',
              backgroundColor: 'var(--secondary)',
              opacity: 0.12,
              filter: 'blur(80px)',
              borderRadius: '50%'
            }} />
            
            <div className="hero-image-wrapper" style={{
              position: 'relative',
              width: '100%',
              maxWidth: '480px',
              height: '450px',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-premium)',
              border: '3px solid rgba(255, 255, 255, 0.1)'
            }}>
              <Image
                src="/images/hero_plumber.png"
                alt="Professional smiling plumber working under kitchen sink"
                fill
                priority
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sub-hero Service Banner */}
      <div style={{
        backgroundColor: 'hsl(210, 20%, 25%)',
        color: 'var(--white)',
        padding: '1.5rem 0',
        textAlign: 'center',
        borderBottom: '4px solid var(--secondary)',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          fontSize: '1.2rem',
          fontWeight: '600',
          fontFamily: 'Outfit'
        }}>
          <span>Check out our list of service for your garden and home and get a free quote today!</span>
          <a href="#contact" style={{
            color: 'var(--secondary)',
            textDecoration: 'underline',
            fontWeight: '800',
            marginLeft: '5px'
          }}>
            Get Quote &rarr;
          </a>
        </div>
      </div>

      {/* Responsive styles */}
      <style jsx global>{`
        @media (max-width: 768px) {
          .hero-image-wrapper {
            height: 320px !important;
            margin-top: 2rem;
          }
        }
      `}</style>
    </section>
  );
}
