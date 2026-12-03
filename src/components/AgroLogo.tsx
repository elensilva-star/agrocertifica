import React from 'react';

interface AgroLogoProps {
  className?: string;
  size?: 'header' | 'footer';
}

export const AgroLogo: React.FC<AgroLogoProps> = ({
  className = '',
  size = 'header',
}) => {
  const isFooter = size === 'footer';
  const iconDim = isFooter ? 36 : 44;

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Ícone Oficial AgroCertifica: Grão de Café Terracota + Folha Verde */}
      <svg
        width={iconDim}
        height={iconDim}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-label="AgroCertifica Logo"
      >
        {/* Metade Esquerda: Grão de Café Terracota (#9A4E28) com sulco curvo */}
        <path
          d="M47 18C27 18 14 34 14 54C14 72 26 84 44 86C42 74 41 62 45 50C49 38 49 27 47 18Z"
          fill="#9A4E28"
        />
        <path
          d="M52 20C54 29 53 40 49 52C45 64 46 75 48 86C58 84 65 76 68 65C58 63 51 54 51 42C51 32 54 25 52 20Z"
          fill="#7C3D1E"
        />
        {/* Metade Direita: Folha de Café Verde (#4E8B42) com nervura central */}
        <path
          d="M86 16C66 16 53 29 53 48C53 58 59 66 69 66C81 66 88 52 88 30C88 23 87 19 86 16Z"
          fill="#4E8B42"
        />
        <path
          d="M56 61C63 50 72 38 84 22"
          stroke="#E9F2E6"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Tipografia Oficial */}
      <div className="flex flex-col leading-none">
        <span
          className={`${
            isFooter ? 'text-[19px] sm:text-[21px]' : 'text-[22px] sm:text-[25px]'
          } font-extrabold tracking-tight text-[#1B4332] whitespace-nowrap`}
        >
          AgroCertifica
        </span>
        <span className="text-[9.5px] sm:text-[10.5px] font-bold tracking-[0.16em] text-[#9A4E28] uppercase mt-1 whitespace-nowrap">
          FAIR TRADE, COFFEE GUIDE
        </span>
      </div>
    </div>
  );
};
