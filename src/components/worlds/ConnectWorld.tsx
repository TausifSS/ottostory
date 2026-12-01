"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Copy, Instagram, Mail, MessageCircle, Phone, Rocket } from "lucide-react";
import { BRAND } from "@/data/storyData";

interface StandaloneWorldProps {
  scrollY: number;
  onBack: () => void;
}

const PROJECT_TYPES = [
  "Interactive Website",
  "WhatsApp Automation",
  "AI Agent System",
  "Business Software",
  "Growth Solutions",
];

export function ConnectWorld({ scrollY, onBack }: StandaloneWorldProps) {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const shift = Math.min(50, scrollY * 0.14);
  const modelsShift = Math.max(-35, Math.min(35, (scrollY - 350) * 0.08));

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const whatsappText = encodeURIComponent(
    `Hi OTTO LBS! I explored your website and want to build: ${selectedType}.`
  );

  return (
    <div className="min-h-screen bg-[#ECFDF5] text-[#064E3B] selection:bg-[#059669] selection:text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Direct Channels */}
          <div
            style={{ transform: `translate3d(0, ${shift * 0.35}px, 0)` }}
            className="lg:col-span-6 space-y-6"
          >
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/10 border border-emerald-900/20 font-mono-code text-[11px] uppercase tracking-widest text-emerald-800"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Website 04 • Forest &amp; Mint Launchpad</span>
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.04]"
            >
              Let&apos;s Build Your System.
            </motion.h1>

            <p className="text-base text-emerald-900/75 max-w-lg">
              Reach out directly to <strong>{BRAND.name}</strong> or customize your project scope on
              the right to start on WhatsApp or Email.
            </p>

            <div className="space-y-3">
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-emerald-900/15"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span className="text-sm font-medium truncate">{BRAND.email}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", BRAND.email)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-50 text-xs font-semibold flex items-center gap-1"
                >
                  {copiedField === "email" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedField === "email" ? "Copied" : "Copy"}</span>
                </button>
              </motion.div>

              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-emerald-900/15"
              >
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span className="text-sm font-medium">{BRAND.phone}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", BRAND.phone)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-50 text-xs font-semibold flex items-center gap-1"
                >
                  {copiedField === "phone" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedField === "phone" ? "Copied" : "Copy"}</span>
                </button>
              </motion.div>

              <motion.a
                whileHover={{ x: 4 }}
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white border border-emerald-900/15 hover:border-emerald-700 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-emerald-700" />
                  <span className="text-sm font-medium">{BRAND.instagram}</span>
                </div>
                <span className="text-xs font-semibold">Open →</span>
              </motion.a>
            </div>
          </div>

          {/* Right: Interactive Launchpad Card with LayoutId Pill Spring */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            style={{ transform: `translate3d(0, ${-shift * 0.25}px, 0)` }}
            className="lg:col-span-6 rounded-3xl bg-white border border-emerald-900/15 p-7 sm:p-9 shadow-2xl shadow-emerald-950/10"
          >
            <div className="font-mono-code text-xs uppercase tracking-wider text-emerald-700 mb-3">
              PROJECT BRIEF GENERATOR
            </div>
            <h2 className="font-display text-2xl font-bold mb-4">
              Select what we&apos;re building together:
            </h2>

            <div className="flex flex-wrap gap-2 mb-6">
              {PROJECT_TYPES.map((type) => {
                const isSelected = selectedType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedType(type)}
                    className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                      isSelected ? "text-white" : "bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="connect-scope-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#064E3B]"
                      />
                    )}
                    <span className="relative z-10">{type}</span>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={selectedType}
              initial={{ opacity: 0.6, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-900/10 font-mono-code text-xs text-emerald-900 mb-6"
            >
              &quot;Hi OTTO LBS! I explored your website and want to build:{" "}
              <strong>{selectedType}</strong>.&quot;
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`https://wa.me/919561762651?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#064E3B] text-white text-xs font-semibold hover:bg-emerald-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Start on WhatsApp</span>
              </a>
              <a
                href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                  `Project Inquiry: ${selectedType}`
                )}`}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full border border-emerald-900/25 hover:border-emerald-900 text-xs font-semibold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Section 2: Engagement Models */}
        <div
          style={{ transform: `translate3d(0, ${modelsShift}px, 0)` }}
          className="mt-20 pt-14 border-t border-emerald-900/15"
        >
          <div className="mb-8">
            <div className="font-mono-code text-xs uppercase tracking-widest text-emerald-700">
              ENGAGEMENT MODELS
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold">
              Ways to Partner with OTTO LBS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                tag: "SPRINT",
                title: "Website Launch",
                desc: "Interactive brand or product site built with smooth scroll choreography and modern performance.",
              },
              {
                tag: "AUTOMATE",
                title: "AI & WhatsApp Stack",
                desc: "End-to-end automated lead capture, qualification, and CRM workflows running 24/7.",
              },
              {
                tag: "PARTNER",
                title: "Full Business Suite",
                desc: "Custom internal dashboards, billing, websites, and ongoing growth iteration in one place.",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.tag}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-white border border-emerald-900/15 shadow-sm"
              >
                <span className="font-mono-code text-[11px] font-bold text-emerald-700">
                  {item.tag}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-emerald-900/75 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-emerald-900/15">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-emerald-900/25 hover:border-emerald-900 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Main Website</span>
          </button>
        </div>
      </div>
    </div>
  );
}
