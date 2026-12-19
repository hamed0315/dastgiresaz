
import { useState, FormEvent } from 'react';
import { Phone, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { waLink, WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../lib/whatsapp';

export default function Contact() {
  const [done, setDone] = useState(false);
  const [orderType, setOrderType] = useState<'retail' | 'wholesale'>('retail');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const message = String(fd.get('message') || '').trim();
    if (!name || !phone) return;
    const typeLabel = orderType === 'retail' ? 'خرید تکی' : 'سفارش عمده';
    const text = `سلام، من ${name} هستم.\nشماره تماس: ${phone}\nنوع سفارش: ${typeLabel}\n${message ? 'توضیحات: ' + message : ''}`;
    window.open(waLink(text), '_blank');
    setDone(true);
  }

  const inputCls =
    'w-full rounded-3xl border border-blush-100 bg-white px-5 py-3.5 text-sm text-cocoa-800 placeholder:text-cocoa-400/50 focus:border-blush-300 focus:outline-none focus:ring-2 focus:ring-blush-100';

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-widest text-blush-400">تماس و سفارش</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">سفارشتان را ثبت کنید</h2>
          <p className="mx-auto mt-4 max-w-md text-sm font-light leading-8 text-cocoa-400">
            فرم را پر کنید تا پیام آماده در واتساپ باز شود؛ یا مستقیم در واتساپ پیام دهید.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-4xl bg-cream-100/70 p-6 sm:p-10">
          {done ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sage-100 text-sage-500">
                <CheckCircle2 size={30} strokeWidth={1.6} />
              </span>
              <h3 className="mt-6 text-lg font-bold text-cocoa-900">واتساپ باز شد</h3>
              <p className="mt-3 max-w-xs text-sm font-light leading-7 text-cocoa-400">
                اگر پنجره واتساپ باز نشد، دستی پیام بده به {WHATSAPP_DISPLAY}.
              </p>
              <button
                onClick={() => setDone(false)}
                className="mt-6 rounded-full border border-cocoa-800/15 bg-white px-6 py-2.5 text-xs font-medium text-cocoa-700 transition-colors hover:border-cocoa-800/30"
              >
                ثبت سفارش جدید
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-xs font-medium text-cocoa-600">نام و نام خانوادگی</label>
                  <input id="name" name="name" required placeholder="مثلاً سارا محمدی" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block text-xs font-medium text-cocoa-600">شماره تماس</label>
                  <input id="phone" name="phone" required inputMode="tel" dir="ltr" placeholder="0912 000 0000" className={`${inputCls} text-right`} />
                </div>
              </div>

              <div>
                <span className="mb-2 block text-xs font-medium text-cocoa-600">نوع سفارش</span>
                <div className="grid grid-cols-2 gap-3 rounded-3xl bg-white p-2 shadow-soft">
                  {([{ key: 'retail', label: 'خرید تکی' }, { key: 'wholesale', label: 'سفارش عمده' }] as const).map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setOrderType(t.key)}
                      className={`rounded-2xl py-2.5 text-xs font-semibold transition-all ${
                        orderType === t.key ? 'bg-blush-400 text-white shadow-soft' : 'text-cocoa-400 hover:text-cocoa-600'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-xs font-medium text-cocoa-600">توضیحات سفارش</label>
                <textarea id="message" name="message" rows={4} placeholder="طرح موردنظر، تعداد، یا هر نکته‌ای که لازم است بدانیم…" className={`${inputCls} resize-none leading-7`} />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-cocoa-800 px-6 py-4 text-sm font-semibold text-cream-50 shadow-soft transition-all hover:bg-cocoa-700 sm:w-auto sm:px-10"
              >
                <Send size={16} /> ارسال به واتساپ
              </button>
            </form>
          )}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-10">
          <a href={waLink('سلام، درباره دستگیره‌های پارچه‌ای سؤال داشتم.')} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 text-sm text-cocoa-600 transition-colors hover:text-blush-500">
            <MessageCircle size={16} className="text-sage-500" />
            <span>واتساپ: <span dir="ltr">{WHATSAPP_DISPLAY}</span></span>
          </a>
          <a href={`tel:+${WHATSAPP_NUMBER}`} className="flex items-center gap-2.5 text-sm text-cocoa-600 transition-colors hover:text-blush-500">
            <Phone size={16} className="text-blush-400" />
            <span dir="ltr">{WHATSAPP_DISPLAY}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
