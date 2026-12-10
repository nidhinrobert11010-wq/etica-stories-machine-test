"use client";

import React, { useState } from "react";
import Image from "next/image";

export function SubscribeSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subscribedName, setSubscribedName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribedName(name.trim() || "Traveler");
    setName("");
    setEmail("");
  };

  return (
    <section
      id="contact"
      className="w-full bg-white pt-24 sm:pt-28 pb-8"
      aria-labelledby="subscribe-heading"
    >
      <div className="w-full bg-[#F4F4F5]">
        <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-14 lg:gap-20">
            {/* Protruding Monochrome Portrait Image */}
            <div className="relative w-full max-w-[260px] sm:max-w-[270px] h-[290px] sm:h-[300px] rounded-[12px] overflow-hidden shrink-0 shadow-[0_12px_32px_rgba(0,0,0,0.12)] -mt-14 md:-mt-16 md:mb-12">
              <Image
                src="/images/2d3f0fbf5451cf28e2302853af4206d01d025ca0.jpg"
                alt="Photographer kneeling with a tripod overlooking sunlit mountain clouds"
                fill
                sizes="270px"
                className="object-cover object-[70%_50%] grayscale contrast-110"
              />
            </div>

            {/* Subscribe Copy & Inline Form */}
            <div className="flex-1 w-full pb-12 pt-2 md:py-14">
              <h2
                id="subscribe-heading"
                className="font-sans text-[24px] sm:text-[28px] lg:text-[32px] font-medium text-[#1A1A1A] leading-[1.22] tracking-[-0.015em]"
              >
                Subscribe for Travel Tips,
                <br />
                Offers &amp; More
              </h2>
              <p className="mt-2.5 max-w-[400px] font-sans text-[12px] sm:text-[13px] leading-[1.55] text-[#666666]">
                Be the first to know about new destinations, limited-time
                offers, and travel tips
              </p>

              {subscribedName ? (
                <div className="mt-5 flex flex-wrap items-center gap-3 rounded-[10px] bg-white border border-[#E5E5E5] px-4 py-3 max-w-[640px]">
                  <p className="font-sans text-[13px] text-[#1A1A1A]">
                    Thanks,{" "}
                    <span className="font-semibold">{subscribedName}</span>!
                    You&apos;re subscribed for travel tips and exclusive offers.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubscribedName(null)}
                    className="text-[12px] font-medium text-[#D95F2B] hover:underline cursor-pointer"
                  >
                    Subscribe another
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-[660px]"
                >
                  <input
                    type="text"
                    required
                    aria-label="Your name"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="flex-1 rounded-[8px] bg-white border border-[#E5E5E5] px-4 py-2.5 font-sans text-[13px] text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:border-[#1A1A1A] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    aria-label="Email address"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 rounded-[8px] bg-white border border-[#E5E5E5] px-4 py-2.5 font-sans text-[13px] text-[#1A1A1A] placeholder:text-[#A3A3A3] focus:border-[#1A1A1A] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-[8px] bg-[#242424] hover:bg-[#111111] px-6 py-2.5 font-sans text-[13px] font-medium text-white shrink-0 transition-colors cursor-pointer"
                  >
                    Get Updates
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

