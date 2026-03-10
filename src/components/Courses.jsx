import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Globe, Book, Landmark, Calculator, Award, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const courses = [
  {
    icon: <Globe size={24} />,
    title: "Polski dla obcokrajowców",
    desc: "Od podstaw do zaawansowanego",
    tag: "🇵🇱"
  },
  {
    icon: <Landmark size={24} />,
    title: "Historia",
    desc: "Od starożytności po współczesność",
    tag: "📚"
  },
  {
    icon: <Book size={24} />,
    title: "Polski - egz. 8-klasisty",
    desc: "Kompleksowe przygotowanie pod CKE",
    tag: "✍️"
  },
  {
    icon: <Calculator size={24} />,
    title: "Matematyka",
    desc: "Od podstaw po maturę",
    tag: "🔢"
  },
  {
    icon: <Award size={24} />,
    title: "Egzaminy i certyfikaty",
    desc: "Przygotowanie do certyfikacji",
    tag: "🎓"
  },
  {
    icon: <Globe size={24} />,
    title: "Niemiecki",
    desc: "Poziomy A1-C1",
    tag: "🇩🇪"
  }
];

const Courses = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".course-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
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
    <section id="courses" ref={sectionRef} className="py-24 md:py-32 px-6 bg-background relative z-10 border-t border-muted/30 min-h-[100dvh] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto">
        <div className="text-center md:text-left mb-16">
          <span className="font-data text-sm font-bold tracking-widest uppercase text-accent mb-4 block">Nasze przedmioty</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-sans font-bold tracking-tight text-foreground mb-6">
            Szeroka oferta w <br className="hidden md:block"/>
            <span className="text-accent font-drama italic font-normal">jednym miejscu.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <div
              key={idx}
              className="course-card group relative bg-surface-elevated border border-muted/30 rounded-3xl p-8 hover:border-accent/40 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="absolute top-6 right-6 text-2xl opacity-60 group-hover:opacity-100 transition-opacity">
                {course.tag}
              </div>
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-foreground mb-6 group-hover:bg-accent group-hover:text-surface-elevated transition-colors">
                {course.icon}
              </div>
              <h3 className="text-xl font-sans font-bold text-foreground mb-2 pr-8">{course.title}</h3>
              <p className="text-muted-foreground font-sans text-sm mb-8">{course.desc}</p>

              <a href="#demo" className="inline-flex items-center text-sm font-bold font-sans text-foreground group-hover:text-accent transition-colors mt-auto">
                Zobacz kurs <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
