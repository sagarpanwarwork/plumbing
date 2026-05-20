'use strict';
'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Phone, Wrench, Menu, X, Calendar } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT US', href: '#about' },
    { label: 'SERVICES', href: '#services' },
    { label: 'GALLERY', href: '#gallery' },
    { label: 'BLOGS', href: '#blogs' },
    { label: 'CONTACT US', href: '#contact' },
  ];

  return (
    <header className="main-header" style={{ width: '100%', zIndex: 100 }}>
      {/* Top Bar */}
      <div className="top-bar" style={{
        backgroundColor: 'var(--primary)',
        color: 'var(--white)',
        padding: '0.75rem 0',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        fontSize: '0.85rem'
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          {/* Logo Brand */}
          <div className="logo-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{
              backgroundColor: 'var(--secondary)',
              color: 'var(--primary)',
              padding: '0.5rem',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Wrench size={20} strokeWidth={2.5} />
            </div>
            <div>
              <div style={{
                fontFamily: 'Outfit',
                fontSize: '1.25rem',
                fontWeight: '900',
                letterSpacing: '0.5px',
                color: 'var(--white)',
                lineHeight: 1
              }}>
                PLUMBING <span style={{ color: 'var(--secondary)' }}>Spl.</span>
              </div>
              <div style={{
                fontSize: '0.6rem',
                letterSpacing: '1.5px',
                color: 'var(--gray-300)',
                fontWeight: 'bold',
                marginTop: '2px'
              }}>
                PROFESSIONAL PLUMBERS
              </div>
            </div>
          </div>

          {/* Quick Contacts */}
          <div className="quick-info" style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <a href="mailto:info@plumbingspl.com" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.9 }}>
              <div style={{ color: 'var(--secondary)' }}>
                <Mail size={16} />
              </div>
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--gray-300)', fontWeight: 'bold' }}>EMAIL US</div>
                <div style={{ fontWeight: '600' }}>info@plumbingspl.com</div>
              </div>
            </a>
            <a href="tel:18004567890" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.9 }}>
              <div style={{ color: 'var(--secondary)' }}>
                <Phone size={16} />
              </div>
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--gray-300)', fontWeight: 'bold' }}>CALL US NOW</div>
                <div style={{ fontWeight: '800', color: 'var(--secondary)' }}>1800-456-7890</div>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Nav Bar */}
      <nav className={`navigation-bar ${isSticky ? 'sticky' : ''}`} style={{
        backgroundColor: 'var(--secondary)',
        color: 'var(--primary)',
        padding: '0.5rem 0',
        transition: 'var(--transition)',
        boxShadow: isSticky ? 'var(--shadow-md)' : 'none',
        position: isSticky ? 'fixed' : 'relative',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 99
      }}>
        <div className="container" style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          {/* Nav items for desktop */}
          <ul className="desktop-nav" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.75rem',
            margin: 0,
            padding: 0
          }}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} style={{
                  fontFamily: 'Outfit',
                  fontWeight: '700',
                  fontSize: '0.85rem',
                  letterSpacing: '0.5px',
                  color: 'var(--primary)',
                  padding: '0.5rem 0',
                  borderBottom: '2px solid transparent',
                  textTransform: 'uppercase'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderBottomColor = 'var(--primary)'}
                onMouseLeave={(e) => e.currentTarget.style.borderBottomColor = 'transparent'}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Call to Action Button */}
          <div className="nav-cta" style={{ display: 'flex', alignItems: 'center' }}>
            <a href="#contact" className="btn btn-primary" style={{
              padding: '0.6rem 1.25rem',
              fontSize: '0.85rem',
              borderRadius: 'var(--radius-sm)',
              boxShadow: 'none'
            }}>
              <Calendar size={14} />
              GET APPOINTMENT
            </a>
            <button className="mobile-menu-btn" style={{
              background: 'none',
              border: 'none',
              color: 'var(--primary)',
              marginLeft: '1rem',
              cursor: 'pointer',
              display: 'none'
            }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu overlay */}
        {isMobileMenuOpen && (
          <div className="mobile-menu" style={{
            backgroundColor: 'var(--secondary)',
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            boxShadow: 'var(--shadow-lg)',
            borderTop: '1px solid rgba(0, 43, 73, 0.1)',
            padding: '1.5rem',
            zIndex: 99
          }}>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', margin: 0, padding: 0 }}>
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} style={{
                    fontFamily: 'Outfit',
                    fontWeight: '800',
                    fontSize: '1rem',
                    color: 'var(--primary)',
                    display: 'block',
                    padding: '0.5rem 0'
                  }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* CSS override for responsive header */}
      <style jsx global>{`
        .navigation-bar.sticky {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          animation: slideDown 0.3s ease;
        }
        @keyframes slideDown {
          from { transform: translateY(-100%); }
          to { transform: translateY(0); }
        }
        @media (max-width: 900px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
}
