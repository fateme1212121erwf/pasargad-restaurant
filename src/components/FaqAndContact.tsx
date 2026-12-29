import React, { useState } from 'react';
import { ChevronDown, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { DEMO_CONTACT, FAQ_ITEMS } from '../data/pasargadData';
import { OrnamentalDivider, PasargadLogo } from './PasargadLogo';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="bg-[#F6F1E9] text-[#171513] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs sm:text-[13px] text-[#76513D] mb-3">
            پرسش‌های متداول · محتوای نمایشی و قابل ویرایش
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171513]">
            پاسخ به پرسش‌های شما
          </h2>
          <OrnamentalDivider tone="light" className="mt-6" />
        </div>

        <div className="mt-12 divide-y divide-[#76513D]/20 border-y border-[#76513D]/20">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full min-h-[58px] items-center justify-between gap-4 py-4 text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76513D]"
                >
                  <span className="font-display text-lg sm:text-xl font-medium text-[#171513]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#76513D] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-[15px] leading-relaxed text-[#4F443A] pl-6">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const TehranDemoMap: React.FC = () => {
  return (
    <div className="relative h-full min-h-[300px] border border-[#B59670]/30 bg-[#1E1A17] overflow-hidden p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs text-[#D9C5A6]/75 relative z-10">
        <span>موقعیت تقریبی و نمایشی</span>
        <span>تهران</span>
      </div>

      {/* Clean stylized minimal map SVG */}
      <svg
        viewBox="0 0 500 280"
        className="w-full h-56 my-3"
        role="img"
        aria-label="تصویرسازی نقشه نمایشی محدوده تقریبی رستوران پاسارگاد در تهران"
      >
        <rect width="500" height="280" fill="#171513" />
        {/* Subtle urban grid lines */}
        <path
          d="M0 70H500M0 140H500M0 210H500M95 0V280M210 0V280M325 0V280M420 0V280"
          stroke="#B59670"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        {/* Main avenues */}
        <path
          d="M40 280C120 190 195 155 255 125C315 95 390 60 470 0"
          stroke="#D9C5A6"
          strokeOpacity="0.32"
          strokeWidth="5"
          fill="none"
        />
        <path
          d="M0 110L190 155L390 195L500 215"
          stroke="#B59670"
          strokeOpacity="0.28"
          strokeWidth="3.5"
          fill="none"
        />
        <path
          d="M235 0L258 135L290 280"
          stroke="#B59670"
          strokeOpacity="0.22"
          strokeWidth="3"
          fill="none"
        />
        {/* Stylized park area */}
        <path
          d="M120 175C145 160 178 165 185 188C192 210 165 225 140 215C118 206 105 188 120 175Z"
          fill="#76513D"
          fillOpacity="0.22"
          stroke="#B59670"
          strokeOpacity="0.25"
        />
        {/* Approximate marker */}
        <circle cx="258" cy="128" r="24" fill="#B59670" fillOpacity="0.14" />
        <circle cx="258" cy="128" r="9" fill="#B59670" />
        <circle cx="258" cy="128" r="3.5" fill="#171513" />
        {/* Clean Persian map labels */}
        <text x="150" y="198" fill="#D9C5A6" fontSize="11" textAnchor="middle" fontFamily="Vazirmatn">
          پارک نمونه
        </text>
        <text x="258" y="96" fill="#F6F1E9" fontSize="12" fontWeight="600" textAnchor="middle" fontFamily="Vazirmatn">
          رستوران پاسارگاد (نمایشی)
        </text>
        <text x="380" y="182" fill="#D9C5A6" fillOpacity="0.7" fontSize="10" textAnchor="middle" fontFamily="Vazirmatn">
          محور فرضی ولیعصر
        </text>
      </svg>

      <p className="text-[11.5px] leading-relaxed text-[#D9C5A6]/65 relative z-10">
        این نقشه صرفاً تصویرسازی نمایشی است و موقعیت واقعی ثبت‌شده‌ای را نشان نمی‌دهد.
      </p>
    </div>
  );
};

export const ContactAndFooter: React.FC = () => {
  return (
    <footer
      id="contact"
      className="bg-[#171513] text-[#F6F1E9] pt-20 pb-10 subtle-pattern-dark scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[#B59670]/25">
          {/* Contact Details */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs text-[#B59670] mb-2">
                ارتباط با ما · اطلاعات نمایشی و قابل ویرایش
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#F6F1E9]">
                تماس و موقعیت نمایشی
              </h2>
            </div>

            <div className="space-y-4 text-sm text-[#D9C5A6]/85">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#B59670]" aria-hidden="true" />
                <p className="leading-relaxed">{DEMO_CONTACT.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#B59670]" aria-hidden="true" />
                <p>{DEMO_CONTACT.phone}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#B59670]" aria-hidden="true" />
                <p dir="ltr" className="text-right">{DEMO_CONTACT.email}</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-1 shrink-0 text-[#B59670]" aria-hidden="true" />
                <div className="space-y-1">
                  <p>{DEMO_CONTACT.hoursLunch} · {DEMO_CONTACT.hoursDinner}</p>
                  <p className="text-xs text-[#D9C5A6]/65">{DEMO_CONTACT.hoursNote}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#D9C5A6]/12 space-y-2 text-sm">
              <p className="text-xs text-[#B59670]">پوشش ارسال نمونه</p>
              <p className="text-[#D9C5A6]/80">{DEMO_CONTACT.deliveryCoverage}</p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs text-[#D9C5A6]/80">
              {DEMO_CONTACT.socials.map((s) => (
                <span key={s.label} className="inline-flex items-center gap-1.5">
                  <span className="text-[#B59670]">{s.label}:</span>
                  <span dir="ltr">{s.handle}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Approximate Map */}
          <div className="lg:col-span-6">
            <TehranDemoMap />
          </div>
        </div>

        {/* Lower Footer Navigation */}
        <div className="py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-4">
            <PasargadLogo variant="light" />
            <p className="text-sm leading-relaxed text-[#D9C5A6]/75 max-w-sm">
              تجربه‌ای نمایشی از اصالت آشپزی و مهمان‌نوازی ایرانی در فضایی الهام‌گرفته از معماری ماندگار ایران باستان.
            </p>
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center md:justify-end gap-x-7 gap-y-3 text-sm text-[#D9C5A6]/80">
            <a href="#home" className="hover:text-[#F6F1E9] transition-colors">خانه</a>
            <a href="#about" className="hover:text-[#F6F1E9] transition-colors">درباره ما</a>
            <a href="#menu" className="hover:text-[#F6F1E9] transition-colors">منو</a>
            <a href="#specials" className="hover:text-[#F6F1E9] transition-colors">پیشنهاد سرآشپز</a>
            <a href="#gallery" className="hover:text-[#F6F1E9] transition-colors">گالری</a>
            <a href="#reservation" className="hover:text-[#F6F1E9] transition-colors">رزرو میز</a>
            <a href="#faq" className="hover:text-[#F6F1E9] transition-colors">پرسش‌های متداول</a>
          </div>
        </div>

        <div className="border-t border-[#D9C5A6]/12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D9C5A6]/60">
          <p>تمامی اطلاعات، نشانی‌ها، نظرات و تصاویر این وب‌سایت نمایشی و قابل ویرایش هستند.</p>
          <p>بدون نمایش قیمت و بدون ذخیره اطلاعات شخصی · رستوران پاسارگاد</p>
        </div>
      </div>
    </footer>
  );
};
