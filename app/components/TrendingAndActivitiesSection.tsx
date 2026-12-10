"use client";

import React from "react";
import Image from "next/image";

export interface TripPreset {
  destination?: string;
  notes?: string;
}

interface TrendingAndActivitiesSectionProps {
  onPlanTrip: (preset?: TripPreset) => void;
}

const TRENDING_DESTINATIONS = [
  {
    title: "Chureito Pagoda",
    description: "Japan Beautiful view of mountain fuji and Chureito pagoda",
    image: "/images/a8ff24df943934ffda36733f3682ecdd18a8fb98 (1).jpg",
    alt: "Chureito Pagoda overlooking Mount Fuji in Japan",
  },
  {
    title: "Colosseum, Rome Italy",
    description: "Most iconic and recognizable landmarks in the world",
    image: "/images/89b1a12c410fa86ddb8a4c4413202884921c0f61.jpg",
    alt: "The Colosseum in Rome, Italy at golden hour",
  },
  {
    title: "The London Eye",
    description: "One of the most unmistakable structures in the London skyline",
    image: "/images/0861daece15817471dd6caba91d936cb4e07aabb.png",
    alt: "Illuminated historic chateau towers against a pastel sky",
  },
  {
    title: "Himalayan River Valley",
    description: "Snow-capped mountain peaks and turquoise glacial waters",
    image: "/images/198a7e598d358da348423ff8a4d4278cda59c153.png",
    alt: "Turquoise glacial river winding through snow-capped mountain canyons",
  },
] as const;

const ACTIVITIES = [
  {
    label: "Adventure",
    image: "/images/be1ae2bcbb527d02dce4b833c37357e5e8828fba.png",
  },
  {
    label: "Trekking",
    image: "/images/backpack.png",
  },
  {
    label: "Camp Fire",
    image: "/images/bonfire.png",
  },
  {
    label: "Camping",
    image: "/images/camping.png",
  },
  {
    label: "Off Road",
    image: "/images/signpost.png",
  },
  {
    label: "Exploring",
    image: "/images/map.png",
  },
] as const;

export function TrendingAndActivitiesSection({
  onPlanTrip,
}: TrendingAndActivitiesSectionProps) {
  return (
    <section
      id="service"
      className="w-full bg-white pb-20 sm:pb-28 lg:pb-32 pt-4 sm:pt-8"
      aria-labelledby="trending-destinations-heading"
    >
      {/* Shared SVG color filter to tint activity icons to warm tan-gold (#A68352) */}
      <svg
        width="0"
        height="0"
        className="absolute pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <filter id="activity-icon-tan" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
                0 0 0 0 0.651
                0 0 0 0 0.514
                0 0 0 0 0.322
                0 0 0 1 0
              "
            />
          </filter>
        </defs>
      </svg>

      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Top Trending Destinations Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <h2
            id="trending-destinations-heading"
            className="font-sans text-[28px] sm:text-[34px] lg:text-[38px] font-medium text-[#1A1A1A] tracking-[-0.015em] leading-tight"
          >
            Top Trending Destinations
          </h2>
          <p className="max-w-[310px] font-sans text-[12.5px] sm:text-[13px] leading-[1.5] text-[#666666]">
            Packed with culture, adventure, and unforgettable sights don&apos;t
            miss these hotspots
          </p>
        </div>

        {/* 4 Destination Cards */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {TRENDING_DESTINATIONS.map((dest) => (
            <article
              key={dest.title}
              className="group relative h-[400px] sm:h-[420px] rounded-[14px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex flex-col justify-end"
            >
              <Image
                src={dest.image}
                alt={dest.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

              {/* Bottom readability gradient */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10 p-4 sm:p-5">
                {/* 3 decorative slide dots matching reference */}
                <div
                  className="flex items-center justify-center gap-1.5 mb-2.5"
                  aria-hidden="true"
                >
                  <span className="w-1 h-1 rounded-full bg-white/55" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  <span className="w-1 h-1 rounded-full bg-white/55" />
                </div>

                <h3 className="font-sans text-[17px] sm:text-[18px] font-semibold text-white leading-snug">
                  {dest.title}
                </h3>
                <p className="mt-1 font-sans text-[12px] sm:text-[12.5px] leading-[1.45] text-white/90 line-clamp-2 min-h-[36px]">
                  {dest.description}
                </p>

                <button
                  type="button"
                  onClick={() => onPlanTrip({ destination: dest.title })}
                  className="mt-4 w-full rounded-[8px] bg-white py-2.5 text-[13px] font-medium text-[#1E1916] shadow-sm transition-colors duration-200 hover:bg-[#FFF3E4] cursor-pointer"
                >
                  Plan Your Trip
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Adventure & Activity Section */}
        <div className="mt-20 sm:mt-24 lg:mt-28 text-center max-w-[760px] mx-auto">
          <h2 className="font-sans text-[28px] sm:text-[34px] lg:text-[38px] font-medium text-[#1A1A1A] tracking-[-0.015em] leading-tight">
            Adventure &amp; Activity
          </h2>
          <p className="mt-3 font-sans text-[12.5px] sm:text-[13px] leading-[1.6] text-[#666666]">
            These are adventures and activities we provide to our travelers.
            These adventure activities are often organized by experienced guides
            and instructors who prioritize safety while ensuring participants have
            an unforgettable and adrenaline-pumping experience
          </p>
        </div>

        {/* 6 Activity Icon Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 max-w-[1060px] mx-auto">
          {ACTIVITIES.map((activity) => (
            <button
              key={activity.label}
              type="button"
              onClick={() =>
                onPlanTrip({ notes: `Interested in ${activity.label}` })
              }
              className="group rounded-[10px] border border-[#EAEAEA] bg-white px-4 py-7 flex flex-col items-center justify-center gap-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.025)] transition-all duration-200 hover:border-[#A68352]/60 hover:shadow-[0_10px_24px_rgba(166,131,82,0.12)] hover:-translate-y-0.5 cursor-pointer"
            >
              <div className="relative w-11 h-11 transition-transform duration-200 group-hover:scale-105">
                <Image
                  src={activity.image}
                  alt={activity.label}
                  fill
                  sizes="44px"
                  style={{ filter: "url(#activity-icon-tan)" }}
                  className="object-contain"
                />
              </div>
              <span className="font-sans text-[13px] font-medium text-[#2A2A2A]">
                {activity.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

