"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  ChevronRight,
  Clock,
  Globe,
  Laptop,
  MessageSquare,
  SlidersHorizontal,
  TrendingUp,
} from "lucide-react";
import { EXPERTISE_PILLARS, ExpertiseItem } from "@/data/storyData";

const ICON_MAP = {
  Globe,
  MessageSquare,
  BrainCircuit,
  Laptop,
  TrendingUp,
};

const PIPELINE_NODES = [
  {
    id: "lead",
    step: "01",
    title: "Inbound Lead",
    detail: "Website form, Instagram DM, or QR scan captures prospect intent in under 200ms.",
  },
  {
    id: "ai",
    step: "02",
    title: "AI Classifier",
    detail: "Custom LLM agent scores intent, detects language, and selects the exact response flow.",
  },
  {
    id: "whatsapp",
    step: "03",
    title: "WhatsApp Flow",
    detail: "Sends catalog, pricing, or booking slots automatically on WhatsApp 24/7.",
  },
  {
    id: "crm",
    step: "04",
    title: "CRM & Ops Sync",
    detail: "Logs lead data, triggers calendar confirmation, and notifies your sales desk.",
  },
];

interface StandaloneWorldProps {
  scrollY: number;
  onBack: () => void;
  onNext?: () => void;
}

export function ExpertiseWorld({ scrollY, onBack, onNext }: StandaloneWorldProps) {
  const [selected, setSelected] = useState<ExpertiseItem>(EXPERTISE_PILLARS[0]);
  const [activeNode, setActiveNode] = useState(PIPELINE_NODES[0]);
  const [dailyInquiries, setDailyInquiries] = useState(35);
  const [teamSize, setTeamSize] = useState(4);

  const parallaxShift = Math.min(55, scrollY * 0.12);
  const matrixShift = Math.max(-35, Math.min(35, (scrollY - 520) * 0.08));

  const monthlyHoursSaved = Math.round(dailyInquiries * 0.18 * 26 + teamSize * 12);
  const responseSpeed = "1.8 sec";

  return (
    <div className="relative min-h-screen bg-[#071426] bg-blueprint-grid text-sky-50 selection:bg-sky-400 selection:text-[#071426] overflow-hidden">
      {/* Animated Blueprint Scanner Sweep */}
      <motion.div
        animate={{ y: ["-10%", "110%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none fixed inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/35 to-transparent z-10"
      />

      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20">
        {/* Blueprint Header */}
        <div
          style={{ transform: `translate3d(0, ${parallaxShift * 0.4}px, 0)` }}
          className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-sky-400/20"
        >
          <div>
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-block px-3 py-1 rounded-md bg-sky-400/10 border border-sky-400/30 font-mono-code text-[11px] uppercase tracking-widest text-sky-300"
            >
              Website 02 • Cobalt Blueprint Engineering
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-4 font-display text-4xl sm:text-6xl font-bold tracking-tight text-white"
            >
              Systems Built to Scale.
            </motion.h1>
            <p className="mt-3 text-base text-sky-200/75 max-w-2xl">
              Select any capability below to inspect how OTTO LBS architects and ships each system.
            </p>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-950/80 border border-sky-400/25 font-mono-code text-xs text-sky-300">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
            <span>5 ACTIVE CAPABILITIES // READY</span>
          </div>
        </div>

        {/* Interactive Split Spec Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            {EXPERTISE_PILLARS.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName];
              const isSelected = selected.id === item.id;
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ x: 4 }}
                  type="button"
                  onClick={() => setSelected(item)}
                  className={`w-full text-left p-5 rounded-2xl border transition-colors flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-sky-950/90 border-sky-400 shadow-lg shadow-sky-500/10"
                      : "bg-[#0B1C36]/75 border-sky-400/15 hover:border-sky-400/45"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl transition-colors ${
                        isSelected
                          ? "bg-sky-400 text-[#071426]"
                          : "bg-sky-400/10 text-sky-300"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono-code text-[11px] text-sky-400">{item.code}</div>
                      <div className="font-display text-lg sm:text-xl font-bold text-white">
                        {item.title}
                      </div>
                      <div className="text-xs text-sky-200/70">{item.subtitle}</div>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isSelected ? "text-sky-300 translate-x-1" : "text-sky-400/40"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Right Technical Blueprint Card with Smooth Transition */}
          <div
            style={{ transform: `translate3d(0, ${-parallaxShift * 0.25}px, 0)` }}
            className="lg:col-span-5 rounded-3xl bg-[#0B1E3B] border border-sky-400/30 p-7 shadow-2xl min-h-[340px]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center justify-between font-mono-code text-xs text-sky-300 mb-4">
                  <span>{selected.code} SPECIFICATION</span>
                  <span className="px-2.5 py-1 rounded bg-sky-400/15">{selected.metrics}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {selected.title}
                </h2>
                <p className="mt-1 text-sm text-sky-300 font-medium">{selected.subtitle}</p>
                <p className="mt-4 text-sm sm:text-base text-sky-100/80 leading-relaxed">
                  {selected.description}
                </p>

                <div className="mt-6 pt-5 border-t border-sky-400/20">
                  <div className="font-mono-code text-[11px] uppercase tracking-wider text-sky-300/70 mb-3">
                    Core Technologies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg text-xs font-mono-code bg-sky-400/10 border border-sky-400/25 text-sky-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Section 2: Interactive Automation Pipeline + Live ROI Calculator */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mt-20 pt-14 border-t border-sky-400/20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Interactive Pipeline Nodes with Animated Flow Beam */}
          <div className="lg:col-span-7 rounded-3xl bg-[#0B1C36]/85 border border-sky-400/25 p-6 sm:p-8">
            <div className="font-mono-code text-xs uppercase tracking-widest text-sky-400 mb-2">
              LIVE ARCHITECTURE // CLICK A NODE
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
              How Our Automation Pipeline Flows
            </h2>

            {/* Animated Signal Line */}
            <div className="relative mb-3 h-1 w-full rounded-full bg-sky-900/80 overflow-hidden">
              <motion.div
                animate={{ x: ["-30%", "130%"] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-sky-400 to-transparent"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {PIPELINE_NODES.map((node) => {
                const isActive = activeNode.id === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveNode(node)}
                    className={`text-left p-3.5 rounded-2xl border transition-all ${
                      isActive
                        ? "bg-sky-400 text-[#071426] border-sky-300 shadow-lg scale-[1.02]"
                        : "bg-[#071426]/80 text-sky-100 border-sky-400/20 hover:border-sky-400/60"
                    }`}
                  >
                    <div className="font-mono-code text-[10px] opacity-75">NODE {node.step}</div>
                    <div className="font-display font-bold text-sm mt-1">{node.title}</div>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="p-4 rounded-2xl bg-[#071426] border border-sky-400/20 flex items-start gap-3"
              >
                <span className="px-2.5 py-1 rounded-md bg-sky-400/15 font-mono-code text-xs text-sky-300 shrink-0">
                  {activeNode.step}
                </span>
                <p className="text-sm text-sky-100/85 leading-relaxed">{activeNode.detail}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive ROI Simulator */}
          <div className="lg:col-span-5 rounded-3xl bg-[#0B1E3B] border border-sky-400/30 p-6 sm:p-8">
            <div className="flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-sky-300 mb-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>AUTOMATION ROI SIMULATOR</span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-5">
              Estimate Your Monthly Savings
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs text-sky-200 mb-1.5">
                  <span>Daily Customer Inquiries</span>
                  <span className="font-mono-code font-bold text-sky-300">{dailyInquiries}/day</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={120}
                  value={dailyInquiries}
                  onChange={(e) => setDailyInquiries(Number(e.target.value))}
                  className="w-full accent-sky-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-sky-200 mb-1.5">
                  <span>Operations Team Size</span>
                  <span className="font-mono-code font-bold text-sky-300">{teamSize} people</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full accent-sky-400"
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-[#071426] border border-sky-400/20">
                <div className="flex items-center gap-1.5 text-[11px] text-sky-300/75">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Time Reclaimed</span>
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-sky-300">
                  {monthlyHoursSaved} hrs
                </div>
                <div className="text-[10px] text-sky-200/60">per month</div>
              </div>
              <div className="p-4 rounded-2xl bg-[#071426] border border-sky-400/20">
                <div className="text-[11px] text-sky-300/75">Lead Reply Speed</div>
                <div className="mt-1 font-display text-2xl font-bold text-emerald-300">
                  {responseSpeed}
                </div>
                <div className="text-[10px] text-sky-200/60">24/7 automated</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 3: Engineering Benchmarks & Deliverables */}
        <div
          style={{ transform: `translate3d(0, ${matrixShift}px, 0)` }}
          className="mt-20 pt-14 border-t border-sky-400/20"
        >
          <div className="mb-8">
            <div className="font-mono-code text-xs uppercase tracking-widest text-sky-400">
              SYSTEM ARCHITECTURE // STANDARDS
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
              What Every Deployment Includes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                code: "STD-01",
                title: "Sub-Second Speed & SEO",
                desc: "Clean TypeScript architecture, optimized assets, and Core Web Vitals tuning right out of the box.",
              },
              {
                code: "STD-02",
                title: "Automated Lead Pipelines",
                desc: "Every form, button, and WhatsApp touchpoint connects straight to your CRM or notification workflow.",
              },
              {
                code: "STD-03",
                title: "Maintainable & Scalable",
                desc: "Modular codebases with clear documentation so new features and automations plug in effortlessly.",
              },
            ].map((std, idx) => (
              <motion.div
                key={std.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-[#0B1C36]/80 border border-sky-400/20"
              >
                <div className="font-mono-code text-xs text-sky-400">{std.code}</div>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{std.title}</h3>
                <p className="mt-2 text-sm text-sky-100/75 leading-relaxed">{std.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer Actions inside Blueprint Website */}
        <div className="mt-16 pt-8 border-t border-sky-400/20 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-sky-400/30 hover:border-sky-300 text-xs font-semibold text-sky-100"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Website</span>
          </button>

          {onNext && (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sky-400 text-[#071426] text-xs font-bold hover:bg-sky-300 transition-colors"
            >
              <span>Explore Our Works Website</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
