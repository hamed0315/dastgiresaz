
import { MessageCircle } from 'lucide-react';
import { Product } from '../data/products';
import { waLink } from '../lib/whatsapp';

export default function ProductCard({ product }: { product: Product }) {
  const priceText = product.price > 0 ? `${product.price.toLocaleString('fa-IR')} تومان` : 'استعلام قیمت';
  return (
    <article className="group overflow-hidden rounded-4xl bg-cream-50 shadow-soft transition-all hover:shadow-lifted">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          style={{ objectPosition: product.focus || 'center' }}
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute right-4 top-4 rounded-full bg-blush-400 px-3 py-1 text-[11px] font-semibold text-white shadow-soft">
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold text-cocoa-900">{product.name}</h3>
        <p className="mt-1.5 text-xs font-light leading-6 text-cocoa-400">{product.description}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-sm font-extrabold text-blush-500">{priceText}</span>
          <a
            href={waLink(`سلام، دستگیره «${product.name}» رو می‌خواهم.`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-cocoa-800 px-4 py-2 text-xs font-semibold text-cream-50 transition-colors hover:bg-cocoa-700"
          >
            <MessageCircle size={14} /> سفارش
          </a>
        </div>
      </div>
    </article>
  );
}
