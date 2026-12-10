import React from "react";
import Image from "next/image";
import Link from "next/link";

export function TravelLogo() {
  return (
    <Link
      href="/#home"
      className="inline-flex items-center shrink-0 group focus:outline-none"
      aria-label="TravelDestination Home"
    >
      <Image
        src="/images/travel-logo-brown.png"
        alt="TravelDestination"
        width={1140}
        height={328}
        priority
        className="h-[44px] sm:h-[52px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03]"
      />
    </Link>
  );
}
