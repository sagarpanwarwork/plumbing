'use strict';
'use client';

import React from 'react';
import Image from 'next/image';

export default function RecentProjects() {
  const projects = [
    {
      title: 'Luxury Bathroom Renovation',
      category: 'Residential Plumbing',
      image: '/images/project_bathroom.png'
    },
    {
      title: 'Commercial Kitchen Overhaul',
      category: 'Commercial Install',
      image: '/images/project_kitchen.png'
    },
    {
      title: 'Water Filtration System',
      category: 'Water Treatment',
      image: '/images/project_sink.png'
    },
    {
      title: 'High Arc Vanity Install',
      category: 'Fixtures Repair',
      image: '/images/project_vanity.png'
    },
    {
      title: 'Sewer Line Pipeline Replacement',
      category: 'Emergency Piping',
      image: '/images/project_plumber_repair.png'
    }
  ];

  return (
    <section id="gallery" className="section section-bg-light" style={{ padding: '6rem 0' }}>
      <div className="container">
        {/* Section Header */}
        <h2 className="section-title">Recent Projects</h2>
        <p className="section-subtitle">
          Explore some of our recently completed residential and commercial plumbing installations. We approach every task with precision craftsmanship and attention to detail.
        </p>

        {/* 5-Image Premium Grid */}
        <div className="projects-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
          gap: '1.5rem',
          marginBottom: '3.5rem'
        }}>
          {projects.map((project, index) => (
            <div key={index} className="project-card" style={{
              position: 'relative',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              height: '300px',
              cursor: 'pointer',
              border: '2px solid rgba(255, 255, 255, 0.5)',
              transition: 'var(--transition)'
            }}>
              <Image
                src={project.image}
                alt={project.title}
                fill
                style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                className="project-img"
              />

              {/* Captions / Overlay */}
              <div className="project-overlay" style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, rgba(0, 43, 73, 0.9) 0%, rgba(0, 43, 73, 0.4) 60%, transparent 100%)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '2rem',
                opacity: 0,
                transform: 'translateY(10px)',
                transition: 'var(--transition)'
              }}>
                <span style={{
                  color: 'var(--secondary)',
                  fontWeight: '800',
                  fontSize: '0.8rem',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  marginBottom: '0.35rem'
                }}>
                  {project.category}
                </span>
                <h3 style={{
                  color: 'var(--white)',
                  fontFamily: 'Outfit',
                  fontSize: '1.35rem',
                  fontWeight: '700',
                  lineHeight: '1.3'
                }}>
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div style={{ textAlign: 'center' }}>
          <a href="#contact" className="btn btn-primary" style={{
            padding: '1rem 2.5rem',
            borderRadius: 'var(--radius-sm)'
          }}>
            VIEW ALL PROJECTS
          </a>
        </div>
      </div>

      <style jsx global>{`
        .project-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }
        .project-card:hover .project-img {
          transform: scale(1.08);
        }
        .project-card:hover .project-overlay {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }

        @media (min-width: 576px) {
          .projects-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (min-width: 992px) {
          .projects-grid {
            grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
          }
          /* Create an interesting asymmetrical layouts */
          .project-card:nth-child(1) {
            grid-column: span 3;
          }
          .project-card:nth-child(2) {
            grid-column: span 3;
          }
          .project-card:nth-child(3) {
            grid-column: span 2;
          }
          .project-card:nth-child(4) {
            grid-column: span 2;
          }
          .project-card:nth-child(5) {
            grid-column: span 2;
          }
        }
      `}</style>
    </section>
  );
}
