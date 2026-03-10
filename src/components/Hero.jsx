import React, { useEffect } from 'react';
import gsap from 'gsap';

const Hero = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-reveal",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.2 }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative w-full h-[100dvh] bg-primary flex flex-col justify-end pb-24 px-6 md:px-16 overflow-hidden">

      {/* Background structure for Brutalist Signal (Concrete, raw materials, industrial feeling) */}
      <div
        className="absolute inset-0 z-0 opacity-40 mix-blend-multiply"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518002171953-a080ee817e1f?q=80&w=2940&auto=format&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%) contrast(1.2)'
        }}
      />

      {/* Heavy primary-to-black gradient overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/80 to-transparent" />

      {/* Content blocked out to bottom-left third */}
      <div className="relative z-20 max-w-4xl flex flex-col items-start gap-4 md:gap-6 w-full lg:w-2/3">

        {/* Decorative Data Label */}
        <div className="hero-reveal font-data text-xs md:text-sm font-bold tracking-widest uppercase text-accent border border-accent/30 px-3 py-1 bg-surface-elevated/50 backdrop-blur-sm rounded">
          OK - SZKOŁA, OK - WIEDZA
        </div>

        {/* Hero headline per Brutalist Signal preset pattern */}
        <h1 className="hero-reveal text-5xl md:text-7xl lg:text-8xl font-sans font-bold leading-[0.9] tracking-tighter text-foreground mb-2 mt-4">
          Twoja przyszłość zaczyna się <br />
          <span className="font-drama italic font-normal text-accent block mt-2 text-6xl md:text-8xl lg:text-9xl">Tutaj.</span>
        </h1>

        <p className="hero-reveal text-lg md:text-xl font-sans text-muted-foreground max-w-xl mb-8 mt-4 leading-relaxed">
          Platforma edukacyjna łącząca kursy online, AI i kontakt z nauczycielami. Przygotuj się do egzaminów, zdobądź certyfikaty i rozwijaj swoje umiejętności.
        </p>

        <div className="hero-reveal flex gap-4 w-full md:w-auto">
          <a href="#register" className="magnetic-btn w-full md:w-auto px-8 py-4 bg-accent text-surface-elevated font-sans font-bold text-lg rounded-full flex items-center justify-center min-w-[220px]">
            Rozpocznij za darmo
          </a>
          <a href="#courses" className="magnetic-btn w-full md:w-auto px-8 py-4 bg-transparent border-2 border-accent text-accent font-sans font-bold text-lg rounded-full flex items-center justify-center min-w-[200px] hover:bg-accent/10">
            Zobacz kursy
          </a>
        </div>
      </div>

    </section>
  );
};

export default Hero;
