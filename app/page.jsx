'use client';

import Navbar from '../src/components/Navbar';
import Hero from '../src/components/Hero';
import AppShowcase from '../src/components/AppShowcase';
import Features from '../src/components/Features';
import Courses from '../src/components/Courses';
import Pricing from '../src/components/Pricing';
import Protocol from '../src/components/Protocol';
import Footer from '../src/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-accent selection:text-surface-elevated">
      <Navbar />
      <main>
        <Hero />
        <AppShowcase />
        <Features />
        <Courses />
        <Pricing />
        <Protocol />
        <Footer />
      </main>
    </div>
  );
}
