import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AppShowcase from './components/AppShowcase';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-accent selection:text-surface-elevated">
      <Navbar />
      <main>
        <Hero />
        <AppShowcase />
        <Features />
        <Philosophy />
        <Protocol />
        <Footer />
      </main>
    </div>
  );
}

export default App;
