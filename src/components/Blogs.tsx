'use strict';
'use client';

import React from 'react';
import Image from 'next/image';
import { User, MessageSquare, ArrowRight } from 'lucide-react';

export default function Blogs() {
  const mainBlogs = [
    {
      title: 'How Plumbers Charge for Their Services: Asking the Right Questions',
      description: 'Understanding rates, emergency fees, and upfront plumbing cost parameters. Make sure to get fully written estimates before work begins.',
      image: '/images/project_sink.png',
      author: 'Admin',
      comments: 5,
      date: 'May 18, 2026'
    },
    {
      title: 'The Importance Of Hiring Plumbers For Your Plumbing Pipes',
      description: 'Why DIY plumbing repair tasks often result in expensive flood damage. Discover the absolute advantages of utilizing fully licensed specialists.',
      image: '/images/project_kitchen.png',
      author: 'Admin',
      comments: 2,
      date: 'May 15, 2026'
    }
  ];

  const sidebarBlogs = [
    {
      title: 'Why is Timely Drain Cleaning Very Important for Homeowners?',
      date: '5 days ago',
      category: 'plumbing, repairs'
    },
    {
      title: 'Why Choose Only the Most Qualified Plumbers?',
      date: '7 days ago',
      category: 'plumbing, experts'
    },
    {
      title: 'Harris Plumbing nominated for Top Choice award',
      date: '9 days ago',
      category: 'plumbing, news'
    }
  ];

  return (
    <section id="blogs" className="section" style={{ backgroundColor: 'var(--accent-light)' }}>
      <div className="container">
        {/* Section Header */}
        <h2 className="section-title">Latest Blogs</h2>
        <p className="section-subtitle">
          Stay informed with expert plumbing tips, diagnostic advice, and industry news directly from our certified field technicians.
        </p>

        {/* Blogs Layout: Grid Split (Desktop: 2/3 Main, 1/3 Sidebar) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, minmax(0, 1fr))', gap: '3rem' }} className="blogs-grid">
          
          {/* Main Blogs Column (Left) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, minmax(0, 1fr))', gap: '2rem' }} className="main-blogs-col">
            {mainBlogs.map((blog, index) => (
              <div key={index} className="glass-card" style={{
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                borderBottom: '4px solid var(--secondary)'
              }}>
                {/* Blog Image */}
                <div style={{ position: 'relative', height: '240px', width: '100%' }}>
                  <Image
                    src={blog.image}
                    alt={blog.title}
                    fill
                    style={{ objectFit: 'cover' }}
                  />
                  {/* Floating Date */}
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    backgroundColor: 'var(--secondary)',
                    color: 'var(--primary)',
                    fontFamily: 'Outfit',
                    fontWeight: '800',
                    fontSize: '0.8rem',
                    padding: '0.35rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    boxShadow: 'var(--shadow-sm)'
                  }}>
                    {blog.date}
                  </div>
                </div>

                {/* Blog Content */}
                <div style={{ padding: '2rem' }}>
                  <h3 style={{
                    fontFamily: 'Outfit',
                    fontSize: '1.35rem',
                    fontWeight: '800',
                    color: 'var(--primary)',
                    marginBottom: '1rem',
                    lineHeight: '1.3'
                  }}>
                    {blog.title}
                  </h3>
                  <p style={{ fontSize: '0.95rem', color: 'var(--gray-700)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                    {blog.description}
                  </p>

                  {/* Metadata info */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    fontSize: '0.85rem',
                    color: 'var(--gray-500)',
                    borderTop: '1px solid var(--gray-200)',
                    paddingTop: '1rem',
                    fontWeight: '600'
                  }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <User size={14} style={{ color: 'var(--secondary)' }} />
                      By {blog.author}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <MessageSquare size={14} style={{ color: 'var(--secondary)' }} />
                      {blog.comments} Comments
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar Blogs Column (Right) */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            backgroundColor: 'var(--white)',
            borderRadius: 'var(--radius-md)',
            padding: '2.5rem 2rem',
            boxShadow: 'var(--shadow-premium)',
            border: '1px solid var(--gray-200)'
          }}>
            <h3 style={{
              fontFamily: 'Outfit',
              fontSize: '1.5rem',
              fontWeight: '800',
              color: 'var(--primary)',
              borderBottom: '3px solid var(--secondary)',
              paddingBottom: '0.75rem',
              marginBottom: '1.5rem'
            }}>
              More Plumbing News
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {sidebarBlogs.map((sblog, idx) => (
                <div key={idx} style={{
                  borderBottom: idx === sidebarBlogs.length - 1 ? 'none' : '1px solid var(--gray-200)',
                  paddingBottom: idx === sidebarBlogs.length - 1 ? 0 : '1.5rem'
                }}>
                  <span style={{
                    fontSize: '0.75rem',
                    color: 'var(--gray-500)',
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    display: 'block',
                    marginBottom: '0.35rem'
                  }}>
                    {sblog.date} &bull; {sblog.category}
                  </span>
                  
                  <a href="#blogs" style={{
                    fontFamily: 'Outfit',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    color: 'var(--primary)',
                    lineHeight: '1.4',
                    display: 'block'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'var(--secondary)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'var(--primary)'}
                  >
                    {sblog.title}
                  </a>
                </div>
              ))}
            </div>

            {/* Read All News link */}
            <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--gray-200)' }}>
              <a href="#blogs" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: 'var(--action)',
                fontWeight: 'bold',
                fontFamily: 'Outfit'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--action-hover)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--action)'}
              >
                Read All News
                <ArrowRight size={16} />
              </a>
            </div>

          </div>

        </div>
      </div>

      <style jsx global>{`
        @media (min-width: 992px) {
          .blogs-grid {
            grid-template-columns: 2.2fr 1fr !important;
          }
          .main-blogs-col {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </section>
  );
}
