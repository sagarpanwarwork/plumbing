'use strict';
'use client';

import React from 'react';
import Image from 'next/image';
import { Users, HelpCircle, ShieldAlert } from 'lucide-react';

export default function TrustedPlumbers() {
  const features = [
    {
      title: 'EXPERIENCED TEAM',
      description: 'Fully certified, background checked, and highly trained specialists.',
      icon: Users
    },
    {
      title: 'FREE ADVICE',
      description: 'Expert diagnostics and transparent consultations without pressure.',
      icon: HelpCircle
    },
    {
      title: '24/7 SUPPORT',
      description: 'Available day and night for any severe emergency plumbing disasters.',
      icon: ShieldAlert
    }
  ];

  return (
    <section className="section" style={{ padding: 0, backgroundColor: 'var(--primary)', color: 'var(--white)', overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, minmax(0, 1fr))' }} className="trusted-grid">
        {/* Left Side: Plumber Image */}
        <div style={{ position: 'relative', minHeight: '400px', width: '100%' }}>
          <Image
            src="/images/hero_plumber.png"
            alt="Trusted plumber in blue uniform"
            fill
            style={{ objectFit: 'cover' }}
          />
          {/* Overlay gradient */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(0,0,0,0.4), transparent)'
          }} />
        </div>

        {/* Right Side: Blue Background Features */}
        <div style={{
          padding: '5rem 3rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: 'var(--primary)'
        }}>
          <div style={{ maxWidth: '600px' }}>
            <div style={{
              color: 'var(--secondary)',
              fontWeight: '800',
              fontSize: '0.9rem',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              marginBottom: '0.75rem'
            }}>
              ABOUT OUR COMPANY
            </div>
            
            <h2 style={{
              color: 'var(--white)',
              fontSize: '2.5rem',
              fontWeight: '900',
              marginBottom: '1.5rem',
              lineHeight: 1.2
            }}>
              Trusted Professional Plumbers
            </h2>
            
            <p style={{
              color: 'rgba(255,255,255,0.85)',
              fontSize: '1.05rem',
              marginBottom: '3rem',
              lineHeight: 1.7
            }}>
              For over a decade, we have provided unparalleled residential and commercial plumbing services. We understand that home systems can be unpredictable, which is why our certified crew is dedicated to rendering stress free repair work and premium installations with absolute transparency.
            </p>

            {/* Icons list */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
              gap: '2rem'
            }} className="features-sub-grid">
              {features.map((feature, i) => {
                const IconComponent = feature.icon;
                return (
                  <div key={i} style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                    <div style={{
                      backgroundColor: 'rgba(255, 180, 0, 0.15)',
                      border: '1px solid rgba(255, 180, 0, 0.3)',
                      borderRadius: '50%',
                      padding: '1rem',
                      color: 'var(--secondary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <IconComponent size={24} />
                    </div>
                    <div>
                      <h4 style={{
                        color: 'var(--white)',
                        fontFamily: 'Outfit',
                        fontSize: '1.15rem',
                        fontWeight: '700',
                        marginBottom: '0.35rem'
                      }}>
                        {feature.title}
                      </h4>
                      <p style={{
                        color: 'rgba(255,255,255,0.75)',
                        fontSize: '0.95rem'
                      }}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media (min-width: 992px) {
          .trusted-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .features-sub-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </section>
  );
}
