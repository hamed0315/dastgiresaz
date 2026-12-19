import { Sparkles, Leaf, Gift } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream-50 pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blush-100 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-peach-100 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="text-center lg:text-right">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-medium text-blush-500 shadow-soft">
            <Sparkles size={14} />
            دستدوز با عشق
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.25] tracking-tight text-cocoa-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.2]">
            آشپزخانه‌ی شما
            <br />
            <span className="text-blush-500">دوست‌داشتنی‌تر</span> از همیشه
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base font-light leading-8 text-cocoa-500 lg:mx-0 lg:text-lg lg:leading-9">
            دستگیره‌های پارچه‌ای آشپزخانه با طرح‌های فانتزی و رنگ‌های پاستلی؛
            لطیف برای دست‌ها، محافظ برای میز و مهرِ خانه‌ی شما.
          </p>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#retail"
              className="w-full rounded-full bg-blush-400 px-8 py-3.5 text-sm font-semibold text-white shadow-lifted transition-all hover:bg-blush-500 sm:w-auto"
            >
              خرید تکی
            </a>
            <a
              href="#wholesale"
              className="w-full rounded-full border border-cocoa-800/15 bg-white px-8 py-3.5 text-sm font-semibold text-cocoa-800 transition-all hover:border-cocoa-800/30 sm:w-auto"
            >
              سفارش عمده
            </a>
          </div>

          <div className="mt-10 flex items-center justify-center gap-8 text-xs text-cocoa-400 lg:justify-start">
            <span className="flex items-center gap-1.5">
              <Leaf size={14} className="text-sage-400" />
              پارچه نخ پنبه
            </span>
            <span className="flex items-center gap-1.5">
              <Gift size={14} className="text-peach-300" />
              بسته‌بندی هدیه رایگان
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-4xl shadow-lifted">
            <img
              src="/images/hero-1.jpg"
              alt="دستگیره‌های پارچه‌ای رنگی در آشپزخانه"
              className="aspect-[4/3] w-full object-cover"
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-6 right-6 hidden w-44 overflow-hidden rounded-3xl border-4 border-cream-50 shadow-lifted sm:block lg:-right-6">
            <img
              src="/images/hero-2.jpg"
              alt="خروج نان از فر با دستگیره پارچه‌ای"
              className="aspect-square w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
