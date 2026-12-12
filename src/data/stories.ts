import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'gem'
  | 'sun'
  | 'feather'
  | 'gift'
  | 'hammer'
  | 'award'
  | 'heart';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-mowj',
    title: 'انگشتر موج',
    icon: 'gem',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'انگشتر دست‌ساز موج چکشی',
        caption: 'فرم ارگانیک با انحنای راحت روی انگشت و بافت طبیعی کارگاه آتنا جولری.',
        accentLabel: 'طراحی اختصاصی',
        targetProductId: 'atena-ring-mowj',
        gradientClass: 'from-[#221f1a] via-[#3a4227] to-[#221f1a]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع رنگ و سایز در صفحه محصول',
        caption: 'پیش از افزودن به سبد خرید می‌توانید سایز، وزن تقریبی و موجودی نمونه را انتخاب کنید.',
        accentLabel: 'انتخاب سایز',
        targetProductId: 'atena-ring-mowj',
        gradientClass: 'from-[#221f1a] via-[#4a3b22] to-[#221f1a]',
      },
    ],
  },
  {
    id: 'story-medallion',
    title: 'مدالیون خورشید',
    icon: 'sun',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'آویزهای دست‌کوب با زنجیر ظریف',
        caption: 'انتخاب بین طول زنجیر ۴۲ و ۴۸ سانتی‌متری برای هماهنگی با استایل شخصی شما.',
        accentLabel: 'کلکسیون گردنبند',
        targetProductId: 'atena-necklace-khorshid',
        gradientClass: 'from-[#262019] via-[#5c4522] to-[#221f1a]',
      },
    ],
  },
  {
    id: 'story-bangle',
    title: 'بنگل کوبیده',
    icon: 'hammer',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ساخت مستقیم روی سندان طلاسازی',
        caption: 'بنگل تک‌خط کوبیده با لبه‌های نرم و بدون نیاز به قفل برای استفاده روزانه.',
        accentLabel: 'هنر دست طلاساز',
        targetProductId: 'atena-bracelet-bargu',
        gradientClass: 'from-[#221f1a] via-[#444d2c] to-[#1f1c18]',
      },
    ],
  },
  {
    id: 'story-earrings',
    title: 'گوشواره پیچک',
    icon: 'feather',
    badge: 'محبوب',
    slides: [
      {
        id: 'st-4-1',
        headline: 'خطوط مجسمه‌ای و وزن بسیار سبک',
        caption: 'گوشواره پیچک ارگانیک در دو پرداخت صیقلی و مات کارگاهی.',
        accentLabel: 'ظرافت زنانه',
        targetProductId: 'atena-earrings-pechak',
        gradientClass: 'from-[#2b241d] via-[#4b3c28] to-[#221f1a]',
      },
    ],
  },
  {
    id: 'story-giftset',
    title: 'ست هدیه',
    icon: 'gift',
    slides: [
      {
        id: 'st-5-1',
        headline: 'هدیه‌ای ماندگار در جعبه مخمل زیتونی',
        caption: 'ست هماهنگ انگشتر ظریف و آویز مدالیون برای مناسبت‌های خاص.',
        accentLabel: 'بسته‌بندی هدیه',
        targetProductId: 'atena-set-hedieh',
        gradientClass: 'from-[#221f1a] via-[#3d4629] to-[#221f1a]',
      },
    ],
  },
  {
    id: 'story-pearl',
    title: 'مروارید باروک',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-6-1',
        headline: 'پیوند لطیف طلای زرد و مروارید',
        caption: 'هر مروارید باروک فرم خاص خود را دارد و هیچ دو آویزی کاملاً یکسان نیستند.',
        accentLabel: 'تک‌نسخه‌ای',
        targetProductId: 'atena-necklace-morvarid',
        gradientClass: 'from-[#26231d] via-[#4f4738] to-[#221f1a]',
      },
    ],
  },
  {
    id: 'story-signet',
    title: 'انگشتر سیگنت',
    icon: 'award',
    slides: [
      {
        id: 'st-7-1',
        headline: 'طراحی مینیمال با قابلیت حکاکی ظریف',
        caption: 'سیگنت مهر هنری مناسب استفاده تکی یا ترکیبی کنار رینگ‌های باریک.',
        accentLabel: 'کلاسیک مدرن',
        targetProductId: 'atena-ring-muhr',
        gradientClass: 'from-[#221f1a] via-[#513d20] to-[#221f1a]',
      },
    ],
  },
  {
    id: 'story-olive',
    title: 'برگ زیتون',
    icon: 'heart',
    slides: [
      {
        id: 'st-8-1',
        headline: 'دستبند ظریف با الهام از طبیعت',
        caption: 'پلاک برگ قلم‌زده روی زنجیر نرم با حلقه تنظیم سایز ۱۷ تا ۱۹ سانتی‌متر.',
        accentLabel: 'هدیه ظریف',
        targetProductId: 'atena-bracelet-zanjir',
        gradientClass: 'from-[#21241a] via-[#444d2c] to-[#221f1a]',
      },
    ],
  },
];
