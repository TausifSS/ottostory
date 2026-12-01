"use client";

import React from "react";

interface OttoLogoProps {
  className?: string;
  inverted?: boolean;
}

export function OttoLogo({ className = "", inverted = false }: OttoLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-label="OTTO LBS Logo"
      >
        <path
          d="M24 14C14.0589 14 6 22.0589 6 32C6 41.9411 14.0589 50 24 50C28.8 50 33.1 48.1 36.3 45V32C36.3 22.0589 28.9411 14 24 14ZM24 40C19.5817 40 16 36.4183 16 32C16 27.5817 19.5817 24 24 24C28.4183 24 30 27.5817 30 32C30 36.4183 28.4183 40 24 40Z"
          fill={inverted ? "#FFFFFF" : "#0A0A0A"}
        />
        <path
          d="M32 10C37.5 10 41 14 41 21V41H56V50H33V21C33 15.8 30.2 12.2 26 11.2C27.9 10.4 29.9 10 32 10Z"
          fill={inverted ? "#A3A3A3" : "#52525B"}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight text-lg ${
            inverted ? "text-white" : "text-[#0A0A0A]"
          }`}
        >
          OTTO <span className={inverted ? "text-neutral-400" : "text-neutral-500"}>LBS</span>
        </span>
        <span
          className={`text-[9px] tracking-[0.24em] uppercase font-medium ${
            inverted ? "text-neutral-400" : "text-neutral-500"
          }`}
        >
          Studio &amp; Labs
        </span>
      </span>
    </span>
  );
}
