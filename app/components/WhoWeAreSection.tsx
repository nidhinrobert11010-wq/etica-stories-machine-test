"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const ECLIPSE_IMAGES = [
  {
    src: "/images/7ef84bd8a9fd5cc2f7e10430c352194aba79bda9.jpg",
    alt: "Sunset canal boats along scenic waterfront architecture",
  },
  {
    src: "/images/b5b1516174e86374e5a66988ec4ae3dfa861777c.jpg",
    alt: "Historic Gothic cathedral facade in Europe",
  },
  {
    src: "/images/70b53b99540543ef74305623a626e9fb4c90760a.jpg",
    alt: "Sunlit sandstone archway and courtyard",
  },
  {
    src: "/images/ddbd06ca40a328a4c58cc1d9db0b5e3ae8f59085 (1).jpg",
    alt: "Traditional wooden boats floating with glowing lanterns",
  },
] as const;

const MUTED_PART =
  "More than a travel agency we’re storytellers, planners, and explorers ";
const DARK_PART =
  "Join thousands who trust us to craft seamless, meaningful journeys.";
const FULL_TEXT = `${MUTED_PART}${DARK_PART}`;
const TOTAL_LENGTH = FULL_TEXT.length;

function getCharDelay(index: number): number {
  const ch = FULL_TEXT[index - 1] ?? "";
  // Alternate slow and fast bursts every 10 characters
  const isSlowBurst = Math.floor(index / 10) % 2 === 0;
  const baseDelay = isSlowBurst ? 85 : 22;
  const microJitter = ((index * 17) % 5) * 4;

  if (ch === ".") return baseDelay + 210;
  if (ch === ",") return baseDelay + 150;
  if (ch === " ") return baseDelay + 28;
  return baseDelay + microJitter;
}

const HEADING_CLASS =
  "max-w-[900px] font-sans font-normal text-[26px] sm:text-[32px] lg:text-[38px] leading-[1.34] tracking-[-0.01em]";

export function WhoWeAreSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [typedCount, setTypedCount] = useState(0);
  const [replayTick, setReplayTick] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let timerId: number | undefined;
    let current = 0;

    const scheduleNext = () => {
      const delay = prefersReducedMotion ? 0 : getCharDelay(current);
      timerId = window.setTimeout(() => {
        if (prefersReducedMotion) {
          setTypedCount(TOTAL_LENGTH);
          return;
        }
        current += 1;
        setTypedCount(current);
        if (current < TOTAL_LENGTH) {
          scheduleNext();
        }
      }, delay);
    };

    scheduleNext();

    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    };
  }, [hasStarted, replayTick]);

  const handleReplay = () => {
    setHasStarted(true);
    setTypedCount(0);
    setReplayTick((t) => t + 1);
  };

  const mutedTyped = MUTED_PART.slice(0, Math.min(typedCount, MUTED_PART.length));
  const darkTyped =
    typedCount > MUTED_PART.length
      ? DARK_PART.slice(0, typedCount - MUTED_PART.length)
      : "";
  const isTyping = hasStarted && typedCount < TOTAL_LENGTH;

  return (
    <section
      ref={sectionRef}
      id="about"
      className="w-full bg-white py-20 sm:py-28 lg:py-36"
      aria-labelledby="who-we-are-button"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-8 md:gap-10">
          {/* Left Column Interactive Pill Button */}
          <div className="md:col-span-3">
            <button
              id="who-we-are-button"
              type="button"
              onClick={handleReplay}
              title="Replay story"
              className="inline-flex items-center justify-center rounded-full border border-[#D4D4D4] bg-white px-7 py-2.5 text-[13.5px] sm:text-[14px] font-medium text-[#222222] transition-all duration-200 hover:border-[#7A2E0E] hover:bg-[#FDF5EB] hover:text-[#7A2E0E] hover:shadow-sm active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D95F2B]/40 cursor-pointer"
            >
              Who we are
            </button>
          </div>

          {/* Right Column Editorial Typing Copy & Overlapping Circles */}
          <div className="md:col-span-9">
            <div className="relative">
              <div
                aria-hidden="true"
                className={`${HEADING_CLASS} opacity-0 select-none pointer-events-none`}
              >
                {MUTED_PART}
                {DARK_PART}
              </div>

              <h2
                aria-label={`${MUTED_PART}${DARK_PART}`}
                className={`${HEADING_CLASS} absolute inset-0`}
              >
                <span className="text-[#9A9A9A]">{mutedTyped}</span>
                <span className="text-[#1A1A1A]">{darkTyped}</span>
                {hasStarted && (
                  <span
                    className={`inline-block ml-[1px] font-light text-[#1A1A1A] ${isTyping ? "" : "animate-pulse"
                      }`}
                    aria-hidden="true"
                  >
                    |
                  </span>
                )}
              </h2>
            </div>

            <div className="mt-14 sm:mt-16 lg:mt-20 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5">
              <div className="flex items-center -space-x-3 shrink-0">
                {ECLIPSE_IMAGES.map((img) => (
                  <div
                    key={img.src}
                    className="relative w-12 h-12 sm:w-[54px] sm:h-[54px] rounded-full overflow-hidden border-2 border-white shadow-sm transition-transform duration-200 hover:z-10 hover:scale-105"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <p className="max-w-[330px] font-sans text-[13.5px] sm:text-[14px] leading-[1.45] text-[#5A5A5A]">
                We believe travel is more than a destination. It&apos;s a journey
                that shapes you
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
