import React from "react";
import { SkillIconKey } from "../data/portfolioData";

interface SkillIconProps {
  name: SkillIconKey;
}

function SkillIcon({ name }: SkillIconProps) {
  switch (name) {
    case "php":
      return (
        <svg viewBox="0 0 28 24" width="22" height="20" aria-hidden="true">
          <ellipse cx="14" cy="12" rx="13" ry="8.5" fill="#777BB4" />
          <text
            x="14"
            y="15"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.8"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontStyle="italic"
          >
            php
          </text>
        </svg>
      );

    case "codeigniter":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M12.3 2.2c.2 3.1-2.2 4.9-3.6 6.7-1.7 2.1-2.5 4.2-2.2 6.6.4 3.2 3.2 5.7 6.5 5.7 3.8 0 6.8-3 6.8-6.8 0-2.6-1.4-4.9-3.4-6.3.3 1.5-.3 3.1-1.5 3.9.9-2.8.1-6.9-2.6-9.8z"
            fill="#EE4623"
          />
          <path
            d="M12.2 12.1c-.9 1.3-1.4 2.6-1.2 4 .2 1.7 1.6 2.9 3.3 2.9 1.9 0 3.3-1.5 3.3-3.4 0-1.3-.7-2.4-1.7-3.1.1.8-.2 1.6-.8 2 .3-1.1 0-2.1-.9-2.4-.7-.2-1.5-.2-2 0z"
            fill="#FFA15C"
          />
        </svg>
      );

    case "react":
    case "react-native":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#00B4D8" />
          <g fill="none" stroke="#00B4D8" strokeWidth="1.5">
            <ellipse cx="12" cy="12" rx="9.8" ry="3.8" />
            <ellipse
              cx="12"
              cy="12"
              rx="9.8"
              ry="3.8"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="9.8"
              ry="3.8"
              transform="rotate(120 12 12)"
            />
          </g>
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <text
            x="13.2"
            y="18.2"
            textAnchor="middle"
            fill="#1A1A1A"
            fontSize="10.8"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "html5":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M3.5 2.5h17l-1.5 16.7L12 21.5l-7-2.3L3.5 2.5z" fill="#E34F26" />
          <path d="M12 4v15.9l5.5-1.8 1.2-14.1H12z" fill="#EF652A" />
          <path
            d="M7.2 7.2h9.6l-.3 2.3H9.7l.2 2.2h6.4l-.6 5.6-3.7 1.1-3.7-1.1-.3-2.9h2.2l.1 1.4 1.7.5 1.7-.5.2-2.1H7.9l-.7-6.5z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M3.5 2.5h17l-1.5 16.7L12 21.5l-7-2.3L3.5 2.5z" fill="#1572B6" />
          <path d="M12 4v15.9l5.5-1.8 1.2-14.1H12z" fill="#33A9DC" />
          <path
            d="M7.4 7.2h9.4l-.6 10.1-4.2 1.2-4.1-1.2-.2-2.7h2.2l.1 1.2 2 .6 2-.6.2-2.4H8.1l-.2-2.1h6.5l.1-1.9H7.6l-.2-2.2z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "wordpress":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="12" cy="12" r="9.8" fill="#21759B" />
          <circle
            cx="12"
            cy="12"
            r="8.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1"
            opacity="0.9"
          />
          <path
            d="M6.4 9.1h2.4l1.7 5.4 1.3-4.1-.6-1.3h2.1l1.7 5.3 1.2-4c.2-.8-.2-1.4-.7-2 .7-.2 1.8.4 1.8 1.8 0 .7-.2 1.5-.6 2.5l-2 5.4h-1.6l-1.6-4.7-1.5 4.7H8.5L5.9 9.8c0-.4.2-.7.5-.7z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "elementor":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="12" cy="12" r="9.8" fill="#92003B" />
          <rect x="7.5" y="7.5" width="2.2" height="9" rx="0.5" fill="#FFFFFF" />
          <rect x="11.3" y="7.5" width="5.2" height="2" rx="0.5" fill="#FFFFFF" />
          <rect x="11.3" y="11" width="5.2" height="2" rx="0.5" fill="#FFFFFF" />
          <rect x="11.3" y="14.5" width="5.2" height="2" rx="0.5" fill="#FFFFFF" />
        </svg>
      );

    case "rest-api":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#0D9488" />
          <path
            d="M8.5 8.2c-1 0-1.5.5-1.5 1.4v1.1c0 .6-.4 1-.9 1.1v.4c.5.1.9.5.9 1.1v1.1c0 .9.5 1.4 1.5 1.4M15.5 8.2c1 0 1.5.5 1.5 1.4v1.1c0 .6.4 1 .9 1.1v.4c-.5.1-.9.5-.9 1.1v1.1c0 .9-.5 1.4-1.5 1.4"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="10.6" cy="12" r="1.1" fill="#99F6E4" />
          <circle cx="13.4" cy="12" r="1.1" fill="#99F6E4" />
        </svg>
      );

    case "erp":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path d="M12 2.8L21 7.6 12 12.4 3 7.6 12 2.8z" fill="#FF6B00" />
          <path
            d="M3 12.2l9 4.8 9-4.8"
            fill="none"
            stroke="#FB923C"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 16.4l9 4.8 9-4.8"
            fill="none"
            stroke="#EA580C"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "kotlin":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <defs>
            <linearGradient id="skill-kotlin-grad" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E44857" />
              <stop offset="48%" stopColor="#C711E1" />
              <stop offset="100%" stopColor="#7F52FF" />
            </linearGradient>
          </defs>
          <path
            d="M3.5 3.5h17l-8.5 8.5 8.5 8.5h-17v-17z"
            fill="url(#skill-kotlin-grad)"
          />
        </svg>
      );

    case "java":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M11.6 3.2c1.2 1.2-1.4 2.5-.2 4 .5.6 1.2 1.1.8 1.9M14.6 4.1c1 1.1-1.1 2.2-.1 3.4.4.5.9 1 .6 1.6"
            fill="none"
            stroke="#F89820"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M6.5 11.2h9.5v4.1a4.7 4.7 0 0 1-4.7 4.7h-.1a4.7 4.7 0 0 1-4.7-4.7v-4.1z"
            fill="#5382A1"
          />
          <path
            d="M16 12.1h1.5a2 2 0 0 1 0 4H16"
            fill="none"
            stroke="#5382A1"
            strokeWidth="1.7"
          />
          <path
            d="M5.5 20.8c3.6 1.1 8.4 1.1 12.2 0"
            fill="none"
            stroke="#F89820"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "android-studio":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            d="M7.6 5.6L9 8M16.4 5.6L15 8"
            stroke="#3DDC84"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M4.2 16.8a7.8 7.8 0 0 1 15.6 0v1.2a1 1 0 0 1-1 1H5.2a1 1 0 0 1-1-1v-1.2z"
            fill="#3DDC84"
          />
          <circle cx="9.1" cy="14.2" r="1.15" fill="#0B0F14" />
          <circle cx="14.9" cy="14.2" r="1.15" fill="#0B0F14" />
        </svg>
      );

    case "qgis":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle
            cx="11.2"
            cy="11.2"
            r="7.4"
            fill="none"
            stroke="#589632"
            strokeWidth="3.2"
          />
          <path
            d="M12.2 12.2l8.5 8.5h-4.4l-4.1-4.1v-4.4z"
            fill="#93B023"
          />
          <path d="M13.5 11.4l7.2 7.2v2.1h-2.1l-7.2-7.2 2.1-2.1z" fill="#EE7913" />
        </svg>
      );

    case "sql-server":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <ellipse cx="12" cy="5.8" rx="7.6" ry="3" fill="#EF4444" />
          <path
            d="M4.4 5.8v4.4c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3V5.8"
            fill="#DC2626"
          />
          <path
            d="M4.4 10.2v4.4c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3v-4.4"
            fill="#B91C1C"
          />
          <path
            d="M4.4 14.6v3.6c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3v-3.6"
            fill="#991B1B"
          />
          <ellipse cx="12" cy="5.8" rx="7.6" ry="3" fill="#F87171" />
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.6" ry="3" fill="#00758F" />
          <path
            d="M4.4 6v11.8c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3V6"
            fill="#00758F"
          />
          <path
            d="M4.4 10.3c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="1.2"
          />
          <path
            d="M4.4 14.5c0 1.7 3.4 3 7.6 3s7.6-1.3 7.6-3"
            fill="none"
            stroke="#F29111"
            strokeWidth="1.5"
          />
          <ellipse cx="12" cy="6" rx="7.6" ry="3" fill="#38BDF8" />
        </svg>
      );

    case "claude-code":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <g stroke="#D97757" strokeWidth="2.1" strokeLinecap="round">
            <line x1="12" y1="3" x2="12" y2="21" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
            <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
          </g>
          <circle cx="12" cy="12" r="2.4" fill="#D97757" />
        </svg>
      );

    case "antigravity":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <defs>
            <linearGradient id="skill-agy-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="38%" stopColor="#34A853" />
              <stop offset="72%" stopColor="#FBBC05" />
              <stop offset="100%" stopColor="#EA4335" />
            </linearGradient>
          </defs>
          <path
            d="M12 2.4c1.3 5.2 4.4 8.3 9.6 9.6-5.2 1.3-8.3 4.4-9.6 9.6-1.3-5.2-4.4-8.3-9.6-9.6 5.2-1.3 8.3-4.4 9.6-9.6z"
            fill="url(#skill-agy-grad)"
          />
        </svg>
      );

    case "git":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <rect
            x="4.5"
            y="4.5"
            width="15"
            height="15"
            rx="2.6"
            transform="rotate(45 12 12)"
            fill="#F05032"
          />
          <path
            d="M9.6 7.5l2.4 2.4v5.7M12 9.9l3 3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="9.9" r="1.5" fill="#FFFFFF" />
          <circle cx="12" cy="15.8" r="1.5" fill="#FFFFFF" />
          <circle cx="15.3" cy="13.2" r="1.5" fill="#FFFFFF" />
        </svg>
      );

    case "seo":
      return (
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#10B981" />
          <path
            d="M6.8 15l3.3-3.5 2.5 2.2 4.6-5.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.2 8.5h3v3"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default SkillIcon;
