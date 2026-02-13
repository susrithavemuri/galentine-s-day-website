"use client";

import { useEffect, useRef, useState } from "react";

const loveNotes = [
  "Thank you for choosing me every day.",
  "Thank you for staying.",
  "Thank you for understanding my silence.",
  "Thank you for making me laugh when I want to cry.",
  "Thank you for being my home.",
];

export function LoveNotesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen py-20 px-4 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-blush/20 via-background to-lilac/20 z-0" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-3xl mb-4 block">💌</span>
          <h2 className="font-serif text-4xl md:text-5xl text-rose mb-4">
            Love Notes
          </h2>
          <p className="text-muted-foreground">little letters from my heart</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {loveNotes.map((note, index) => (
            <div
              key={index}
              className={`group transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div
                className="relative bg-card p-6 md:p-8 rounded-2xl shadow-md hover:shadow-xl 
                           transition-all duration-300 max-w-xs
                           hover:scale-105 group-hover:bg-blush/10
                           border border-border/50"
                style={{
                  transform: `rotate(${(index % 2 === 0 ? -1 : 1) * (index + 1)}deg)`,
                }}
              >
                {/* Envelope seal */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="w-6 h-6 rounded-full bg-primary/80 flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-primary-foreground"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                </div>
                
                <p className="text-center text-foreground/80 leading-relaxed font-medium">
                  {note}
                </p>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
