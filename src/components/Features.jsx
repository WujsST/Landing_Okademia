import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, CheckCircle2, MessageSquare, Video, ArrowRight, MousePointer2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Value Prop 1: Pewne zdanie z egzaminu 8 klasisty (Shuffler Card)
// Visualized as flipping through exam preparation cards/guarantees
const ExamShuffler = () => {
  const [cards, setCards] = useState([
    { id: 1, text: "Baza pytań do egzaminu ósmoklasisty i matury", color: "bg-surface-elevated", highlight: true },
    { id: 2, text: "Kompleksowe materiały do certyfikatów", color: "bg-primary", highlight: false },
    { id: 3, text: "Gotowe arkusze egzaminacyjne", color: "bg-background", highlight: false },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prev) => {
        const newCards = [...prev];
        const last = newCards.pop();
        newCards.unshift(last);
        return newCards;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-64 w-full flex items-center justify-center p-4">
      {cards.map((card, index) => {
        const isTop = index === 0;
        return (
          <div
            key={card.id}
            className={`absolute w-full sm:w-4/5 p-6 rounded-[2rem] border border-muted/50 shadow-md transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${card.color}`}
            style={{
              transform: `translateY(${index * 20}px) scale(${1 - index * 0.05})`,
              zIndex: 10 - index,
              opacity: 1 - index * 0.2,
            }}
          >
            <div className="flex items-start gap-4">
              <div className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${card.highlight ? 'bg-accent/10 border-accent/20 border' : 'bg-muted/30'}`}>
                 <FileText className={card.highlight ? "text-accent" : "text-muted-foreground"} size={20} />
              </div>
              <p className="font-sans font-bold text-foreground leading-tight text-lg mt-1">{card.text}</p>
            </div>
            {isTop && (
             <div className="w-full flex justify-end mt-6">
                <span className="font-data text-xs text-accent uppercase tracking-widest flex items-center gap-1">
                   Gotowe do rozwiązania <CheckCircle2 size={12}/>
                </span>
             </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// Value Prop 2: Kontakt z nauczycielami
const TeacherAccessTypewriter = () => {
  const fullText = "> Sprawdzanie dostępności...\n> Łączenie z wybranym mentorem...\n> Masz nową wiadomość zwrotną!\n> Ustalono konsultację wideo (Czwartek).";
  const [text, setText] = useState("");
  const cursorRef = useRef(null);

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(typing);
        setTimeout(() => {
          i = 0;
          setText("");
        }, 5000);
      }
    }, 70);

    return () => clearInterval(typing);
  }, []);

  useEffect(() => {
    gsap.to(cursorRef.current, {
      opacity: 0,
      repeat: -1,
      yoyo: true,
      duration: 0.5,
      ease: "steps(1)"
    });
  }, []);

  return (
    <div className="h-64 w-full bg-surface-elevated rounded-[2rem] p-6 border border-muted/50 font-data text-sm flex flex-col justify-between shadow-sm">
      <div>
        <div className="flex items-center justify-between mb-4 border-b border-muted pb-3">
          <span className="text-muted-foreground uppercase tracking-widest text-xs flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            Live Chat
          </span>
          <MessageSquare size={16} className="text-muted-foreground" />
        </div>
        <div className="text-foreground/90 whitespace-pre-line leading-loose text-xs md:text-sm">
          {text}
          <span ref={cursorRef} className="inline-block w-2.5 h-3.5 bg-accent ml-1 align-middle"></span>
        </div>
      </div>
      <div className="w-full h-8 bg-muted/20 border border-muted rounded-full flex items-center px-4 mt-4">
        <span className="text-xs text-muted-foreground opacity-50">Napisz wiadomość...</span>
      </div>
    </div>
  );
};

// Value Prop 3: Kursy doszkalające (Cursor Protocol Scheduler)
// Visualized as selecting a specific course module in a curriculum
const CourseScheduler = () => {
  const containerRef = useRef(null);
  const cursorAnimRef = useRef(null);
  const [activeModule, setActiveModule] = useState(null);
  const modules = ['01', '02', '03', '04', '05', '06'];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

      tl.set(cursorAnimRef.current, { x: 0, y: 0, scale: 1 });

      // Move to second module
      tl.to(cursorAnimRef.current, { x: 95, y: 40, duration: 1, ease: "power2.inOut" });
      tl.to(cursorAnimRef.current, { scale: 0.8, duration: 0.1 });
      tl.add(() => setActiveModule(1));
      tl.to(cursorAnimRef.current, { scale: 1, duration: 0.1 });

      // Move to "Start Learning"
      tl.to(cursorAnimRef.current, { x: 180, y: 120, duration: 0.8, ease: "power2.inOut", delay: 0.5 });
      tl.to(cursorAnimRef.current, { scale: 0.8, duration: 0.1 });
      tl.to(cursorAnimRef.current, { scale: 1, duration: 0.1 });

      tl.to(cursorAnimRef.current, { opacity: 0, duration: 0.3 });
      tl.add(() => setActiveModule(null));
      tl.set(cursorAnimRef.current, { x: 0, y: 0, opacity: 1 }, "+=0.5");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="h-64 w-full relative bg-surface-elevated rounded-[2rem] p-6 border border-muted/50 shadow-sm">
      <div className="mb-4">
        <p className="font-sans font-bold text-foreground mb-1">Moduły Szkoleniowe</p>
        <p className="font-data text-xs text-muted-foreground uppercase tracking-wider">Metodyka 2026</p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-8">
        {modules.map((mod, i) => (
          <div
            key={i}
            className={`py-2 rounded flex items-center justify-center font-data text-xs transition-colors duration-300 border ${
              activeModule === i
                ? 'bg-accent/10 border-accent text-accent font-bold'
                : 'bg-primary/50 text-muted-foreground border-muted/30'
            }`}
          >
            Mod {mod}
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <div className="px-4 py-2 rounded-full bg-foreground text-background font-sans font-bold text-xs flex items-center gap-2 transition-transform">
          Rozpocznij Kurs <Video size={14} />
        </div>
      </div>

      <div ref={cursorAnimRef} className="absolute top-4 left-4 z-10 pointer-events-none drop-shadow-lg">
        <MousePointer2 className="text-foreground fill-background w-6 h-6" />
      </div>
    </div>
  );
};

// Value Prop 4: AI Native Speaker
const AINativeSpeaker = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".voice-bar", {
        scaleY: "random(0.3, 1.2)",
        repeat: -1,
        yoyo: true,
        duration: 0.15,
        stagger: {
          each: 0.05,
          from: "center"
        },
        ease: "none"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="h-64 w-full relative bg-surface-elevated rounded-[2rem] p-6 border border-muted/50 shadow-sm flex flex-col justify-between items-center">
      <div className="w-full flex justify-between items-center border-b border-muted pb-4">
        <span className="font-data text-xs text-muted-foreground uppercase tracking-widest">AI VOICE MODEL</span>
        <div className="flex gap-2 items-center">
           <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
           <span className="font-data text-[10px] text-muted-foreground uppercase">Listening</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1 h-20 w-full mb-4">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="voice-bar w-2 h-16 bg-accent rounded-full origin-bottom" style={{ height: `${20 + Math.random() * 80}%` }}></div>
        ))}
      </div>

      <div className="w-full bg-primary/30 rounded-xl p-3 text-center border border-muted/20">
        <p className="font-sans text-sm font-medium text-foreground">"Your pronunciation is excellent! Keep practicing."</p>
      </div>
    </div>
  );
};


const Features = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".feature-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={sectionRef} className="py-24 md:py-32 px-6 relative z-10 bg-surface">
      <div className="max-w-7xl mx-auto">

        <div className="mb-20 text-center md:text-left grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
          <div>
            <span className="font-data text-sm font-bold tracking-widest uppercase text-accent mb-4 block">Co Nas Wyróżnia?</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-foreground">
              Jakość, jakiej <br className="hidden md:block"/>
              <span className="text-accent font-drama italic font-normal">Oczekujesz.</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-lg md:text-xl font-sans max-w-md md:justify-self-end">
            Unikalne połączenie technologii nowej generacji i eksperckiego ludzkiego wsparcia w jednym miejscu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="feature-card flex flex-col gap-6 bg-background p-4 md:p-6 rounded-[2.5rem] border border-muted/30">
            <AINativeSpeaker />
            <div className="px-4 pb-4">
              <h3 className="text-2xl font-sans font-bold mb-3 text-foreground">AI Native Speaker</h3>
              <p className="text-muted-foreground font-sans leading-relaxed">
                Rozmawiaj z AI w języku obcym, otrzymuj natychmiastowy feedback i w czasie rzeczywistym popraw swoją wymowę.
              </p>
            </div>
          </div>

          <div className="feature-card flex flex-col gap-6 bg-background p-4 md:p-6 rounded-[2.5rem] border border-muted/30 md:translate-y-8">
            <TeacherAccessTypewriter />
            <div className="px-4 pb-4">
              <h3 className="text-2xl font-sans font-bold mb-3 text-foreground">Kontakt z nauczycielami</h3>
              <p className="text-muted-foreground font-sans leading-relaxed">
                Zadawaj pytania, otrzymuj spersonalizowane feedback i w prosty sposób umawiaj wnikliwe konsultacje wideo.
              </p>
            </div>
          </div>

          <div className="feature-card flex flex-col gap-6 bg-background p-4 md:p-6 rounded-[2.5rem] border border-muted/30">
            <ExamShuffler />
            <div className="px-4 pb-4">
              <h3 className="text-2xl font-sans font-bold mb-3 text-foreground">Przygotowanie do egzaminów</h3>
              <p className="text-muted-foreground font-sans leading-relaxed">
                Kompleksowe materiały, testy i arkusze przygotowujące do egzaminu ósmoklasisty, matury oraz certyfikatów językowych.
              </p>
            </div>
          </div>

          <div className="feature-card flex flex-col gap-6 bg-background p-4 md:p-6 rounded-[2.5rem] border border-muted/30 md:translate-y-8">
            <CourseScheduler />
            <div className="px-4 pb-4">
              <h3 className="text-2xl font-sans font-bold mb-3 text-foreground">Elastyczna nauka</h3>
              <p className="text-muted-foreground font-sans leading-relaxed">
                Ucz się tak jak lubisz: we własnym tempie. Skorzystaj z form wideo, audio, dogłębnych tekstów i interaktywnych ćwiczeń.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
