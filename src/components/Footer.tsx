import { ShoppingBag } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cream-100/70 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center sm:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush-200 text-blush-600">
            <ShoppingBag size={15} strokeWidth={1.8} />
          </span>
          <span className="text-base font-bold text-cocoa-900">دستگیره‌ساز</span>
        </a>
        <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs text-cocoa-400">
          <a href="#retail" className="transition-colors hover:text-blush-500">تک‌فروشی</a>
          <a href="#wholesale" className="transition-colors hover:text-blush-500">سفارش عمده</a>
          <a href="#about" className="transition-colors hover:text-blush-500">درباره ما</a>
          <a href="#contact" className="transition-colors hover:text-blush-500">تماس و سفارش</a>
        </nav>
        <p className="text-[11px] font-light text-cocoa-400/70">
          © {new Date().getFullYear().toLocaleString('fa-IR')} دستگیره‌ساز — تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
