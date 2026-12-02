import React from 'react';

interface AgroLogoProps {
  className?: string;
}

export const AgroLogo: React.FC<AgroLogoProps> = ({ className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-2 sm:gap-3 shrink-0 ${className}`}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 sm:w-10 sm:h-10 shrink-0"
      >
        {/* Outer soft parchment seal ring */}
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="10"
          fill="#FFFFFF"
          stroke="#1B4332"
          strokeWidth="1.5"
        />
        {/* Leaf sprouting upper-left in Verde Floresta */}
        <path
          d="M11 19C11 12.5 16.5 8.5 22.5 8.5C22.5 14 18.5 19 11 19Z"
          fill="#1B4332"
        />
        {/* Coffee bean body in Verde Floresta */}
        <ellipse
          cx="18.5"
          cy="22.5"
          rx="8.5"
          ry="10.5"
          transform="rotate(-18 18.5 22.5)"
          fill="#1B4332"
        />
        {/* Coffee bean natural S-crease */}
        <path
          d="M15.8 14.5C18.2 18.2 17.1 22.4 19.3 26.2C20.1 27.6 20.9 28.9 21.4 30.2"
          stroke="#F9F8F6"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        {/* Approval check badge in Ambar Ouro */}
        <circle cx="29" cy="27.5" r="7.5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.75" />
        <path
          d="M25.7 27.6L28 29.9L32.6 25.1"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col leading-none">
        <span className="font-serif text-base sm:text-xl font-bold tracking-tight text-[#1B4332] whitespace-nowrap">
          AgroCertifica
        </span>
        <span className="mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] font-semibold tracking-[0.09em] sm:tracking-[0.14em] text-[#6F3E2C] uppercase whitespace-nowrap">
          FAIR TRADE, COFFEE GUIDE
        </span>
      </div>
    </div>
  );
};
