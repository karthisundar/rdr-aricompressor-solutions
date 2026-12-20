import React from "react";

interface RdrLogoProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * RDR Air Solutions official oval logo mark (faithful vector from SAMPLE V01).
 * Scales cleanly from 320px mobile screens up to 1920px ultra-wide displays.
 */
export function RdrLogo({
  showTagline = false,
  compact = false,
  className = "",
}: RdrLogoProps) {
  return (
    <span className={`inline-flex min-w-0 items-center gap-2 sm:gap-3 ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 220 104"
        className={
          compact
            ? "h-8 w-auto shrink-0"
            : "h-8 w-auto shrink-0 sm:h-10 lg:h-11"
        }
        role="img"
        aria-label="RDR Air Compressors"
      >
        <ellipse
          cx="110"
          cy="52"
          rx="105"
          ry="47"
          fill="#FFFFFF"
          stroke="#293746"
          strokeWidth="5"
        />
        <ellipse
          cx="110"
          cy="52"
          rx="97"
          ry="39"
          fill="none"
          stroke="#F28C28"
          strokeWidth="3.5"
        />
        <g
          fontFamily="Arial Black, Helvetica Neue, Arial, sans-serif"
          fontWeight="900"
          textAnchor="middle"
        >
          <text x="64" y="62" fontSize="54" fill="#F28C28" letterSpacing="-2">
            R
          </text>
          <text x="110" y="62" fontSize="54" fill="#13514D" letterSpacing="-2">
            D
          </text>
          <text x="156" y="62" fontSize="54" fill="#F28C28" letterSpacing="-2">
            R
          </text>
        </g>
        <text
          x="110"
          y="80"
          fontFamily="Arial, Helvetica Neue, sans-serif"
          fontSize="13.5"
          fontWeight="800"
          letterSpacing="0.9"
          fill="#13514D"
          textAnchor="middle"
        >
          AIR COMPRESSORS
        </text>
      </svg>

      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={`truncate font-display font-extrabold tracking-tight text-[#F5F7FA] ${
            compact ? "text-sm" : "text-[14px] sm:text-base lg:text-lg"
          }`}
        >
          RDR <span className="text-[#F28C28]">Air Solutions</span>
        </span>
        {!compact && (
          <span className="truncate text-[9px] font-semibold uppercase tracking-[0.12em] text-[#A7B3C2] sm:text-[10px]">
            {showTagline ? "Our Service is at Your Service" : "Vanagaram, Chennai"}
          </span>
        )}
      </span>
    </span>
  );
}
