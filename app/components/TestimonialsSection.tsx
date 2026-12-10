import React from "react";
import Image from "next/image";

interface TestimonialItem {
  name: string;
  quote: string;
  avatar: string;
}

const TOP_ROW_TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Rajesh K",
    quote: "“Our trip to Bali felt completely stress-free!”",
    avatar: "/images/62b2de863e5c02d1c4d27a7ec3537a08183734bc.jpg",
  },
  {
    name: "Merlin",
    quote: "“I booked the Swiss Alps Adventure and it was breathtaking”",
    avatar: "/images/38a24495454e02789f38efe4cfb91abb19e84990.jpg",
  },
  {
    name: "Emily T",
    quote:
      "“I felt truly immersed. Would definitely travel with this agency again.”",
    avatar: "/images/faeaed993a92bb6a5ac20b5ff2e795acf9dcaddf.jpg",
  },
];

const BOTTOM_ROW_TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Sunil R",
    quote:
      "“Our family trip to Thailand was a blast safe, fun, and full of memories”",
    avatar: "/images/4b71756b2dfdef5d27bf29ac91dee569bdec2870.jpg",
  },
  {
    name: "John Samuel",
    quote: "“Top-notch service and great value. Unforgettable days”",
    avatar: "/images/3656a8a61052d65a53f12424e7e340e2d0e19501.jpg",
  },
  {
    name: "Mariya",
    quote:
      "We stayed in a gorgeous Maldives villa without a plan it ourselves.”",
    avatar: "/images/2aaf09dec80b069b0f6f76a9f44fffc43c81b19d.jpg",
  },
];

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article
      style={{ boxShadow: "0 4px 20px rgba(0, 0, 0, 0.035)" }}
      className="group flex items-center gap-3.5 w-full max-w-[375px] shrink-0 rounded-full bg-white p-2.5 pr-6 border border-[#EFEFEF] transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden shrink-0">
        <Image
          src={item.avatar}
          alt={item.name}
          fill
          sizes="56px"
          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <p className="font-sans text-[12px] sm:text-[12.5px] leading-[1.45] text-[#4D4D4D] text-left">
        {item.quote}{" "}
        <span className="font-semibold text-[#1A1A1A] whitespace-nowrap">
          {item.name}
        </span>
      </p>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="w-full bg-[#F7F7F8] py-20 sm:py-28 lg:py-32 overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        {/* Centered Header */}
        <div className="text-center max-w-[700px] mx-auto">
          <h2
            id="testimonials-heading"
            className="font-sans text-[30px] sm:text-[36px] lg:text-[42px] font-medium leading-[1.2] tracking-[-0.015em]"
          >
            <span className="text-[#8E8E8E]">Our Happy </span>
            <span className="text-[#1A1A1A]">Customers</span>
            <br />
            <span className="text-[#8E8E8E]">Around The World</span>
          </h2>
          <p className="mt-2.5 font-sans text-[12px] sm:text-[13px] text-[#7A7A7A]">
            Real stories. Genuine smiles. Unforgettable journeys
          </p>
        </div>

        {/* Two Staggered Rows of Pill Testimonials */}
        <div className="mt-12 sm:mt-14 space-y-4 sm:space-y-5">
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-4 lg:gap-6 lg:-translate-x-10">
            {TOP_ROW_TESTIMONIALS.map((item) => (
              <TestimonialCard key={item.name} item={item} />
            ))}
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-4 lg:gap-6 lg:translate-x-10">
            {BOTTOM_ROW_TESTIMONIALS.map((item) => (
              <TestimonialCard key={item.name} item={item} />
            ))}
          </div>
        </div>

        {/* Bottom Reviews Link */}
        <div className="mt-10 sm:mt-12 text-center">
          <a
            href="#testimonials"
            className="font-sans text-[12.5px] sm:text-[13px] font-semibold text-[#333333] underline underline-offset-4 hover:text-[#7A2E0E] transition-colors"
          >
            Read All 2,654 Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
