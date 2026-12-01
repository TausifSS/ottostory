"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Share2 } from "lucide-react";
import { STORY_CARDS, WebsiteId } from "@/data/storyData";
import { MagneticCursor } from "./MagneticCursor";
import { AboutWorld } from "./worlds/AboutWorld";
import { ExpertiseWorld } from "./worlds/ExpertiseWorld";
import { WorksWorld } from "./worlds/WorksWorld";
import { ConnectWorld } from "./worlds/ConnectWorld";
import { useRouter } from "next/navigation";

interface StandalonePageShellProps {
  pageId: WebsiteId;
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

const NEXT_ROUTE: Record<WebsiteId, { id: WebsiteId; href: string; label: string }> = {
  about: { id: "expertise", href: "/expertise", label: "Expertise" },
  expertise: { id: "works", href: "/works", label: "Our Works" },
  works: { id: "contact", href: "/connect", label: "Connect" },
  contact: { id: "about", href: "/about", label: "About" },
};

export function StandalonePageShell({ pageId }: StandalonePageShellProps) {
  const router = useRouter();
  const [scrollY, setScrollY] = useState(0);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const top = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrollY(top);
        setProgress(max > 0 ? top / max : 0);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const currentMeta = STORY_CARDS.find((c) => c.id === pageId) ?? STORY_CARDS[0];
  const next = NEXT_ROUTE[pageId];

  const handleCopy = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen">
      <MagneticCursor hideDuringChoreography={false} activeWebsite={pageId} />

      {/* Top Sticky Shareable Page Bar */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-colors ${THEME_BAR_STYLES[pageId]}`}
      >
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-current/10">
          <div
            className={`h-full transition-[width] duration-75 ${PROGRESS_BAR_COLORS[pageId]}`}
            style={{ width: `${Math.min(100, Math.max(0, progress * 100))}%` }}
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full border border-current/25 hover:border-current text-xs font-semibold transition-all shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
            <span className="hidden sm:inline">to Main</span>
          </Link>

          <div className="text-center min-w-0">
            <div className="font-mono-code text-[10px] uppercase tracking-widest opacity-65 truncate">
              {currentMeta.themeLabel}
            </div>
            <div className="font-display font-bold text-sm sm:text-base truncate">
              OTTO LBS — {currentMeta.title}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-current/25 hover:border-current text-xs font-semibold transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? "Copied!" : "Share Page"}</span>
            </button>

            <Link
              href={next.href}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full bg-current/10 hover:bg-current/20 text-xs font-semibold transition-all"
            >
              <span className="hidden sm:inline">Next:</span>
              <span>{next.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {pageId === "about" && (
        <AboutWorld
          scrollY={scrollY}
          onBack={() => router.push("/")}
          onNext={() => router.push("/expertise")}
        />
      )}
      {pageId === "expertise" && (
        <ExpertiseWorld
          scrollY={scrollY}
          onBack={() => router.push("/")}
          onNext={() => router.push("/works")}
        />
      )}
      {pageId === "works" && (
        <WorksWorld
          scrollY={scrollY}
          onBack={() => router.push("/")}
          onNext={() => router.push("/connect")}
        />
      )}
      {pageId === "contact" && (
        <ConnectWorld scrollY={scrollY} onBack={() => router.push("/")} />
      )}
    </div>
  );
}
