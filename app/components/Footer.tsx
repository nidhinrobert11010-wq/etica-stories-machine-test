import React from "react";

const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Features", href: "/#why-travel-with-us" },
      { label: "Works", href: "/#packages" },
      { label: "Career", href: "/#contact" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Customer Support", href: "/#contact" },
      { label: "Delivery Details", href: "/#packages" },
      { label: "Terms & Conditions", href: "/#contact" },
      { label: "Privacy Policy", href: "/#contact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Free eBooks", href: "/#blog" },
      { label: "Development Tutorial", href: "/#blog" },
      { label: "How to - Blog", href: "/#blog" },
      { label: "Youtube Playlist", href: "/#blog" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="w-full bg-white pt-16 sm:pt-24 pb-16 sm:pb-24">
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-14">
        <h2 className="font-sans text-[26px] sm:text-[32px] lg:text-[36px] font-medium text-[#1A1A1A] leading-[1.22] tracking-[-0.015em]">
          Travel Better, Travel
          <br />
          Smarter, Travel with Us
        </h2>

        <div className="mt-8 sm:mt-10 mb-10 sm:mb-12 border-t border-[#E8E8E8]" />

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-12">
          <div className="lg:max-w-[340px]">
            <h3 className="font-sans text-[14px] font-semibold text-[#1A1A1A]">
              About Travel Agency
            </h3>
            <p className="mt-4 font-sans text-[13px] leading-[1.7] text-[#666666]">
              Crafting seamless, personalized journeys across iconic landmarks
              and hidden escapes. From flights and boutique stays to guided
              adventures, we turn every trip into a lasting story.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-12 lg:gap-16 xl:gap-20 shrink-0">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="font-sans text-[14px] font-semibold text-[#1A1A1A]">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="font-sans text-[13px] text-[#4A4A4A] hover:text-[#D95F2B] transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

