import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Philosophy = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".philo-line", {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="relative w-full py-32 md:py-48 bg-foreground flex items-center overflow-hidden">

      {/* Background Texture for Brutalist feel */}
      <div
        className="absolute inset-0 z-0 opacity-10 mix-blend-overlay"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=2940&auto=format&fit=crop')`, // Raw texture
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'grayscale(100%)'
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="flex flex-col gap-12 md:gap-16 items-start">

          <div className="philo-line flex items-center gap-4 text-background/60">
            <span className="w-12 h-[1px] bg-accent/80 block"></span>
            <span className="font-data text-xs md:text-sm uppercase tracking-[0.3em]">Manifest Okademii</span>
          </div>

          <div className="max-w-5xl">
            <p className="philo-line text-2xl md:text-3xl lg:text-4xl text-background/80 font-sans font-medium leading-tight mb-8">
              Większość platform skupia się na: <span className="line-through opacity-50">przeładowaniu wiedzą.</span>
            </p>

            <h2 className="philo-line text-5xl md:text-7xl lg:text-8xl font-sans font-bold text-background leading-none tracking-tighter">
              My skupiamy się na: <br />
              <span className="font-drama italic font-normal text-accent block mt-4 pr-4">zrozumieniu ucznia.</span>
            </h2>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Philosophy;
