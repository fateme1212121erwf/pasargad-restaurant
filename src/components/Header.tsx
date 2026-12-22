import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { PasargadLogo } from './PasargadLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#home', label: 'خانه' },
  { href: '#about', label: 'درباره ما' },
  { href: '#menu', label: 'منو' },
  { href: '#specials', label: 'پیشنهاد سرآشپز' },
  { href: '#gallery', label: 'گالری' },
  { href: '#reservation', label: 'رزرو میز' },
  { href: '#contact', label: 'تماس' },
];

export const Header: React.FC<HeaderProps> = ({ cartCount, onOpenCart }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toPersianDigits = (n: number) =>
    n.toString().replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#171513]/95 backdrop-blur-md border-b border-[#B59670]/20'
          : 'bg-gradient-to-b from-[#171513]/80 via-[#171513]/35 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark + Achaemenid emblem */}
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B59670]"
          aria-label="بازگشت به خانه - رستوران پاسارگاد"
        >
          <PasargadLogo variant="light" compact />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden xl:flex items-center gap-6 text-[13.5px] font-normal text-[#F6F1E9]/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#B59670] hover:text-[#D9C5A6] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#B59670]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action (order cart) + mobile toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[42px] items-center gap-2 border border-[#B59670]/65 bg-[#171513]/70 px-4 py-2 text-[13px] font-medium text-[#F6F1E9] hover:bg-[#B59670] hover:text-[#171513] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9C5A6]"
            aria-label="مشاهده سبد سفارش نمایشی"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>سبد سفارش</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#B59670] px-1.5 text-[11px] font-semibold text-[#171513] tabular-nums-fa">
                {toPersianDigits(cartCount)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-[42px] w-[42px] items-center justify-center border border-[#D9C5A6]/25 text-[#F6F1E9] hover:border-[#B59670] hover:text-[#D9C5A6] transition-colors xl:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9C5A6]"
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <nav
          aria-label="منوی موبایل"
          className="xl:hidden border-t border-[#B59670]/20 bg-[#171513] px-4 py-5"
        >
          <div className="flex flex-col divide-y divide-[#D9C5A6]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center justify-between text-[15px] text-[#F6F1E9]/90 hover:text-[#D9C5A6] transition-colors"
              >
                <span>{link.label}</span>
                <span className="h-1 w-1 rotate-45 bg-[#B59670]/60" aria-hidden="true" />
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
