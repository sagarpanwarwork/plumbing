'use strict';

import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import TrustedPlumbers from '@/components/TrustedPlumbers';
import RecentProjects from '@/components/RecentProjects';
import RequestAndAbout from '@/components/RequestAndAbout';
import Testimonials from '@/components/Testimonials';
import Blogs from '@/components/Blogs';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      {/* 1. Header (Sticky Navbar & Contacts) */}
      <Header />

      {/* Main Single Page Sections */}
      <main id="main-content">
        
        {/* 2. Hero Section & Services Strip Banner */}
        <Hero />

        {/* 3. Services Grid Section */}
        <Services />

        {/* 4. Trusted Plumbers Split Section */}
        <TrustedPlumbers />

        {/* 5. Recent Projects Gallery Section */}
        <RecentProjects />

        {/* 6. Request Service Interactive Form & About Us Checklist */}
        <RequestAndAbout />

        {/* 7. Testimonials Carousel Slider Section */}
        <Testimonials />

        {/* 8. Latest Blogs Section */}
        <Blogs />

      </main>

      {/* 9. Footer (Information Grid, Socials, Wrench Logo, Mascot) */}
      <Footer />
    </>
  );
}
