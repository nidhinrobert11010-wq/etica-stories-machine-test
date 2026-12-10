"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiChevronRight } from "react-icons/fi";

interface StoryItem {
  date: string;
  title: string;
  excerpt: string;
  moreText: string;
  image: string;
  alt: string;
}

const STORIES: StoryItem[] = [
  {
    date: "August 14, 2024",
    title: "What to Pack for a Winter Trek in the Himalayas",
    excerpt:
      "Essential layering systems, insulated footwear, and cold-weather gear to keep you warm, agile, and trail-ready at high altitudes.",
    moreText:
      "Pack moisture-wicking merino base layers, a packable down jacket, micro-spikes for icy passes, and UV-rated glacier sunglasses.",
    image: "/images/675cee01af8bcc7c6d3be2bd608da209a0a02337.png",
    alt: "Three travelers beside an expedition SUV looking out over a misty mountain lake",
  },
  {
    date: "June 22, 2024",
    title: "Travioza Holidays and Events",
    excerpt:
      "Explore seasonal festivals, guided group expeditions, and curated cultural celebrations happening across iconic destinations all year long.",
    moreText:
      "From sunset canyon gatherings to lantern-lit harvest celebrations, join curated small-group departures led by local hosts.",
    image: "/images/ba5ad41b86232fabd32bd9051bb4e3d29c9c7def (1).jpg",
    alt: "Traveler overlooking misty red-rock canyons beside a tall sandstone cliff",
  },
  {
    date: "June 05, 2024",
    title: "10 Hidden Gems in Europe You’ve Never Heard Of",
    excerpt:
      "Step off the beaten tourist trail to discover quiet coastal cliffs, medieval hillside villages, and secret emerald valleys.",
    moreText:
      "Skip crowded capitals for ridge-top lookout trails, family-run mountain inns, and crystal-clear coastal bays tucked away from main routes.",
    image: "/images/939514fe146ab5ea427af9798658117042f9e677.png",
    alt: "Hiker photographing dramatic green coastal mountain peaks at sunrise",
  },
  {
    date: "September 10, 2024",
    title: "Top 7 Travel Apps for Stress Free Journeys",
    excerpt:
      "From offline trail maps and smart packing checklists to real-time flight alerts, these essential tools keep every step effortless.",
    moreText:
      "Download offline topography maps, local currency converters, and itinerary sync tools before heading into remote mountain regions.",
    image: "/images/da56f6d25b327ef487c336edbb9cb546b47bbb45.png",
    alt: "View from inside an orange tent looking out at a glowing mountain sunrise",
  },
];

const BASE_STICKY_TOP = 124;
const STICKY_STEP = 18;
const OVERLAP_RANGE = 380;

export function StoriesSection() {
  const [expandedTitle, setExpandedTitle] = useState<string | null>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateCards = () => {
      rafId = 0;
      for (let i = 0; i < STORIES.length; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;

        let overlapSum = 0;
        for (let j = i + 1; j < STORIES.length; j++) {
          const nextSlot = slotRefs.current[j];
          if (!nextSlot) continue;
          const stickyTopJ = BASE_STICKY_TOP + j * STICKY_STEP;
          const nextTop = nextSlot.getBoundingClientRect().top;
          const progress = Math.min(
            1,
            Math.max(0, (stickyTopJ + OVERLAP_RANGE - nextTop) / OVERLAP_RANGE)
          );
          overlapSum += progress;
        }

        const scale = Math.max(0.88, 1 - overlapSum * 0.036);
        const translateY = -overlapSum * 6;
        const brightness = Math.max(0.85, 1 - overlapSum * 0.05);

        card.style.transform = `translate3d(0, ${translateY}px, 0) scale(${scale})`;
        card.style.filter = `brightness(${brightness})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateCards);
      }
    };

    updateCards();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <section
      id="blog"
      className="w-full bg-white py-20 sm:py-28 lg:py-32"
      aria-labelledby="blog-heading"
    >
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Centered Header */}
        <div className="text-center max-w-[680px] mx-auto mb-12 sm:mb-16">
          <h2
            id="blog-heading"
            className="font-sans text-[28px] sm:text-[34px] lg:text-[40px] font-medium text-[#1A1A1A] leading-[1.2] tracking-[-0.015em]"
          >
            Stories, Tips &amp; Guides from
            <br />
            Around the World
          </h2>
          <p className="mt-3 font-sans text-[12px] sm:text-[13px] text-[#7A7A7A]">
            Read. Plan. Explore. Travel stories that spark your next journey
          </p>
        </div>

        {/* Scroll-Animated Sticky Overlap Card Stack */}
        <div className="relative flex flex-col gap-12 sm:gap-16 lg:gap-20 pb-10 sm:pb-16">
          {STORIES.map((story, index) => {
            const isExpanded = expandedTitle === story.title;
            return (
              <div
                key={story.title}
                ref={(el) => {
                  slotRefs.current[index] = el;
                }}
                style={{
                  position: "sticky",
                  top: `${BASE_STICKY_TOP + index * STICKY_STEP}px`,
                  zIndex: 10 + index,
                }}
              >
                <article
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  style={{
                    transformOrigin: "top center",
                    boxShadow:
                      "0 -12px 32px rgba(0, 0, 0, 0.05), 0 14px 36px rgba(0, 0, 0, 0.07)",
                  }}
                  className="group w-full rounded-[20px] bg-[#F4F4F5] border border-[#E6E6E8] p-5 sm:p-7 lg:p-9 grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10 will-change-transform"
                >
                  {/* Left Content */}
                  <div className="lg:col-span-6 flex flex-col items-start text-left lg:pr-4">
                    <time className="font-sans text-[12px] font-medium text-[#D95F2B]">
                      {story.date}
                    </time>

                    <h3 className="mt-2.5 font-sans text-[26px] sm:text-[32px] lg:text-[36px] font-medium text-[#1A1A1A] leading-[1.16] tracking-[-0.015em]">
                      {story.title}
                    </h3>

                    <p className="mt-4 max-w-[440px] font-sans text-[13px] sm:text-[13.5px] leading-[1.6] text-[#666666]">
                      {story.excerpt}
                    </p>

                    {isExpanded && (
                      <p className="mt-2.5 max-w-[440px] font-sans text-[12.5px] sm:text-[13px] leading-[1.6] text-[#4A3B31]">
                        {story.moreText}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTitle(isExpanded ? null : story.title)
                      }
                      className="mt-6 inline-flex items-center gap-1 font-sans text-[13px] font-medium text-[#1A1A1A] hover:text-[#D95F2B] transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? "Show Less" : "View More"}</span>
                      <FiChevronRight
                        size={15}
                        className={`transition-transform duration-200 ${
                          isExpanded ? "rotate-90" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Right Image Card with Bottom CTA */}
                  <div className="lg:col-span-6 relative h-[250px] sm:h-[310px] lg:h-[340px] w-full rounded-[16px] overflow-hidden">
                    <Image
                      src={story.image}
                      alt={story.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    <div className="absolute inset-x-4 sm:inset-x-6 bottom-4 sm:bottom-5 z-10">
                      <a
                        href="#home"
                        className="w-full rounded-[10px] bg-white py-3 px-5 flex items-center justify-center gap-1.5 font-sans text-[13px] font-medium text-[#1A1A1A] shadow-md transition-colors duration-200 hover:bg-[#FFF3E4]"
                      >
                        <span>Visit Our Website</span>
                        <FiChevronRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
