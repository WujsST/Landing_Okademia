import React, { useEffect, useState } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
      <nav
        className={`flex items-center justify-between px-6 py-3 rounded-full transition-all duration-300 w-full max-w-5xl border ${
          scrolled
            ? 'bg-background/90 backdrop-blur-xl border-muted/50 shadow-sm'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded flex items-center justify-center text-background font-bold font-sans">O</div>
          <span className="font-sans font-bold text-xl tracking-tight">OKademia</span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-sans text-sm font-medium">
          <a href="#features" className="text-foreground hover:text-accent transition-colors">Co nas wyróżnia</a>
          <a href="#courses" className="text-foreground hover:text-accent transition-colors">Kursy</a>
          <a href="#pricing" className="text-foreground hover:text-accent transition-colors">Cennik</a>
          <a href="#how-it-works" className="text-foreground hover:text-accent transition-colors">Jak To Działa</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-foreground font-sans font-medium hover:text-accent transition-colors text-sm">
            Zaloguj się
          </button>
          <button className="magnetic-btn px-6 py-2 bg-accent text-surface-elevated font-sans font-bold rounded-full text-sm">
            Zarejestruj się
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
