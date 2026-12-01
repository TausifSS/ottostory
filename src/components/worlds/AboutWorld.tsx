"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Cpu, Layers3, Sparkles, Zap } from "lucide-react";
import { BRAND } from "@/data/storyData";
import { TiltWrapper } from "../TiltWrapper";

interface StandaloneWorldProps {
  scrollY: number;
  onBack: () => void;
  onNext?: () => void;
}

const ABOUT_TICKER = [
  "ARCHITECTURAL DESIGN",
  "AUTONOMOUS WORKFLOWS",
  "60FPS MOTION",
  "CUSTOM SOFTWARE",
  "CONVERSION SYSTEMS",
];

export function AboutWorld({ scrollY, onBack, onNext }: StandaloneWorldProps) {
  const heroOffset = Math.min(70, scrollY * 0.14);
  const cardOffset = Math.min(60, scrollY * -0.1);
  const processOffset = Math.max(-40, Math.min(40, (scrollY - 450) * 0.08));
  const timelineFill = Math.min(100, Math.max(12, (scrollY / 650) * 100));

  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#1C1917] selection:bg-[#B45309] selection:text-white">
      {/* Editorial Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20 border-b border-[#1C1917]/15">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div
            style={{ transform: `translate3d(0, ${heroOffset}px, 0)` }}
            className="lg:col-span-7 space-y-6"
          >
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-block px-3 py-1 rounded-full bg-[#B45309]/10 border border-[#B45309]/30 text-[11px] font-mono-code uppercase tracking-widest text-[#92400E]"
            >
              Website 01 • Warm Architectural Editorial
            </motion.span>

            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.03] text-[#1C1917]">
              <motion.span
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="block"
              >
                {BRAND.subTagline}.
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl"
            >
              We started <strong>OTTO LBS</strong> with a clear conviction: modern businesses
              shouldn&apos;t choose between striking design and practical automation. We architect
              websites, AI workflows, and custom software that feel effortless for your customers
              and run reliably behind the scenes.
            </motion.p>

            <div className="grid grid-cols-3 gap-4 pt-2 max-w-lg">
              {[
                { val: "05", lbl: "Core Systems" },
                { val: "24/7", lbl: "Automation Uptime" },
                { val: "100%", lbl: "Tailored Code" },
              ].map((s, idx) => (
                <motion.div
                  key={s.lbl}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.22 + idx * 0.07 }}
                  whileHover={{ y: -4 }}
                  className="p-4 rounded-2xl bg-white/80 border border-[#1C1917]/10 shadow-sm"
                >
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#B45309]">
                    {s.val}
                  </div>
                  <div className="text-xs text-[#57534E] mt-0.5">{s.lbl}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Floating Parallax Identity Card with 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            style={{ transform: `translate3d(0, ${cardOffset}px, 0)` }}
            className="lg:col-span-5"
          >
            <TiltWrapper maxTilt={6}>
              <div className="rounded-3xl bg-white p-5 border border-[#1C1917]/15 shadow-2xl shadow-stone-900/10">
                <div className="flex items-center justify-between text-[11px] font-mono-code text-[#78716C] mb-3">
                  <span>STUDIO IDENTITY</span>
                  <span>EST. OTTO LABS</span>
                </div>
                <div className="overflow-hidden rounded-2xl border border-stone-200">
                  <img
                    src="/assets/card.jpeg"
                    alt="OTTO LBS Card"
                    className="w-full h-56 object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-[#44403C]">
                  <span className="font-semibold">{BRAND.tagline}</span>
                  <Layers3 className="w-4 h-4 text-[#B45309]" />
                </div>
              </div>
            </TiltWrapper>
          </motion.div>
        </div>
      </section>

      {/* Warm Editorial Kinetic Marquee */}
      <div className="overflow-hidden border-b border-[#1C1917]/15 bg-[#EDE7DA] py-3.5">
        <div className="animate-marquee gap-10 text-[11px] font-mono-code uppercase tracking-[0.26em] text-[#78716C]">
          {[...ABOUT_TICKER, ...ABOUT_TICKER].map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-flex items-center gap-10 shrink-0">
              <span className="text-[#1C1917] font-semibold">{word}</span>
              <span className="text-[#B45309]">◆</span>
            </span>
          ))}
        </div>
      </div>

      {/* Scroll Parallax Section 2: Three Pillars */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 border-b border-[#1C1917]/15">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="text-xs font-mono-code uppercase tracking-widest text-[#B45309]">
            Our Philosophy
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
            Three Words That Drive Every Build
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Zap,
              num: "01",
              title: "Automate",
              text: "Replace repetitive WhatsApp replies, lead routing, and manual reporting with smart automated pipelines.",
            },
            {
              icon: Cpu,
              num: "02",
              title: "Innovate",
              text: "Stand apart from generic templates with interactive scroll stories and custom software engineered around your brand.",
            },
            {
              icon: Sparkles,
              num: "03",
              title: "Elevate",
              text: "Turn digital presence into measurable revenue through conversion-first UX and reliable systems.",
            },
          ].map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-white/85 border border-[#1C1917]/10 p-7 shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 rounded-2xl bg-[#B45309]/10 text-[#B45309]">
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="font-mono-code text-xs text-[#78716C]">{item.num}</span>
              </div>
              <h3 className="font-display text-2xl font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Scroll Parallax Section 3: Studio Process with Live Animated Progress Line */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20">
        <div
          style={{ transform: `translate3d(0, ${processOffset}px, 0)` }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="text-xs font-mono-code uppercase tracking-widest text-[#B45309]">
                How We Work
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold leading-tight">
                From Idea Sketch to Automated Production.
              </h2>
              <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                Every engagement runs through a focused four-stage sprint so you get clarity early and
                ship quickly.
              </p>
            </div>

            {/* Scroll-linked Progress Bar */}
            <div className="p-4 rounded-2xl bg-white/75 border border-[#1C1917]/10">
              <div className="flex justify-between text-[11px] font-mono-code text-[#78716C] mb-2">
                <span>STORY PROGRESS</span>
                <span>{Math.round(timelineFill)}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-stone-200 overflow-hidden">
                <div
                  className="h-full bg-[#B45309] transition-[width] duration-150"
                  style={{ width: `${timelineFill}%` }}
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { step: "01", title: "Discovery & Mapping", desc: "Audit your workflow bottlenecks and map high-ROI automation & design opportunities." },
              { step: "02", title: "Interactive Prototype", desc: "Design custom UI/UX and motion storyboards tailored to your brand personality." },
              { step: "03", title: "Full-Stack Engineering", desc: "Build the frontend, WhatsApp/AI agents, and custom business software with clean code." },
              { step: "04", title: "Launch & Scale", desc: "Deploy with telemetry, train your team, and optimize conversions continuously." },
            ].map((phase, idx) => (
              <motion.div
                key={phase.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-white/85 border border-[#1C1917]/10 shadow-sm"
              >
                <span className="font-mono-code text-xs font-bold text-[#B45309]">
                  PHASE {phase.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold">{phase.title}</h3>
                <p className="mt-1.5 text-xs text-[#57534E] leading-relaxed">{phase.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation inside About Website */}
        <div className="mt-16 pt-8 border-t border-[#1C1917]/15 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#1C1917]/25 hover:border-[#1C1917] text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Website</span>
          </button>

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1917] text-white text-xs font-semibold hover:bg-[#B45309] transition-colors"
            >
              <span>Explore Expertise Website</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
