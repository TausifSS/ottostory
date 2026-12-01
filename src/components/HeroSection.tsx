"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { BRAND } from "@/data/storyData";

interface HeroSectionProps {
  onExploreClick: () => void;
}

const MARQUEE_WORDS = [
  "AUTOMATE",
  "INNOVATE",
  "ELEVATE",
  "WEBSITES",
  "WHATSAPP AI",
  "BUSINESS SOFTWARE",
  "GROWTH SYSTEMS",
];

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(window.scrollY);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const titleOffset = Math.min(120, scrollY * 0.22);
  const metaOffset = Math.min(80, scrollY * -0.14);
  const fadeOut = Math.max(0.15, 1 - scrollY / 700);

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-white bg-bw-grid pt-28 pb-12 px-5 sm:px-8 flex flex-col justify-between overflow-hidden border-b border-neutral-200"
    >
      {/* Top Editorial Index Strip */}
      <div
        style={{ transform: `translate3d(0, ${metaOffset}px, 0)` }}
        className="max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-4 text-xs font-mono-code uppercase tracking-widest text-neutral-500"
      >
        <span>OTTO LBS // PORTFOLIO &amp; STORYTELLING</span>
        <span>GUIDED SCROLL • 04 WORLDS</span>
      </div>

      {/* Main Bold Black & White Headline with Masked Line Reveals */}
      <div
        style={{
          transform: `translate3d(0, ${titleOffset}px, 0)`,
          opacity: fadeOut,
        }}
        className="max-w-7xl w-full mx-auto my-auto py-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-300 bg-white text-[11px] font-mono-code uppercase tracking-wider text-neutral-700 mb-7"
        >
          <span className="w-2 h-2 rounded-full bg-[#0A0A0A] animate-pulse" />
          <span>{BRAND.tagline}</span>
        </motion.div>

        <h1 className="font-display text-5xl sm:text-7xl lg:text-[92px] font-bold tracking-[-0.035em] text-[#0A0A0A] leading-[0.96]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Ideas Built Into
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="block text-neutral-400"
            >
              Living Websites.
            </motion.span>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-end"
        >
          <p className="md:col-span-6 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
            {BRAND.subTagline}. Scroll down to enter each chapter automatically — explore to the
            end, return seamlessly, and move through all four distinct worlds.
          </p>

          <div className="md:col-span-6 flex md:justify-end">
            <button
              type="button"
              onClick={onExploreClick}
              className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#0A0A0A] text-white text-sm font-semibold hover:bg-neutral-800 transition-all"
            >
              <span>Start Guided Scroll</span>
              <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Kinetic Monochrome Studio Ticker */}
      <div className="max-w-7xl w-full mx-auto">
        <div className="overflow-hidden border-y border-neutral-200 py-3 mb-6">
          <div className="animate-marquee gap-8 text-[11px] font-mono-code uppercase tracking-[0.25em] text-neutral-500">
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-flex items-center gap-8 shrink-0">
                <span className="text-[#0A0A0A] font-semibold">{word}</span>
                <span>•</span>
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Parallax Architecture Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          {[
            { k: "01", v: "About Studio" },
            { k: "02", v: "5 Core Systems" },
            { k: "03", v: "Selected Works" },
            { k: "04", v: "Project Launchpad" },
          ].map((item) => (
            <div key={item.k} className="flex items-baseline gap-2.5">
              <span className="font-mono-code text-neutral-400">{item.k}</span>
              <span className="font-medium text-[#0A0A0A]">{item.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
