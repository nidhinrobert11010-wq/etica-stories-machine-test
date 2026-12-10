import React from "react";
import {
  PiChartLineUpDuotone,
  PiChartPieSliceDuotone,
  PiLayoutDuotone,
  PiTagDuotone,
  PiTrayDuotone,
} from "react-icons/pi";
import { TbFolderHeart } from "react-icons/tb";

interface FeatureItem {
  title: string;
  description: string;
  Icon: React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>;
  strokeWidth?: number;
}

const FEATURES: FeatureItem[] = [
  {
    title: "Best Price Guarantee",
    description:
      "Get unbeatable prices without compromising on quality. No hidden fees, just honest, value packed travel",
    Icon: PiTagDuotone,
  },
  {
    title: "Expert Planning",
    description:
      "Our travel specialists design every trip with your needs in mind. Enjoy hassle-free itineraries built just for you.",
    Icon: PiChartLineUpDuotone,
  },
  {
    title: "24/7 Support",
    description:
      "We're always just a call or message away. Travel confidently with real-time assistance anytime.",
    Icon: PiLayoutDuotone,
  },
  {
    title: "Flexible Booking",
    description:
      "Plans change and that's okay with us. Reschedule or cancel with ease and peace of mind.",
    Icon: PiTrayDuotone,
  },
  {
    title: "Curated Destinations",
    description:
      "Explore iconic spots and hidden gems around the world. Each destination is handpicked for unforgettable experiences.",
    Icon: TbFolderHeart,
    strokeWidth: 1.65,
  },
  {
    title: "All-in-One Travel Service",
    description:
      "From flights to stays to activities — book everything in one place. We simplify your journey from start to finish.",
    Icon: PiChartPieSliceDuotone,
  },
];

export function WhyTravelWithUsSection() {
  return (
    <section
      id="why-travel-with-us"
      className="w-full bg-white py-20 sm:py-28 lg:py-32"
      aria-labelledby="why-travel-heading"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Centered Header */}
        <div className="text-center max-w-[760px] mx-auto">
          <h2
            id="why-travel-heading"
            className="font-sans text-[28px] sm:text-[34px] lg:text-[38px] font-medium text-[#1A1A1A] tracking-[-0.015em] leading-tight"
          >
            Why Travel With Us
          </h2>
          <p className="mt-3 font-sans text-[12.5px] sm:text-[13.5px] leading-[1.6] text-[#666666]">
            With years of experience and a global network of trusted partners,
            we ensure every detail is taken care of, so you can travel
            stress-free. Whether it&apos;s a weekend escape or a month-long
            adventure, we&apos;re with you all the way.
          </p>
        </div>

        {/* 3x2 Feature Grid with Hairline Dividers */}
        <div className="mt-14 sm:mt-16 why-travel-grid">
          {FEATURES.map(({ title, description, Icon, strokeWidth }) => (
            <div
              key={title}
              className="group why-travel-cell flex flex-col items-center text-center"
            >
              <div className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-105 text-[#222222]">
                <Icon
                  size={49}
                  strokeWidth={strokeWidth}
                  className="w-[49px] h-[49px]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="why-travel-title">{title}</h3>

              <p className="why-travel-desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
