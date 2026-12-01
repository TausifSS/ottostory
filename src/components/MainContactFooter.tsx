"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { BRAND, STORY_CARDS, WebsiteId } from "@/data/storyData";
import { OttoLogo } from "./OttoLogo";

interface MainContactFooterProps {
  onOpenWebsite: (id: WebsiteId) => void;
}

const INQUIRY_SCOPES = [
  "Interactive Website",
  "WhatsApp Automation",
  "AI Agents",
  "Business Software",
  "Growth Solutions",
];

const ROUTE_MAP: Record<WebsiteId, string> = {
  about: "/about",
  expertise: "/expertise",
  works: "/works",
  contact: "/connect",
};

export function MainContactFooter({ onOpenWebsite }: MainContactFooterProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [scope, setScope] = useState(INQUIRY_SCOPES[0]);
  const [notes, setNotes] = useState("");
  const [dispatched, setDispatched] = useState<"whatsapp" | "email" | null>(null);

  const handleCopy = (label: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopied(label);
    setTimeout(() => setCopied(null), 1600);
  };

  const buildBriefText = () => {
    const sender = name.trim() || "a visitor";
    const org = business.trim() ? ` (${business.trim()})` : "";
    const detail = notes.trim() ? `\nDetails: ${notes.trim()}` : "";
    return `Hi OTTO LBS! I'm ${sender}${org}.\nInterested in: ${scope}.${detail}`;
  };

  const handleDispatch = (channel: "whatsapp" | "email") => {
    const text = buildBriefText();
    setDispatched(channel);
    setTimeout(() => setDispatched(null), 3000);

    if (channel === "whatsapp") {
      window.open(`https://wa.me/919561762651?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    } else {
      const subject = encodeURIComponent(`OTTO LBS Project Inquiry — ${scope}`);
      window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
    }
  };

  return (
    <>
      {/* Main Website Contact Section (Pure Black & White) */}
      <section
        id="main-contact"
        className="bg-white py-24 sm:py-32 px-5 sm:px-8 border-b border-neutral-200"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Headline + Direct Copy Channels */}
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="space-y-4">
              <div className="text-xs font-mono-code uppercase tracking-widest text-neutral-500">
                05 // CONTACT OTTO LBS
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#0A0A0A] leading-[1.03]">
                Have an Idea?
                <span className="block text-neutral-400">Let&apos;s Engineer It.</span>
              </h2>
              <p className="text-base text-neutral-600 max-w-md leading-relaxed">
                Send a quick project brief right here or connect directly via WhatsApp, Email, or
                Instagram.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-neutral-200 bg-[#FAFAFA] hover:border-[#0A0A0A] transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#0A0A0A] shrink-0" />
                  <span className="text-sm font-semibold text-[#0A0A0A] truncate">{BRAND.email}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", BRAND.email)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-neutral-200 hover:border-[#0A0A0A] text-xs font-medium cursor-pointer shrink-0"
                >
                  {copied === "email" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === "email" ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Phone Card */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-neutral-200 bg-[#FAFAFA] hover:border-[#0A0A0A] transition-colors">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#0A0A0A] shrink-0" />
                  <span className="text-sm font-semibold text-[#0A0A0A]">{BRAND.phone}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", BRAND.phone)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-neutral-200 hover:border-[#0A0A0A] text-xs font-medium cursor-pointer shrink-0"
                >
                  {copied === "phone" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === "phone" ? "Copied" : "Copy"}</span>
                </button>
              </div>

              {/* Instagram Card */}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-neutral-200 bg-[#FAFAFA] hover:border-[#0A0A0A] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-[#0A0A0A]" />
                  <span className="text-sm font-semibold text-[#0A0A0A]">{BRAND.instagram}</span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A0A0A]">
                  <span>Follow</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right: Quick Direct Inquiry Form */}
          <motion.div
            initial={{ y: 20 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-9"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-[11px] font-mono-code uppercase tracking-widest text-neutral-500">
                  DIRECT INQUIRY
                </div>
                <h3 className="font-display text-2xl font-bold text-[#0A0A0A] mt-1">
                  Start Your Project Brief
                </h3>
              </div>
              {dispatched && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-xs font-medium">
                  <Check className="w-3.5 h-3.5" />
                  <span>Opening {dispatched === "whatsapp" ? "WhatsApp" : "Email"}...</span>
                </span>
              )}
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tausif Shaikh"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 focus:border-[#0A0A0A] focus:outline-none text-sm text-[#0A0A0A]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                    Business / Brand
                  </label>
                  <input
                    type="text"
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="e.g. OTTO Studio"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 focus:border-[#0A0A0A] focus:outline-none text-sm text-[#0A0A0A]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-2">
                  What do you want to build?
                </label>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_SCOPES.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setScope(item)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        scope === item
                          ? "bg-[#0A0A0A] text-white"
                          : "bg-white border border-neutral-200 text-neutral-700 hover:border-[#0A0A0A]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                  Project Idea / Goal
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us what you want to automate or launch..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-neutral-200 focus:border-[#0A0A0A] focus:outline-none text-sm text-[#0A0A0A] resize-none"
                />
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleDispatch("whatsapp")}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDispatch("email")}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white border border-neutral-300 hover:border-[#0A0A0A] text-[#0A0A0A] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send via Email</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bold Black Footer */}
      <footer className="bg-[#0A0A0A] text-white py-14 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-5 space-y-3">
              <OttoLogo inverted />
              <p className="text-xs font-mono-code tracking-widest uppercase text-neutral-400">
                {BRAND.tagline}
              </p>
              <p className="text-sm text-neutral-400 max-w-sm">
                {BRAND.subTagline} — Web Development, WhatsApp Automation, AI Systems &amp; Custom
                Software.
              </p>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <div className="text-xs font-mono-code uppercase tracking-widest text-neutral-400">
                Shareable Pages
              </div>
              <div className="grid grid-cols-2 gap-2">
                {STORY_CARDS.map((c) => (
                  <Link
                    key={c.id}
                    href={ROUTE_MAP[c.id]}
                    className="text-left text-sm text-neutral-300 hover:text-white transition-colors"
                  >
                    {c.index}. {c.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <div className="text-xs font-mono-code uppercase tracking-widest text-neutral-400">
                Direct
              </div>
              <div className="text-sm text-neutral-300">{BRAND.email}</div>
              <div className="text-sm text-neutral-300">{BRAND.phone}</div>
              <div className="text-sm text-neutral-400">{BRAND.instagram}</div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
            <span>© {new Date().getFullYear()} OTTO LBS. All rights reserved.</span>
            <span>Crafted for interactive storytelling.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
