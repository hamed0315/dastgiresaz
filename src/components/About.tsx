import { Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="bg-cream-50 py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-4xl shadow-lifted">
            <img
              src="https://images.pexels.com/photos/27949560/pexels-photo-27949560.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="کارگاه دوخت دستگیره پارچه‌ای"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="text-center lg:text-right">
            <span className="text-xs font-semibold tracking-widest text-blush-400">درباره ما</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-cocoa-900 sm:text-4xl">
              یک کار کوچک، از دل
            </h2>
            <p className="mt-6 text-sm font-light leading-9 text-cocoa-500 sm:text-base sm:leading-9">
              دستگیره‌ساز از یک علاقه‌ی ساده شروع شد: آشپزخانه‌ی گرم و خانه‌ای دوست‌داشتنی.
              هر دستگیره را ما خودمان طراحی، برش و دوخت می‌دهیم؛ با پارچه‌های نخی نرم،
              طرح‌های فانتزی و رنگ‌هایی که لبخند می‌آورند.
            </p>
            <p className="mt-4 text-sm font-light leading-9 text-cocoa-500 sm:text-base sm:leading-9">
              باور ما این است که وسایل کوچک آشپزخانه هم می‌توانند زیبا باشند؛ هم کار کنند، هم حالتان را خوب کنند.
            </p>
            <div className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow-soft">
              <Heart size={15} className="fill-blush-300 text-blush-300" />
              <span className="text-xs font-medium text-cocoa-600">
                دستدوز در ایران، با مهر
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
