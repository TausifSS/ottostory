"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";

interface ChoreographedCursorProps {
  x: number;
  y: number;
  visible: boolean;
  isClicking: boolean;
  label?: string;
}

export function ChoreographedCursor({
  x,
  y,
  visible,
  isClicking,
  label,
}: ChoreographedCursorProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{
            opacity: 1,
            x,
            y,
            scale: isClicking ? 0.82 : 1,
          }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{
            x: { type: "spring", stiffness: 360, damping: 28, mass: 0.45 },
            y: { type: "spring", stiffness: 360, damping: 28, mass: 0.45 },
            scale: { duration: 0.12 },
            opacity: { duration: 0.14 },
          }}
          className="pointer-events-none fixed top-0 left-0 z-[75]"
          style={{ willChange: "transform" }}
        >
          {/* Click Ripple Ring centered on pointer tip */}
          <AnimatePresence>
            {isClicking && (
              <motion.span
                initial={{ scale: 0.25, opacity: 0.95 }}
                animate={{ scale: 3.0, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, ease: "easeOut" }}
                className="absolute -left-4 -top-4 w-9 h-9 rounded-full border-2 border-[#0A0A0A] bg-black/15"
              />
            )}
          </AnimatePresence>

          {/* High-contrast Black & White Cursor Pointer (tip aligned at 0,0) */}
          <svg
            width="30"
            height="30"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="-ml-1 -mt-1 drop-shadow-[0_8px_16px_rgba(0,0,0,0.3)]"
          >
            <path
              d="M4.5 3.5L22.5 12.2L14.2 14.9L11.5 23.2L4.5 3.5Z"
              fill="#0A0A0A"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>

          {label && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="ml-4 -mt-1 px-2.5 py-1 rounded-full bg-[#0A0A0A] text-white text-[10px] sm:text-[11px] font-medium tracking-wide whitespace-nowrap shadow-lg"
            >
              {label}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
