import React, { useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { MenuItem } from '../types';
import { DishVisual } from './DishVisual';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToCart: (dish: MenuItem) => void;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, onClose, onAddToCart }) => {
  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171513]/85 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F6F1E9] text-[#171513] border border-[#B59670]/40 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 left-4 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#171513]/85 text-[#F6F1E9] hover:bg-[#76513D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59670]"
          aria-label="بستن جزئیات غذا"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5">
            <DishVisual dish={dish} aspectClass="aspect-[4/3] md:aspect-auto md:h-full" />
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#76513D] mb-2">
                <span>{dish.categoryLabel}</span>
                {dish.isChefSpecial && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>انتخاب ویژه سرآشپز</span>
                  </>
                )}
              </div>

              <h3
                id="dish-modal-title"
                className="font-display text-2xl sm:text-3xl font-semibold text-[#171513] leading-snug"
              >
                {dish.name}
              </h3>

              <p className="mt-4 text-[15px] leading-relaxed text-[#3B332C]">
                {dish.longDescription}
              </p>

              <div className="mt-6 pt-5 border-t border-[#76513D]/15">
                <h4 className="text-xs font-semibold text-[#76513D] mb-2.5">
                  ترکیبات اصلی
                </h4>
                <p className="text-sm leading-relaxed text-[#3B332C]">
                  {dish.ingredients.join(' · ')}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#76513D]/15 space-y-2 text-sm text-[#4A4037]">
                <p>{dish.servingNote}</p>
                <p className="text-[#76513D] font-medium">{dish.pairing}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#76513D]/15">
              <span className="text-xs text-[#6B5D51]">
                نسخه نمایشی · بدون نمایش قیمت
              </span>
              <button
                type="button"
                onClick={() => {
                  onAddToCart(dish);
                  onClose();
                }}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#171513] px-6 py-2.5 text-sm font-medium text-[#F6F1E9] hover:bg-[#76513D] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B59670]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>افزودن به سفارش</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
