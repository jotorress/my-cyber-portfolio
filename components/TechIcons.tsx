import React from "react";
import { Terminal } from "lucide-react";

interface TechIconProps {
  name: string;
  className?: string;
}

export function TechIcon({ name, className = "w-4 h-4" }: TechIconProps) {
  const key = name.toLowerCase();

  switch (key) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.2 3.8 8.2 3.8l.01 1.9h3.8v.6H6.7S4 6 4 9.9c0 3.9 2.3 3.8 2.3 3.8h1.4v-1.8s-.1-2.3 2.2-2.3h3.9s2.1 0 2.1-2V4.1S16.2 2 11.9 2zm-2.1 1.3a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
            fill="#38BDF8"
          />
          <path
            d="M12.1 22c4.1 0 3.7-1.8 3.7-1.8l-.01-1.9h-3.8v-.6h5.3s2.7.3 2.7-3.6c0-3.9-2.3-3.8-2.3-3.8h-1.4v1.8s.1 2.3-2.2 2.3h-3.9s-2.1 0-2.1 2v3.5S7.8 22 12.1 22zm2.1-1.3a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
            fill="#FACC15"
          />
        </svg>
      );

    case "pytorch":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M16.9 7.1a7 7 0 1 1-9.9 0l2.1-2.1 1.4 1.4-2.1 2.1a5 5 0 1 0 7.1 0l1.4-1.4z"
            fill="#EE4C2C"
          />
          <circle cx="14.8" cy="5.2" r="1.3" fill="#EE4C2C" />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path
            d="M7 11h5v1.6h-1.7V18H8.6v-5.4H7V11zm6.4 5.2c.5.3 1.2.5 1.9.5.8 0 1.2-.3 1.2-.7 0-.5-.4-.7-1.4-1-1.4-.5-2.1-1.2-2.1-2.2 0-1.3 1.1-2.2 2.8-2.2.8 0 1.5.2 1.9.4l-.4 1.4c-.4-.2-.9-.4-1.5-.4-.7 0-1.1.3-1.1.6 0 .4.4.6 1.5 1 1.4.5 2 1.2 2 2.2 0 1.3-1 2.3-3 2.3-.9 0-1.8-.2-2.2-.5l.4-1.4z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "react":
    case "react native":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.4"
          />
        </svg>
      );

    case "next.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#E5E7EB" strokeWidth="1.5" />
          <path d="M9 16V8l7.5 9.5" stroke="#E5E7EB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 8v4.5" stroke="#E5E7EB" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case "node.js":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.5 20.5 7.3v9.4L12 21.5l-8.5-4.8V7.3L12 2.5z"
            stroke="#68A063"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M10 15.5V9l4.5 6.5V9" stroke="#68A063" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.5 5h2.5v2.5h-2.5V5zm-3 3H13v2.5h-2.5V8zm3 0H16v2.5h-2.5V8zm-6 0H10v2.5H7.5V8zm-3 3H7v2.5H4.5V11zm3 0H10v2.5H7.5V11zm3 0H13v2.5h-2.5V11zm3 0H16v2.5h-2.5V11z"
            fill="#2496ED"
          />
          <path
            d="M2.5 14.5c.3 3.3 2.8 5.5 7.3 5.5 5.2 0 8.9-2.4 10.3-6.5.9 0 1.8-.3 2.3-1-.6-.4-1.6-.5-2.3-.2-.2-1.1-.9-2-1.8-2.5-.5.8-.7 1.8-.4 2.7H2.5v2z"
            fill="#2496ED"
          />
        </svg>
      );

    case "kubernetes":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <polygon
            points="12,2.5 19.5,6.2 21.2,14.2 16,20.5 8,20.5 2.8,14.2 4.5,6.2"
            stroke="#326CE5"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.2" stroke="#326CE5" strokeWidth="1.5" />
          <path d="M12 5v4.5M12 14.5V19M5.8 9l3.9 2.2M14.3 12.8l3.9 2.2M18.2 9l-3.9 2.2M9.7 12.8l-3.9 2.2" stroke="#326CE5" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case "linux":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3c-2.5 0-4 2-4 5 0 1.7-.8 3.2-1.8 4.8-.9 1.5-1.2 3.2-.5 4.7.8 1.6 3.1 2.5 6.3 2.5s5.5-.9 6.3-2.5c.7-1.5.4-3.2-.5-4.7-1-1.6-1.8-3.1-1.8-4.8 0-3-1.5-5-4-5z"
            stroke="#FBBF24"
            strokeWidth="1.6"
          />
          <circle cx="10.3" cy="7.5" r="0.8" fill="#FBBF24" />
          <circle cx="13.7" cy="7.5" r="0.8" fill="#FBBF24" />
          <path d="M10.2 10.2c1.2.8 2.4.8 3.6 0" stroke="#FBBF24" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case "aws":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4.5 15.5c4.5 3 10.5 3 15 0"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M17.5 14.5l2.2.8-.6 2.2" stroke="#FF9900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 12l1.8-5.5L9.6 12M6.6 10.3h2.4M11 6.5l1 5.5 1.2-4 1.2 4 1-5.5" stroke="#E5E7EB" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "gcp":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M15.8 9.2A4.8 4.8 0 0 0 7.2 8.5 4 4 0 0 0 7 16.5h9.5a3.5 3.5 0 0 0-.7-7.3z" stroke="#4285F4" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="12" cy="12.5" r="1.6" fill="#34A853" />
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="6.5" ry="2.8" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M5.5 6.5v11c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8v-11" stroke="#60A5FA" strokeWidth="1.6" />
          <path d="M5.5 12c0 1.5 2.9 2.8 6.5 2.8s6.5-1.3 6.5-2.8" stroke="#60A5FA" strokeWidth="1.4" />
        </svg>
      );

    case "huggingface":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="#FBBF24" strokeWidth="1.6" />
          <circle cx="9.2" cy="10" r="1" fill="#FBBF24" />
          <circle cx="14.8" cy="10" r="1" fill="#FBBF24" />
          <path d="M8.8 14c1 1.5 5.4 1.5 6.4 0" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "ollama":
    case "crewai":
    case "pydantic":
    case "proxmox":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke="#22D3EE" strokeWidth="1.6" />
          <path d="M8 12h8M12 8v8" stroke="#22D3EE" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    default:
      return <Terminal className={`${className} text-cyan-400`} aria-hidden="true" />;
  }
}
