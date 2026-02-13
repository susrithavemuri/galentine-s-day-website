"use client";

import { useEffect, useRef, useState } from "react";

const reasons = [
  { text: "You feel like home.", icon: "🏠" },
  { text: "You never judge me.", icon: "💫" },
  { text: "You make heavy days lighter.", icon: "☀️" },
  { text: "You're my constant in chaos.", icon: "🌊" },
  { text: "You celebrate my wins like they're yours.", icon: "🎉" },
  { text: "You hold space for my tears.", icon: "🤍" },
];

export function ReasonsSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reasons.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index]);
              }, index * 200);
            });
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
      <div className="absolute inset-0 bg-gradient-to-b from-lilac/20 via-background to-peach/20 z-0" />
      
      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-3xl mb-4 block">🌼</span>
          <h2 className="font-serif text-4xl md:text-5xl text-rose mb-4">
            Why You{"'"}re My Person
          </h2>
          <p className="text-muted-foreground">all the reasons I{"'"}m grateful for you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                visibleCards.includes(index)
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-90"
              }`}
            >
              <div className="bg-card/80 backdrop-blur-sm p-8 rounded-3xl shadow-md hover:shadow-lg transition-all duration-300 border border-border/30 hover:border-primary/30 group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {reason.icon}
                </div>
                <p className="text-lg text-foreground/80 leading-relaxed">
                  {reason.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
