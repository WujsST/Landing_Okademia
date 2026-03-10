import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".footer-reveal",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
          }
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-foreground pt-24 md:pt-32 pb-8 md:pb-12 px-6 rounded-t-[3rem] relative z-20 mt-[-2rem] border-t border-muted/50">
      <div className="max-w-7xl mx-auto">

        {/* Massive CTA */}
        <div className="footer-reveal opacity-0 flex flex-col items-center text-center mb-24 md:mb-32">
          <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-sans font-bold text-background mb-6 md:mb-8 tracking-tighter leading-tight">
            Gotowy na <span className="font-drama italic font-normal text-accent inline-block pr-2">zmianę?</span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-muted mb-8 md:mb-12 max-w-2xl font-sans font-light">
            Dołącz do tysięcy uczniów, którzy już rozwijają swoje umiejętności z systemem OKademia.
          </p>
          <a
            href="#rejestracja"
            className="magnetic-btn px-8 md:px-10 py-4 md:py-5 rounded-full bg-accent text-surface-elevated font-sans font-bold text-lg md:text-xl inline-flex items-center justify-center shadow-[0_0_20px_rgba(135,87,58,0.3)] hover:shadow-[0_0_40px_rgba(135,87,58,0.5)] transition-shadow group"
          >
            Rozpocznij teraz
            <ArrowUpRight className="ml-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Footer Grid */}
        <div className="footer-reveal grid grid-cols-1 md:grid-cols-4 gap-12 mb-16 border-t border-muted/30 pt-16 text-background">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent flex items-center justify-center font-sans font-bold text-surface-elevated rounded">
                O
              </div>
              <span className="font-sans font-bold text-2xl tracking-tight">OKademia</span>
            </div>
            <p className="text-muted text-sm font-sans leading-relaxed">
              Nowoczesna platforma edukacyjna łącząca technologię z nauką od najlepszych.
            </p>
          </div>

          <div>
            <h4 className="font-data font-bold text-background tracking-widest uppercase text-xs mb-6">Przedmioty</h4>
            <ul className="space-y-4 font-sans text-sm text-muted">
              <li><a href="#polski-obco" className="hover:text-accent transition-colors">Polski dla obcokrajowców</a></li>
              <li><a href="#historia" className="hover:text-accent transition-colors">Historia</a></li>
              <li><a href="#matematyka" className="hover:text-accent transition-colors">Matematyka</a></li>
              <li><a href="#niemiecki" className="hover:text-accent transition-colors">Niemiecki</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-data font-bold text-background tracking-widest uppercase text-xs mb-6">Firma</h4>
            <ul className="space-y-4 font-sans text-sm text-muted">
              <li><a href="#about" className="hover:text-accent transition-colors">O nas</a></li>
              <li><a href="#teachers" className="hover:text-accent transition-colors">Dla nauczycieli</a></li>
              <li><a href="#contact" className="hover:text-accent transition-colors">Kontakt</a></li>
              <li><a href="#terms" className="hover:text-accent transition-colors">Regulamin</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-data font-bold text-background tracking-widest uppercase text-xs mb-6">Polityka i Info</h4>
            <ul className="space-y-4 font-sans text-sm text-muted">
              <li>kontakt@okademia.pl</li>
              <li>+48 123 456 789</li>
              <li>Warszawa, Polska</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-reveal flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-muted/30 text-sm text-muted font-sans font-medium">
          <p>© 2026 Okademia Platform. All systems nominal.</p>

          <div className="flex items-center gap-3 px-4 py-2 rounded-full border border-muted/30 bg-background/5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="font-data tracking-widest text-xs uppercase pt-[1px] text-background">Live</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
