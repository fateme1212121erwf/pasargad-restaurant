import React from 'react';

interface PasargadLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  className?: string;
}

export const PasargadLogo: React.FC<PasargadLogoProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const strokeColor = '#B59670';
  const textColor = variant === 'light' ? 'text-[#F6F1E9]' : 'text-[#171513]';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={compact ? 30 : 36}
        height={compact ? 30 : 36}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer Achaemenid arched frame */}
        <path
          d="M24 4L38 11V31C38 38 31.5 42.5 24 45C16.5 42.5 10 38 10 31V11L24 4Z"
          stroke={strokeColor}
          strokeWidth="1.4"
        />
        {/* Crown lotus finial inspired by Persepolis capitals */}
        <path
          d="M24 9.5C25.8 11.8 27.5 13 29.8 13.5C27.5 14 25.8 14.8 24 16.5C22.2 14.8 20.5 14 18.2 13.5C20.5 13 22.2 11.8 24 9.5Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Fluted Persepolis column capital volutes */}
        <path
          d="M15.5 19.5H32.5"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M16.5 19.5C15.2 19.5 14.6 18.5 14.9 17.4C15.2 16.4 16.6 16.2 17.3 17.1"
          stroke={strokeColor}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path
          d="M31.5 19.5C32.8 19.5 33.4 18.5 33.1 17.4C32.8 16.4 31.4 16.2 30.7 17.1"
          stroke={strokeColor}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        {/* Fluted column shaft */}
        <path d="M19.5 20V33.5" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M24 20V34.5" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M28.5 20V33.5" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
        {/* Stepped Pasargad base */}
        <path d="M17.5 35.5H30.5" stroke={strokeColor} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M15.5 38H32.5" stroke={strokeColor} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
      <span
        className={`font-display font-semibold tracking-normal leading-none whitespace-nowrap ${
          compact ? 'text-lg' : 'text-xl'
        } ${textColor}`}
      >
        رستوران پاسارگاد
      </span>
    </span>
  );
};

interface OrnamentalDividerProps {
  tone?: 'dark' | 'light';
  className?: string;
}

export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  tone = 'dark',
  className = '',
}) => {
  const lineClass = tone === 'dark' ? 'bg-[#B59670]/35' : 'bg-[#76513D]/25';
  const strokeColor = tone === 'dark' ? '#B59670' : '#76513D';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className={`h-px w-12 sm:w-20 ${lineClass}`} />
      <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
        <path
          d="M11 1L14.5 7L11 13L7.5 7L11 1Z"
          stroke={strokeColor}
          strokeWidth="1.1"
        />
        <path
          d="M1 7H5.5M16.5 7H21"
          stroke={strokeColor}
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className={`h-px w-12 sm:w-20 ${lineClass}`} />
    </div>
  );
};
