import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const plans = [
  {
    name: "BASIC",
    price: "99",
    features: [
      "Dostęp do kursów wideo",
      "Automatyczne sprawdzanie zadań",
      "Raport postępów",
      "AI czat (limit 20/dzień)"
    ]
  },
  {
    name: "STANDARD",
    price: "199",
    popular: true,
    features: [
      "Wszystko z BASIC",
      "Zadania otwarte sprawdzane przez nauczyciela",
      "Czat z nauczycielem",
      "AI czat bez limitu",
      "Certyfikaty po ukończeniu"
    ]
  },
  {
    name: "PREMIUM",
    price: "349",
    features: [
      "Wszystko ze STANDARD",
      "Konsultacje wideo (2x/tydzień)",
      "Indywidualny plan nauki",
      "Priorytetowa odpowiedź nauczyciela",
      "Materiały do pobrania"
    ]
  },
  {
    name: "VIP",
    price: "599",
    features: [
      "Wszystko z PREMIUM",
      "Nieograniczone konsultacje wideo",
      "Dedykowany nauczyciel",
      "Zajęcia 1-na-1",
      "Elastyczny harmonogram"
    ]
  }
];

const Pricing = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".pricing-card",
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

      gsap.fromTo(".free-trial-banner",
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.8,
          delay: 0.4,
          ease: "back.out(1.5)",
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
    <section id="pricing" ref={sectionRef} className="py-24 md:py-32 px-6 bg-surface relative z-10 border-t border-muted/30 min-h-[100dvh] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-data text-sm font-bold tracking-widest uppercase text-accent mb-4 block">Oferta</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-foreground mb-4">
            Wybierz <span className="text-accent font-drama italic font-normal">pakiet.</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-sans max-w-2xl mx-auto">
            Elastyczne opcje dostosowane do Twoich potrzeb edukacyjnych.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto mb-20">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`pricing-card opacity-0 flex flex-col p-6 lg:p-8 rounded-[2.5rem] transition-all duration-300 border ${
                plan.popular
                  ? 'bg-foreground text-surface-elevated shadow-2xl scale-100 xl:scale-105 z-10 border-foreground transform-gpu'
                  : 'bg-surface-elevated border-muted/40'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-surface-elevated px-4 py-1.5 rounded-full text-xs font-data font-bold tracking-widest uppercase flex items-center gap-1 shadow-lg">
                  <Zap size={12} fill="currentColor" /> Najpopularniejszy
                </div>
              )}

              <h3 className="text-2xl font-bold font-sans mb-2 mt-4">{plan.name}</h3>
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-4xl lg:text-5xl font-bold font-sans">{plan.price}</span>
                <span className={`text-sm font-data ${plan.popular ? 'text-surface-elevated/70' : 'text-muted-foreground'}`}>zł/miesiąc</span>
              </div>

              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={20} className={`shrink-0 ${plan.popular ? 'text-accent' : 'text-accent'}`} />
                    <span className={`text-sm font-sans ${plan.popular ? 'text-surface-elevated/90' : 'text-muted-foreground'}`}>
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-4 rounded-xl font-bold font-sans text-sm transition-transform active:scale-95 ${
                plan.popular
                  ? 'bg-accent text-surface-elevated hover:bg-accent/90'
                  : 'bg-primary/50 text-foreground hover:bg-primary'
              }`}>
                Wybierz {plan.name}
              </button>
            </div>
          ))}
        </div>

        {/* Free Trial Banner */}
        <div className="free-trial-banner opacity-0 max-w-4xl mx-auto bg-gradient-to-r from-background to-primary border border-accent/20 rounded-[2.5rem] p-6 md:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <div className="inline-block px-3 py-1 bg-accent/10 border border-accent/20 rounded-full text-accent font-data text-xs font-bold uppercase tracking-widest mb-4">
              Darmowy start
            </div>
            <h3 className="text-3xl font-sans font-bold text-foreground mb-3">Wypróbuj za darmo!</h3>
            <p className="text-muted-foreground font-sans max-w-md">
              Zanim zdecydujesz się na pakiet, sprawdź całą platformę bez opłat. Zrób test poziomujący, sprawdź lekcje i wyślij pierwszą wiadomość.
            </p>
          </div>
          <a href="#register" className="shrink-0 magnetic-btn px-8 py-5 bg-accent text-surface-elevated font-sans font-bold text-lg rounded-full">
            Zacznij za darmo
          </a>
        </div>

      </div>
    </section>
  );
};

export default Pricing;
