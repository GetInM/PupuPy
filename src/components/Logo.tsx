import React from 'react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', showTagline = false }) => {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Blue and Yellow Python mark with Graduation Cap */}
      <div className="relative w-9 h-9 shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
          aria-hidden="true"
        >
          {/* Blue Upper Python curve */}
          <path
            d="M23.5 13C16.5 13 15 15.5 15 19H29C32.5 19 33.5 20.5 33.5 24V27H36.5C40 27 42 24.5 42 21V19C42 15 39 13 34 13H23.5Z"
            fill="#1565C0"
          />
          <circle cx="21" cy="16.5" r="1.5" fill="#FFFFFF" />

          {/* Yellow Lower Python curve */}
          <path
            d="M24.5 35C31.5 35 33 32.5 33 29H19C15.5 29 14.5 27.5 14.5 24V21H11.5C8 21 6 23.5 6 27V29C6 33 9 35 14 35H24.5Z"
            fill="#FFD60A"
          />
          <circle cx="27" cy="31.5" r="1.5" fill="#0B2A5B" />

          {/* Graduation Cap overlay atop the upper curve */}
          <g transform="translate(14, 2) scale(0.65)">
            {/* Mortarboard Diamond */}
            <path
              d="M16 2L30 8L16 14L2 8L16 2Z"
              fill="#0B2A5B"
              stroke="#FFD60A"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Skull Cap underside */}
            <path
              d="M7 11V16.5C7 19.5 11 22 16 22C21 22 25 19.5 25 16.5V11"
              fill="#0B2A5B"
              stroke="#1565C0"
              strokeWidth="1.5"
            />
            {/* Tassel dangling */}
            <path
              d="M27 8.5V17"
              stroke="#FFD60A"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="27" cy="18" r="1.2" fill="#FFD60A" />
          </g>
        </svg>
      </div>

      {/* Wordmark: "Pupu" Navy + "Py" Amber */}
      <div className="flex flex-col">
        <span className="font-heading font-extrabold text-xl tracking-tight leading-none">
          <span className="text-[#0B2A5B] dark:text-white">Pupu</span>
          <span className="text-[#FFD60A] drop-shadow-[0_1px_1px_rgba(11,42,91,0.2)]">Py</span>
        </span>
        {showTagline && (
          <span className="text-[10px] font-medium tracking-wider text-slate-500 dark:text-slate-400 uppercase mt-0.5">
            Learn · Code · Innovate
          </span>
        )}
      </div>
    </div>
  );
};
