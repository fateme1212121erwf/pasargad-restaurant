/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { DishModal } from './components/DishModal';
import { ContactAndFooter, FaqSection } from './components/FaqAndContact';
import {
  ChefProfileSection,
  GallerySection,
  InteriorSection,
  TestimonialsSection,
} from './components/GalleryAndStory';
import { Header } from './components/Header';
import { FullMenuSection, SpecialsSection } from './components/MenuSection';
import { OrnamentalDivider } from './components/PasargadLogo';
import {
  ExperiencesSection,
  LoyaltyClubSection,
  ReservationSection,
} from './components/ReservationAndClub';
import { PASARGAD_IMAGES } from './data/pasargadData';
import { CartItem, MenuItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleAddToCart = useCallback((dish: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.dish.id === dish.id);
      if (existing) {
        return prev.map((item) =>
          item.dish.id === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { dish, quantity: 1 }];
    });
    setToastMessage(`«${dish.name}» به سبد سفارش نمایشی افزوده شد.`);
  }, []);

  const handleUpdateQty = useCallback((dishId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.dish.id === dishId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((dishId: string) => {
    setCartItems((prev) => prev.filter((item) => item.dish.id !== dishId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#171513] text-[#F6F1E9] overflow-x-hidden">
      <Header cartCount={totalCartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        {/* B. Cinematic Luxury Hero Section */}
        <section
          id="home"
          className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#171513] pt-18"
        >
          <img
            src={PASARGAD_IMAGES.hero}
            alt="تالار مجلل رستوران ایرانی پاسارگاد در تهران با ستون‌های سنگی و نورپردازی گرم"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#171513] via-[#171513]/62 to-[#171513]/55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(23,21,19,0.22)_0%,rgba(23,21,19,0.72)_100%)]"
          />

          <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center py-20 animate-fade-up">
            <p className="text-xs sm:text-[13.5px] text-[#D9C5A6] tracking-wide mb-5">
              تهران · ضیافت و مهمان‌نوازی ایرانی
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold text-[#F6F1E9] leading-[1.28]">
              رستوران پاسارگاد
            </h1>

            <OrnamentalDivider tone="dark" className="my-6" />

            <p className="font-display text-2xl sm:text-3xl text-[#D9C5A6] font-medium">
              شکوه طعم اصیل ایرانی
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-[15.5px] sm:text-[16.5px] leading-relaxed text-[#F6F1E9]/85">
              روایتی آرام و باوقار از میراث آشپزی ایران؛ از عطر زعفران قاینات و کباب‌های برشته بر زغال تا خورشت‌های آرام‌پز و میزبانی در فضایی الهام‌گرفته از معماری ماندگار پاسارگاد.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#menu"
                className="inline-flex min-h-[48px] w-full sm:w-auto min-w-[180px] items-center justify-center bg-[#B59670] px-8 py-3 text-sm font-semibold text-[#171513] hover:bg-[#D9C5A6] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1E9]"
              >
                مشاهده منو
              </a>
              <a
                href="#reservation"
                className="inline-flex min-h-[48px] w-full sm:w-auto min-w-[180px] items-center justify-center border border-[#D9C5A6]/65 bg-[#171513]/45 px-8 py-3 text-sm font-medium text-[#F6F1E9] hover:border-[#F6F1E9] hover:bg-[#F6F1E9]/10 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59670]"
              >
                رزرو میز
              </a>
            </div>
          </div>
        </section>

        {/* C. About the Restaurant */}
        <section
          id="about"
          className="bg-[#F6F1E9] text-[#171513] py-20 sm:py-28 subtle-pattern-light scroll-mt-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs sm:text-[13px] text-[#76513D]">
                  داستان برند · محتوای نمایشی و قابل ویرایش
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#171513]">
                  اصالت سفره ایرانی در قالبی معاصر و باوقار
                </h2>
                <div className="pt-2">
                  <span className="inline-block h-px w-16 bg-[#76513D]/50" aria-hidden="true" />
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6 text-[15.5px] leading-[1.9] text-[#3B332C]">
                <p>
                  رستوران پاسارگاد به‌عنوان یک داستان برند نمایشی، با الهام از شکوه معماری ایران باستان و گرمای خانه‌های مهمان‌نواز تهران شکل گرفته است. هدف این مجموعه، بازآفرینی تجربه صرف غذای اصیل ایرانی با نگاهی دقیق به زیبایی‌شناسی، آرامش و احترام به میهمان است.
                </p>
                <p>
                  در فلسفه میزبانی پاسارگاد، انتخاب برنج کهنه عطردار، زعفران مرغوب، سبزیجات تازه و صبر در آماده‌سازی خورشت‌ها و کباب‌ها بنیان اصلی هر بشقاب است. تاریخچه و جزئیات معرفی‌شده در این صفحه صرفاً نمونه نمایشی و قابل ویرایش هستند.
                </p>

                <div className="pt-6 border-t border-[#76513D]/20 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <p className="font-display text-lg font-semibold text-[#171513]">
                      مواد اولیه ممتاز
                    </p>
                    <p className="mt-1 text-sm text-[#5C4E42] leading-relaxed">
                      تمرکز بر تازگی، عطر اصیل و انتخاب دقیق چاشنی‌های ایرانی.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-[#171513]">
                      طعم‌های ماندگار
                    </p>
                    <p className="mt-1 text-sm text-[#5C4E42] leading-relaxed">
                      وفاداری به دستورهای کلاسیک بدون اغراق یا پیچیدگی اضافی.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-[#171513]">
                      فضای آرامش‌بخش
                    </p>
                    <p className="mt-1 text-sm text-[#5C4E42] leading-relaxed">
                      چیدمان گرم، نورپردازی متعادل و مهمان‌نوازی صمیمانه.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* E. Chef's Special Selection */}
        <SpecialsSection
          onAddToCart={handleAddToCart}
          onSelectDish={setSelectedDish}
        />

        {/* D. Full 41-Dish Interactive Persian Menu */}
        <FullMenuSection
          onAddToCart={handleAddToCart}
          onSelectDish={setSelectedDish}
        />

        {/* H. Restaurant Interior */}
        <InteriorSection />

        {/* I. Photo Gallery with Lightbox */}
        <GallerySection />

        {/* K. Demo Chef Profile */}
        <ChefProfileSection />

        {/* J. Sample Testimonials */}
        <TestimonialsSection />

        {/* G. Demo Table Reservation */}
        <ReservationSection />

        {/* L. Special Experiences */}
        <ExperiencesSection />

        {/* M. Demo Loyalty Club */}
        <LoyaltyClubSection />

        {/* N. FAQ Accordion */}
        <FaqSection />
      </main>

      {/* O. Contact & Footer */}
      <ContactAndFooter />

      {/* Quick View Dish Modal */}
      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={handleAddToCart}
      />

      {/* F. Slide-Over Demo Online Ordering Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-3 border border-[#B59670]/55 bg-[#171513]/95 px-4 py-3 text-sm text-[#F6F1E9] shadow-xl backdrop-blur-sm animate-fade-up"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B59670]" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-xs text-[#D9C5A6] underline underline-offset-4 hover:text-[#F6F1E9] cursor-pointer whitespace-nowrap"
          >
            مشاهده سبد
          </button>
        </div>
      )}

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="بازگشت به بالای صفحه"
          className="fixed bottom-6 left-4 sm:left-6 z-30 inline-flex h-11 w-11 items-center justify-center border border-[#B59670]/55 bg-[#171513]/90 text-[#D9C5A6] hover:bg-[#B59670] hover:text-[#171513] transition-colors shadow-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D9C5A6]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
