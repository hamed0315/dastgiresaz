import { Check, Minus, Plus, ShoppingBag, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { waLink } from '../lib/whatsapp';

const features = [
  'امکان سفارش طرح و رنگ دلخواه شما',
  'چاپ اختصاصی لوگو یا برند شما روی بسته‌بندی',
  'تخفیف پلکانی؛ هرچه تعداد بیشتر، قیمت بهتر',
  'قرارداد تأمین مستمر برای فروشگاه‌ها و کافه‌ها',
];

const steps = [
  { num: '۱', title: 'استعلام قیمت', desc: 'تعداد و طرح موردنظر را پیام دهید' },
  { num: '۲', title: 'تأیید نمونه', desc: 'عکس و نمونه کار برای شما ارسال می‌شود' },
  { num: '۳', title: 'تولید و ارسال', desc: 'سفارش شما با دقت تولید و ارسال می‌شود' },
];

export default function Wholesale() {
  const [count, setCount] = useState(0);
  const min = 50;

  return (
    <section id="wholesale" className="relative overflow-hidden bg-cocoa-800 py-20 text-cream-50 lg:py-28">
      <div className="pointer-events-none absolute -top-24 left-0 h-72 w-72 rounded-full bg-blush-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-peach-400/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <span className="text-xs font-semibold tracking-widest text-blush-300">سفارش عمده</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            برای فروشگاه‌ها و کسب‌وکارها
          </h2>
          <p className="mt-5 max-w-md text-sm font-light leading-8 text-cream-50/70">
            اگر فروشگاه هدیه، دیکوراسیون داخلی یا فروشگاه اینترنتی دارید، ما تأمین‌کننده‌ی
            دستگیره‌های پارچه‌ای شما هستیم. حداقل سفارش <strong className="font-semibold text-blush-200">۵۰ عدد</strong> است.
          </p>

          <ul className="mt-8 space-y-3.5">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm font-light text-cream-50/85">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage-400/20 text-sage-300">
                  <Check size={13} />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {steps.map((s) => (
              <div key={s.num} className="rounded-3xl bg-white/5 p-4 text-center">
                <span className="text-xl font-extrabold text-blush-300">{s.num}</span>
                <h4 className="mt-2 text-xs font-semibold">{s.title}</h4>
                <p className="mt-1.5 text-[11px] font-light leading-5 text-cream-50/60">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-4xl bg-cream-50 p-8 text-cocoa-800 shadow-lifted sm:p-10">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush-100 text-blush-500">
              <ShoppingBag size={19} strokeWidth={1.8} />
            </span>
            <h3 className="text-lg font-bold">محاسبه‌گر سفارش عمده</h3>
          </div>
          <p className="mt-4 text-[13px] font-light leading-7 text-cocoa-400">
            حداقل تعداد سفارش {`${(min).toLocaleString('fa-IR')}`} عدد است.
          </p>

          <div className="mt-6 flex items-center justify-between rounded-3xl bg-white p-3 shadow-soft">
            <button
              onClick={() => setCount((c) => Math.max(min, c - 10))}
              className="flex h-11 w-11 items-center justify-center rounded-full text-cocoa-500 transition-colors hover:bg-cream-100"
              aria-label="کاهش"
            >
              <Minus size={17} />
            </button>
            <span className="text-2xl font-extrabold text-cocoa-900">
              {count > 0 ? count.toLocaleString('fa-IR') : '—'}
            </span>
            <button
              onClick={() => setCount((c) => c + 10)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-blush-100 text-blush-600 transition-colors hover:bg-blush-200"
              aria-label="افزایش"
            >
              <Plus size={17} />
            </button>
          </div>

          {count >= min ? (
            <a
              href={waLink(`سلام، برای سفارش عمده ${count} عدد دستگیره پارچه‌ای استعلام قیمت می‌خواهم.`)}
              target="_blank"
              rel="noreferrer"
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-cocoa-800 px-6 py-3.5 text-center text-sm font-semibold text-cream-50 shadow-soft transition-all hover:bg-cocoa-700"
            >
              <MessageCircle size={16} /> دریافت استعلام در واتساپ
            </a>
          ) : (
            <span className="mt-6 block cursor-not-allowed rounded-full bg-cream-200/60 px-6 py-3.5 text-center text-sm font-semibold text-cocoa-400">
              حداقل {min.toLocaleString('fa-IR')} عدد لازم است
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
