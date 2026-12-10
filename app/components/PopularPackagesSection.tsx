"use client";

import React, { useState } from "react";
import Image from "next/image";
import type { TripPreset } from "./TrendingAndActivitiesSection";

interface PopularPackagesSectionProps {
  onPlanTrip: (preset?: TripPreset) => void;
}

interface PackageItem {
  title: string;
  duration: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  highlights: string[];
}

const PACKAGES: PackageItem[] = [
  {
    title: "Maldives Lagoon Escape",
    duration: "7 Days / 6 Nights",
    description:
      "Unwind in overwater villas surrounded by glowing turquoise lagoons, coral reefs, and candlelit island beaches.",
    price: "₹89,999",
    image: "/images/077dde162f1b8eabd66a9259c7da28bc98c43fea.jpg",
    alt: "Maldives overwater villas glowing beside turquoise ocean waters",
    highlights: [
      "Private overwater villa stay with breakfast",
      "Sunset dolphin cruise & reef snorkeling",
      "Seaplane airport transfers included",
    ],
  },
  {
    title: "Red Rock Canyon Trail",
    duration: "5 Days / 4 Nights",
    description:
      "Stand atop dramatic sandstone spires overlooking misty desert canyons, golden sunrise ridges, and ancient trails.",
    price: "₹64,999",
    image: "/images/ba5ad41b86232fabd32bd9051bb4e3d29c9c7def.jpg",
    alt: "Traveler standing on a sandstone cliff overlooking misty canyons",
    highlights: [
      "Guided sunrise ridge & canyon hike",
      "Boutique desert eco-lodge accommodation",
      "4x4 backcountry scenic excursion",
    ],
  },
  {
    title: "Thailand Island Hopping",
    duration: "6 Days / 5 Nights",
    description:
      "Explore emerald coves, sunlit sandbars, and twilight bays across southern Thailand's most iconic tropical islands.",
    price: "₹54,999",
    image: "/images/889c63f684fcbc3e1fad1cd5db5ddb621a9d1667.png",
    alt: "Tropical twin-bay island sandbar illuminated at twilight",
    highlights: [
      "Longtail & speedboat island hopping tour",
      "Beachfront resort stay with sea views",
      "Guided coral bay kayaking & night market walk",
    ],
  },
  {
    title: "Misty Lake Village Retreat",
    duration: "7 Days / 6 Nights",
    description:
      "Drift across serene morning mist on wooden lantern boats framed by terraced hillside tea estates and warm chalets.",
    price: "₹72,999",
    image: "/images/39fd0ce6952c118995dc546e6bc2cd6137e575bc.jpg",
    alt: "Wooden lantern boat gliding across a misty mountain lake village",
    highlights: [
      "Sunrise wooden boat cruise on the misty lake",
      "Hillside tea plantation & chalet stay",
      "Cultural heritage dining & guided village tour",
    ],
  },
];

export function PopularPackagesSection({
  onPlanTrip,
}: PopularPackagesSectionProps) {
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(
    null
  );

  return (
    <section
      id="packages"
      className="w-full bg-white py-16 sm:py-24 lg:py-28"
      aria-labelledby="popular-packages-heading"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <h2
            id="popular-packages-heading"
            className="font-sans text-[28px] sm:text-[34px] lg:text-[38px] font-medium text-[#1A1A1A] tracking-[-0.015em] leading-tight"
          >
            Popular Packages
          </h2>
          <p className="max-w-[310px] font-sans text-[12.5px] sm:text-[13px] leading-[1.5] text-[#666666]">
            Packed with culture, adventure, and unforgettable sights don&apos;t
            miss these hotspots
          </p>
        </div>


        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.title}
              className="group relative h-[440px] sm:h-[460px] rounded-[14px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex flex-col justify-between p-4 sm:p-5"
            >
              <Image
                src={pkg.image}
                alt={pkg.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />

              {/* Bottom readability gradient */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 pointer-events-none"
                aria-hidden="true"
              />

              {/* Top-Right Duration Badge */}
              <div className="relative z-10 flex justify-end">
                <span className="inline-flex items-center rounded-full bg-white/30 backdrop-blur-md border border-white/25 px-3.5 py-1 text-[11px] font-medium text-white shadow-sm">
                  {pkg.duration}
                </span>
              </div>

              {/* Bottom Details & CTA */}
              <div className="relative z-10">
                <h3 className="font-sans text-[17px] sm:text-[18px] font-semibold text-white leading-snug">
                  {pkg.title}
                </h3>
                <p className="mt-1.5 font-sans text-[11.5px] sm:text-[12px] leading-[1.45] text-white/90 line-clamp-3">
                  {pkg.description}
                </p>

                <div className="mt-3 inline-flex items-center gap-2 rounded-[8px] bg-black/45 backdrop-blur-md border border-white/15 px-3 py-1.5 text-[12px] text-white/95">
                  <span className="text-white/80">Starting from</span>
                  <span className="font-semibold text-white">{pkg.price}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedPackage(pkg)}
                  className="mt-3 w-full rounded-[8px] bg-white py-2.5 text-[13px] font-medium text-[#1E1916] shadow-sm transition-colors duration-200 hover:bg-[#FFF3E4] cursor-pointer"
                >
                  View package
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Package Details Modal */}
      {selectedPackage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="package-modal-title"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-[#FFF9F2] overflow-hidden shadow-2xl border border-[#7A2E0E]/15 text-[#1F1712]">
            <div className="relative h-48 w-full">
              <Image
                src={selectedPackage.image}
                alt={selectedPackage.alt}
                fill
                sizes="448px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
              <button
                type="button"
                onClick={() => setSelectedPackage(null)}
                aria-label="Close package details"
                className="absolute right-3 top-3 rounded-full bg-black/45 p-1.5 text-white hover:bg-black/65 cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
              <span className="absolute left-4 bottom-3 rounded-full bg-white/25 backdrop-blur-md px-3 py-1 text-xs font-medium text-white">
                {selectedPackage.duration}
              </span>
            </div>

            <div className="p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3
                  id="package-modal-title"
                  className="text-xl font-bold text-[#7A2E0E]"
                >
                  {selectedPackage.title}
                </h3>
                <span className="text-sm font-semibold text-[#1A1A1A] shrink-0">
                  {selectedPackage.price}
                </span>
              </div>

              <p className="mt-2 text-sm text-[#4A3B31] leading-relaxed">
                {selectedPackage.description}
              </p>

              <ul className="mt-4 space-y-2 text-xs text-[#5C493E]">
                {selectedPackage.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D95F2B] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  const chosen = selectedPackage;
                  setSelectedPackage(null);
                  onPlanTrip({
                    destination: chosen.title,
                    notes: `${chosen.duration} package (${chosen.price})`,
                  });
                }}
                className="mt-6 w-full rounded-full bg-[#7A2E0E] py-3 text-sm font-semibold text-white hover:bg-[#612209] transition-colors cursor-pointer"
              >
                Book This Package
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

