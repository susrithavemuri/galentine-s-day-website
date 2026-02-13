"use client";

import { useEffect, useRef, useState } from "react";

const feelings = [
  "You came into my life quietly…",
  "And somehow became everything.",
  "Not my lover.",
  "But my soulmate.",
];

export function FeelingsSection() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            feelings.forEach((_, index) => {
              setTimeout(() => {
                setVisibleLines((prev) => [...prev, index]);
              }, index * 600);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-lilac/20 via-background to-peach/20 z-0" />
      
      <div className="relative z-10 max-w-2xl mx-auto text-center space-y-8">
        <span className="text-3xl mb-8 block">🌸</span>
        
        {feelings.map((line, index) => (
          <p
            key={index}
            className={`text-xl md:text-2xl lg:text-3xl text-foreground/80 leading-relaxed transition-all duration-700 ${
              visibleLines.includes(index)
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            } ${index === 2 || index === 3 ? "font-serif text-rose" : ""}`}
          >
            {line}
          </p>
        ))}
      </div>
    </section>
  );
}
