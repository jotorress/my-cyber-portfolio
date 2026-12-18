import React from "react";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "w-8 h-8" }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="jts-grad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
      </defs>
      {/* Geometric cyber-hexagon shield */}
      <path
        d="M20 2.5 34.5 10.5V25.5C34.5 31.2 28.2 35.8 20 37.8C11.8 35.8 5.5 31.2 5.5 25.5V10.5L20 2.5Z"
        fill="#0B1120"
        stroke="url(#jts-grad)"
        strokeWidth="1.8"
      />
      {/* Stylized JT monogram */}
      <path
        d="M15.5 13V22.5C15.5 24.4 14.2 25.7 12.3 25.7C11.4 25.7 10.7 25.4 10.2 24.9"
        stroke="#F3F4F6"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M19.5 13H28.5M24 13V25.5"
        stroke="url(#jts-grad)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Subtle AI node dot */}
      <circle cx="29" cy="24.5" r="1.5" fill="#22D3EE" />
    </svg>
  );
}
