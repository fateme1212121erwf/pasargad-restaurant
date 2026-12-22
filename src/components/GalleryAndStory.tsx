import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  INTERIOR_SPACES,
  PASARGAD_IMAGES,
  TESTIMONIALS,
} from '../data/pasargadData';
import { OrnamentalDivider } from './PasargadLogo';

export const InteriorSection: React.FC = () => {
  return (
    <section
      id="interior"
      className="bg-[#171513] text-[#F6F1E9] py-20 sm:py-28 subtle-pattern-dark scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <p className="text-xs sm:text-[13px] text-[#B59670] mb-3">
                معماری و فضای پذیرایی
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#F6F1E9]">
                فضایی آراسته به الهام از شکوه ایران باستان
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#D9C5A6]/80">
                هر گوشه از تالار پاسارگاد با توازن سنگ، چوب تیره، نور گرم برنجی و پارچه‌های کتان عاجی طراحی شده است تا آرامش و اصالت در نخستین نگاه احساس شود.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 pt-6 border-t border-[#B59670]/25">
              {INTERIOR_SPACES.map((space) => (
                <div key={space.id} className="space-y-2">
                  <p className="text-xs text-[#B59670]">{space.subtitle}</p>
                  <h3 className="font-display text-xl font-semibold text-[#F6F1E9]">
                    {space.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#D9C5A6]/75">
                    {space.description}
                  </p>
                  <p className="text-xs text-[#D9C5A6]/55 pt-1">{space.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] border border-[#B59670]/30 overflow-hidden bg-[#1E1A17]">
              <img
                src={PASARGAD_IMAGES.hero}
                alt="نمای داخلی لوکس تالار اصلی رستوران پاسارگاد با ستون‌های سنگی و میزهای شمع‌آرا"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171513]/75 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#D9C5A6]/85">نمایش مفهومی فضا</p>
                  <p className="font-display text-xl text-[#F6F1E9] mt-1">
                    تالار ستون‌دار پاسارگاد · تهران
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowLeft')
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      if (e.key === 'ArrowRight')
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-[#EDE4D5] text-[#171513] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-[13px] text-[#76513D] mb-3">
            قاب‌هایی از میزبانی و آشپزی ایرانی
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#171513]">
            گالری تصاویر
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4F443A]">
            برای مشاهده دقیق‌تر هر تصویر و توضیحات آن، روی قاب دلخواه کلیک کنید.
          </p>
          <OrnamentalDivider tone="light" className="mt-6" />
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={`group relative overflow-hidden bg-[#171513] text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76513D] ${
                item.span === 'wide' ? 'sm:col-span-2 lg:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
              }`}
              aria-label={`بزرگ‌نمایی تصویر ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171513]/85 via-[#171513]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                <p className="text-xs text-[#D9C5A6]">{item.category}</p>
                <p className="font-display text-lg sm:text-xl font-semibold text-[#F6F1E9] mt-1">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171513]/92 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#1E1A17] border border-[#B59670]/35 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-3 left-3 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#171513]/80 text-[#F6F1E9] hover:bg-[#B59670] hover:text-[#171513] transition-colors cursor-pointer"
              aria-label="بستن گالری"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[16/10] bg-[#171513]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-[#171513]/80 text-[#F6F1E9] hover:bg-[#B59670] hover:text-[#171513] transition-colors cursor-pointer"
                aria-label="تصویر قبلی"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length)
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-[#171513]/80 text-[#F6F1E9] hover:bg-[#B59670] hover:text-[#171513] transition-colors cursor-pointer"
                aria-label="تصویر بعدی"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 border-t border-[#B59670]/20 text-[#F6F1E9]">
              <p className="text-xs text-[#B59670]">{activeItem.category}</p>
              <h3 className="font-display text-2xl font-semibold mt-1">
                {activeItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D9C5A6]/85">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const ChefProfileSection: React.FC = () => {
  return (
    <section
      id="chef"
      className="bg-[#171513] text-[#F6F1E9] py-20 sm:py-28 subtle-pattern-dark"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md border border-[#B59670]/30 p-3 bg-[#1E1A17]">
              <div className="aspect-[3/4] overflow-hidden bg-[#171513]">
                <img
                  src={PASARGAD_IMAGES.chef}
                  alt="پرتره نمایشی سرآشپز فرضی رستوران پاسارگاد"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs text-[#B59670]">
              <span>معرفی آشپزخانه</span>
              <span aria-hidden="true">·</span>
              <span>پروفایل نمایشی و فرضی</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#F6F1E9]">
              نگاه سرآشپز به آشپزی اصیل ایرانی
            </h2>

            <p className="text-[15.5px] leading-relaxed text-[#D9C5A6]/85">
              در فلسفه آشپزی نمایشی رستوران پاسارگاد، اصالت هیچ‌گاه در پیچیدگی بی‌دلیل پنهان نمی‌شود؛ بلکه در انتخاب دقیق برنج، تازگی سبزیجات فصلی، عطر زعفران قاینات و صبر در دم‌کشیدن خورشت‌ها معنا می‌یابد.
            </p>

            <p className="text-[15px] leading-relaxed text-[#D9C5A6]/75">
              شخصیت و معرفی سرآشپز این بخش صرفاً یک نمونه نمایشی است و هیچ مدرک، جایزه یا سابقه واقعی به آن نسبت داده نشده است. این بخش برای جایگزینی با معرفی تیم واقعی رستوران طراحی شده است.
            </p>

            <div className="pt-6 border-t border-[#B59670]/25 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
              <div>
                <p className="text-[#B59670] text-xs mb-1">نام نمایشی</p>
                <p className="font-display text-xl text-[#F6F1E9]">سرآشپز فرضی داریوش راد</p>
              </div>
              <div>
                <p className="text-[#B59670] text-xs mb-1">محور تمرکز</p>
                <p className="text-[#F6F1E9]">احیای طعم‌های کلاسیک با ارائه معاصر</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="bg-[#F6F1E9] text-[#171513] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-[13px] text-[#76513D] mb-3">
            بازخوردهای فرضی · نمونه نمایشی
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171513]">
            نمونه یادداشت‌های میهمانان
          </h2>
          <p className="mt-3 text-sm text-[#5C4E42]">
            تمامی متن‌های زیر صرفاً مثال‌های نمایشی و قابل ویرایش هستند و بازخورد واقعی مشتریان محسوب نمی‌شوند.
          </p>
          <OrnamentalDivider tone="light" className="mt-6" />
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="border-t border-[#76513D]/30 pt-6 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#76513D] mb-4">
                  <span>{item.occasion}</span>
                  <span>نمونه نمایشی</span>
                </div>
                <blockquote className="text-[15px] leading-relaxed text-[#3B332C]">
                  «{item.quote}»
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-[#76513D]/12">
                <p className="font-display text-lg font-semibold text-[#171513]">
                  {item.author}
                </p>
                <p className="text-xs text-[#6B5D51] mt-1">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
