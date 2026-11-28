"use client";

import React from "react";

interface FernovaLogoProps {
  size?: number;
  className?: string;
  showText?: boolean;
  variant?: "icon" | "full" | "wordmark" | "horizontal";
  textClassName?: string;
  glow?: boolean;
}

/**
 * Authentic Clean FERNOVA Brand Logo
 * Grounded 100% on the official Brand Identity Guide (FERNOVA_Brand_Identity_HD.pdf).
 * Features:
 * - Dual-tone upper wing: Chrome Silver white curving into Nova Blue (#0B1F44 -> #3B82F6).
 * - Dual-tone lower swoop: Gold curving into Soft Orange (#FF8A3D).
 * - Central 4-point diamond star in Nova Blue.
 * - Wordmark with chevron '∧' holding the orange star inside.
 * - Tagline: "IDEAS • CRAFT • EVOLVE".
 */
export default function FernovaLogo({
  size = 36,
  className = "",
  showText = false,
  variant = "icon",
  textClassName = "",
  glow = true,
}: FernovaLogoProps) {
  // If horizontal lockup requested
  if (variant === "horizontal") {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/images/fernova/fernova_horizontal_hd.png"
          alt="FERNOVA — IDEAS • CRAFT • EVOLVE"
          style={{ height: `${size}px`, width: "auto" }}
          className={`object-contain ${
            glow ? "filter drop-shadow-[0_4px_16px_rgba(59,130,246,0.35)]" : ""
          }`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/fernova/fernova_icon.png";
          }}
        />
      </div>
    );
  }

  // If full logo requested or showText is true
  if (variant === "full" || showText) {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/images/fernova/fernova_logo_full.png"
          alt="FERNOVA — IDEAS • CRAFT • EVOLVE"
          style={{ height: `${size}px`, width: "auto" }}
          className={`object-contain ${
            glow ? "filter drop-shadow-[0_4px_16px_rgba(59,130,246,0.35)]" : ""
          }`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = "/images/fernova/fernova_icon.png";
          }}
        />
      </div>
    );
  }

  // Wordmark only
  if (variant === "wordmark") {
    return (
      <div className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/images/fernova/fernova_wordmark_hd.png"
          alt="FERNOVA Wordmark"
          style={{ height: `${size}px`, width: "auto" }}
          className={`object-contain ${
            glow ? "filter drop-shadow-[0_2px_10px_rgba(59,130,246,0.3)]" : ""
          }`}
        />
      </div>
    );
  }

  // Default: Authentic Emblem Mark (F icon with star) with natural proportions
  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src="/images/fernova/fernova_icon.png"
        alt="FERNOVA Emblem"
        style={{ height: `${size}px`, width: "auto" }}
        className={`object-contain flex-shrink-0 ${
          glow ? "filter drop-shadow-[0_3px_14px_rgba(59,130,246,0.45)]" : ""
        }`}
      />
    </div>
  );
}
