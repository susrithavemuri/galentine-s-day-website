"use client";

import { useEffect, useState } from "react";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-20">
      {/* Soft gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blush/30 via-background to-lilac/20 z-0" />
      
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-rose mb-6 leading-tight">
            Happy Galentine{"'"}s Day
          </h1>
          <div className="flex justify-center mb-8">
            <span className="text-4xl animate-heart-beat">💕</span>
          </div>
        </div>
        
        <p
          className={`text-lg md:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          To my best friend — my safe place, my constant, my person.
        </p>
        
        <div
          className={`mt-12 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex items-center justify-center gap-2 text-muted-foreground/60">
            <span className="text-sm">scroll down</span>
            <svg
              className="w-4 h-4 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
