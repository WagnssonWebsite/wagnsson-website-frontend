"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Slide = {
  src: string;
  alt: string;
  href?: string;
};

const slides: Slide[] = [
  { src: "/hero/hero-1.jpg", alt: "Placeholder image 1" },
  { src: "/hero/hero-2.jpg", alt: "Placeholder image 2" },
  { src: "/hero/hero-3.jpg", alt: "Placeholder image 3" },
];

const loopSlides = [...slides, slides[0]];

const INTERVAL_MS = 5000;

export default function Hero() {
  const trackRef = useRef<HTMLDivElement>(null);

  const isInteracting = useRef(false);

  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [timerReset, setTimerReset] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || isInteracting.current) return;

      // Respect the operating system's "reduce motion" setting.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const current = Math.round(track.scrollLeft / track.clientWidth);
      const next = current + 1;
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, activeIndex, timerReset]);

  return (
    <section
      aria-label="Highlights"
      className="relative h-[60svh] w-full sm:h-[65svh] lg:h-[75svh]"
    >
      <div
        ref={trackRef}
        onScroll={(event) => {
          const track = event.currentTarget;
          const nearest = Math.round(track.scrollLeft / track.clientWidth);
          setActiveIndex(nearest % slides.length);
          if (track.scrollLeft >= slides.length * track.clientWidth - 1) {
            track.scrollTo({ left: 0, behavior: "instant" });
          }
        }}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onMouseEnter={() => (isInteracting.current = true)}
        onMouseLeave={() => (isInteracting.current = false)}
        onTouchStart={() => (isInteracting.current = true)}
        onTouchEnd={() => (isInteracting.current = false)}
        onTouchCancel={() => (isInteracting.current = false)}
        onFocus={() => (isInteracting.current = true)}
        onBlur={() => (isInteracting.current = false)}
      >
        {loopSlides.map((slide, index) => {
          const image = (
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              className="object-cover"
            />
          );

          return (
            <div
              key={index}
              inert={index === slides.length}
              className="relative h-full w-full shrink-0 snap-start"
            >
              {slide.href ? (
                <Link href={slide.href} className="block h-full">
                  {image}
                </Link>
              ) : (
                image
              )}
            </div>
          );
        })}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-24 pb-16 sm:p-10 sm:pt-32 sm:pb-16 lg:p-14 lg:pt-40 lg:pb-16">
        <p className="max-w-[80%] font-serif text-2xl leading-snug text-white sm:max-w-md sm:text-3xl lg:max-w-xl lg:text-4xl">
          Välkomment till Wagnsson Sports & Entertainment!
        </p>
      </div>

      {/* Slider buttons */}

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show image ${index + 1}`}
            aria-current={index === activeIndex}
            className="flex h-9 items-center px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            onClick={() => {
              setTimerReset((count) => count + 1);
              const track = trackRef.current;
              if (!track) return;
              const reduce = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
              ).matches;
              track.scrollTo({
                left: index * track.clientWidth,
                behavior: reduce ? "instant" : "smooth",
              });
            }}
          >
            <span
              className={`h-2 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                index === activeIndex ? "w-8 bg-white" : "w-4 bg-white/50"
              }`}
            />
          </button>
        ))}
      </div>

      {/* <button
        type="button"
        onClick={() => setIsPlaying((playing) => !playing)}
        className="absolute bottom-4 right-4 rounded-full bg-black/60 px-4 py-2 text-sm text-white hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white motion-reduce:hidden"
      >
        {isPlaying ? "Pause" : "Play"}
      </button> */}
    </section>
  );
}
