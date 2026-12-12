import type { CategoryId } from './categories';

import heroAtenaImg from '../assets/images/hero_atena_atelier_1797062675970.jpg';
import jewelryRingImg from '../assets/images/jewelry_ring_sculpted_1797062673703.jpg';
import jewelryNecklaceImg from '../assets/images/jewelry_necklace_pendant_1797062676414.jpg';
import jewelryBraceletImg from '../assets/images/jewelry_bracelet_bangle_1797062676848.jpg';
import jewelryEarringsImg from '../assets/images/jewelry_earrings_hoop_1797062677632.jpg';
import jewelrySetImg from '../assets/images/jewelry_set_giftbox_1797062677046.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface AtelierCollectionCard {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-atelier',
    eyebrow: 'کارگاه طراحی و ساخت طلا · آتنا جولری',
    title: 'زیورآلات دست‌ساز با امضای هنری',
    subtitle: 'طراحی و ساخت مستقیم توسط هنرمند طلاساز؛ از انگشترهای موج‌دار تا مدالیون‌های ظریف طلای ۱۸ عیار',
    ctaLabel: 'مشاهده انگشتر موج چکشی',
    targetProductId: 'atena-ring-mowj',
    image: heroAtenaImg,
    gradientBg: 'from-[#221f1a] via-[#2d2923] to-[#3f4729]',
  },
  {
    id: 'slide-necklaces',
    eyebrow: 'طراحی ظریف و متفاوت',
    title: 'مدالیون‌های دست‌کوب خورشید',
    subtitle: 'گردنبندهای زنجیری ظریف با آویزهای ارگانیک برای استایل شخصی روزمره و لایه‌سازی',
    ctaLabel: 'بررسی گردنبند خورشید',
    targetProductId: 'atena-necklace-khorshid',
    image: jewelryNecklaceImg,
    gradientBg: 'from-[#221f1a] via-[#3a2f22] to-[#2d2923]',
  },
  {
    id: 'slide-gifts',
    eyebrow: 'بسته‌بندی مخملی آتنا جولری',
    title: 'ست‌های هدیه ارزشمند و ماندگار',
    subtitle: 'ترکیب هماهنگ انگشتر و آویز طلا در جعبه مخمل زیتونی برای هدیه‌ای خاص و به‌یادماندنی',
    ctaLabel: 'مشاهده ست‌های هدیه',
    targetCategory: 'sets',
    image: jewelrySetImg,
    gradientBg: 'from-[#221f1a] via-[#353d24] to-[#221f1a]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-rings',
    tag: 'فرم‌های ارگانیک',
    title: 'انگشترهای دست‌ساز',
    subtitle: 'چکش‌کاری و پرداخت ظریف',
    categoryId: 'rings',
    image: jewelryRingImg,
    surfaceGradient: 'from-[#2b2620] via-[#3b342b] to-[#566139]',
  },
  {
    id: 'quad-necklaces',
    tag: 'استایل روزمره',
    title: 'گردنبند و مدالیون',
    subtitle: 'آویزهای هنری و مروارید',
    categoryId: 'necklaces',
    image: jewelryNecklaceImg,
    surfaceGradient: 'from-[#24201a] via-[#3f3425] to-[#6e5225]',
  },
  {
    id: 'quad-bracelets',
    tag: 'ظرافت روی مچ',
    title: 'دستبند و بنگل',
    subtitle: 'کوبیده‌کاری و زنجیر ظریف',
    categoryId: 'bracelets',
    image: jewelryBraceletImg,
    surfaceGradient: 'from-[#23271c] via-[#3a4228] to-[#566139]',
  },
  {
    id: 'quad-earrings',
    tag: 'سبک و مجسمه‌ای',
    title: 'گوشواره‌های هنری',
    subtitle: 'طراحی ویژه بانوان و دختران جوان',
    categoryId: 'earrings',
    image: jewelryEarringsImg,
    surfaceGradient: 'from-[#2c2520] via-[#41362c] to-[#7a5d2e]',
  },
];

export const PARTNER_BRANDS_ROW_1: AtelierCollectionCard[] = [
  { id: 'c-mowj', name: 'Mowj Atelier', subtitle: 'انگشترهای موج چکشی' },
  { id: 'c-khorshid', name: 'Khorshid', subtitle: 'مدالیون‌های دست‌کوب' },
  { id: 'c-pechak', name: 'Pechak', subtitle: 'گوشواره‌های مجسمه‌ای' },
  { id: 'c-olive', name: 'Olive Craft', subtitle: 'بافت الهام‌گرفته از طبیعت' },
  { id: 'c-baroque', name: 'Baroque Pearl', subtitle: 'ترکیب طلا و مروارید' },
  { id: 'c-signet', name: 'Artisan Signet', subtitle: 'حلقه‌های مهر هنری' },
];

export const PARTNER_BRANDS_ROW_2: AtelierCollectionCard[] = [
  { id: 'c-bangle', name: 'Forged Bangle', subtitle: 'دستبندهای سندان‌کوب' },
  { id: 'c-minimal', name: 'Minimal Line', subtitle: 'زیورآلات ظریف روزمره' },
  { id: 'c-gift', name: 'Velvet Giftbox', subtitle: 'ست‌های هدیه کارگاهی' },
  { id: 'c-bespoke', name: 'Custom Sizing', subtitle: 'ساخت متناسب با سایز شما' },
  { id: 'c-studio', name: 'Bench Made', subtitle: 'طراحی و ساخت مستقیم طلاساز' },
  { id: 'c-18k', name: '750 Gold Craft', subtitle: 'درخشش گرم طلا ۱۸ عیار' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-rings',
    title: 'انگشترهای دست‌ساز و سیگنت',
    subtitle: 'رکاب‌های راحت با بافت چکش‌کاری و فرم‌های خاص',
    categoryId: 'rings',
    image: jewelryRingImg,
  },
  {
    id: 'spot-earrings',
    title: 'گوشواره‌ها و ست‌های هدیه',
    subtitle: 'سبک، ظریف و آماده تقدیم در جعبه مخملی',
    categoryId: 'earrings',
    image: jewelryEarringsImg,
  },
];
