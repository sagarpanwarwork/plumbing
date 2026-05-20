'use strict';
'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, Mail, PhoneCall, Wrench, ChevronRight } from 'lucide-react';

const FacebookIcon = ({ size = 16, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ size = 16, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const LinkedinIcon = ({ size = 16, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 16, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FacebookIcon, href: 'https://facebook.com' },
    { icon: TwitterIcon, href: 'https://twitter.com' },
    { icon: LinkedinIcon, href: 'https://linkedin.com' },
    { icon: InstagramIcon, href: 'https://instagram.com' }
  ];

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Blogs', href: '#blogs' },
    { label: 'Contact Us', href: '#contact' }
  ];

  const servicesLinks = [
    { label: 'Drain Cleaning', href: '#services' },
    { label: 'Faucet Repairs', href: '#services' },
    { label: 'Sewer Cleaning', href: '#services' },
    { label: 'Heating & Cooling', href: '#services' },
    { label: 'Water Treatment', href: '#services' }
  ];

  return (
    <footer style={{ color: 'var(--white)', position: 'relative' }}>
      
      {/* 1. Footer Top Contact Info Grid */}
      <div style={{
        backgroundColor: 'hsl(210, 20%, 20%)',
        padding: '2.5rem 0',
        borderBottom: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
            gap: '2rem'
          }} className="footer-top-grid">
            
            {/* Visit Us */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{
                backgroundColor: 'rgba(255, 180, 0, 0.12)',
                color: 'var(--secondary)',
                padding: '0.85rem',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <MapPin size={22} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-300)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>VISIT US</div>
                <div style={{ fontWeight: '700', fontSize: '1.05rem', color: 'var(--white)' }}>16, Building, Avenue Rd, New York</div>
              </div>
            </div>

            {/* Email Us */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{
                backgroundColor: 'rgba(255, 180, 0, 0.12)',
                color: 'var(--secondary)',
                padding: '0.85rem',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Mail size={22} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-300)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>EMAIL US</div>
                <div style={{ fontWeight: '700', fontSize: '1.05rem', color: 'var(--white)' }}>info@plumbingspl.com</div>
              </div>
            </div>

            {/* Emergency Call */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{
                backgroundColor: 'rgba(229, 32, 45, 0.12)',
                color: 'var(--action)',
                padding: '0.85rem',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <PhoneCall size={22} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--gray-300)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>24/7 EMERGENCY CALL</div>
                <div style={{ fontWeight: '800', fontSize: '1.25rem', color: 'var(--secondary)' }}>+1 (800) 456-7890</div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. Main Footer Bottom */}
      <div style={{
        backgroundColor: 'hsl(210, 100%, 8%)',
        padding: '5rem 0 3rem',
        fontSize: '0.95rem'
      }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
            gap: '3rem',
            marginBottom: '4rem'
          }} className="footer-bottom-grid">
            
            {/* Column 1: About Us */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                <div style={{
                  backgroundColor: 'var(--secondary)',
                  color: 'var(--primary)',
                  padding: '0.4rem',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Wrench size={16} strokeWidth={2.5} />
                </div>
                <h3 style={{
                  fontFamily: 'Outfit',
                  color: 'var(--white)',
                  fontSize: '1.45rem',
                  fontWeight: '900',
                  letterSpacing: '0.5px'
                }}>
                  PLUMBING <span style={{ color: 'var(--secondary)' }}>Spl.</span>
                </h3>
              </div>
              <p style={{ color: 'var(--gray-300)', lineHeight: '1.7', marginBottom: '2rem' }}>
                We are fully dedicated to rendering peerless plumbing solutions with integrity, technical mastery, and clear transparent pricing structures.
              </p>
              {/* Social links */}
              <div style={{ display: 'flex', gap: '1rem' }}>
                {socialLinks.map((soc, i) => {
                  const Icon = soc.icon;
                  return (
                    <a key={i} href={soc.href} target="_blank" rel="noopener noreferrer" style={{
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'var(--white)',
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'var(--transition)'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--secondary)'; e.currentTarget.style.color = 'var(--primary)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'var(--white)'; }}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 style={{
                fontFamily: 'Outfit',
                color: 'var(--white)',
                fontSize: '1.2rem',
                fontWeight: '800',
                marginBottom: '1.5rem',
                borderLeft: '3px solid var(--secondary)',
                paddingLeft: '0.75rem'
              }}>
                QUICK LINKS
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} style={{
                      color: 'var(--gray-300)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--secondary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--gray-300)'}
                    >
                      <ChevronRight size={14} style={{ color: 'var(--secondary)' }} />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h3 style={{
                fontFamily: 'Outfit',
                color: 'var(--white)',
                fontSize: '1.2rem',
                fontWeight: '800',
                marginBottom: '1.5rem',
                borderLeft: '3px solid var(--secondary)',
                paddingLeft: '0.75rem'
              }}>
                OUR SERVICES
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: 0 }}>
                {servicesLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} style={{
                      color: 'var(--gray-300)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--secondary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'var(--gray-300)'}
                    >
                      <ChevronRight size={14} style={{ color: 'var(--secondary)' }} />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Mascot / 24H Badge */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center'
            }}>
              <div style={{
                position: 'relative',
                width: '160px',
                height: '160px',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '2px solid rgba(255, 255, 255, 0.1)',
                marginBottom: '1rem'
              }}>
                <Image
                  src="/images/plumber_mascot.png"
                  alt="Plumbing mascot logo cartoon"
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div style={{
                fontFamily: 'Outfit',
                fontWeight: '900',
                fontSize: '1.15rem',
                color: 'var(--secondary)',
                letterSpacing: '1px',
                textTransform: 'uppercase'
              }}>
                24H EMERGENCY
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--gray-300)', fontWeight: 'bold' }}>
                ALWAYS READY
              </div>
            </div>

          </div>

          {/* 3. Copyright bar */}
          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.8rem',
            color: 'var(--gray-500)'
          }}>
            <div>
              &copy; {currentYear} Plumbing Spl. All rights reserved.
            </div>
            <div>
              Designed with premium care &bull; <a href="#home" style={{ color: 'var(--secondary)', textDecoration: 'underline' }}>Back to top</a>
            </div>
          </div>

        </div>
      </div>

      <style jsx global>{`
        @media (min-width: 576px) {
          .footer-top-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (min-width: 992px) {
          .footer-top-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
          }
          .footer-bottom-grid {
            grid-template-columns: 1.5fr 1fr 1fr 1.2fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
