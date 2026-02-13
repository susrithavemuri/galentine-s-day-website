"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";

interface Confetti {
  id: number;
  x: number;
  color: string;
  delay: number;
  size: number;
}

export function FinalSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [confetti, setConfetti] = useState<Confetti[]>([]);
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
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleHugClick = useCallback(() => {
    // Generate confetti
    const colors = ["#f5a3b5", "#d4a5c9", "#ffd1ba", "#f8e1e7", "#e8d5e0"];
    const newConfetti: Confetti[] = [];
    
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: i,
        x: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
        size: Math.random() * 10 + 5,
      });
    }
    
    setConfetti(newConfetti);
    setShowMessage(true);

    // Clear confetti after animation
    setTimeout(() => {
      setConfetti([]);
    }, 3000);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden"
    >
      {/* Darker gradient for emotional ending */}
      <div className="absolute inset-0 bg-gradient-to-b from-peach/20 via-blush/30 to-rose/20 z-0" />
      
      {/* Confetti */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute bottom-0 pointer-events-none z-20"
          style={{
            left: `${piece.x}%`,
            animation: `confetti 3s ease-out forwards`,
            animationDelay: `${piece.delay}s`,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            fill={piece.color}
            width={piece.size}
            height={piece.size}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      ))}
      
      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <span className="text-3xl mb-8 block">🌙</span>
        
        <div
          className={`space-y-4 mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed">
            You are not replaceable.
          </p>
        
          <p className="font-serif text-3xl md:text-4xl text-rose leading-relaxed">
            You are rare
          </p>
        </div>

        {!showMessage ? (
          <div
            className={`transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Button
              onClick={handleHugClick}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-full text-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Click for a hug 🤍
            </Button>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            <div className="bg-card/90 backdrop-blur-sm p-8 md:p-12 rounded-3xl shadow-xl border border-primary/20">
              <div className="text-4xl mb-4 animate-heart-beat">💕</div>
              <p className="font-serif text-2xl md:text-3xl text-rose mb-2">
                Happy Galentine{"'"}s Day.
              </p>
              <p className="text-lg text-foreground/70">
                I love you endlessly.
              </p>
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <div
        className={`absolute bottom-8 left-0 right-0 text-center transition-all duration-1000 delay-700 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <p className="text-sm text-muted-foreground/50">
          made with love 💕
        </p>
      </div>
    </section>
  );
}
