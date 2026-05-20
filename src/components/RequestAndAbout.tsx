'use strict';
'use client';

import React, { useState } from 'react';
import { Check, Send, CheckCircle } from 'lucide-react';

export default function RequestAndAbout() {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const servicesChecklist = [
    'Faucets & Sinks',
    'Toilets & Bidets',
    'Garbage Disposals',
    'Drain Cleaning',
    'Water Heater Repair & Install',
    'Gas Line Repair/Replacement'
  ];

  const advantagesList = [
    '24 Hour Emergency Service',
    'Uniformed, Licensed Plumbers',
    'No Travel Charges',
    'Licensed and Fully Insured',
    'Free Transparent Estimates'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in the required fields (Name, Email, Phone).');
      return;
    }
    
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--white)' }}>
      <div className="container grid grid-2" style={{ alignItems: 'start', gap: '3.5rem' }}>
        
        {/* Left: Contact Form Card */}
        <div style={{ position: 'relative' }}>
          <div style={{
            backgroundColor: 'var(--accent-blue)',
            color: 'var(--white)',
            borderRadius: 'var(--radius-md)',
            padding: '2.5rem 2rem',
            boxShadow: 'var(--shadow-premium)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <h3 style={{
              fontFamily: 'Outfit',
              color: 'var(--white)',
              fontSize: '1.75rem',
              fontWeight: '800',
              marginBottom: '0.5rem'
            }}>
              REQUEST SERVICE
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem', marginBottom: '2rem' }}>
              Enter your contact details below to have us help you as soon as possible!
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name"
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'var(--white)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'var(--transition)'
                  }}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="name@example.com"
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'var(--white)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'var(--transition)'
                  }}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Telephone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="(123) 456-7890"
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'var(--white)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'var(--transition)'
                  }}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>How may we help you?</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Describe your plumbing problem..."
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: 'var(--white)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'none',
                    transition: 'var(--transition)'
                  }}
                  className="form-input"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn"
                style={{
                  backgroundColor: 'var(--action)',
                  color: 'var(--white)',
                  width: '100%',
                  marginTop: '0.5rem',
                  padding: '1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: 'bold',
                  boxShadow: 'none',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                {isSubmitting ? 'SENDING...' : (
                  <>
                    <Send size={16} />
                    GET QUOTE
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Success Popup Card overlay */}
          {isSubmitted && (
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 43, 73, 0.95)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem',
              textAlign: 'center',
              animation: 'fadeInUp 0.3s ease forwards',
              zIndex: 10
            }}>
              <div style={{
                backgroundColor: 'var(--secondary)',
                color: 'var(--primary)',
                padding: '1rem',
                borderRadius: '50%',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <CheckCircle size={40} />
              </div>
              <h3 style={{ color: 'var(--white)', fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                Service Requested!
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                Thank you! One of our certified support specialists will contact you at your provided telephone number shortly.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn btn-secondary"
                style={{ padding: '0.6rem 1.5rem', fontSize: '0.85rem', borderRadius: 'var(--radius-sm)' }}
              >
                Back to Form
              </button>
            </div>
          )}
        </div>

        {/* Right: About Us Checklist */}
        <div style={{ paddingLeft: '0.5rem' }}>
          <div style={{ color: 'var(--secondary)', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            ABOUT OUR TEAM
          </div>
          
          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '1rem', lineHeight: 1.2 }}>
            About Us
          </h2>
          
          <p style={{ fontSize: '1.05rem', color: 'var(--gray-700)', marginBottom: '1.75rem', fontWeight: '500' }}>
            Our licensed plumbers perform all plumbing services including:
          </p>

          {/* Core Services checklist */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
            gap: '0.75rem',
            marginBottom: '2.5rem'
          }} className="about-checklist">
            {servicesChecklist.map((service, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  color: 'var(--white)',
                  backgroundColor: 'var(--success)',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Check size={12} strokeWidth={3} />
                </div>
                <span style={{ fontWeight: '600', color: 'var(--primary)' }}>{service}</span>
              </div>
            ))}
          </div>

          <h3 style={{ fontSize: '1.35rem', fontWeight: '800', marginBottom: '1rem' }}>
            In addition to our commitment towards excellence our advantages are:
          </h3>

          {/* Advantages checklist */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {advantagesList.map((adv, index) => (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  color: 'var(--primary)',
                  backgroundColor: 'rgba(255, 180, 0, 0.2)',
                  borderRadius: '50%',
                  width: '20px',
                  height: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Check size={12} strokeWidth={3} />
                </div>
                <span style={{ color: 'var(--gray-700)', fontSize: '0.95rem', fontWeight: '500' }}>{adv}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style jsx global>{`
        .form-input:focus {
          border-color: var(--secondary) !important;
          background-color: rgba(255,255,255,0.15) !important;
          box-shadow: 0 0 10px rgba(255,180,0,0.1);
        }
        @media (min-width: 576px) {
          .about-checklist {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </section>
  );
}
