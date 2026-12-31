import hero from "@/assets/hero.webp.asset.json";
import philosophy from "@/assets/philosophy.webp.asset.json";
import campaign from "@/assets/campaign.webp.asset.json";
import editorial from "@/assets/editorial.webp.asset.json";
import about from "@/assets/about.webp.asset.json";
import catCoat from "@/assets/cat-coat.webp.asset.json";
import catScarf from "@/assets/cat-scarf.webp.asset.json";
import catBag from "@/assets/cat-bag.webp.asset.json";
import catShoes from "@/assets/cat-shoes.webp.asset.json";
import catAccessory from "@/assets/cat-accessory.webp.asset.json";
import pCoatCamel from "@/assets/p-coat-camel.webp.asset.json";
import pMantleIvory from "@/assets/p-mantle-ivory.webp.asset.json";
import pMantleMocha from "@/assets/p-mantle-mocha.webp.asset.json";
import pBlazer from "@/assets/p-blazer.webp.asset.json";
import pKnit from "@/assets/p-knit.webp.asset.json";
import pTrousers from "@/assets/p-trousers.webp.asset.json";
import pScarf from "@/assets/p-scarf.webp.asset.json";
import pShawl from "@/assets/p-shawl.webp.asset.json";
import pBagMocha from "@/assets/p-bag-mocha.webp.asset.json";
import pBagIvory from "@/assets/p-bag-ivory.webp.asset.json";
import pBoots from "@/assets/p-boots.webp.asset.json";
import pLoafers from "@/assets/p-loafers.webp.asset.json";
import pBelt from "@/assets/p-belt.webp.asset.json";
import pEarrings from "@/assets/p-earrings.webp.asset.json";
import look1 from "@/assets/look-1.webp.asset.json";
import look2 from "@/assets/look-2.webp.asset.json";
import look3 from "@/assets/look-3.webp.asset.json";
import accFlatlay from "@/assets/acc-flatlay.webp.asset.json";
import accJewel from "@/assets/acc-jewel.webp.asset.json";
import social1 from "@/assets/social-1.webp.asset.json";
import social2 from "@/assets/social-2.webp.asset.json";
import social3 from "@/assets/social-3.webp.asset.json";
import social4 from "@/assets/social-4.webp.asset.json";

export const images = {
  hero: hero.url,
  philosophy: philosophy.url,
  campaign: campaign.url,
  editorial: editorial.url,
  about: about.url,
  accFlatlay: accFlatlay.url,
  accJewel: accJewel.url,
  social: [social1.url, social2.url, social3.url, social4.url],
} as const;

export type CategoryId = "coat" | "clothing" | "scarf" | "bag" | "shoes" | "accessory";

export const categoryLabels: Record<CategoryId, string> = {
  coat: "مانتو و پالتو",
  clothing: "پوشاک",
  scarf: "شال و روسری",
  bag: "کیف",
  shoes: "کفش",
  accessory: "اکسسوری",
};

export const categoryCards: { id: CategoryId; title: string; latin: string; image: string }[] = [
  { id: "coat", title: "مانتو و پالتو", latin: "Outerwear", image: catCoat.url },
  { id: "scarf", title: "شال و روسری", latin: "Scarves", image: catScarf.url },
  { id: "bag", title: "کیف", latin: "Handbags", image: catBag.url },
  { id: "shoes", title: "کفش", latin: "Shoes", image: catShoes.url },
  { id: "accessory", title: "اکسسوری", latin: "Accessories", image: catAccessory.url },
];

export type ColorId = "ivory" | "cream" | "beige" | "sand" | "camel" | "mocha" | "espresso" | "gold";

export const colors: Record<ColorId, { name: string; hex: string }> = {
  ivory: { name: "آیوری", hex: "#F3EDE2" },
  cream: { name: "کرم", hex: "#E9DFCC" },
  beige: { name: "بژ", hex: "#D9C7B0" },
  sand: { name: "شنی", hex: "#C5AE99" },
  camel: { name: "کمل", hex: "#C19A6B" },
  mocha: { name: "موکا", hex: "#80614D" },
  espresso: { name: "اسپرسو", hex: "#3B2A22" },
  gold: { name: "طلایی", hex: "#C9A45C" },
};

export const ONE_SIZE = "تک‌سایز";
const clothingSizes = ["36", "38", "40", "42", "44"];
const shoeSizes = ["36", "37", "38", "39", "40"];

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  material: string;
  colors: ColorId[];
  sizes: string[];
  image: string;
  /** Second gallery image: the piece styled inside a complete look. */
  styledImage?: string;
  isNew: boolean;
  offer: boolean;
  /** Curation order used by the default "پیشنهاد مدنا" sort. */
  order: number;
};

// Sample catalogue for the frontend demo. Names, fabrics and sizes are illustrative and editable.
export const products: Product[] = [
  {
    id: "coat-camel",
    name: "پالتو دوبل کمل",
    category: "coat",
    description: "پالتوی بلند دوطرفه‌دکمه با کمربند هم‌رنگ؛ خط‌های راسته و یقهٔ کلاسیک.",
    material: "ترکیب پشم",
    colors: ["camel", "mocha"],
    sizes: clothingSizes,
    image: pCoatCamel.url,
    styledImage: look1.url,
    isNew: true,
    offer: false,
    order: 1,
  },
  {
    id: "mantle-ivory",
    name: "مانتو کلاسیک آیوری",
    category: "coat",
    description: "مانتوی راسته با دکمه‌های پنهان و دوخت دقیق؛ مناسب استایل روزانه و رسمی.",
    material: "پشم سبک",
    colors: ["ivory", "beige"],
    sizes: clothingSizes,
    image: pMantleIvory.url,
    styledImage: look2.url,
    isNew: true,
    offer: false,
    order: 2,
  },
  {
    id: "mantle-mocha",
    name: "مانتو ترنچ موکا",
    category: "coat",
    description: "مانتوی ترنچ کمربنددار با سرشانهٔ نرم و قد میدی.",
    material: "گاباردین نخی",
    colors: ["mocha", "sand"],
    sizes: clothingSizes,
    image: pMantleMocha.url,
    isNew: false,
    offer: false,
    order: 5,
  },
  {
    id: "blazer-espresso",
    name: "بلیزر پشمی اسپرسو",
    category: "clothing",
    description: "بلیزر تک‌دکمه با فرم سرشانهٔ ساختاریافته و آستر کامل.",
    material: "پشم",
    colors: ["espresso"],
    sizes: clothingSizes,
    image: pBlazer.url,
    styledImage: look3.url,
    isNew: false,
    offer: false,
    order: 6,
  },
  {
    id: "knit-cream",
    name: "بافت یقه‌اسکی کرم",
    category: "clothing",
    description: "بافت نرم با یقهٔ بلند و بافت کشی در سرآستین و پایین تنه.",
    material: "ترکیب کشمیر",
    colors: ["cream", "beige"],
    sizes: ["S", "M", "L"],
    image: pKnit.url,
    isNew: false,
    offer: true,
    order: 7,
  },
  {
    id: "trousers-ivory",
    name: "شلوار راسته آیوری",
    category: "clothing",
    description: "شلوار فاق‌بلند با دمپای گشاد و خط اتوی ثابت.",
    material: "ترکیب پشم",
    colors: ["ivory", "mocha"],
    sizes: clothingSizes,
    image: pTrousers.url,
    isNew: false,
    offer: false,
    order: 8,
  },
  {
    id: "scarf-silk",
    name: "روسری ابریشمی حاشیه‌دار",
    category: "scarf",
    description: "روسری چهارگوش با حاشیهٔ هندسی ظریف در طیف شنی و موکا.",
    material: "ابریشم",
    colors: ["sand"],
    sizes: [ONE_SIZE],
    image: pScarf.url,
    isNew: false,
    offer: true,
    order: 9,
  },
  {
    id: "shawl-cashmere",
    name: "شال کشمیر ریشه‌دار",
    category: "scarf",
    description: "شال بلند با بافت راه‌راه ظریف و ریشه‌های ریز در دو سر.",
    material: "ترکیب کشمیر",
    colors: ["beige", "cream"],
    sizes: [ONE_SIZE],
    image: pShawl.url,
    isNew: true,
    offer: false,
    order: 3,
  },
  {
    id: "bag-mocha",
    name: "کیف دوشی موکا",
    category: "bag",
    description: "کیف دوشی با درِ برگردان و قفل برنزی مات؛ فضای مناسب برای وسایل روزانه.",
    material: "چرم",
    colors: ["mocha"],
    sizes: [ONE_SIZE],
    image: pBagMocha.url,
    isNew: false,
    offer: false,
    order: 10,
  },
  {
    id: "bag-ivory",
    name: "کیف دستی آیوری",
    category: "bag",
    description: "کیف دستی کوچک با دستهٔ گرد و فرم هندسی تمیز.",
    material: "چرم دانه‌دار",
    colors: ["ivory"],
    sizes: [ONE_SIZE],
    image: pBagIvory.url,
    isNew: true,
    offer: false,
    order: 4,
  },
  {
    id: "boots-espresso",
    name: "بوت ساق‌بلند اسپرسو",
    category: "shoes",
    description: "بوت تا زیر زانو با پاشنهٔ مربعی و زیپ پنهان.",
    material: "چرم",
    colors: ["espresso"],
    sizes: shoeSizes,
    image: pBoots.url,
    isNew: false,
    offer: false,
    order: 11,
  },
  {
    id: "loafers-mocha",
    name: "کالج چرمی موکا",
    category: "shoes",
    description: "کالج کلاسیک با جزئیات فلزی باریک روی رویه.",
    material: "چرم",
    colors: ["mocha"],
    sizes: shoeSizes,
    image: pLoafers.url,
    isNew: false,
    offer: true,
    order: 12,
  },
  {
    id: "belt-mocha",
    name: "کمربند باریک موکا",
    category: "accessory",
    description: "کمربند باریک با سگک مستطیلی برنزی مات.",
    material: "چرم",
    colors: ["mocha"],
    sizes: ["S", "M", "L"],
    image: pBelt.url,
    isNew: false,
    offer: false,
    order: 13,
  },
  {
    id: "earrings-gold",
    name: "گوشواره فرم آزاد",
    category: "accessory",
    description: "گوشواره با فرم ارگانیک و سطح صیقلی.",
    material: "آبکاری طلایی",
    colors: ["gold"],
    sizes: [ONE_SIZE],
    image: pEarrings.url,
    styledImage: accJewel.url,
    isNew: false,
    offer: false,
    order: 14,
  },
];

export type Look = {
  id: string;
  title: string;
  latin: string;
  note: string;
  image: string;
  productIds: string[];
};

export const looks: Look[] = [
  {
    id: "look-1",
    title: "گرمای کمل",
    latin: "Look 01",
    note: "پالتوی کمل روی لایه‌های روشن؛ کیف و بوت قهوه‌ای ترکیب را کامل می‌کنند.",
    image: look1.url,
    productIds: ["coat-camel", "trousers-ivory", "shawl-cashmere", "bag-mocha", "boots-espresso"],
  },
  {
    id: "look-2",
    title: "آیوری در شب",
    latin: "Look 02",
    note: "مانتوی آیوری با کیف دستی هم‌رنگ و درخشش ملایم طلایی.",
    image: look2.url,
    productIds: ["mantle-ivory", "bag-ivory", "earrings-gold"],
  },
  {
    id: "look-3",
    title: "کلاسیک اسپرسو",
    latin: "Look 03",
    note: "بلیزر اسپرسو، بافت کرم و شالی که روی شانه می‌نشیند.",
    image: look3.url,
    productIds: ["blazer-espresso", "knit-cream", "shawl-cashmere", "loafers-mocha"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

/**
 * Contact details. Nothing is invented: fill a field with the real value to show it as a link;
 * while it is null the panel shows "به‌زودی".
 */
export const contact: { phone: string | null; whatsapp: string | null; instagram: string | null; email: string | null } = {
  phone: null,
  whatsapp: null,
  instagram: null,
  email: null,
};

/** Real customer reviews go here; the section shows its invitation state while this is empty. */
export const reviews: { name: string; text: string }[] = [];

/** General sample size chart (cm). Editable sample values, not official MODENA measurements. */
export const sizeChart = [
  { size: "36", bust: "۸۲–۸۵", waist: "۶۲–۶۵", hip: "۸۸–۹۱" },
  { size: "38", bust: "۸۶–۸۹", waist: "۶۶–۶۹", hip: "۹۲–۹۵" },
  { size: "40", bust: "۹۰–۹۳", waist: "۷۰–۷۳", hip: "۹۶–۹۹" },
  { size: "42", bust: "۹۴–۹۷", waist: "۷۴–۷۷", hip: "۱۰۰–۱۰۳" },
  { size: "44", bust: "۹۸–۱۰۱", waist: "۷۸–۸۱", hip: "۱۰۴–۱۰۷" },
];
export const shoeChart = [
  { size: "36", length: "۲۳" },
  { size: "37", length: "۲۳٫۵" },
  { size: "38", length: "۲۴" },
  { size: "39", length: "۲۵" },
  { size: "40", length: "۲۵٫۵" },
];
