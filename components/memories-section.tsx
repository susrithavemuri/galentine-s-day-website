"use client";

import { useEffect, useRef, useState } from "react";

const memories = [
  { caption: "Forever us", image: "/photos/memory1.jpeg", rotation: -3 },
  { caption: "My comfort human", image: "/photos/memory2.jpeg", rotation: 2 },
  { caption: "Us > everything.", image: "/photos/memory3.jpeg", rotation: -2 },
  { caption: "Chosen family.", image: "/photos/memory4.jpeg", rotation: 3 },
  { caption: "Same madness, different day.", image: "/photos/memory5.jpeg", rotation: -1 },
  { caption: "My favorite person", image: "/photos/memory6.jpeg", rotation: 2 },
];

export function MemoriesSection() {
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
      <div className="absolute inset-0 bg-gradient-to-b from-peach/20 via-background to-blush/20 z-0" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-3xl mb-4 block">📸</span>
          <h2 className="font-serif text-4xl md:text-5xl text-rose mb-4">
            Our Memories
          </h2>
          <p className="text-muted-foreground">moments I{"'"}ll treasure forever</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {memories.map((memory, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
                transform: isVisible ? `rotate(${memory.rotation}deg)` : undefined,
              }}
            >
              <div className="relative bg-card p-3 pb-16 rounded-sm shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Tape effect */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-cream/80 rounded-sm shadow-sm" />
                
                {/* Photo */}
                {memory.image ? (
                  <img
                    src={memory.image || "/placeholder.svg"}
                    alt={memory.caption}
                    className="aspect-square object-cover rounded-sm"
                  />
                ) : (
                  <div className="aspect-square bg-blush/30 rounded-sm flex items-center justify-center">
                    <div className="text-center p-4">
                      <svg
                        className="w-12 h-12 mx-auto text-muted-foreground/30 mb-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <p className="text-xs text-muted-foreground/50">add photo here</p>
                    </div>
                  </div>
                )}
                
                {/* Caption */}
                <p className="absolute bottom-4 left-0 right-0 text-center font-serif text-lg text-foreground/70">
                  {memory.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
