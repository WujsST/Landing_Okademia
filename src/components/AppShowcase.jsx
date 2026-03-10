import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayoutDashboard, Users, BookOpen, Clock, Activity, Settings2, Bell, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const mockupRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 30%",
          end: "+=120%",
          scrub: 1,
          pin: true,
        }
      });

      tl.fromTo(mockupRef.current,
        { y: 300, opacity: 0, rotateX: 15, scale: 0.85 },
        { y: 0, opacity: 1, rotateX: 0, scale: 1, duration: 1.5, ease: "power2.out" }
      );

      // System-like UI element rendering sequence
      tl.from(".mockup-element", {
        y: 20,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: "power2.out"
      }, "-=0.5");

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 relative z-10 bg-primary overflow-hidden perspective-[1000px]">

      {/* Decorative System Grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, var(--muted) 1px, transparent 1px), linear-gradient(to bottom, var(--muted) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      <div className="max-w-7xl mx-auto flex flex-col items-center">

        <div className="text-center mb-16 max-w-3xl relative z-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-elevated border border-muted/50 text-foreground font-data text-xs uppercase tracking-widest mb-6 rounded-none shadow-sm shadow-muted">
             OS-VERSION: <span className="text-accent font-bold">LIVEKID ALTERNATIVE</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold mb-6 tracking-tight text-foreground">
            Zupełnie inny <span className="font-drama italic font-normal text-accent">Dziennik.</span>
          </h2>
          <p className="text-xl text-muted-foreground font-sans max-w-2xl mx-auto leading-relaxed">
            Przestań gubić się w listach obecności i Excelach. Nasz eduzarządca jest wizualny, szybki i posiada zaawansowane moduły raportowe, na które czekałeś.
          </p>
        </div>

        {/* LiveKid-inspired minimal interface Mockup */}
        <div
          ref={mockupRef}
          className="w-full max-w-5xl rounded-[2rem] border border-muted/30 bg-background shadow-[0_20px_80px_rgba(0,0,0,0.1)] overflow-hidden transform-gpu"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Header Bar */}
          <div className="h-16 border-b border-muted/30 bg-surface flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
               {/* Controls */}
              <div className="flex gap-2 mr-4">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              <div className="px-4 py-1.5 rounded-lg bg-surface-elevated border border-muted/20 text-xs font-sans font-medium text-foreground flex items-center gap-2">
                 Grupy <ArrowRight size={12} className="text-muted-foreground ml-1" /> Biedronki
              </div>
            </div>

            <div className="flex items-center gap-6">
               <div className="relative">
                 <Bell size={20} className="text-muted-foreground" />
                 <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-accent rounded-full border-2 border-surface"></span>
               </div>
               <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center font-sans font-bold text-sm border border-muted/50 text-foreground">DY</div>
            </div>
          </div>

          {/* Main App Container */}
          <div className="flex h-[500px]">

            {/* Sidebar Pipeline Equivalent */}
            <div className="w-64 border-r border-muted/30 bg-surface-elevated p-6 flex flex-col gap-8">
              <div className="mockup-element">
                 <p className="font-data text-[10px] text-muted-foreground uppercase tracking-widest mb-4">Główne</p>
                 <div className="flex flex-col gap-2">
                    <button className="flex items-center gap-3 px-3 py-2 bg-primary/40 rounded-lg text-sm font-semibold text-foreground border border-muted/20">
                      <LayoutDashboard size={16} className="text-accent" /> Panel Dyrektora
                    </button>
                    <button className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-surface rounded-lg text-sm font-medium transition-colors">
                      <Users size={16} /> Obecność
                    </button>
                    <button className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-surface rounded-lg text-sm font-medium transition-colors">
                      <BookOpen size={16} /> Jadłospis
                    </button>
                    <button className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:bg-surface rounded-lg text-sm font-medium transition-colors">
                      <Activity size={16} /> Rozliczenia
                    </button>
                 </div>
              </div>
            </div>

            {/* Main Content Pane */}
            <div className="flex-1 bg-background p-8 overflow-hidden">

               <div className="mockup-element flex justify-between items-end mb-8">
                 <div>
                   <h1 className="text-2xl font-bold font-sans text-foreground">Podsumowanie Tygodnia</h1>
                   <p className="text-muted-foreground text-sm font-sans mt-1">10 Mar - 14 Mar, 2026</p>
                 </div>
                 <button className="px-4 py-2 border border-muted/50 rounded-lg bg-surface-elevated text-sm font-medium flex items-center gap-2 shadow-sm">
                   Wyeksportuj <Settings2 size={16}/>
                 </button>
               </div>

               <div className="grid grid-cols-2 gap-6">

                 {/* Widget Data Card 1 */}
                 <div className="mockup-element bg-surface-elevated border border-muted/30 rounded-2xl p-6 shadow-sm">
                   <div className="flex justify-between items-center mb-4 text-muted-foreground">
                      <h4 className="font-sans font-medium text-sm">Obecność (Średnia)</h4>
                      <Users size={18} />
                   </div>
                   <div className="flex items-end gap-3">
                      <span className="text-4xl font-bold font-sans">92.4%</span>
                      <span className="text-green-600 text-xs font-medium bg-green-100 px-2 py-0.5 rounded-full mb-1">+2.1% od PT</span>
                   </div>
                   {/* Mini graph representation */}
                   <div className="w-full h-8 mt-6 flex items-end gap-1">
                      {[40, 60, 45, 80, 50, 90, 75, 85].map((h, i) => (
                        <div key={i} className="flex-1 bg-accent/20 rounded-t-sm" style={{ height: `${h}%`}}></div>
                      ))}
                   </div>
                 </div>

                 {/* Widget Data Card 2 (Billing mockup) */}
                 <div className="mockup-element bg-surface-elevated border border-muted/30 rounded-2xl p-6 shadow-sm">
                   <div className="flex justify-between items-center mb-4 text-muted-foreground">
                      <h4 className="font-sans font-medium text-sm">Przewidywane Wpłaty</h4>
                      <Activity size={18} />
                   </div>
                   <div className="flex items-end gap-3">
                      <span className="text-4xl font-bold font-sans">45,200</span>
                      <span className="text-sm font-bold text-muted-foreground pb-1">PLN</span>
                   </div>
                   <div className="w-full h-2 bg-muted/30 rounded-full mt-8 overflow-hidden">
                      <div className="w-[78%] h-full bg-accent relative">
                         <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/30 to-transparent"></div>
                      </div>
                   </div>
                   <p className="font-data text-[10px] text-muted-foreground uppercase mt-2">Zebrano 78% (Zaległości 4,500 PLN)</p>
                 </div>

               </div>

               {/* Activity Stream mock */}
               <div className="mockup-element mt-6 bg-surface-elevated border border-muted/30 rounded-2xl p-6 flex-1 shadow-sm">
                 <h4 className="font-sans font-semibold mb-4 border-b border-muted/20 pb-2">Ostatnie komunikaty od rodziców</h4>
                 <div className="flex flex-col gap-4">
                   <div className="flex items-start gap-4 pb-3 border-b border-muted/10 last:border-0 last:pb-0">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">AK</div>
                      <div>
                        <p className="font-medium text-sm text-foreground">Anna Kowalska (Mama Jasia)</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Zgłoszenie nieobecności na czwartek i piątek (L4).</p>
                      </div>
                      <span className="ml-auto text-xs text-muted-foreground flex items-center gap-1"><Clock size={12}/> 10:42</span>
                   </div>
                   <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs">MN</div>
                      <div>
                        <p className="font-medium text-sm text-foreground">Michał Nowak (Tata Zosi)</p>
                        <p className="text-xs text-muted-foreground mt-0.5">Pytanie o możliwość dodania diety bezglutenowej od marca.</p>
                      </div>
                      <span className="ml-auto text-xs text-muted-foreground flex items-center gap-1"><Clock size={12}/> Wczoraj</span>
                   </div>
                 </div>
               </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
