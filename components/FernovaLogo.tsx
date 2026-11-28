"use client";

import React from "react";

interface FernovaLogoProps {
  size?: number;
  className?: string;
  showText?: boolean;
  textClassName?: string;
}

export default function FernovaLogo({
  size = 36,
  className = "",
  showText = false,
  textClassName = "",
}: FernovaLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Official FERNOVA Icon Mark */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
        aria-label="FERNOVA Logo"
      >
        <defs>
          {/* Blue Wing Gradient: Midnight Blue -> Nova Blue */}
          <linearGradient
            id="fernova-blue-grad"
            x1="18"
            y1="22"
            x2="105"
            y2="55"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#0B1F44" />
            <stop offset="35%" stopColor="#1D4ED8" />
            <stop offset="70%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#60A5FA" />
          </linearGradient>

          {/* Orange Wing Gradient: Vibrant Orange -> Soft Orange */}
          <linearGradient
            id="fernova-orange-grad"
            x1="22"
            y1="95"
            x2="95"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FF6A1A" />
            <stop offset="50%" stopColor="#FF8A3D" />
            <stop offset="100%" stopColor="#FFA94D" />
          </linearGradient>

          {/* Nova Blue Star Glow Gradient */}
          <linearGradient
            id="fernova-star-grad"
            x1="52"
            y1="68"
            x2="78"
            y2="94"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          {/* Drop shadow for 3D depth */}
          <filter id="fernova-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#3B82F6" floodOpacity="0.35" />
          </filter>
        </defs>

        {/* Top Wing / Leaf: Blue Swoop (The F Upper Head & Stem) */}
        <path
          d="M 28 82 
             C 27 60, 32 38, 48 24 
             C 60 14, 76 10, 95 10 
             C 86 19, 78 30, 68 40 
             C 58 50, 48 60, 42 74 
             C 38 82, 34 86, 28 82 Z"
          fill="url(#fernova-blue-grad)"
          filter="url(#fernova-glow)"
        />

        {/* Top Arc Extension: Feathered Wing Cap */}
        <path
          d="M 48 24 
             C 64 12, 85 10, 104 12 
             C 98 22, 82 32, 65 38 
             C 56 36, 52 30, 48 24 Z"
          fill="#3B82F6"
          opacity="0.95"
        />

        {/* Bottom Wing / Swoop: Soft Orange (The Forward Energy & Crossbar) */}
        <path
          d="M 22 94 
             C 22 84, 28 72, 38 64 
             C 50 54, 68 48, 88 44 
             C 80 54, 68 62, 54 70 
             C 42 78, 30 88, 22 94 Z"
          fill="url(#fernova-orange-grad)"
        />

        {/* Orange Dynamic Forward Spike / Leaflet */}
        <path
          d="M 52 70 
             C 66 62, 82 54, 94 48 
             C 86 60, 72 70, 56 76 
             C 53 74, 52 72, 52 70 Z"
          fill="#FF8A3D"
        />

        {/* 4-Point Innovation Star (Bintang Inovasi Nova Blue) */}
        <path
          d="M 66 72 
             Q 66 82 56 82 
             Q 66 82 66 92 
             Q 66 82 76 82 
             Q 66 82 66 72 Z"
          fill="url(#fernova-star-grad)"
        />
        {/* Star Core Shimmer */}
        <circle cx="66" cy="82" r="2.2" fill="#FFFFFF" opacity="0.9" />
      </svg>

      {/* Optional Full Wordmark */}
      {showText && (
        <div className={`flex flex-col leading-none ${textClassName}`}>
          <div className="flex items-center tracking-[0.22em] font-extrabold text-white text-lg font-['Space_Grotesk']">
            <span>FERNOV</span>
            <span className="text-[#FF8A3D]">▲</span>
          </div>
          <span className="text-[7.5px] tracking-[0.28em] text-[#93C5FD] uppercase font-semibold mt-1">
            IDEAS • CRAFT • EVOLVE
          </span>
        </div>
      )}
    </div>
  );
}
