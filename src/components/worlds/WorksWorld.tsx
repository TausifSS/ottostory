"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Bot, CheckCircle2, PackageCheck, Sparkles, Terminal } from "lucide-react";
import { WORK_PROJECTS } from "@/data/storyData";

interface StandaloneWorldProps {
  scrollY: number;
  onBack: () => void;
  onNext?: () => void;
}

export function WorksWorld({ scrollY, onBack, onNext }: StandaloneWorldProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [botReply, setBotReply] = useState<string>(
    "Pick a quick action below to test the NovaMed WhatsApp Bot."
  );
  const [pulseStep, setPulseStep] = useState<number>(1);
  const [opsRange, setOpsRange] = useState<"today" | "week" | "alerts">("today");
  const [kinetixPreset, setKinetixPreset] = useState<"Snappy" | "Cinematic" | "Spring">("Cinematic");

  const active = WORK_PROJECTS[activeIndex];
  const drift = Math.min(60, scrollY * 0.14);
  const archiveShift = Math.max(-35, Math.min(35, (scrollY - 480) * 0.08));

  return (
    <div className="min-h-screen bg-[#111113] bg-gallery-dots text-zinc-100 selection:bg-amber-400 selection:text-black">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20">
        {/* Gallery Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 font-mono-code text-[11px] uppercase tracking-widest text-amber-300"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Website 03 • Obsidian Studio Gallery</span>
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-tight text-white"
            >
              Selected Works.
            </motion.h1>
            <p className="mt-3 text-base text-zinc-400 max-w-xl">
              Switch projects below and test each build&apos;s interactive mini-preview right inside
              the gallery.
            </p>
          </div>

          <div className="flex gap-2">
            {WORK_PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono-code font-semibold transition-all ${
                  idx === activeIndex
                    ? "bg-amber-400 text-black scale-105"
                    : "bg-white/5 text-zinc-400 border border-white/10 hover:text-white"
                }`}
              >
                0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Project Showcase + Live Interactive Sandbox */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div
            style={{ transform: `translate3d(0, ${drift * 0.25}px, 0)` }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="rounded-3xl border border-white/15 bg-[#18181B] p-8 sm:p-10 shadow-2xl overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold text-black"
                      style={{ backgroundColor: active.accentColor }}
                    >
                      {active.tag}
                    </span>
                    <span className="font-mono-code text-xs text-zinc-400">{active.impact}</span>
                  </div>

                  <h2 className="mt-6 font-display text-3xl sm:text-5xl font-bold text-white">
                    {active.title}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-400 font-medium">{active.clientType}</p>

                  <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed">
                    {active.summary}
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-3">
                    {active.features.map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-200"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" style={{ color: active.accentColor }} />
                        <span>{feat}</span>
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Live Interactive Sandbox per Project */}
            <div className="rounded-3xl border border-white/15 bg-[#16161A] p-6 sm:p-7">
              <div className="flex items-center justify-between text-xs font-mono-code text-zinc-400 mb-4">
                <span className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-amber-400" />
                  <span>LIVE INTERACTIVE SANDBOX // {active.title.toUpperCase()}</span>
                </span>
                <span className="text-emerald-400">● Interactive</span>
              </div>

              {active.id === "pulse-commerce" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { step: 1, label: "1. Cart Checked Out" },
                      { step: 2, label: "2. Auto-Packed" },
                      { step: 3, label: "3. WhatsApp Alert Sent" },
                    ].map((s) => (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => setPulseStep(s.step)}
                        className={`p-3 rounded-xl text-xs font-medium border transition-all ${
                          pulseStep === s.step
                            ? "bg-amber-400 text-black border-amber-300 font-semibold"
                            : "bg-white/5 text-zinc-300 border-white/10 hover:border-white/25"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                  <motion.div
                    key={pulseStep}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-center gap-3 text-xs text-zinc-200"
                  >
                    <PackageCheck className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>
                      {pulseStep === 1 && "Order #OL-4920 received — inventory locked automatically."}
                      {pulseStep === 2 && "Warehouse label printed & courier AWB generated in 1.2s."}
                      {pulseStep === 3 && "Customer notified on WhatsApp with live tracking link!"}
                    </span>
                  </motion.div>
                </div>
              )}

              {active.id === "nova-clinic" && (
                <div className="space-y-3">
                  <motion.div
                    key={botReply}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/25 flex items-start gap-3 text-xs text-emerald-100"
                  >
                    <Bot className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{botReply}</span>
                  </motion.div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      {
                        label: "Book Slot",
                        reply: "NovaMed Bot: Available today — 10:30 AM, 2:15 PM, or 5:00 PM. Reply a time!",
                      },
                      {
                        label: "10:30 AM",
                        reply: "NovaMed Bot: Confirmed! Dr. Mehta at 10:30 AM. Reminder queued 2h prior.",
                      },
                      {
                        label: "Lab Report",
                        reply: "NovaMed Bot: Verified! Sending encrypted PDF blood report to your WhatsApp.",
                      },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={() => setBotReply(btn.reply)}
                        className="px-3.5 py-2 rounded-full bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-xs font-medium text-emerald-200"
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {active.id === "apex-ops" && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    {(["today", "week", "alerts"] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setOpsRange(tab)}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-mono-code uppercase ${
                          opsRange === tab
                            ? "bg-sky-400 text-black font-bold"
                            : "bg-white/5 text-zinc-400"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <motion.div
                    key={opsRange}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="grid grid-cols-3 gap-3 text-center"
                  >
                    <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                      <div className="text-[10px] text-zinc-400">Invoices</div>
                      <div className="font-display text-xl font-bold text-white mt-0.5">
                        {opsRange === "today" ? "148" : opsRange === "week" ? "984" : "2 Flagged"}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                      <div className="text-[10px] text-zinc-400">Dispatches</div>
                      <div className="font-display text-xl font-bold text-sky-300 mt-0.5">
                        {opsRange === "today" ? "96%" : opsRange === "week" ? "98.4%" : "0 Delayed"}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                      <div className="text-[10px] text-zinc-400">Hours Saved</div>
                      <div className="font-display text-xl font-bold text-emerald-300 mt-0.5">
                        {opsRange === "today" ? "14h" : opsRange === "week" ? "92h" : "Auto-Fixed"}
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}

              {active.id === "kinetix-studio" && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {(["Snappy", "Cinematic", "Spring"] as const).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setKinetixPreset(preset)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium ${
                          kinetixPreset === preset
                            ? "bg-rose-500 text-white"
                            : "bg-white/5 text-zinc-300 border border-white/10"
                        }`}
                      >
                        Curve: {preset}
                      </button>
                    ))}
                  </div>
                  <motion.div
                    key={kinetixPreset}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-4 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between text-xs text-zinc-300"
                  >
                    <span>Active Physics Profile:</span>
                    <span className="font-mono-code text-rose-300">
                      {kinetixPreset === "Snappy" && "cubic-bezier(0.16, 1, 0.3, 1) • 240ms"}
                      {kinetixPreset === "Cinematic" && "cubic-bezier(0.22, 1, 0.36, 1) • 520ms"}
                      {kinetixPreset === "Spring" && "stiffness: 220, damping: 24"}
                    </span>
                  </motion.div>
                </div>
              )}
            </div>
          </div>

          <div
            style={{ transform: `translate3d(0, ${-drift * 0.25}px, 0)` }}
            className="lg:col-span-5 space-y-3"
          >
            {WORK_PROJECTS.map((proj, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <motion.button
                  key={proj.id}
                  type="button"
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-colors ${
                    isCurrent
                      ? "bg-[#222227] border-amber-400/70"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono-code text-zinc-400">
                    <span>{proj.tag}</span>
                    <span>0{idx + 1}</span>
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-white">{proj.title}</div>
                  <div className="mt-1 text-xs text-amber-300">{proj.impact}</div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Section 2: Full Impact Breakdown */}
        <div
          style={{ transform: `translate3d(0, ${archiveShift}px, 0)` }}
          className="mt-20 pt-14 border-t border-white/10"
        >
          <div className="mb-8">
            <div className="font-mono-code text-xs uppercase tracking-widest text-amber-300">
              RESULTS MATRIX
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              Measured Outcomes Across Builds
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {WORK_PROJECTS.map((proj, idx) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-[#18181B] border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full mb-3"
                    style={{ backgroundColor: proj.accentColor }}
                  />
                  <div className="font-display text-lg font-bold text-white">{proj.title}</div>
                  <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{proj.clientType}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10 font-mono-code text-xs text-amber-300">
                  {proj.impact}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 hover:border-white text-xs font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Website</span>
          </button>

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-400 text-black text-xs font-bold hover:bg-amber-300 transition-colors"
            >
              <span>Open Connect Launchpad</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
