import React from 'react';

export default function BrandLogo({ className = '', darkText = true }) {
  return (
    <a
      href="#home"
      className={`group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF795F] rounded-2xl p-1 -m-1 ${className}`}
      aria-label="Snuggle & Play — Back to top"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FF795F] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-7 w-7"
          aria-hidden="true"
        >
          <circle cx="13.5" cy="15" r="5" fill="#FFD166" />
          <circle cx="27" cy="15" r="4" fill="#75CDB8" />
          <path
            d="M11.5 24.5C14 29.5 26 29.5 28.5 24.5"
            stroke="#FFFAF4"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
        <span
          className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#A58BEA] ring-2 ring-[#FFFAF4]"
          aria-hidden="true"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-['Poppins'] text-lg sm:text-xl font-bold tracking-tight ${
            darkText ? 'text-[#292D32]' : 'text-[#FFFAF4]'
          }`}
        >
          Snuggle <span className="text-[#FF795F]">&amp;</span> Play
        </span>
        <span
          className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] ${
            darkText ? 'text-[#292D32]/65' : 'text-[#FFFAF4]/75'
          }`}
        >
          Gota • Ahmedabad
        </span>
      </span>
    </a>
  );
}
