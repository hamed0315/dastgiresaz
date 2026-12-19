
import { Package, HandHeart, Truck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

const perks = [
  { icon: HandHeart, title: 'دست‌دوز', desc: 'هر قطعه با دقت و عشق دوخته می‌شود' },
  { icon: Package, title: 'کیفیت پارچه', desc: 'نخ پنبه نرم با لایه ضخیم ضدحرارت' },
  { icon: Truck, title: 'ارسال سریع', desc: 'به سراسر کشور، بسته‌بندی‌شده و تمیز' },
];

export default function Retail() {
  return (
    <section id="retail" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-widest text-blush-400">تک‌فروشی</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">محصولات ما</h2>
          <p className="mx-auto mt-4 max-w-md text-sm font-light leading-8 text-cocoa-400">
            هر طرح محدود است؛ دستگیره‌دوست‌داشتنی‌تان را انتخاب کنید و با یک پیام واتساپ سفارش دهید.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 rounded-4xl bg-cream-100/70 p-8 sm:grid-cols-3 sm:p-10">
          {perks.map((perk) => (
            <div key={perk.title} className="flex items-start gap-4 text-center sm:text-right">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-sage-500 shadow-soft">
                <perk.icon size={19} strokeWidth={1.7} />
              </span>
              <div>
                <h3 className="text-sm font-semibold text-cocoa-800">{perk.title}</h3>
                <p className="mt-1.5 text-xs font-light leading-6 text-cocoa-400">{perk.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
