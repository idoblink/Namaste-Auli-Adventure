import React from "react";

interface BrandLogoProps {
  className?: string;
  isLight?: boolean;
}

export default function BrandLogo({ className = "", isLight = false }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 shrink-0 whitespace-nowrap select-none group transition-colors duration-300 ${className}`}>
      {/* Minimal Himalayan Mountain Emblem */}
      <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
        <svg
          viewBox="0 0 36 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-7 h-7 shrink-0 transition-colors duration-300 ${
            isLight ? "text-white" : "text-primary"
          }`}
          aria-hidden="true"
        >
          {/* Back peak (Nanda Devi inspired silhouette) */}
          <path
            d="M18 4L28 26H8L18 4Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle snow ridge line */}
          <path
            d="M18 4V16L22 26"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity={isLight ? "0.8" : "0.7"}
          />
          {/* Forefront smaller alpine peak */}
          <path
            d="M26 13L34 26H22L26 13Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Sun / horizon indicator point */}
          <circle
            cx="18"
            cy="2"
            r="1"
            fill={isLight ? "#EFEEE7" : "#8C9A76"}
          />
        </svg>
      </div>

      {/* Typographic Wordmark */}
      <div className="flex flex-col tracking-tight leading-none shrink-0">
        <span
          className={`font-serif text-lg sm:text-xl font-medium tracking-wide uppercase transition-colors duration-300 ${
            isLight ? "text-white" : "text-primary"
          }`}
        >
          Namaste Auli
        </span>
        <span
          className={`text-[9px] uppercase tracking-[0.28em] font-sans font-semibold transition-colors duration-300 ${
            isLight ? "text-white/80" : "text-muted"
          }`}
        >
          Adventure · Garhwal
        </span>
      </div>
    </div>
  );
}
