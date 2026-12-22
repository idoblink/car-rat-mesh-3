"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

interface Slide {
  src: string;
  alt: string;
  category: "problem" | "service" | "reference";
}

const slides: Slide[] = [
  // Service / installation shots
  { src: "/slideshow/s1.jpeg", alt: "Wiring rat mesh installation on engine bay", category: "service" },
  { src: "/slideshow/s2.jpeg", alt: "Complete rat mesh coverage on wiring harness", category: "service" },
  { src: "/slideshow/s3.jpeg", alt: "Detailed mesh wrapping on engine wires", category: "service" },
  { src: "/slideshow/s4.jpeg", alt: "Rat mesh applied to vulnerable car components", category: "service" },
  { src: "/slideshow/s5.jpeg", alt: "Professional mesh installation close-up", category: "service" },
  { src: "/slideshow/s6.jpeg", alt: "Protected engine bay after rat meshing", category: "service" },
  { src: "/slideshow/s7.jpeg", alt: "Finished rat mesh service on car", category: "service" },
  // Problem / damage shots
  { src: "/slideshow/p1.jpeg", alt: "Rat-damaged car wiring", category: "problem" },
  { src: "/slideshow/p2.jpeg", alt: "Chewed wires in engine bay", category: "problem" },
  { src: "/slideshow/p3.jpeg", alt: "Rodent damage to car components", category: "problem" },
  { src: "/slideshow/p4.jpeg", alt: "Exposed wiring from rat damage", category: "problem" },
  { src: "/slideshow/p5.jpeg", alt: "Damaged harness connector", category: "problem" },
  { src: "/slideshow/p6.jpeg", alt: "Chewed rubber hose", category: "problem" },
  { src: "/slideshow/p7.jpeg", alt: "Rat droppings in engine bay", category: "problem" },
  { src: "/slideshow/p8.jpeg", alt: "Gnawed electrical wires", category: "problem" },
  { src: "/slideshow/p9.jpeg", alt: "Rat nest materials in engine", category: "problem" },
  { src: "/slideshow/p10.jpeg", alt: "Severe rodent damage to car", category: "problem" },
  // Reference / rat images
  { src: "/slideshow/r1.jpeg", alt: "Rat near car engine with mesh protection", category: "reference" },
  { src: "/slideshow/r2.jpeg", alt: "Rodent in engine compartment", category: "reference" },
  { src: "/slideshow/r3.jpeg", alt: "Rat damage prevention example", category: "reference" },
  { src: "/slideshow/r4.jpeg", alt: "Rodent infestation in vehicle", category: "reference" },
  { src: "/slideshow/r5.jpeg", alt: "Rat attempting to access engine bay", category: "reference" },
];

// Category labels
const categoryLabel: Record<string, string> = {
  problem: "The damage rats cause",
  service: "Our work",
  reference: "The threat",
};

export default function Slideshow() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Use refs to keep auto-play stable without stale closures
  const currentRef = useRef(current);
  const autoPlayRef = useRef(isAutoPlaying);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  currentRef.current = current;
  autoPlayRef.current = isAutoPlaying;

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goTo = (index: number) => {
    setCurrent(index);
  };

  const stopAutoPlay = () => {
    setIsAutoPlaying(false);
  };

  // Auto-play interval — uses a simple setInterval with functional setCurrent
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (isAutoPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
      }, 4000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isAutoPlaying]);

  return (
    <section className="slideshow-section px-5 md:px-8 py-20 md:py-32 bg-charcoal text-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* header */}
        <div className="mb-12 md:mb-16">
          <p className="micro-label !text-stone-light">our work in action</p>
          <h2 className="font-serif italic text-4xl md:text-5xl leading-[0.95]">
            See it to believe it.
          </h2>
        </div>

        {/* slideshow container */}
        <div className="slideshow-container">
          {/* main image */}
          <div
            className="slideshow-viewport"
          >
            {slides.map((slide, i) => (
              <div
                key={slide.src}
                className={`slideshow-slide ${
                  i === current ? "slideshow-slide--active" : ""
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 80vw"
                  className="object-contain"
                  priority={i < 3}
                />
                {/* category pill overlay */}
                <div className="slideshow-overlay">
                  <span className="slideshow-category">
                    {categoryLabel[slide.category]}
                  </span>
                </div>
              </div>
            ))}

            {/* navigation arrows */}
            <button
              className="slideshow-arrow slideshow-arrow--prev"
              onClick={() => {
                stopAutoPlay();
                goPrev();
              }}
              aria-label="Previous slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              className="slideshow-arrow slideshow-arrow--next"
              onClick={() => {
                stopAutoPlay();
                goNext();
              }}
              aria-label="Next slide"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>

          {/* bottom bar: counter + progress dots */}
          <div className="slideshow-controls">
            <span className="slideshow-counter font-serif italic">
              <span className="text-amber">{String(current + 1).padStart(2, "0")}</span>
              <span className="text-stone"> / {String(slides.length).padStart(2, "0")}</span>
            </span>

            <div className="slideshow-dots">
              {slides.map((_, i) => (
                <button
                  key={i}
                  className={`slideshow-dot ${i === current ? "slideshow-dot--active" : ""}`}
                  onClick={() => {
                    stopAutoPlay();
                    goTo(i);
                  }}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              className="slideshow-playpause"
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              aria-label={isAutoPlaying ? "Pause slideshow" : "Play slideshow"}
            >
              {isAutoPlaying ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
