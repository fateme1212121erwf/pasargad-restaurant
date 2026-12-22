import React, { useMemo, useState } from 'react';
import { Eye, Plus, Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/pasargadData';
import { MenuCategoryId, MenuItem } from '../types';
import { DishVisual } from './DishVisual';
import { OrnamentalDivider } from './PasargadLogo';

interface MenuSectionProps {
  onAddToCart: (dish: MenuItem) => void;
  onSelectDish: (dish: MenuItem) => void;
}

const toPersianDigits = (n: number) =>
  n.toString().replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export const SpecialsSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  onSelectDish,
}) => {
  const specials = useMemo(
    () => MENU_ITEMS.filter((item) => item.isChefSpecial),
    []
  );

  return (
    <section
      id="specials"
      className="bg-[#171513] text-[#F6F1E9] py-20 sm:py-28 subtle-pattern-dark scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-[13px] text-[#B59670] tracking-wide mb-3">
            گزینش ویژه آشپزخانه پاسارگاد
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#F6F1E9] leading-tight">
            انتخاب ویژه سرآشپز
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#D9C5A6]/80">
            چهار اثر امضایی که عصاره هنر آشپزی ایرانی را با بهترین مواد اولیه و ارائه فاخر به نمایش می‌گذارند.
          </p>
          <OrnamentalDivider tone="dark" className="mt-6" />
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {specials.map((dish) => (
            <article
              key={dish.id}
              className="group border border-[#B59670]/25 bg-[#1E1A17] transition-colors duration-300 hover:border-[#B59670]/60 flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectDish(dish)}
                className="block w-full text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59670]"
                aria-label={`مشاهده جزئیات ${dish.name}`}
              >
                <DishVisual dish={dish} aspectClass="aspect-[4/3]" />
              </button>

              <div className="p-6 sm:p-7 flex flex-1 flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#B59670] mb-2">
                    <span className="tabular-nums-fa">{dish.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dish.categoryLabel}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#F6F1E9]">
                    {dish.name}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#D9C5A6]/80">
                    {dish.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#D9C5A6]/12">
                  <button
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className="inline-flex min-h-[42px] items-center gap-2 text-sm text-[#D9C5A6] hover:text-[#F6F1E9] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Eye className="h-4 w-4" aria-hidden="true" />
                    <span>مشاهده جزئیات</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onAddToCart(dish)}
                    className="inline-flex min-h-[42px] items-center gap-2 bg-[#B59670] px-5 py-2 text-sm font-medium text-[#171513] hover:bg-[#D9C5A6] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>افزودن به سفارش</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FullMenuSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  onSelectDish,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.ingredients.some((ing) => ing.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section
      id="menu"
      className="bg-[#F6F1E9] text-[#171513] py-20 sm:py-28 subtle-pattern-light scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-[13px] text-[#76513D] mb-3">
            فهرست کامل غذاها و نوشیدنی‌های اصیل
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#171513] leading-tight">
            منوی مجلل رستوران پاسارگاد
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4F443A]">
            مجموعه‌ای از چهل‌ویک انتخاب اصیل ایرانی در هشت گروه غذایی؛ بدون درج قیمت در نسخه نمایشی.
          </p>
          <OrnamentalDivider tone="light" className="mt-6" />
        </div>

        {/* Search + Result Summary */}
        <div className="mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-y border-[#76513D]/15 py-5">
          <div className="relative w-full md:max-w-md">
            <Search
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#76513D]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجو در نام غذا، ترکیبات یا دسته‌بندی..."
              aria-label="جستجو در منوی رستوران"
              className="w-full min-h-[46px] bg-[#EDE4D5]/70 border border-[#76513D]/20 pr-10 pl-10 text-sm text-[#171513] placeholder:text-[#6B5D51] focus:border-[#76513D] focus:bg-[#F6F1E9] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center text-[#76513D] hover:text-[#171513] cursor-pointer"
                aria-label="پاک کردن جستجو"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="text-sm text-[#5C4E42] flex items-center gap-2">
            <span>{activeCategoryMeta?.title}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums-fa">
              {toPersianDigits(filteredItems.length)} انتخاب
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="دسته‌بندی‌های منو"
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`min-h-[40px] px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 border transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76513D] ${
                  isActive
                    ? 'bg-[#171513] text-[#F6F1E9] border-[#171513]'
                    : 'bg-transparent text-[#4F443A] border-[#76513D]/25 hover:border-[#76513D] hover:text-[#171513]'
                }`}
              >
                {category.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Active Category Description */}
        {activeCategoryMeta && (
          <p className="mt-4 text-sm text-[#6B5D51]">
            {activeCategoryMeta.subtitle}
          </p>
        )}

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 border border-[#76513D]/20 bg-[#EDE4D5]/45 px-6 py-16 text-center">
            <p className="font-display text-xl text-[#171513]">
              موردی مطابق جستجوی شما یافت نشد
            </p>
            <p className="mt-2 text-sm text-[#5C4E42]">
              عبارت دیگری جستجو کنید یا همه دسته‌بندی‌ها را مشاهده نمایید.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-6 min-h-[42px] border border-[#171513] px-5 py-2 text-sm font-medium text-[#171513] hover:bg-[#171513] hover:text-[#F6F1E9] transition-colors cursor-pointer"
            >
              نمایش همه غذاها
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredItems.map((dish) => (
              <article
                key={dish.id}
                className="group border border-[#76513D]/18 bg-[#FBF8F3] transition-colors duration-200 hover:border-[#76513D]/55 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectDish(dish)}
                  className="block w-full text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76513D]"
                  aria-label={`جزئیات ${dish.name}`}
                >
                  <DishVisual dish={dish} aspectClass="aspect-[4/3]" />
                </button>

                <div className="p-5 sm:p-6 flex flex-1 flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#76513D] mb-2">
                      <span className="truncate">{dish.categoryLabel}</span>
                      <span className="tabular-nums-fa shrink-0">{dish.number}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#171513] leading-snug">
                      {dish.name}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-relaxed text-[#4F443A] line-clamp-2">
                      {dish.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#76513D]/12">
                    <button
                      type="button"
                      onClick={() => onSelectDish(dish)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] text-[#5C4E42] hover:text-[#171513] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>جزئیات</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onAddToCart(dish)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#171513] px-4 py-2 text-[13px] font-medium text-[#F6F1E9] hover:bg-[#76513D] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>افزودن به سفارش</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
