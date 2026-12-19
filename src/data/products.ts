
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  focus?: string;
};

export const PRODUCTS: Product[] = [
  { id: "gol-parande", name: "طرح گل و پرنده", description: "پارچه نخی با طرح پرنده و گل‌های بهاری", price: 0, image: "/images/hero-1.jpg", badge: "پرفروش", focus: "18% 28%" },
  { id: "ashpaz-khanom", name: "طرح آشپز خانم", description: "طرح وینتیج خانم آشپز با رنگ‌های گرم", price: 0, image: "/images/hero-1.jpg", focus: "72% 30%" },
  { id: "kharghosh", name: "طرح خرگوش‌های بامزه", description: "طرح کودکانه و شاد برای آشپزخانه‌های دلباز", price: 0, image: "/images/hero-1.jpg", focus: "25% 78%" },
  { id: "piknik", name: "طرح پیک‌نیک شطرنجی", description: "طرح رومیزی شطرنجی قرمز با سبد نان و میوه", price: 0, image: "/images/hero-2.jpg", badge: "جدید", focus: "75% 22%" },
  { id: "anime", name: "طرح دختر آشپز", description: "طرح انیمه‌ای دختر آشپز با پیش‌بند", price: 0, image: "/images/hero-2.jpg", focus: "25% 78%" },
  { id: "retro", name: "طرح رترو و سرآشپز", description: "طرح رترو خانم آشپز و سرآشپز پسر", price: 0, image: "/images/hero-2.jpg", focus: "75% 78%" },
];
