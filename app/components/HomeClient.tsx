"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { WhoWeAreSection } from "./WhoWeAreSection";
import {
  TrendingAndActivitiesSection,
  type TripPreset,
} from "./TrendingAndActivitiesSection";
import { DealsSection } from "./DealsSection";
import { WhyTravelWithUsSection } from "./WhyTravelWithUsSection";
import { PopularPackagesSection } from "./PopularPackagesSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { StoriesSection } from "./StoriesSection";
import { SubscribeSection } from "./SubscribeSection";

const HERO_SLIDES = [
  {
    title: "Wander More. Worry Less",
    description:
      "We handle the bookings, the plans, the logistics. You focus on what matters the experience. Whether solo or with loved ones, your trip is in trusted hands.",
  },
  {
    title: "Discover the World, One Journey at a Time",
    description:
      "From sunlit beaches to snow-capped peaks, we bring your travel dreams to life. Curated by experts, designed for you",
  },
  {
    title: "Crafting Memorable Trips, Made for You",
    description:
      "Custom itineraries that match your style. Every journey is one of a kind,",
  },
] as const;

const HERO_TITLE_CLASS =
  "absolute inset-0 font-sans font-semibold text-[36px] sm:text-[48px] md:text-[60px] leading-none tracking-normal text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]";

const HERO_DESC_CLASS =
  "absolute inset-0 font-sans font-normal text-[14px] sm:text-[16px] leading-[1.37] tracking-normal text-white/95 drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)]";

export function HomeClient() {
  const [tripModalOpen, setTripModalOpen] = useState(false);
  const [slideState, setSlideState] = useState<{
    current: number;
    prev: number | null;
    tick: number;
  }>({ current: 0, prev: null, tick: 0 });

  useEffect(() => {
    if (tripModalOpen) return;
    const timer = window.setInterval(() => {
      setSlideState((s) => ({
        current: (s.current + 1) % HERO_SLIDES.length,
        prev: s.current,
        tick: s.tick + 1,
      }));
    }, 4000);
    return () => window.clearInterval(timer);
  }, [tripModalOpen]);

  const currentSlide = HERO_SLIDES[slideState.current];
  const prevSlide = slideState.prev !== null ? HERO_SLIDES[slideState.prev] : null;

  const [tripForm, setTripForm] = useState({
    destination: "",
    dates: "",
    travelers: "2 Travelers",
    notes: "",
  });
  const [tripSubmitted, setTripSubmitted] = useState(false);

  const handleTripSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTripSubmitted(true);
  };

  const resetTripModal = () => {
    setTripModalOpen(false);
    setTripSubmitted(false);
  };

  const openTripModal = (preset?: TripPreset) => {
    setTripSubmitted(false);
    if (preset) {
      setTripForm((prev) => ({
        ...prev,
        destination: preset.destination ?? prev.destination,
        notes: preset.notes ?? prev.notes,
      }));
    }
    setTripModalOpen(true);
  };

  return (
    <div className="w-full bg-white">
      <section
        id="home"
        className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between bg-[#f4cfa0]"
      >
        {/* Full-Bleed Golden Hour Hero Background */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/a5587d94908b38a6e8225ab1669777b7aedda276.jpg"
            alt="Couple standing hand-in-hand on a vintage green Land Rover Defender overlooking golden mountains at sunset"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Soft warm top atmosphere to keep navbar crisp */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#FCE8CD]/35 via-transparent to-transparent pointer-events-none"
            aria-hidden="true"
          />
          {/* Subtle bottom-left scrim for crisp white text legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-tr from-[#1B1008]/65 via-[#1B1008]/20 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Spacer keeping the couple & skyline open in upper-center */}
        <div className="pt-24 sm:pt-28 flex-1 min-h-[28vh] sm:min-h-[34vh]" />

        {/* Hero Lower Content Area */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pb-8 sm:pb-10 lg:pb-12">
          <div className="max-w-[780px]">
            {/* Fixed-position Title: slides right -> left without fading */}
            <div className="relative h-[114px] sm:h-[108px] md:h-[128px] overflow-hidden">
              {prevSlide && (
                <p
                  key={`title-out-${slideState.tick}`}
                  aria-hidden="true"
                  className={`${HERO_TITLE_CLASS} animate-hero-title-out pointer-events-none`}
                >
                  {prevSlide.title}
                </p>
              )}
              <h1
                key={`title-in-${slideState.tick}`}
                className={`${HERO_TITLE_CLASS} ${
                  slideState.tick > 0 ? "animate-hero-title-in" : ""
                }`}
              >
                {currentSlide.title}
              </h1>
            </div>

            {/* Fixed-position Description: slides bottom -> top without fading */}
            <div className="relative mt-4 h-[96px] sm:h-[74px] max-w-[520px] overflow-hidden">
              {prevSlide && (
                <p
                  key={`desc-out-${slideState.tick}`}
                  aria-hidden="true"
                  className={`${HERO_DESC_CLASS} animate-hero-desc-out pointer-events-none`}
                >
                  {prevSlide.description}
                </p>
              )}
              <p
                key={`desc-in-${slideState.tick}`}
                className={`${HERO_DESC_CLASS} ${
                  slideState.tick > 0 ? "animate-hero-desc-in" : ""
                }`}
              >
                {currentSlide.description}
              </p>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="mt-5 sm:mt-6">
            <button
              type="button"
              onClick={() => openTripModal()}
              className="inline-flex items-center justify-center rounded-full bg-white px-9 py-4 text-[15px] font-semibold text-[#1E1916] shadow-[0_10px_28px_rgba(0,0,0,0.25)] transition-all duration-200 hover:bg-[#FFF5E9] hover:scale-[1.02] active:scale-[0.99] cursor-pointer"
            >
              Plan Your Trip
            </button>
          </div>
        </div>
      </section>

      {/* Second Section: Who We Are */}
      <WhoWeAreSection />

      {/* Third Section: Top Trending Destinations & Adventure & Activity */}
      <TrendingAndActivitiesSection onPlanTrip={openTripModal} />

      {/* Fourth Section: Limited Time Deals & Right-to-Left Slider */}
      <DealsSection onPlanTrip={openTripModal} />

      {/* Fifth Section: Why Travel With Us */}
      <WhyTravelWithUsSection />

      {/* Sixth Section: Popular Packages */}
      <PopularPackagesSection onPlanTrip={openTripModal} />

      {/* Seventh Section: Our Happy Customers Testimonials */}
      <TestimonialsSection />

      {/* Eighth Section: Stories, Tips & Guides Sticky Overlap Stack */}
      <StoriesSection />

      {/* Ninth Section: Subscribe Banner */}
      <SubscribeSection />

      {/* Plan Your Trip Modal */}
      {tripModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="trip-modal-title"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-[#FFF9F2] p-6 sm:p-7 shadow-2xl border border-[#7A2E0E]/15 text-[#1F1712]">
            <button
              type="button"
              onClick={resetTripModal}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[#7A2E0E]/70 hover:bg-[#7A2E0E]/10 hover:text-[#7A2E0E] cursor-pointer"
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

            {tripSubmitted ? (
              <div className="py-4 text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-[#7A2E0E]/10 flex items-center justify-center text-[#7A2E0E]">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h2
                  id="trip-modal-title"
                  className="text-xl font-bold text-[#7A2E0E]"
                >
                  Trip Request Received
                </h2>
                <p className="text-sm text-[#4A3B31]">
                  We&apos;re crafting your custom itinerary
                  {tripForm.destination ? ` for ${tripForm.destination}` : ""}.
                  Our travel concierges will reach out shortly.
                </p>
                <button
                  type="button"
                  onClick={resetTripModal}
                  className="mt-2 w-full rounded-full bg-[#7A2E0E] py-3 text-sm font-semibold text-white hover:bg-[#612209] transition-colors cursor-pointer"
                >
                  Back to Home
                </button>
              </div>
            ) : (
              <>
                <h2
                  id="trip-modal-title"
                  className="text-xl font-bold text-[#7A2E0E]"
                >
                  Plan Your Trip
                </h2>
                <p className="mt-1 text-sm text-[#5C493E]">
                  Tell us where you want to go—we&apos;ll handle the rest.
                </p>

                <form onSubmit={handleTripSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#5C493E] mb-1">
                      Destination
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Patagonia, Swiss Alps, Ladakh"
                      value={tripForm.destination}
                      onChange={(e) =>
                        setTripForm({ ...tripForm, destination: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#7A2E0E]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#D95F2B] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#5C493E] mb-1">
                        Preferred Dates
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Oct 12 - 20"
                        value={tripForm.dates}
                        onChange={(e) =>
                          setTripForm({ ...tripForm, dates: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#7A2E0E]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#D95F2B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#5C493E] mb-1">
                        Travelers
                      </label>
                      <select
                        value={tripForm.travelers}
                        onChange={(e) =>
                          setTripForm({ ...tripForm, travelers: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#7A2E0E]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#D95F2B] focus:outline-none"
                      >
                        <option>1 Traveler</option>
                        <option>2 Travelers</option>
                        <option>3-5 Travelers</option>
                        <option>6+ Group</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5C493E] mb-1">
                      Trip Style &amp; Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Road trips, scenic lodges, off-road trails..."
                      value={tripForm.notes}
                      onChange={(e) =>
                        setTripForm({ ...tripForm, notes: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#7A2E0E]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#D95F2B] focus:outline-none resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#7A2E0E] py-3 text-sm font-semibold text-white hover:bg-[#612209] transition-colors cursor-pointer"
                  >
                    Start Planning
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
