import React, { useState } from 'react';
import { CalendarCheck, CheckCircle2, Users } from 'lucide-react';
import { SPECIAL_EXPERIENCES } from '../data/pasargadData';
import { OrnamentalDivider } from './PasargadLogo';
import { toPersianDigits } from '../utils/format';

export const ReservationSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState('4');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    name: string;
    date: string;
    time: string;
    guests: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) {
      setError('لطفاً نام، شماره تماس نمایشی و تاریخ مورد نظر را وارد کنید.');
      return;
    }
    setError('');
    setSubmitted({ name: name.trim(), date, time, guests });
  };

  return (
    <section
      id="reservation"
      className="bg-[#171513] text-[#F6F1E9] py-20 sm:py-28 subtle-pattern-dark scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs sm:text-[13px] text-[#B59670]">
              فرم نمایشی رزرو میز
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
              رزرو میز برای شب‌های به‌یادماندنی
            </h2>
            <p className="text-[15px] leading-relaxed text-[#D9C5A6]/80">
              این فرم برای نمایش جریان رزرو آنلاین طراحی شده است. پس از تکمیل، پیام تأیید نمایشی را مشاهده خواهید کرد.
            </p>

            <div className="border-t border-[#B59670]/25 pt-6 space-y-3 text-sm text-[#D9C5A6]/75">
              <p>ناهار (ساعات نمایشی): ۱۲:۳۰ تا ۱۵:۳۰</p>
              <p>شام (ساعات نمایشی): ۱۹:۰۰ تا ۲۳:۳۰</p>
              <p className="text-xs text-[#B59670] pt-2 leading-relaxed">
                توجه مهم: این رزرو واقعی نیست، هیچ میزی رزرو نمی‌شود و اطلاعات واردشده در هیچ سروری ذخیره یا ارسال نخواهد شد.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#B59670]/30 bg-[#1F1C19] p-6 sm:p-9">
            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#B59670]/45 text-[#B59670]">
                  <CalendarCheck className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F6F1E9]">
                  تأیید نمایشی درخواست رزرو
                </h3>
                <p className="text-[15px] leading-relaxed text-[#D9C5A6]/85 max-w-md mx-auto">
                  {submitted.name} گرامی، درخواست نمایشی شما برای{' '}
                  <span className="text-[#F6F1E9] font-medium tabular-nums-fa">
                    {toPersianDigits(submitted.guests)} مهمان
                  </span>{' '}
                  در تاریخ{' '}
                  <span className="text-[#F6F1E9] font-medium" dir="ltr">
                    {submitted.date}
                  </span>{' '}
                  ساعت{' '}
                  <span className="text-[#F6F1E9] font-medium" dir="ltr">
                    {submitted.time}
                  </span>{' '}
                  در رابط کاربری شبیه‌سازی شد.
                </p>
                <p className="text-xs text-[#B59670]">
                  هیچ رزرو واقعی ثبت نشده و هیچ اطلاعاتی ذخیره یا مخابره نشده است.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(null);
                    setName('');
                    setPhone('');
                    setDate('');
                    setNotes('');
                  }}
                  className="mt-2 min-h-[44px] border border-[#B59670] px-6 text-sm text-[#F6F1E9] hover:bg-[#B59670] hover:text-[#171513] transition-colors cursor-pointer"
                >
                  ثبت پیش‌نمایش جدید
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="res-name" className="block text-xs text-[#D9C5A6] mb-1.5">
                      نام و نام خانوادگی
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="نام کامل (نمایشی)"
                      className="w-full min-h-[46px] border border-[#D9C5A6]/20 bg-[#171513] px-3.5 text-sm text-[#F6F1E9] placeholder:text-[#D9C5A6]/40 focus:border-[#B59670] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="res-phone" className="block text-xs text-[#D9C5A6] mb-1.5">
                      شماره تماس (نمایشی)
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0900 000 0000"
                      className="w-full min-h-[46px] border border-[#D9C5A6]/20 bg-[#171513] px-3.5 text-sm text-right text-[#F6F1E9] placeholder:text-[#D9C5A6]/40 focus:border-[#B59670] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="res-date" className="block text-xs text-[#D9C5A6] mb-1.5">
                      تاریخ
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      dir="ltr"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full min-h-[46px] border border-[#D9C5A6]/20 bg-[#171513] px-3 text-sm text-[#F6F1E9] [color-scheme:dark] focus:border-[#B59670] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="res-time" className="block text-xs text-[#D9C5A6] mb-1.5">
                      ساعت
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full min-h-[46px] border border-[#D9C5A6]/20 bg-[#171513] px-3 text-sm text-[#F6F1E9] focus:border-[#B59670] focus:outline-none"
                    >
                      <option value="12:30">۱۲:۳۰</option>
                      <option value="13:30">۱۳:۳۰</option>
                      <option value="14:30">۱۴:۳۰</option>
                      <option value="19:30">۱۹:۳۰</option>
                      <option value="20:00">۲۰:۰۰</option>
                      <option value="21:00">۲۱:۰۰</option>
                      <option value="22:00">۲۲:۰۰</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-guests" className="block text-xs text-[#D9C5A6] mb-1.5">
                      تعداد مهمانان
                    </label>
                    <div className="relative">
                      <select
                        id="res-guests"
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full min-h-[46px] border border-[#D9C5A6]/20 bg-[#171513] px-3 text-sm text-[#F6F1E9] focus:border-[#B59670] focus:outline-none"
                      >
                        <option value="1">۱ نفر</option>
                        <option value="2">۲ نفر</option>
                        <option value="4">۴ نفر</option>
                        <option value="6">۶ نفر</option>
                        <option value="8">۸ نفر</option>
                        <option value="10">۱۰ نفر به بالا</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="res-notes" className="block text-xs text-[#D9C5A6] mb-1.5">
                    یادداشت اختیاری
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="ترجیح فضای نشستن یا مناسبت ویژه (اختیاری)"
                    className="w-full border border-[#D9C5A6]/20 bg-[#171513] px-3.5 py-2.5 text-sm text-[#F6F1E9] placeholder:text-[#D9C5A6]/40 focus:border-[#B59670] focus:outline-none resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#E8A598]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#B59670] px-6 text-sm font-semibold text-[#171513] hover:bg-[#D9C5A6] transition-colors cursor-pointer"
                >
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span>ثبت درخواست رزرو نمایشی</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const ExperiencesSection: React.FC = () => {
  return (
    <section
      id="experiences"
      className="bg-[#EDE4D5] text-[#171513] py-20 sm:py-28 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs sm:text-[13px] text-[#76513D] mb-3">
            تجربه‌های میزبانی · محتوای نمایشی
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171513]">
            ضیافت‌ها و مناسبت‌های ویژه
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#4F443A]">
            برنامه‌های پیشنهادی نمایشی برای دورهمی‌های خانوادگی، آیین‌های ایرانی و میزبانی‌های رسمی.
          </p>
          <OrnamentalDivider tone="light" className="mt-6" />
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {SPECIAL_EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="border-t border-[#76513D]/30 pt-6 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start gap-5">
                <span className="font-display text-2xl text-[#76513D]/70 tabular-nums-fa shrink-0">
                  {exp.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#171513]">
                    {exp.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#4F443A]">
                    {exp.description}
                  </p>
                  <p className="mt-3 text-xs text-[#76513D]">{exp.highlight}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const LoyaltyClubSection: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState('');

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim()) {
      setError('لطفاً نام و راه ارتباطی نمایشی را وارد نمایید.');
      return;
    }
    setError('');
    setJoined(true);
  };

  return (
    <section
      id="club"
      className="bg-[#1F1C19] text-[#F6F1E9] py-20 sm:py-24 border-y border-[#B59670]/20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs text-[#B59670]">باشگاه مشتریان · نمونه نمایشی</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
              همراهان وفادار پاسارگاد
            </h2>
            <p className="text-[15px] leading-relaxed text-[#D9C5A6]/80">
              معرفی نمونه مزایای عضویت برای علاقه‌مندان به طعم اصیل ایرانی، بدون هیچ‌گونه ذخیره یا پردازش واقعی اطلاعات.
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-[#D9C5A6]/85">
              <li>— اطلاع‌رسانی نمونه درباره منوهای فصلی و شب‌های ویژه</li>
              <li>— اولویت نمایشی در هماهنگی دورهمی‌های مناسبتی</li>
              <li>— دعوت به پیش‌نمایش ضیافت‌های فرهنگی و آیینی</li>
            </ul>
          </div>

          <div className="lg:col-span-6 border border-[#B59670]/30 bg-[#171513] p-6 sm:p-8">
            {joined ? (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#B59670]" aria-hidden="true" />
                <h3 className="font-display text-2xl font-semibold">
                  عضویت نمایشی ثبت شد
                </h3>
                <p className="text-sm leading-relaxed text-[#D9C5A6]/80">
                  {fullName} گرامی، این فرم صرفاً نمایشی است و هیچ اطلاعات شخصی ذخیره یا ارسال نشده است.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setJoined(false);
                    setFullName('');
                    setContact('');
                  }}
                  className="min-h-[40px] border border-[#B59670]/60 px-5 text-xs text-[#F6F1E9] hover:bg-[#B59670] hover:text-[#171513] transition-colors cursor-pointer"
                >
                  تنظیم مجدد فرم
                </button>
              </div>
            ) : (
              <form onSubmit={handleJoin} noValidate className="space-y-4">
                <div>
                  <label htmlFor="club-name" className="block text-xs text-[#D9C5A6] mb-1.5">
                    نام و نام خانوادگی (نمایشی)
                  </label>
                  <input
                    id="club-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثال: نگین فرهادی"
                    className="w-full min-h-[44px] border border-[#D9C5A6]/20 bg-[#1F1C19] px-3.5 text-sm text-[#F6F1E9] placeholder:text-[#D9C5A6]/40 focus:border-[#B59670] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="club-contact" className="block text-xs text-[#D9C5A6] mb-1.5">
                    ایمیل یا شماره تماس (نمایشی)
                  </label>
                  <input
                    id="club-contact"
                    type="text"
                    dir="ltr"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="example@domain.com"
                    className="w-full min-h-[44px] border border-[#D9C5A6]/20 bg-[#1F1C19] px-3.5 text-sm text-right text-[#F6F1E9] placeholder:text-[#D9C5A6]/40 focus:border-[#B59670] focus:outline-none"
                  />
                </div>
                {error && (
                  <p role="alert" className="text-xs text-[#E8A598]">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="min-h-[46px] w-full bg-[#B59670] text-sm font-semibold text-[#171513] hover:bg-[#D9C5A6] transition-colors cursor-pointer"
                >
                  عضویت نمایشی در باشگاه
                </button>
                <p className="text-center text-[11.5px] text-[#D9C5A6]/60">
                  تنها برای نمایش طراحی · اطلاعات شما ذخیره نمی‌شود
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
