import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    id: "01",
    title: "Zarejestruj się",
    desc: "Utwórz darmowe konto w systemie OKademia i wykonaj wstępny test poziomujący, abyśmy mogli poznać Twoje potrzeby."
  },
  {
    id: "02",
    title: "Wypróbuj za darmo",
    desc: "Poznaj platformę od środka, obejrzyj przykładowe lekcje, zrób interaktywne ćwiczenia i przetestuj nasz czat z AI."
  },
  {
    id: "03",
    title: "Wybierz pakiet",
    desc: "Odblokuj pełny dostęp do wszystkich materiałów, wsparcia nauczycieli i zacznij realnie osiągać swoje cele edukacyjne."
  }
];

const ProtocolCard = ({ step, index }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (index < steps.length - 1) {
        gsap.to(cardRef.current, {
          scale: 0.85,
          opacity: 0.2,
          filter: "blur(12px)",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 80px",
            end: "bottom 80px",
            scrub: true,
          }
        });
      }
    });
    return () => ctx.revert();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="sticky top-[80px] w-full max-w-4xl mx-auto h-[70vh] rounded-[2rem] bg-surface-elevated border border-muted/30 p-8 md:p-16 flex flex-col justify-between shadow-2xl"
      style={{
        zIndex: index + 1,
      }}
    >
      {/* Visual Header */}
      <div className="w-full flex justify-between items-start">
        <span className="font-data text-5xl md:text-7xl text-accent/50 font-bold tracking-tighter">
          {step.id}
        </span>
        <div className="w-16 h-16 md:w-24 md:h-24 bg-muted/20 border border-muted flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border border-foreground animate-ping opacity-20 hidden md:block"></div>
        </div>
      </div>

      {/* Content */}
      <div className="mt-auto">
        <h3 className="text-3xl md:text-5xl font-sans font-bold text-foreground mb-4">
          {step.title}
        </h3>
        <p className="text-lg md:text-xl text-muted-foreground font-sans max-w-2xl leading-relaxed">
          {step.desc}
        </p>
      </div>
    </div>
  );
};

const Protocol = () => {
  return (
    <section id="protocol" className="relative bg-primary px-6 py-24">

      {/* Decorative vertical line */}
      <div className="absolute left-6 md:left-16 top-0 bottom-0 w-[1px] bg-muted/30 z-0"></div>

      <div className="max-w-7xl mx-auto mb-16 relative z-10">
        <span className="font-data text-sm font-bold tracking-widest uppercase text-accent mb-4 block">Proces</span>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-foreground">
          Jak to <span className="text-accent font-drama italic font-normal">działa.</span>
        </h2>
      </div>

      <div className="relative z-10 flex flex-col gap-8">
        {steps.map((step, index) => (
          <ProtocolCard key={step.id} step={step} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Protocol;
