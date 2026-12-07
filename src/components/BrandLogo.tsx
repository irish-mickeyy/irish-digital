import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md";
}

export function BrandLogo({ variant = "dark", size = "md" }: BrandLogoProps) {
  const isLightText = variant === "light";
  const boxSize = size === "sm" ? "h-9 w-9" : "h-10 w-10";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${boxSize} rounded-xl bg-[#155EEF] flex items-center justify-center shadow-sm ring-1 ring-[#00C6E8]/30 shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none">
          <rect x="6" y="7" width="24" height="22" rx="5" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M12 14.5H20" stroke="#00C6E8" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12 19.5H24" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24.5" cy="14" r="2.2" fill="#00C6E8" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-tight ${
            size === "sm" ? "text-lg" : "text-xl"
          } ${isLightText ? "text-white" : "text-[#0B1B3A]"}`}
        >
          IRISH <span className="text-[#00C6E8]">Digital</span>
        </span>
        <span
          className={`text-[10px] font-medium tracking-wide uppercase mt-0.5 ${
            isLightText ? "text-slate-300" : "text-slate-500"
          }`}
        >
          Punjab Digital Assistance
        </span>
      </span>
    </span>
  );
}
