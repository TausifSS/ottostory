"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CardsShowcaseSection } from "@/components/CardsShowcaseSection";
import { PortalOriginRect, WebsitePortal } from "@/components/WebsitePortal";
import { MainContactFooter } from "@/components/MainContactFooter";
import { MagneticCursor } from "@/components/MagneticCursor";
import { STORY_CARDS, WebsiteId } from "@/data/storyData";

export default function HomePage() {
  const [activeWebsite, setActiveWebsite] = useState<WebsiteId | null>(null);
  const [originRect, setOriginRect] = useState<PortalOriginRect | null>(null);
  const [visitedIds, setVisitedIds] = useState<WebsiteId[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [autoCursorActive, setAutoCursorActive] = useState(false);

  // Guided 4-chapter scroll loop state
  const [guidedMode, setGuidedMode] = useState(true);
  const [guidedStep, setGuidedStep] = useState(0);
  const [lastReturnScrollY, setLastReturnScrollY] = useState(0);
  const [cooldownUntil, setCooldownUntil] = useState(0);

  const savedScrollYRef = useRef(0);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    lenis.on("scroll", () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        setScrollProgress(window.scrollY / maxScroll);
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while a full-screen standalone website portal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (activeWebsite) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [activeWebsite]);

  const handleScrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleOpenWebsite = useCallback(
    (id: WebsiteId, rect?: PortalOriginRect, isGuidedTrigger = false) => {
      // Save exact scroll spot before entering any website
      savedScrollYRef.current = window.scrollY;

      // User rule: manually clicking any website turns off guided scroll system
      if (!isGuidedTrigger) {
        setGuidedMode(false);
      }

      setOriginRect(rect ?? null);
      setActiveWebsite(id);
      setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    },
    []
  );

  // Restore exact scroll position when returning to the Main Website
  const restoreMainScrollPosition = useCallback(() => {
    const restoreY = savedScrollYRef.current;
    setLastReturnScrollY(restoreY);
    setCooldownUntil(Date.now() + 600);

    requestAnimationFrame(() => {
      window.scrollTo({ top: restoreY, behavior: "instant" as ScrollBehavior });
      if (lenisRef.current) {
        lenisRef.current.scrollTo(restoreY, { immediate: true });
      }
    });
  }, []);

  // Manual Back button click
  const handleManualClose = useCallback(() => {
    setActiveWebsite(null);
    restoreMainScrollPosition();
  }, [restoreMainScrollPosition]);

  // Guided scroll reached bottom of an opened website -> return to Main & advance to next chapter!
  const handleGuidedReachEnd = useCallback(() => {
    setActiveWebsite(null);
    setGuidedStep((prev) => Math.min(STORY_CARDS.length, prev + 1));
    restoreMainScrollPosition();
  }, [restoreMainScrollPosition]);

  const handleSwitchWebsite = useCallback((id: WebsiteId) => {
    setGuidedMode(false);
    setOriginRect(null);
    setActiveWebsite(id);
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleRestartGuided = useCallback(() => {
    setGuidedStep(0);
    setGuidedMode(true);
    setLastReturnScrollY(0);
    setCooldownUntil(0);
    handleScrollToSection("cards-showcase");
  }, [handleScrollToSection]);

  return (
    <main className="min-h-screen bg-white text-[#0A0A0A]">
      <MagneticCursor
        hideDuringChoreography={autoCursorActive}
        activeWebsite={activeWebsite}
      />

      <Navbar
        onScrollToSection={handleScrollToSection}
        scrollProgress={scrollProgress}
      />

      <HeroSection onExploreClick={() => handleScrollToSection("cards-showcase")} />

      <CardsShowcaseSection
        onOpenWebsite={handleOpenWebsite}
        visitedIds={visitedIds}
        isPortalOpen={activeWebsite !== null}
        guidedMode={guidedMode}
        guidedStep={guidedStep}
        lastReturnScrollY={lastReturnScrollY}
        cooldownUntil={cooldownUntil}
        onToggleGuidedMode={(next) => setGuidedMode(next)}
        onRestartGuided={handleRestartGuided}
        onAutoCursorActiveChange={setAutoCursorActive}
      />

      <MainContactFooter onOpenWebsite={(id) => handleOpenWebsite(id, undefined, false)} />

      <WebsitePortal
        activeWebsite={activeWebsite}
        originRect={originRect}
        guidedMode={guidedMode}
        onClose={handleManualClose}
        onGuidedReachEnd={handleGuidedReachEnd}
        onSwitchWebsite={handleSwitchWebsite}
      />
    </main>
  );
}
