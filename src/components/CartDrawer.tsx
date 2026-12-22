import React, { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
}

const toPersianDigits = (n: number) =>
  n.toString().replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [deliveryMode, setDeliveryMode] = useState<'delivery' | 'pickup'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [confirmedSummary, setConfirmedSummary] = useState<{
    name: string;
    mode: 'delivery' | 'pickup';
    totalItems: number;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      setFormError('لطفاً نام و شماره تماس نمایشی را وارد کنید.');
      return;
    }
    if (deliveryMode === 'delivery' && !customerAddress.trim()) {
      setFormError('برای ارسال نمایشی، لطفاً نشانی فرضی خود را بنویسید.');
      return;
    }

    setFormError('');
    const refNumber = `PS-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(refNumber);
    setConfirmedSummary({
      name: customerName.trim(),
      mode: deliveryMode,
      totalItems: totalUnits,
    });
    onClearCart();
  };

  const resetConfirmation = () => {
    setConfirmedRef(null);
    setConfirmedSummary(null);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setCustomerNotes('');
    setFormError('');
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-[#171513]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="سبد سفارش نمایشی"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-md flex-col bg-[#F6F1E9] text-[#171513] border-l border-[#B59670]/35 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#76513D]/15 px-5 py-4 bg-[#171513] text-[#F6F1E9]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B59670]" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold">
              سفارش آنلاین نمایشی
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#D9C5A6]/25 text-[#F6F1E9] hover:border-[#B59670] hover:text-[#D9C5A6] transition-colors cursor-pointer"
            aria-label="بستن سبد سفارش"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Demo Disclaimer */}
        <div className="border-b border-[#76513D]/15 bg-[#EDE4D5] px-5 py-3 text-xs leading-relaxed text-[#5C4E42]">
          این بخش صرفاً یک نمونه نمایشی رابط کاربری است. هیچ قیمت، پرداخت یا ثبت سفارش واقعی انجام نمی‌شود و هیچ اطلاعات شخصی ذخیره یا ارسال نمی‌گردد.
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {confirmedRef && confirmedSummary ? (
            <div className="py-10 text-center space-y-5">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#76513D]/30 bg-[#EDE4D5] text-[#76513D]">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#171513]">
                پیش‌نمایش سفارش ثبت شد
              </h3>
              <p className="text-sm leading-relaxed text-[#4F443A]">
                سپاسگزاریم {confirmedSummary.name} گرامی. فهرست انتخابی شما شامل{' '}
                <span className="font-semibold tabular-nums-fa">
                  {toPersianDigits(confirmedSummary.totalItems)}
                </span>{' '}
                قلم برای{' '}
                {confirmedSummary.mode === 'delivery' ? 'ارسال' : 'تحویل حضوری'}{' '}
                در حالت نمایشی شبیه‌سازی شد.
              </p>
              <div className="border border-[#76513D]/20 bg-[#FBF8F3] px-4 py-3 text-xs text-[#5C4E42] space-y-1">
                <p>کد پیگیری نمایشی: <span className="font-semibold text-[#171513]">{confirmedRef}</span></p>
                <p>هیچ سفارش واقعی ثبت نشده و اطلاعاتی مخابره نشده است.</p>
              </div>
              <div className="pt-3 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    resetConfirmation();
                    onClose();
                  }}
                  className="min-h-[44px] w-full bg-[#171513] text-sm font-medium text-[#F6F1E9] hover:bg-[#76513D] transition-colors cursor-pointer"
                >
                  بازگشت به منو
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#76513D]/20 text-[#76513D]/70">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="font-display text-xl text-[#171513]">سبد سفارش شما خالی است</p>
              <p className="text-sm leading-relaxed text-[#5C4E42]">
                از منوی رستوران پاسارگاد، غذاها و نوشیدنی‌های دلخواه خود را برای پیش‌نمایش سفارش اضافه کنید.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-4 inline-flex min-h-[42px] items-center justify-center border border-[#171513] px-6 text-sm font-medium text-[#171513] hover:bg-[#171513] hover:text-[#F6F1E9] transition-colors cursor-pointer"
              >
                مشاهده منو
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items List */}
              <div className="divide-y divide-[#76513D]/15 border-b border-[#76513D]/15">
                {items.map(({ dish, quantity }) => (
                  <div key={dish.id} className="py-4 flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#76513D]">{dish.categoryLabel}</p>
                      <h3 className="font-display text-lg font-semibold text-[#171513] mt-0.5 truncate">
                        {dish.name}
                      </h3>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(dish.id, -1)}
                          className="inline-flex h-8 w-8 items-center justify-center border border-[#76513D]/30 text-[#171513] hover:bg-[#171513] hover:text-[#F6F1E9] transition-colors cursor-pointer"
                          aria-label={`کاهش تعداد ${dish.name}`}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[28px] text-center text-sm font-semibold tabular-nums-fa">
                          {toPersianDigits(quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(dish.id, 1)}
                          className="inline-flex h-8 w-8 items-center justify-center border border-[#76513D]/30 text-[#171513] hover:bg-[#171513] hover:text-[#F6F1E9] transition-colors cursor-pointer"
                          aria-label={`افزایش تعداد ${dish.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(dish.id)}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[#76513D] hover:text-[#171513] transition-colors cursor-pointer"
                      aria-label={`حذف ${dish.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Count Summary (Zero Prices!) */}
              <div className="flex items-center justify-between text-sm text-[#3B332C]">
                <span>مجموع تعداد اقلام انتخابی</span>
                <span className="font-semibold tabular-nums-fa">
                  {toPersianDigits(totalUnits)} مورد
                </span>
              </div>

              {/* Delivery / Pickup Toggle */}
              <div className="grid grid-cols-2 border border-[#76513D]/25 bg-[#EDE4D5]/55 p-1">
                <button
                  type="button"
                  onClick={() => setDeliveryMode('delivery')}
                  className={`min-h-[40px] text-sm font-medium transition-colors cursor-pointer ${
                    deliveryMode === 'delivery'
                      ? 'bg-[#171513] text-[#F6F1E9]'
                      : 'text-[#4F443A] hover:text-[#171513]'
                  }`}
                >
                  ارسال نمایشی
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMode('pickup')}
                  className={`min-h-[40px] text-sm font-medium transition-colors cursor-pointer ${
                    deliveryMode === 'pickup'
                      ? 'bg-[#171513] text-[#F6F1E9]'
                      : 'text-[#4F443A] hover:text-[#171513]'
                  }`}
                >
                  تحویل حضوری
                </button>
              </div>

              {/* Customer Demo Form */}
              <form id="demo-order-form" onSubmit={handleConfirm} className="space-y-3.5">
                <div>
                  <label htmlFor="order-name" className="block text-xs font-medium text-[#5C4E42] mb-1">
                    نام و نام خانوادگی (نمایشی)
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثال: سارا تهرانی"
                    className="w-full min-h-[44px] border border-[#76513D]/25 bg-[#FBF8F3] px-3 text-sm text-[#171513] focus:border-[#76513D] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="block text-xs font-medium text-[#5C4E42] mb-1">
                    شماره تماس (نمایشی)
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0900 000 0000"
                    className="w-full min-h-[44px] border border-[#76513D]/25 bg-[#FBF8F3] px-3 text-sm text-right text-[#171513] focus:border-[#76513D] focus:outline-none"
                  />
                </div>

                {deliveryMode === 'delivery' && (
                  <div>
                    <label htmlFor="order-address" className="block text-xs font-medium text-[#5C4E42] mb-1">
                      نشانی فرضی در تهران
                    </label>
                    <textarea
                      id="order-address"
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder="خیابان نمونه، کوچه فرضی، پلاک ۱"
                      className="w-full border border-[#76513D]/25 bg-[#FBF8F3] px-3 py-2 text-sm text-[#171513] focus:border-[#76513D] focus:outline-none resize-none"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="order-notes" className="block text-xs font-medium text-[#5C4E42] mb-1">
                    توضیحات اختیاری
                  </label>
                  <input
                    id="order-notes"
                    type="text"
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="ترجیحات سرو یا یادداشت میهمان"
                    className="w-full min-h-[44px] border border-[#76513D]/25 bg-[#FBF8F3] px-3 text-sm text-[#171513] focus:border-[#76513D] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-[#7B2D26] font-medium">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer CTA */}
        {!confirmedRef && items.length > 0 && (
          <div className="border-t border-[#76513D]/15 bg-[#EDE4D5] px-5 py-4 space-y-2">
            <button
              type="submit"
              form="demo-order-form"
              className="min-h-[46px] w-full bg-[#171513] text-sm font-medium text-[#F6F1E9] hover:bg-[#76513D] transition-colors cursor-pointer"
            >
              ثبت سفارش نمایشی
            </button>
            <p className="text-center text-[11.5px] text-[#5C4E42]">
              بدون دریافت وجه یا ذخیره اطلاعات · ویژه پیش‌نمایش
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
