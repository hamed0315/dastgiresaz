import { Menu, X, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';

const links = [
  { href: '#home', label: 'خانه' },
  { href: '#retail', label: 'تک‌فروشی' },
  { href: '#wholesale', label: 'سفارش عمده' },
  { href: '#about', label: 'درباره ما' },
  { href: '#contact', label: 'تماس و سفارش' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream-50/90 backdrop-blur-md shadow-soft' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blush-200 text-blush-600">
              <ShoppingBag size={17} strokeWidth={1.8} />
            </span>
            <span className="text-lg font-bold tracking-tight text-cocoa-900">دستگیره‌ساز</span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-cocoa-600 transition-colors hover:text-blush-500"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-cocoa-800 px-5 py-2.5 text-sm font-medium text-cream-50 shadow-soft transition-all hover:bg-cocoa-700 hover:shadow-lifted"
            >
              ثبت سفارش
            </a>
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-cocoa-700 md:hidden"
            aria-label="منو"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-blush-100 bg-cream-50/95 px-5 pb-5 pt-3 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-cocoa-700 transition-colors hover:bg-blush-100"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-cocoa-800 px-5 py-3 text-center text-sm font-medium text-cream-50"
            >
              ثبت سفارش
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
