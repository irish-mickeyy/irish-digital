import React from "react";

export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[540px] mx-auto">
      <div
        className="absolute -inset-4 rounded-3xl bg-[#00C6E8]/10 blur-2xl pointer-events-none"
        aria-hidden="true"
      />
      <svg
        viewBox="0 0 560 440"
        className="relative w-full h-auto drop-shadow-sm"
        role="img"
        aria-label="Illustration showing digital document assistance, doorstep support, and real-time request tracking"
      >
        {/* Outer soft frame */}
        <rect x="20" y="20" width="520" height="400" rx="28" fill="#FFFFFF" stroke="#DCE7FE" strokeWidth="2" />

        {/* Subtle grid dots */}
        <circle cx="58" cy="56" r="3" fill="#CBD5E1" />
        <circle cx="74" cy="56" r="3" fill="#CBD5E1" />
        <circle cx="90" cy="56" r="3" fill="#CBD5E1" />

        {/* Top Navy status bar */}
        <rect x="44" y="42" width="472" height="44" rx="14" fill="#0B1B3A" />
        <circle cx="72" cy="64" r="7" fill="#00C6E8" />
        <rect x="92" y="58" width="145" height="12" rx="6" fill="#FFFFFF" opacity="0.9" />
        <rect x="372" y="54" width="124" height="20" rx="10" fill="#155EEF" />
        <rect x="392" y="61" width="84" height="6" rx="3" fill="#FFFFFF" />

        {/* Left Main Digital Application Card */}
        <rect x="44" y="106" width="268" height="214" rx="20" fill="#F5F8FF" stroke="#CFE0FE" strokeWidth="1.5" />
        <rect x="64" y="128" width="44" height="44" rx="12" fill="#155EEF" />
        <path
          d="M78 150L84 156L96 144"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="122" y="134" width="136" height="12" rx="6" fill="#0B1B3A" />
        <rect x="122" y="154" width="96" height="8" rx="4" fill="#64748B" opacity="0.55" />

        {/* Checklist rows */}
        <rect x="64" y="192" width="228" height="32" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
        <circle cx="84" cy="208" r="7" fill="#00C6E8" opacity="0.2" />
        <path d="M80.5 208L83 210.5L88 205.5" stroke="#155EEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="102" y="204" width="130" height="8" rx="4" fill="#334155" opacity="0.7" />

        <rect x="64" y="234" width="228" height="32" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
        <circle cx="84" cy="250" r="7" fill="#00C6E8" opacity="0.2" />
        <path d="M80.5 250L83 252.5L88 247.5" stroke="#155EEF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="102" y="246" width="154" height="8" rx="4" fill="#334155" opacity="0.7" />

        <rect x="64" y="276" width="160" height="26" rx="8" fill="#155EEF" />
        <rect x="88" y="286" width="112" height="6" rx="3" fill="#FFFFFF" />

        {/* Right Top Doorstep Support Card */}
        <rect x="330" y="106" width="186" height="122" rx="20" fill="#0B1B3A" />
        <circle cx="364" cy="140" r="16" fill="#00C6E8" opacity="0.22" />
        <path
          d="M364 130C359.6 130 356 133.6 356 138C356 143.8 364 151 364 151C364 151 372 143.8 372 138C372 133.6 368.4 130 364 130Z"
          stroke="#00C6E8"
          strokeWidth="2.2"
          fill="none"
        />
        <circle cx="364" cy="138" r="2.5" fill="#00C6E8" />
        <rect x="392" y="132" width="100" height="10" rx="5" fill="#FFFFFF" />
        <rect x="392" y="149" width="76" height="7" rx="3.5" fill="#94A3B8" />
        <rect x="348" y="176" width="150" height="34" rx="10" fill="#155EEF" />
        <rect x="368" y="190" width="110" height="6" rx="3" fill="#FFFFFF" />

        {/* Right Bottom Request Tracking Card */}
        <rect x="330" y="244" width="186" height="150" rx="20" fill="#FFFFFF" stroke="#DCE7FE" strokeWidth="1.5" />
        <rect x="348" y="264" width="84" height="22" rx="11" fill="#E0F7FC" />
        <rect x="362" y="272" width="56" height="6" rx="3" fill="#0E7490" />
        <rect x="348" y="300" width="136" height="10" rx="5" fill="#0B1B3A" />
        <rect x="348" y="320" width="112" height="7" rx="3.5" fill="#64748B" opacity="0.6" />

        {/* Progress timeline dots */}
        <line x1="358" y1="356" x2="490" y2="356" stroke="#DCE7FE" strokeWidth="4" strokeLinecap="round" />
        <line x1="358" y1="356" x2="444" y2="356" stroke="#155EEF" strokeWidth="4" strokeLinecap="round" />
        <circle cx="358" cy="356" r="7" fill="#155EEF" />
        <circle cx="401" cy="356" r="7" fill="#155EEF" />
        <circle cx="444" cy="356" r="7" fill="#00C6E8" />
        <circle cx="490" cy="356" r="7" fill="#E2E8F0" />

        {/* Bottom Left Security Shield Pill */}
        <rect x="44" y="336" width="268" height="58" rx="16" fill="#FFFFFF" stroke="#DCE7FE" strokeWidth="1.5" />
        <rect x="60" y="348" width="34" height="34" rx="10" fill="#E6EEFF" />
        <path
          d="M77 356L86 360V366C86 371.5 82.1 376.4 77 378C71.9 376.4 68 371.5 68 366V360L77 356Z"
          stroke="#155EEF"
          strokeWidth="2.2"
          fill="none"
        />
        <rect x="108" y="355" width="142" height="9" rx="4.5" fill="#0B1B3A" />
        <rect x="108" y="371" width="174" height="7" rx="3.5" fill="#64748B" opacity="0.65" />
      </svg>
    </div>
  );
}
