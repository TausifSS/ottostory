"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import { WebsiteId } from "@/data/storyData";

interface MagneticCursorProps {
  hideDuringChoreography: boolean;
  activeWebsite: WebsiteId | null;
}

export function MagneticCursor({
  hideDuringChoreography,
  activeWebsite,
}: MagneticCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [cursorMode, setCursorMode] = useState<"default" | "open" | "pointer">("default");
  const [label, setLabel] = useState("OPEN WORLD ↗");

  const smoothX = useSpring(-100, { stiffness: 480, damping: 34, mass: 0.35 });
  const smoothY = useSpring(-100, { stiffness: 480, damping: 34, mass: 0.35 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    setEnabled(isFinePointer);
  }, []);

  // Keep native OS cursor hidden across the whole page on fine-pointer desktops
  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("custom-cursor-active");
    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      smoothX.set(e.clientX);
      smoothY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const openCard = target?.closest("[data-cursor='open']") as HTMLElement | null;
      const interactive = target?.closest("button, a, input, textarea, select");

      if (openCard) {
        setCursorMode("open");
        setLabel(openCard.dataset.cursorLabel || "OPEN WORLD ↗");
      } else if (interactive) {
        setCursorMode("pointer");
      } else {
        setCursorMode("default");
      }
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, smoothX, smoothY]);

  if (!enabled || hideDuringChoreography || !visible) return null;

  const isDarkSurface = activeWebsite === "expertise" || activeWebsite === "works";

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2"
    >
      {cursorMode === "open" ? (
        <motion.div
          initial={{ scale: 0.75, opacity: 0 }}
          animate={{ scale: isPressed ? 0.9 : 1, opacity: 1 }}
          className="px-3.5 py-1.5 rounded-full bg-[#0A0A0A] text-white text-[10px] font-mono-code font-semibold tracking-wider shadow-2xl border border-white/25 whitespace-nowrap"
        >
          {label}
        </motion.div>
      ) : (
        <div
          className={`rounded-full border transition-all duration-150 flex items-center justify-center ${
            isDarkSurface
              ? "border-white/85 bg-white/10"
              : "border-[#0A0A0A]/80 bg-black/5"
          } ${
            cursorMode === "pointer"
              ? "w-10 h-10 scale-110"
              : "w-6 h-6"
          } ${isPressed ? "scale-75" : ""}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isDarkSurface ? "bg-white" : "bg-[#0A0A0A]"
            }`}
          />
        </div>
      )}
    </motion.div>
  );
}
