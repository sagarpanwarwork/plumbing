'use strict';
'use client';

import React from 'react';
import { Home, Building2, Flame, Droplet, ShieldAlert, Settings } from 'lucide-react';

export default function Services() {
  const serviceList = [
    {
      title: 'RESIDENTIAL PLUMBING',
      description: 'Complete home plumbing care including fixture installs, faucet leak repairs, copper pipe replacements, and toilet restoration.',
      icon: Home,
    },
    {
      title: 'COMMERCIAL PLUMBING',
      description: 'Heavy duty, compliant plumbing systems for business offices, restaurants, retail shops, and commercial structures.',
      icon: Building2,
    },
    {
      title: 'DRAIN CLEANING',
      description: 'High pressure hydro jetting and professional snaking to eliminate stubborn grease, debris, and root blockages from drains.',
      icon: Droplet,
    },
    {
      title: 'WATER HEATERS',
      description: 'Expert installations and repairs for tankless and standard storage hot water heater systems to ensure constant hot water.',
      icon: Flame,
    },
    {
      title: 'PIPE REPAIRS & RE-PIPING',
      description: 'Accurate leak detection, copper re-piping, sewer line replacement, and modern non invasive pipe repair options.',
      icon: Settings,
    },
    {
      title: '24/7 EMERGENCY SERVICE',
      description: 'Immediate, rapid response dispatch for burst pipes, sewage backups, and severe water leaks at any hour of the day.',
      icon: ShieldAlert,
    },
  ];

  return (
    <section id="services" className="section section-bg-light">
      <div className="container">
        {/* Section Header */}
        <h2 className="section-title">WE ARE RESIDENTIAL AND COMMERCIAL PLUMBER</h2>
        <p className="section-subtitle">
          We pride ourselves on offering exceptionally reliable, top quality plumbing solutions for both homeowners and businesses. No job is too small or too large for our dedicated, certified specialists.
        </p>

        {/* Services Grid (3x2) */}
        <div className="grid grid-3">
          {serviceList.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="glass-card" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                padding: '2.5rem 2rem',
                borderTop: '4px solid var(--secondary)'
              }}>
                {/* Wrench icon container */}
                <div className="icon-box">
                  <IconComponent size={28} />
                </div>
                
                <h3 style={{
                  fontFamily: 'Outfit',
                  fontSize: '1.25rem',
                  fontWeight: '800',
                  color: 'var(--primary)',
                  marginBottom: '1rem',
                  letterSpacing: '0.5px'
                }}>
                  {service.title}
                </h3>
                
                <p style={{
                  fontSize: '0.95rem',
                  color: 'var(--gray-700)',
                  lineHeight: '1.6'
                }}>
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
