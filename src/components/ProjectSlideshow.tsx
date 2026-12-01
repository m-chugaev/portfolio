"use client";

import { useEffect, useRef, useState } from "react";
import { IMAGE_FALLBACK, SafeImage } from "@/components/SafeImage";
import { cn } from "@/lib/utils";

type ProjectSlideshowProps = {
  images: string[];
  alt: string;
  intervalMs?: number;
};

export function ProjectSlideshow({
  images,
  alt,
  intervalMs = 4200,
}: ProjectSlideshowProps) {
  const slides = images.length > 0 ? images : [IMAGE_FALLBACK];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "160px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || slides.length < 2) {
      return;
    }

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [inView, paused, slides.length, intervalMs]);

  return (
    <div
      ref={rootRef}
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <SafeImage
        key={slides[active]}
        src={slides[active]}
        alt={alt}
        fill
        loading="lazy"
        sizes="(min-width: 768px) 80vw, 100vw"
        className="object-contain object-center p-2 md:object-cover md:p-0"
      />
      <div className="absolute inset-0 hidden bg-gradient-to-r from-background/90 via-background/55 to-background/15 md:block" />
      <div className="absolute inset-0 hidden bg-gradient-to-t from-background/80 via-transparent to-background/20 md:block" />
      <div className="absolute right-3 bottom-3 z-10 flex gap-2 md:right-8 md:bottom-8">
        {slides.map((src, index) => (
          <button
            key={src}
            type="button"
            aria-label={`Показать кадр ${index + 1}`}
            aria-current={index === active}
            className={cn(
              "h-1.5 rounded-full transition-all",
              index === active
                ? "w-8 bg-primary"
                : "w-3 bg-foreground/35 hover:bg-foreground/55",
            )}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}
