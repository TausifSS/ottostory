"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { OttoLogo } from "./OttoLogo";

interface NavbarProps {
  onScrollToSection: (sectionId: string) => void;
  scrollProgress: number;
}

export function Navbar({ onScrollToSection, scrollProgress }: NavbarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/85 backdrop-blur-md border-b border-neutral-200">
      {/* Crisp black scroll progress hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-neutral-100">
        <div
          className="h-full bg-[#0A0A0A] transition-[width] duration-75 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress * 100))}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onScrollToSection("hero")}
          className="text-left focus:outline-none cursor-pointer"
        >
          <OttoLogo />
        </button>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600">
          <button
            type="button"
            onClick={() => onScrollToSection("hero")}
            className="hover:text-[#0A0A0A] transition-colors cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection("cards-showcase")}
            className="hover:text-[#0A0A0A] transition-colors cursor-pointer"
          >
            Explore Worlds
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection("main-contact")}
            className="hover:text-[#0A0A0A] transition-colors cursor-pointer"
          >
            Contact
          </button>
        </nav>

        <button
          type="button"
          onClick={() => onScrollToSection("main-contact")}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          <span>Start Project</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
}
