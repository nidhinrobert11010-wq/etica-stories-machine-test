"use client";

import React, { useEffect, useState } from "react";
import { TravelLogo } from "./TravelLogo";

const NAV_ITEMS = ["Home", "Service", "About", "Contact", "Blog"] as const;
type NavItem = (typeof NAV_ITEMS)[number];

type AuthMode = "signin" | "signup" | null;

export function Navbar() {
  const [activeNav, setActiveNav] = useState<NavItem>("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [authModal, setAuthModal] = useState<AuthMode>(null);

  const [authForm, setAuthForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [authSubmitted, setAuthSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    setActiveNav(item);
    setMobileMenuOpen(false);
    const targetId = item.toLowerCase();
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthSubmitted(true);
  };

  const resetAuthModal = () => {
    setAuthModal(null);
    setAuthSubmitted(false);
  };

  return (
    <>
      <div
        style={{
          backgroundColor: isScrolled
            ? "rgba(255, 255, 255, 0.42)"
            : "rgba(255, 255, 255, 0)",
          backdropFilter: isScrolled
            ? "blur(18px) saturate(180%)"
            : "blur(0px)",
          WebkitBackdropFilter: isScrolled
            ? "blur(18px) saturate(180%)"
            : "blur(0px)",
          boxShadow: isScrolled
            ? "0 8px 32px rgba(15, 10, 5, 0.08)"
            : "0 0 0 rgba(0, 0, 0, 0)",
        }}
        className="fixed top-0 inset-x-0 z-40 transition-all duration-300"
      >
        <header
          className={`w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex items-center justify-between gap-4 transition-all duration-300 ${
            isScrolled ? "py-3 sm:py-3.5" : "py-5 sm:py-7"
          }`}
        >
          <TravelLogo />

          {/* Desktop Pill Navigation */}
          <nav
            aria-label="Primary Navigation"
            className={`hidden md:flex items-center gap-7 lg:gap-11 rounded-full px-8 lg:px-11 py-3 transition-all duration-300 ${
              isScrolled
                ? "bg-white/70 backdrop-blur-md border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
                : "bg-white/95 backdrop-blur-sm shadow-[0_6px_24px_rgba(122,46,14,0.08)]"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item;
              return (
                <a
                  key={item}
                  href={`/#${item.toLowerCase()}`}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`text-[14.5px] transition-colors ${
                    isActive
                      ? "text-[#D95F2B] font-medium"
                      : "text-[#231F20] hover:text-[#D95F2B] font-normal"
                  }`}
                >
                  {item}
                </a>
              );
            })}
          </nav>

          {/* Desktop Auth Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setAuthSubmitted(false);
                setAuthModal("signin");
              }}
              className="px-6 lg:px-7 py-2.5 rounded-lg border border-[#7A2E0E]/65 bg-[#FDEBD3]/40 hover:bg-[#FDEBD3]/75 text-[#3B180A] text-[14px] font-medium transition-all cursor-pointer"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthSubmitted(false);
                setAuthModal("signup");
              }}
              className="px-6 lg:px-7 py-2.5 rounded-lg bg-[#7A2E0E] hover:bg-[#612209] text-white text-[14px] font-medium shadow-sm transition-all cursor-pointer"
            >
              Sign up
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center rounded-xl bg-white/90 p-2.5 text-[#7A2E0E] shadow-md cursor-pointer"
          >
            {mobileMenuOpen ? (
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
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
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </header>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mx-5 mb-4 rounded-2xl bg-white/95 backdrop-blur-md p-5 shadow-xl border border-[#7A2E0E]/10">
            <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item;
                return (
                  <a
                    key={item}
                    href={`/#${item.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`px-3 py-2 rounded-lg text-[15px] transition-colors ${
                      isActive
                        ? "bg-[#FDEBD3]/70 text-[#D95F2B] font-medium"
                        : "text-[#231F20] hover:bg-[#FDEBD3]/40"
                    }`}
                  >
                    {item}
                  </a>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-[#7A2E0E]/15 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthSubmitted(false);
                  setAuthModal("signin");
                }}
                className="flex-1 py-2.5 rounded-lg border border-[#7A2E0E]/65 text-[#3B180A] text-sm font-medium cursor-pointer"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAuthSubmitted(false);
                  setAuthModal("signup");
                }}
                className="flex-1 py-2.5 rounded-lg bg-[#7A2E0E] text-white text-sm font-medium cursor-pointer"
              >
                Sign up
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Sign In / Sign Up Modal */}
      {authModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
        >
          <div className="relative w-full max-w-sm rounded-2xl bg-[#FFF9F2] p-6 sm:p-7 shadow-2xl border border-[#7A2E0E]/15 text-[#1F1712]">
            <button
              type="button"
              onClick={resetAuthModal}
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

            {authSubmitted ? (
              <div className="py-4 text-center space-y-3">
                <h2
                  id="auth-modal-title"
                  className="text-xl font-bold text-[#7A2E0E]"
                >
                  {authModal === "signin" ? "Welcome Back!" : "Account Created"}
                </h2>
                <p className="text-sm text-[#4A3B31]">
                  {authModal === "signin"
                    ? `Signed in as ${authForm.email || "traveler"}.`
                    : "Your TravelDestination profile is ready."}
                </p>
                <button
                  type="button"
                  onClick={resetAuthModal}
                  className="mt-2 w-full rounded-lg bg-[#7A2E0E] py-2.5 text-sm font-semibold text-white hover:bg-[#612209] cursor-pointer"
                >
                  Continue Exploring
                </button>
              </div>
            ) : (
              <>
                <h2
                  id="auth-modal-title"
                  className="text-xl font-bold text-[#7A2E0E]"
                >
                  {authModal === "signin" ? "Sign in" : "Create Account"}
                </h2>
                <p className="mt-1 text-sm text-[#5C493E]">
                  {authModal === "signin"
                    ? "Access your saved trips and bookings."
                    : "Join TravelDestination to plan unforgettable journeys."}
                </p>

                <form onSubmit={handleAuthSubmit} className="mt-5 space-y-3.5">
                  {authModal === "signup" && (
                    <div>
                      <label className="block text-xs font-medium text-[#5C493E] mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Alex Rivera"
                        value={authForm.name}
                        onChange={(e) =>
                          setAuthForm({ ...authForm, name: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#7A2E0E]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#D95F2B] focus:outline-none"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-medium text-[#5C493E] mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={authForm.email}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, email: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#7A2E0E]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#D95F2B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5C493E] mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={authForm.password}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, password: e.target.value })
                      }
                      className="w-full rounded-lg border border-[#7A2E0E]/25 bg-white px-3.5 py-2.5 text-sm focus:border-[#D95F2B] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#7A2E0E] py-2.5 text-sm font-semibold text-white hover:bg-[#612209] transition-colors cursor-pointer"
                  >
                    {authModal === "signin" ? "Sign in" : "Sign up"}
                  </button>
                </form>

                <p className="mt-4 text-center text-xs text-[#5C493E]">
                  {authModal === "signin"
                    ? "New here? "
                    : "Already have an account? "}
                  <button
                    type="button"
                    onClick={() =>
                      setAuthModal(authModal === "signin" ? "signup" : "signin")
                    }
                    className="font-semibold text-[#D95F2B] hover:underline cursor-pointer"
                  >
                    {authModal === "signin" ? "Sign up" : "Sign in"}
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

