import React, { useState } from 'react';
import { MenuCategoryId, MenuItem } from '../types';

interface DishVisualProps {
  dish: MenuItem;
  className?: string;
  aspectClass?: string;
}

const CategoryEmblem: React.FC<{ category: MenuCategoryId; color: string }> = ({
  category,
  color,
}) => {
  switch (category) {
    case 'kebabs':
      return (
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M9 31L31 9" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M13 21L19 27" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M18 16L24 22" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M23 11L29 17" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="31.5" cy="8.5" r="1.8" stroke={color} strokeWidth="1.1" />
        </svg>
      );
    case 'stews':
      return (
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M8 20H32C31.5 27.5 26.5 31.5 20 31.5C13.5 31.5 8.5 27.5 8 20Z" stroke={color} strokeWidth="1.25" />
          <path d="M14 33.5H26" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M16 14C16 12 17.5 11.5 17.5 9.5" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M20 14.5C20 12 21.5 11 21.5 8.5" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
          <path d="M24 14C24 12 25.5 11.5 25.5 9.5" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'traditional':
      return (
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M10 24C10 17.5 14.5 13 20 13C25.5 13 30 17.5 30 24" stroke={color} strokeWidth="1.25" />
          <path d="M7 24H33" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
          <path d="M11 28H29" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="20" cy="10" r="2" stroke={color} strokeWidth="1.1" />
        </svg>
      );
    case 'rice':
      return (
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M10 24C12 16 16 13.5 20 13.5C24 13.5 28 16 30 24H10Z" stroke={color} strokeWidth="1.2" />
          <path d="M8 27H32" stroke={color} strokeWidth="1.25" strokeLinecap="round" />
          <path d="M20 9V11.5M14.5 11L15.8 12.6M25.5 11L24.2 12.6" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'starters':
      return (
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="11" stroke={color} strokeWidth="1.1" strokeDasharray="2 2.5" />
          <circle cx="20" cy="20" r="6.5" stroke={color} strokeWidth="1.2" />
          <path d="M20 13.5V10.5M20 29.5V26.5M13.5 20H10.5M29.5 20H26.5" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    case 'salads':
      return (
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M20 31C20 21 26.5 13 31 11C28 19 25 27 20 31Z" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M20 31C20 23 14.5 16.5 9.5 14.5C11.5 21 14.5 27.5 20 31Z" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M20 31V13" stroke={color} strokeWidth="1.05" strokeLinecap="round" />
        </svg>
      );
    case 'drinks':
      return (
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M20 8C20 8 11.5 18 11.5 24C11.5 28.7 15.3 32.5 20 32.5C24.7 32.5 28.5 28.7 28.5 24C28.5 18 20 8 20 8Z" stroke={color} strokeWidth="1.2" />
          <path d="M16.5 23.5C16.5 25.8 18 27.5 20 28" stroke={color} strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M20 9L23.5 16.5L31 20L23.5 23.5L20 31L16.5 23.5L9 20L16.5 16.5L20 9Z" stroke={color} strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="20" cy="20" r="2.2" stroke={color} strokeWidth="1.1" />
        </svg>
      );
  }
};

const TONE_PALETTES = [
  'from-[#1E1A16] via-[#2A221B] to-[#171513]',
  'from-[#241B15] via-[#34251C] to-[#191512]',
  'from-[#1C1917] via-[#2B241C] to-[#151311]',
  'from-[#231D17] via-[#33291F] to-[#181512]',
  'from-[#201A16] via-[#2E2119] to-[#171412]',
  'from-[#1D1B18] via-[#2C251E] to-[#161412]',
];

export const DishVisual: React.FC<DishVisualProps> = ({
  dish,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (dish.image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#171513] ${aspectClass} ${className}`}>
        <img
          src={dish.image}
          alt={dish.imageAlt || dish.name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171513]/55 via-transparent to-transparent"
        />
      </div>
    );
  }

  const palette =
    TONE_PALETTES[Math.abs(dish.toneVariant - 1) % TONE_PALETTES.length] ??
    TONE_PALETTES[0];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${palette} ${aspectClass} flex items-center justify-center ${className}`}
    >
      {/* Subtle geometric arch frame inspired by Persian calligraphy panels */}
      <div
        aria-hidden="true"
        className="absolute inset-4 border border-[#B59670]/25 rounded-t-[44px] rounded-b-sm transition-colors duration-300 group-hover:border-[#B59670]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-6 border border-[#D9C5A6]/10 rounded-t-[38px] rounded-b-sm"
      />
      {/* Corner micro dots */}
      <div
        aria-hidden="true"
        className="absolute top-6 inset-x-0 flex justify-center text-[11px] text-[#D9C5A6]/60 tracking-normal tabular-nums-fa"
      >
        {dish.number}
      </div>
      <div className="relative z-10 flex flex-col items-center gap-3 px-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B59670]/30 bg-[#171513]/45 transition-transform duration-300 group-hover:scale-105">
          <CategoryEmblem category={dish.category} color="#D9C5A6" />
        </div>
        <span className="text-xs text-[#D9C5A6]/75 font-light max-w-[160px] truncate">
          {dish.categoryLabel}
        </span>
      </div>
    </div>
  );
};
