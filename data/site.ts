// Single source of truth for the shop's content.
// To add a brand or a portfolio item, add one entry to the arrays below.

export const shop = {
  name: "ร้าน KKT งานไฟฟ้า",
  tagline: "จำหน่ายและบริการติดตั้งแอร์ กล้องวงจรปิด ระบบไฟฟ้าภายในบ้าน",
  byline: "ล้างแอร์ชุมพร 499฿",
  description:
    "จำหน่ายและติดตั้งแอร์บ้าน กล้องวงจรปิด จานดาวเทียม และเดินระบบไฟฟ้าภายในบ้าน บริการด้วยทีมช่างมืออาชีพ วางใจได้ทั้งคุณภาพและราคา",
  technician: "ช่างเบล",
  phone: "0937151664",
  phoneDisplay: "093-715-1664",
  lineId: "@KKTงานไฟฟ้าชุมพร",
  facebookUrl: "https://www.facebook.com/share/15TB7tTGry/",
  facebookName: "ล้างแอร์ ชุมพร 499฿",
} as const;

export type ServiceIcon = "snowflake" | "droplets" | "cctv" | "satellite" | "zap";

export type Service = {
  title: string;
  detail: string;
  icon: ServiceIcon;
  /** Photo shown for this service. */
  image: string;
  /** Facebook post with an example job, if there is one. */
  workHref?: string;
};

export const services: Service[] = [
  {
    title: "ติดตั้งแอร์",
    detail: "จำหน่ายพร้อมติดตั้งแอร์บ้านแบรนด์ชั้นนำ",
    icon: "snowflake",
    image: "/images/work-ac-install.webp",
    workHref: "https://www.facebook.com/share/p/1919R2XkfM/",
  },
  {
    title: "ล้างแอร์",
    detail: "ล้างแอร์โดยทีมช่างมืออาชีพ",
    icon: "droplets",
    image: "/images/work-ac-cleaning.webp",
    workHref: "https://www.facebook.com/share/p/18ubGcmMEC/",
  },
  {
    title: "กล้องวงจรปิด",
    detail: "จำหน่ายและติดตั้งกล้องวงจรปิด",
    icon: "cctv",
    image: "/images/work-cctv.webp",
    workHref: "https://www.facebook.com/share/p/1AdqtYHYND/",
  },
  {
    title: "จานดาวเทียม",
    detail: "จำหน่ายและติดตั้งจานดาวเทียม",
    icon: "satellite",
    image: "/images/hero.webp",
  },
  {
    title: "เดินระบบไฟฟ้า",
    detail: "เดินระบบไฟฟ้าภายในบ้าน",
    icon: "zap",
    image: "/images/work-electrical.webp",
    workHref: "https://www.facebook.com/share/p/1AZfHDozrq/",
  },
];

export const brands = [
  { name: "Panasonic", image: "/images/brand-panasonic.webp", href: "https://www.facebook.com/share/p/18tbBUUjXH/" },
  { name: "DAIKIN", image: "/images/brand-daikin.webp", href: "https://www.facebook.com/share/p/1BZBh1xYjT/" },
  { name: "Mitsubishi Electric", image: "/images/brand-mitsubishi.webp", href: "https://www.facebook.com/share/p/16cgVF892D/" },
  { name: "TCL", image: "/images/brand-tcl.webp", href: "https://www.facebook.com/share/p/1E9FA214sF/" },
  { name: "Samsung", image: "/images/brand-samsung.webp", href: "https://www.facebook.com/share/p/18tfnVapSa/" },
  { name: "Haier", image: "/images/brand-haier.webp", href: "https://www.facebook.com/share/p/18RzF4aQdG/" },
  { name: "Carrier", image: "/images/brand-carrier.webp", href: "https://www.facebook.com/share/p/1ATWvB5qLQ/" },
  { name: "Saijo Denki", image: "/images/brand-saijo-denki.webp", href: "https://www.facebook.com/share/p/16JHphSsHf/" },
];

export const works = [
  { title: "ติดตั้งแอร์", image: "/images/work-ac-install.webp", href: "https://www.facebook.com/share/p/1919R2XkfM/" },
  { title: "งานล้างแอร์", image: "/images/work-ac-cleaning.webp", href: "https://www.facebook.com/share/p/18ubGcmMEC/" },
  { title: "ติดตั้งกล้องวงจรปิด", image: "/images/work-cctv.webp", href: "https://www.facebook.com/share/p/1AdqtYHYND/" },
  { title: "งานเดินไฟฟ้าภายในบ้าน", image: "/images/work-electrical.webp", href: "https://www.facebook.com/share/p/1AZfHDozrq/" },
];
