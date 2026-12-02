"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  MousePointerClick,
  PauseCircle,
  PlayCircle,
  RotateCcw,
} from "lucide-react";
import { STORY_CARDS, StoryCardMeta, WebsiteId } from "@/data/storyData";
import { ChoreographedCursor } from "./ChoreographedCursor";
import { PortalOriginRect } from "./WebsitePortal";
import { TiltWrapper } from "./TiltWrapper";

interface CardsShowcaseSectionProps {
  onOpenWebsite: (id: WebsiteId, rect?: PortalOriginRect, isGuidedTrigger?: boolean) => void;
  visitedIds: WebsiteId[];
  isPortalOpen: boolean;
  guidedMode: boolean;
  guidedStep: number;
  lastReturnScrollY: number;
  cooldownUntil: number;
  onToggleGuidedMode: (next: boolean) => void;
  onRestartGuided: () => void;
  onAutoCursorActiveChange?: (active: boolean) => void;
}

export function CardsShowcaseSection({
  onOpenWebsite,
  visitedIds,
  isPortalOpen,
  guidedMode,
  guidedStep,
  lastReturnScrollY,
  cooldownUntil,
  onToggleGuidedMode,
  onRestartGuided,
  onAutoCursorActiveChange,
}: CardsShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Record<WebsiteId, HTMLDivElement | null>>({
    about: null,
    expertise: null,
    works: null,
    contact: null,
  });

  const [sectionParallax, setSectionParallax] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [pressedCard, setPressedCard] = useState<WebsiteId | null>(null);
  const isAnimatingRef = useRef(false);
  const liveTrackRafRef = useRef<number>(0);

  const [cursor, setCursor] = useState<{
    x: number;
    y: number;
    visible: boolean;
    clicking: boolean;
    label: string;
  }>({
    x: 0,
    y: 0,
    visible: false,
    clicking: false,
    label: "",
  });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(liveTrackRafRef.current);
    };
  }, []);

  // Helper to get exact visual center of a card clamped inside current viewport
  const getLiveCardCenter = (el: HTMLDivElement) => {
    const rect = el.getBoundingClientRect();
    const x = Math.max(24, Math.min(window.innerWidth - 90, rect.left + rect.width * 0.5));
    const y = Math.max(76, Math.min(window.innerHeight - 40, rect.top + rect.height * 0.48));
    return { x, y, rect };
  };

  // Live-tracking cursor sequence: always locks onto card's real-time position even during mobile scroll inertia!
  const runCursorClickAndOpen = useCallback(
    (card: StoryCardMeta, isGuidedTrigger: boolean) => {
      if (isAnimatingRef.current) return;
      const el = cardRefs.current[card.id];
      if (!el) {
        onOpenWebsite(card.id, undefined, isGuidedTrigger);
        return;
      }

      isAnimatingRef.current = true;
      onAutoCursorActiveChange?.(true);

      const initial = getLiveCardCenter(el);
      const mobile = window.innerWidth < 768;
      const offsetX = mobile ? -55 : -105;
      const offsetY = mobile ? 45 : 75;

      // 1. Place cursor near card
      setCursor({
        x: Math.max(16, initial.x + offsetX),
        y: Math.min(window.innerHeight - 36, initial.y + offsetY),
        visible: true,
        clicking: false,
        label: `Opening ${card.title}...`,
      });

      // 2. Continuously track the card's live viewport position so cursor NEVER drifts below the card!
      const startTime = performance.now();
      let clicked = false;

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const live = getLiveCardCenter(el);

        if (elapsed < 260) {
          if (elapsed > 35) {
            setCursor({
              x: live.x,
              y: live.y,
              visible: true,
              clicking: false,
              label: `Click → ${card.title}`,
            });
          }
          liveTrackRafRef.current = requestAnimationFrame(tick);
        } else if (elapsed < 510) {
          if (!clicked) {
            clicked = true;
            setPressedCard(card.id);
          }
          setCursor({
            x: live.x,
            y: live.y,
            visible: true,
            clicking: true,
            label: `Click → ${card.title}`,
          });
          liveTrackRafRef.current = requestAnimationFrame(tick);
        } else {
          setPressedCard(null);
          setCursor((prev) => ({
            ...prev,
            visible: false,
            clicking: false,
          }));
          isAnimatingRef.current = false;
          onAutoCursorActiveChange?.(false);
          onOpenWebsite(
            card.id,
            {
              top: live.rect.top,
              left: live.rect.left,
              width: live.rect.width,
              height: live.rect.height,
            },
            isGuidedTrigger
          );
        }
      };

      liveTrackRafRef.current = requestAnimationFrame(tick);
    },
    [onAutoCursorActiveChange, onOpenWebsite]
  );

  // Real-time GPU scroll parallax + 4-step Guided Scroll Sequence (mobile & desktop tuned)
  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const sec = sectionRef.current;
        if (!sec) return;
        const rect = sec.getBoundingClientRect();
        const vh = window.innerHeight;

        const centerDist = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        setSectionParallax(centerDist);

        if (
          !guidedMode ||
          isPortalOpen ||
          isAnimatingRef.current ||
          guidedStep >= STORY_CARDS.length
        ) {
          return;
        }
        if (Date.now() < cooldownUntil) return;

        const nextCard = STORY_CARDS[guidedStep];
        const cardEl = cardRefs.current[nextCard.id];
        if (!cardEl) return;

        const cardRect = cardEl.getBoundingClientRect();

        // Step 0 triggers right as Card 1 enters comfortable viewing zone on mobile & desktop
        const shouldTriggerStep0 =
          guidedStep === 0 && cardRect.top <= vh * 0.65 && cardRect.bottom >= vh * 0.2;

        // Steps 1..3 trigger after user returns and scrolls down ~55px
        const scrolledDownAfterReturn = window.scrollY >= lastReturnScrollY + 55;
        const shouldTriggerNextStep =
          guidedStep > 0 && scrolledDownAfterReturn && rect.top <= vh * 0.7 && rect.bottom >= 140;

        if (shouldTriggerStep0 || shouldTriggerNextStep) {
          if (cardRect.top < 76 || cardRect.bottom > vh - 30) {
            cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
            // Wait until card settles inside viewport before starting cursor animation
            let attempts = 0;
            const waitUntilSettled = () => {
              attempts += 1;
              const r = cardEl.getBoundingClientRect();
              const inView = r.top >= 68 && r.bottom <= window.innerHeight - 20;
              if (inView || attempts >= 16) {
                runCursorClickAndOpen(nextCard, true);
              } else {
                setTimeout(waitUntilSettled, 45);
              }
            };
            setTimeout(waitUntilSettled, 120);
          } else {
            runCursorClickAndOpen(nextCard, true);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [
    cooldownUntil,
    guidedMode,
    guidedStep,
    isPortalOpen,
    lastReturnScrollY,
    runCursorClickAndOpen,
  ]);

  const nextGuidedCard = guidedStep < STORY_CARDS.length ? STORY_CARDS[guidedStep] : null;

  return (
    <section
      ref={sectionRef}
      id="cards-showcase"
      className="relative py-20 sm:py-32 px-4 sm:px-8 bg-[#FAFAFA] border-b border-neutral-200 overflow-hidden"
    >
      {/* Background Parallax Watermark */}
      <div
        style={{ transform: `translate3d(0, ${sectionParallax * (isMobile ? 25 : 65)}px, 0)` }}
        className="pointer-events-none absolute -right-10 top-12 font-display font-black text-[110px] sm:text-[210px] leading-none tracking-tighter text-neutral-900/[0.03] select-none"
      >
        WORLDS
      </div>

      <ChoreographedCursor
        x={cursor.x}
        y={cursor.y}
        visible={cursor.visible}
        isClicking={cursor.clicking}
        label={cursor.label}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header with Parallax + Guided Story Status */}
        <div
          style={{ transform: `translate3d(0, ${sectionParallax * (isMobile ? -8 : -26)}px, 0)` }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-code uppercase tracking-widest text-neutral-500 mb-3">
              <MousePointerClick className="w-3.5 h-3.5 text-[#0A0A0A]" />
              <span>04 Standalone Worlds</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0A0A0A]">
              Four Cards. Four Different Websites.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl">
              {guidedMode && nextGuidedCard
                ? `Guided Scroll Active — Keep scrolling to auto-open ${nextGuidedCard.index} ${nextGuidedCard.title}, explore to the bottom, and auto-return here. (Clicking any card manually switches to Free Explore.)`
                : "All chapters unlocked or Free Explore active — click any card to launch its standalone website, or restart the Guided Scroll Journey."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
            {/* Guided Step Progress Dots */}
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white border border-neutral-200 text-[11px] font-mono-code">
              {STORY_CARDS.map((c, idx) => {
                const done = visitedIds.includes(c.id) || idx < guidedStep;
                const isNext = guidedMode && idx === guidedStep;
                return (
                  <span
                    key={c.id}
                    className={`px-2 py-0.5 rounded-full transition-colors ${
                      isNext
                        ? "bg-[#0A0A0A] text-white font-semibold"
                        : done
                          ? "bg-neutral-200 text-[#0A0A0A]"
                          : "text-neutral-400"
                    }`}
                  >
                    {c.index}
                  </span>
                );
              })}
            </div>

            {guidedMode && guidedStep < STORY_CARDS.length ? (
              <button
                type="button"
                onClick={() => onToggleGuidedMode(false)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-300 bg-white hover:border-[#0A0A0A] text-xs font-semibold text-[#0A0A0A] transition-colors"
              >
                <PauseCircle className="w-3.5 h-3.5" />
                <span>Guided Scroll: ON</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onRestartGuided}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0A0A] text-white hover:bg-neutral-800 text-xs font-semibold transition-colors"
              >
                {guidedStep >= STORY_CARDS.length ? (
                  <RotateCcw className="w-3.5 h-3.5" />
                ) : (
                  <PlayCircle className="w-3.5 h-3.5" />
                )}
                <span>Restart Guided Scroll</span>
              </button>
            )}
          </div>
        </div>

        {/* 4 Staggered Parallax + 3D Tilt Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {STORY_CARDS.map((card, index) => {
            const isOdd = index % 2 === 1;
            const desktopAmplitude = isOdd ? 42 : -24;
            const mobileAmplitude = isOdd ? 10 : -8;
            const parallaxY = sectionParallax * (isMobile ? mobileAmplitude : desktopAmplitude);
            const isPressed = pressedCard === card.id;
            const isVisited = visitedIds.includes(card.id);
            const isUpNext = guidedMode && index === guidedStep;

            return (
              <motion.div
                key={card.id}
                initial={{ y: 24 }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
                <div style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}>
                  <TiltWrapper maxTilt={isMobile ? 0 : 4}>
                    <div
                      ref={(el) => {
                        cardRefs.current[card.id] = el;
                      }}
                      role="button"
                      tabIndex={0}
                      data-cursor="open"
                      data-cursor-label={`OPEN ${card.title.toUpperCase()} ↗`}
                      onClick={() => runCursorClickAndOpen(card, false)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          runCursorClickAndOpen(card, false);
                        }
                      }}
                      style={{
                        transform: `scale(${isPressed ? 0.96 : 1})`,
                      }}
                      className={`w-full group relative text-left rounded-3xl border bg-white p-6 sm:p-8 shadow-sm hover:shadow-2xl hover:border-[#0A0A0A] transition-[box-shadow,border-color,transform] duration-200 overflow-hidden ${
                        isUpNext
                          ? "border-[#0A0A0A] ring-2 ring-[#0A0A0A]/15 shadow-lg"
                          : "border-neutral-200"
                      }`}
                    >
                      {/* Top Card Header */}
                      <div className="flex items-center justify-between gap-3 mb-6">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono-code text-xs font-semibold px-2.5 py-1 rounded-full bg-neutral-100 text-[#0A0A0A]">
                            {card.index}
                          </span>
                          <span className="text-[11px] font-mono-code uppercase tracking-wider text-neutral-500">
                            {card.themeLabel}
                          </span>
                        </div>

                        {isUpNext ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[10px] font-mono-code font-semibold">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            <span>NEXT ON SCROLL</span>
                          </span>
                        ) : isVisited ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-900/10 text-[#0A0A0A] text-[10px] font-semibold">
                            <Check className="w-3 h-3" />
                            <span>Visited</span>
                          </span>
                        ) : (
                          <span className="w-8 h-8 rounded-full border border-neutral-200 group-hover:bg-[#0A0A0A] group-hover:border-[#0A0A0A] group-hover:text-white flex items-center justify-center transition-colors">
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        )}
                      </div>

                      {/* Mini Theme Preview Strip */}
                      <div
                        className="mb-6 rounded-2xl p-4 border border-black/10 transition-transform duration-300 group-hover:scale-[1.015]"
                        style={{
                          backgroundColor: card.previewColors.bg,
                          color: card.previewColors.text,
                        }}
                      >
                        <div className="flex items-center justify-between text-[10px] font-mono-code opacity-75 mb-2">
                          <span>STANDALONE SITE #{card.index}</span>
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: card.previewColors.accent }}
                          />
                        </div>
                        <div className="font-display font-bold text-lg">{card.subtitle}</div>
                      </div>

                      {/* Card Copy */}
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm text-neutral-600 leading-relaxed">
                        {card.previewSummary}
                      </p>

                      <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-[#0A0A0A]">
                        <span>{card.ctaLabel}</span>
                        <div className="flex items-center gap-3">
                          <Link
                            href={card.id === "contact" ? "/connect" : `/${card.id}`}
                            onClick={(e) => e.stopPropagation()}
                            className="font-mono-code text-[11px] px-2.5 py-1 rounded-full bg-neutral-100 hover:bg-[#0A0A0A] hover:text-white text-neutral-700 transition-colors"
                          >
                            /{card.id === "contact" ? "connect" : card.id} ↗
                          </Link>
                          <span className="font-mono-code text-neutral-400 group-hover:text-[#0A0A0A] transition-colors">
                            ENTER →
                          </span>
                        </div>
                      </div>
                    </div>
                  </TiltWrapper>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
