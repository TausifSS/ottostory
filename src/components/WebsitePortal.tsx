"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Check,
  CornerDownLeft,
  ExternalLink,
  Share2,
} from "lucide-react";
import { BASE_PATH, STORY_CARDS, WebsiteId } from "@/data/storyData";
import { AboutWorld } from "./worlds/AboutWorld";
import { ExpertiseWorld } from "./worlds/ExpertiseWorld";
import { WorksWorld } from "./worlds/WorksWorld";
import { ConnectWorld } from "./worlds/ConnectWorld";

export interface PortalOriginRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface WebsitePortalProps {
  activeWebsite: WebsiteId | null;
  originRect: PortalOriginRect | null;
  guidedMode: boolean;
  onClose: () => void;
  onGuidedReachEnd: () => void;
  onSwitchWebsite: (id: WebsiteId) => void;
}

const THEME_BAR_STYLES: Record<WebsiteId, string> = {
  about: "bg-[#F5F1E8]/95 text-[#1C1917] border-[#1C1917]/15",
  expertise: "bg-[#071426]/95 text-sky-50 border-sky-400/20",
  works: "bg-[#111113]/95 text-zinc-100 border-white/15",
  contact: "bg-[#ECFDF5]/95 text-[#064E3B] border-emerald-900/15",
};

const PROGRESS_BAR_COLORS: Record<WebsiteId, string> = {
  about: "bg-[#B45309]",
  expertise: "bg-sky-400",
  works: "bg-amber-400",
  contact: "bg-emerald-700",
};

const NEXT_MAP: Record<WebsiteId, WebsiteId> = {
  about: "expertise",
  expertise: "works",
  works: "contact",
  contact: "about",
};

const ROUTE_MAP: Record<WebsiteId, string> = {
  about: "/about",
  expertise: "/expertise",
  works: "/works",
  contact: "/connect",
};

export function WebsitePortal({
  activeWebsite,
  guidedMode,
  onClose,
  onGuidedReachEnd,
  onSwitchWebsite,
}: WebsitePortalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [innerScrollY, setInnerScrollY] = useState(0);
  const [innerProgress, setInnerProgress] = useState(0);
  const [returningToast, setReturningToast] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const hasTriggeredEndRef = useRef(false);
  const openedAtRef = useRef(0);

  // Lock background main-page scroll while a full-screen website is open
  useEffect(() => {
    if (!activeWebsite) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    setInnerScrollY(0);
    setInnerProgress(0);
    setReturningToast(false);
    setCopiedShare(false);
    hasTriggeredEndRef.current = false;
    openedAtRef.current = Date.now();

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeWebsite, onClose]);

  const handleInnerScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const top = el.scrollTop;
    const max = el.scrollHeight - el.clientHeight;
    const prog = max > 0 ? top / max : 0;
    setInnerScrollY(top);
    setInnerProgress(prog);

    if (
      guidedMode &&
      !hasTriggeredEndRef.current &&
      Date.now() - openedAtRef.current > 700 &&
      top > 60 &&
      max > 40 &&
      top + el.clientHeight >= el.scrollHeight - 10
    ) {
      hasTriggeredEndRef.current = true;
      setReturningToast(true);
      setTimeout(() => {
        onGuidedReachEnd();
      }, 360);
    }
  };

  const handleCopyShareLink = () => {
    if (!activeWebsite || typeof window === "undefined") return;
    const url = `${window.location.origin}${BASE_PATH}${ROUTE_MAP[activeWebsite]}/`;
    navigator.clipboard?.writeText(url);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 1800);
  };

  const currentMeta = activeWebsite
    ? STORY_CARDS.find((c) => c.id === activeWebsite)
    : null;
  const nextId = activeWebsite ? NEXT_MAP[activeWebsite] : "expertise";
  const nextMeta = STORY_CARDS.find((c) => c.id === nextId);

  return (
    <AnimatePresence>
      {activeWebsite && currentMeta && (
        <motion.div
          key="website-portal-overlay"
          ref={scrollContainerRef}
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          onScroll={handleInnerScroll}
          initial={{ opacity: 0.92, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 16 }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 h-dvh w-screen overflow-y-auto overflow-x-hidden overscroll-contain bg-white"
        >
          {/* Top Sticky Bar inside the Opened Website with Back + Share Link + Next */}
          <div
            className={`sticky top-0 z-30 backdrop-blur-xl border-b transition-colors ${THEME_BAR_STYLES[activeWebsite]}`}
          >
            {/* Inner Scroll Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-current/10">
              <div
                className={`h-full transition-[width] duration-75 ${PROGRESS_BAR_COLORS[activeWebsite]}`}
                style={{ width: `${Math.min(100, Math.max(0, innerProgress * 100))}%` }}
              />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full border border-current/25 hover:border-current text-xs font-semibold transition-all shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
                <span className="hidden sm:inline">to Main</span>
              </button>

              <div className="text-center min-w-0">
                <div className="font-mono-code text-[10px] uppercase tracking-widest opacity-65 truncate">
                  {guidedMode ? "Guided Scroll • Scroll to end to continue" : currentMeta.themeLabel}
                </div>
                <div className="font-display font-bold text-sm sm:text-base truncate">
                  OTTO LBS — {currentMeta.title}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  title="Copy shareable URL for this page"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-current/20 hover:border-current text-xs font-semibold transition-all"
                >
                  {copiedShare ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
                  <span className="hidden md:inline">
                    {copiedShare ? "Link Copied" : "Share"}
                  </span>
                </button>

                <Link
                  href={ROUTE_MAP[activeWebsite]}
                  title="Open standalone page URL"
                  className="hidden sm:inline-flex items-center gap-1 px-3 py-2 rounded-full border border-current/20 hover:border-current text-xs font-semibold transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => onSwitchWebsite(nextId)}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-current/10 hover:bg-current/20 text-xs font-semibold transition-all"
                >
                  <span className="hidden sm:inline">Next:</span>
                  <span>{nextMeta?.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Standalone Website Body */}
          {activeWebsite === "about" && (
            <AboutWorld
              scrollY={innerScrollY}
              onBack={onClose}
              onNext={() => onSwitchWebsite("expertise")}
            />
          )}
          {activeWebsite === "expertise" && (
            <ExpertiseWorld
              scrollY={innerScrollY}
              onBack={onClose}
              onNext={() => onSwitchWebsite("works")}
            />
          )}
          {activeWebsite === "works" && (
            <WorksWorld
              scrollY={innerScrollY}
              onBack={onClose}
              onNext={() => onSwitchWebsite("contact")}
            />
          )}
          {activeWebsite === "contact" && (
            <ConnectWorld scrollY={innerScrollY} onBack={onClose} />
          )}

          {/* Bottom Guided Mode Scroll Strip */}
          {guidedMode && (
            <div className="bg-[#0A0A0A] text-white py-5 px-4 text-center border-t border-white/15">
              <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-widest">
                {returningToast ? (
                  <>
                    <CornerDownLeft className="w-3.5 h-3.5 text-emerald-400" />
                    <span>End Reached — Returning to Main Story...</span>
                  </>
                ) : (
                  <>
                    <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                    <span>End of {currentMeta.title} — Returning to Main Page</span>
                  </>
                )}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
