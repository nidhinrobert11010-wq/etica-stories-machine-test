"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { TripPreset } from "./TrendingAndActivitiesSection";

interface DealsSectionProps {
  onPlanTrip: (preset?: TripPreset) => void;
}

const DEAL_SLIDES = [
  {
    title: "Autumn Lake Retreat",
    description:
      "Stroll beneath golden maple canopies and misty lakeside trails. Perfect for slow mornings, peaceful reflections, and cozy seasonal escapes.",
    image: "/images/f0e006c1fad33d30c5bfb36df7bc71dc95fdb962.jpg",
    alt: "Park bench beneath autumn foliage by a misty lake",
  },
  {
    title: "Alpine Glacier Peak",
    description:
      "Breathe in crisp air and witness breathtaking peaks. Perfect for trekkers, dreamers, and peace seekers alike—adventure begins where the roads end.",
    image: "/images/b91bd4703b3a6125219c296f399e5e523da6b109.png",
    alt: "Sunlit alpine granite peak rising above a glacier",
  },
  {
    title: "Huayna Picchu, Peru",
    description:
      "Climb ancient stone stairways above the clouds for sweeping panoramic views over sacred Andean valleys and timeless Inca terraces.",
    image: "/images/huaynapicchu.jpg",
    alt: "Huayna Picchu mountain peak with terraced stone ruins",
  },
  {
    title: "Putucusi Mountain",
    description:
      "Follow lush emerald trails to dramatic highland overlooks where misty peaks and hidden ruins reveal breathtaking wilderness.",
    image: "/images/putucusi-mountain.jpg",
    alt: "Green Andean ridges overlooking the Machu Picchu valley",
  },
  {
    title: "Machu Picchu Citadel",
    description:
      "Walk through legendary stone plazas framed by dramatic green spires and drifting clouds—an unforgettable wonder of the world.",
    image: "/images/caption.jpg",
    alt: "Panoramic view of Machu Picchu surrounded by Andean peaks",
  },
] as const;

const DRIFT_SPEED_PX_PER_SEC = 24;

function normalizeOffset(offset: number, loopWidth: number): number {
  if (loopWidth <= 0) return 0;
  return ((offset % loopWidth) + loopWidth) % loopWidth;
}

export function DealsSection({ onPlanTrip }: DealsSectionProps) {
  const repeatedSlides = [...DEAL_SLIDES, ...DEAL_SLIDES];
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const isHoveredRef = useRef(false);
  const suppressClickRef = useRef(false);
  const dragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    captured: boolean;
    startX: number;
    startOffset: number;
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    captured: false,
    startX: 0,
    startOffset: 0,
    moved: false,
  });

  const [isGrabbing, setIsGrabbing] = useState(false);

  const applyTransform = (nextOffset: number) => {
    const track = trackRef.current;
    if (!track) return;
    const loopWidth = track.scrollWidth / 2;
    const wrapped = normalizeOffset(nextOffset, loopWidth);
    offsetRef.current = wrapped;
    track.style.transform = `translate3d(${-wrapped}px, 0, 0)`;
  };

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!dragRef.current.active && !isHoveredRef.current) {
        applyTransform(offsetRef.current + DRIFT_SPEED_PX_PER_SEC * dt);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      captured: false,
      startX: e.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
    suppressClickRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const deltaX = e.clientX - drag.startX;
    if (!drag.moved && Math.abs(deltaX) > 6) {
      drag.moved = true;
      suppressClickRef.current = true;
      setIsGrabbing(true);
      if (viewportRef.current && !drag.captured) {
        viewportRef.current.setPointerCapture(e.pointerId);
        drag.captured = true;
      }
    }

    if (drag.moved) {
      applyTransform(drag.startOffset - deltaX);
    }
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    if (drag.captured && viewportRef.current) {
      try {
        viewportRef.current.releasePointerCapture(e.pointerId);
      } catch {
        // Pointer may already be released
      }
    }

    const hadMoved = drag.moved;
    dragRef.current.active = false;
    dragRef.current.pointerId = null;
    dragRef.current.captured = false;
    setIsGrabbing(false);

    if (hadMoved) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
  };

  return (
    <section
      id="deals"
      className="relative w-full min-h-[560px] sm:min-h-[620px] lg:min-h-[680px] overflow-hidden flex flex-col justify-between bg-[#1c140e]"
      aria-labelledby="deals-heading"
    >
      {/* Full-Bleed Autumn Park Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/f0e006c1fad33d30c5bfb36df7bc71dc95fdb962.jpg"
          alt="Autumn lakeside park bench beneath golden leaves"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Top-Left Offer Heading & Book Now CTA */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-16 sm:pt-24 lg:pt-28">
        <p className="font-sans text-[13.5px] sm:text-[15px] font-normal text-white/95 drop-shadow-sm">
          Up to 40% Off on Holiday Packages
        </p>

        <h2
          id="deals-heading"
          className="mt-2 sm:mt-3 max-w-[680px] font-sans text-[34px] sm:text-[44px] lg:text-[54px] font-semibold text-white leading-[1.12] tracking-[-0.015em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
        >
          Limited Time Deals on
          <br />
          Dream Destinations!
        </h2>

        <div className="mt-6 sm:mt-7">
          <button
            type="button"
            onClick={() =>
              onPlanTrip({
                notes: "Interested in Up to 40% Off Holiday Packages",
              })
            }
            className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-[13.5px] sm:text-[14px] font-semibold text-[#1E1916] shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-all duration-200 hover:bg-[#FFF3E4] hover:scale-[1.02] active:scale-[0.99] cursor-pointer"
          >
            Book now
          </button>
        </div>
      </div>

      {/* Bottom Slow Right-to-Left Interactive Draggable Cards */}
      <div
        ref={viewportRef}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`relative z-10 w-full overflow-hidden pb-6 sm:pb-8 pt-12 select-none touch-pan-y ${
          isGrabbing ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {repeatedSlides.map((slide, index) => (
            <button
              key={`${slide.title}-${index}`}
              type="button"
              onClick={() => {
                if (suppressClickRef.current) return;
                onPlanTrip({ destination: slide.title });
              }}
              className={`mr-4 sm:mr-5 w-[330px] sm:w-[400px] lg:w-[430px] shrink-0 rounded-[12px] bg-[#2D241E]/55 backdrop-blur-md border border-white/15 p-3 sm:p-3.5 shadow-[0_8px_28px_rgba(0,0,0,0.35)] flex items-center gap-3.5 sm:gap-4 text-left transition-colors duration-200 hover:bg-[#2D241E]/75 hover:border-white/30 ${
                isGrabbing ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              <div className="relative w-[104px] h-[98px] sm:w-[126px] sm:h-[114px] rounded-[8px] overflow-hidden shrink-0">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  draggable={false}
                  sizes="130px"
                  className="object-cover pointer-events-none"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-sans text-[15.5px] sm:text-[17px] font-semibold text-white leading-snug truncate">
                  {slide.title}
                </h3>
                <p className="mt-1.5 font-sans text-[11.5px] sm:text-[12px] leading-[1.45] text-white/90 line-clamp-4">
                  {slide.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
