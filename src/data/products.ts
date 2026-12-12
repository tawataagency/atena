import type { CategoryId } from './categories';

import jewelryRingImg from '../assets/images/jewelry_ring_sculpted_1797062673703.jpg';
import jewelryNecklaceImg from '../assets/images/jewelry_necklace_pendant_1797062676414.jpg';
import jewelryBraceletImg from '../assets/images/jewelry_bracelet_bangle_1797062676848.jpg';
import jewelryEarringsImg from '../assets/images/jewelry_earrings_hoop_1797062677632.jpg';
import jewelrySetImg from '../assets/images/jewelry_set_giftbox_1797062677046.jpg';
import signetRingSvg from '../assets/images/jewelry_signet_ring.svg';
import pearlNecklaceSvg from '../assets/images/jewelry_pearl_necklace.svg';
import oliveBraceletSvg from '../assets/images/jewelry_olive_bracelet.svg';
import minimalStudsSvg from '../assets/images/jewelry_minimal_studs.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'atena-ring-mowj',
    title: 'انگشتر دست‌ساز طلا ۱۸ عیار مدل موج چکشی',
    englishModel: 'Atena Hammered Wave Ring',
    brandName: 'Atena Jewellery',
    categoryId: 'rings',
    categoryLabel: 'انگشترهای دست‌ساز',
    image: jewelryRingImg,
    gallery: [jewelryRingImg, jewelrySetImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'طراحی اختصاصی',
    bestSellerRank: 1,
    shortDescription:
      'انگشتر دست‌ساز با انحنای موج‌دار و بافت چکش‌کاری ظریف؛ مناسب استفاده روزمره و ست کردن لایه‌ای.',
    fullDescription:
      'مدل نمونه «موج چکشی» نمادی از امضای کارگاهی آتنا جولری است که با چکش‌کاری دستی روی سندان فرم می‌گیرد. انحنای ملایم رکاب به‌خوبی روی انگشت می‌نشیند و بازتاب نور از بافت طبیعی طلا، جلوه‌ای گرم و هنری می‌آفریند. مشخصات وزن، سایز و قیمت این صفحه برای پیش‌نمایش طراحی تنظیم شده‌اند.',
    variants: [
      {
        id: 'mowj-yellow-54',
        label: 'طلای زرد · سایز ۵۴ (نمونه)',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'سایز و وزن نمونه',
        optionValue: 'سایز ۵۴ · حدود ۲.۸ گرم',
        price: 24800000,
        originalPrice: 26500000,
        stock: 3,
        image: jewelryRingImg,
      },
      {
        id: 'mowj-yellow-56',
        label: 'طلای زرد · سایز ۵۶ (نمونه)',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'سایز و وزن نمونه',
        optionValue: 'سایز ۵۶ · حدود ۳.۱ گرم',
        price: 27200000,
        originalPrice: 28900000,
        stock: 2,
        image: jewelryRingImg,
      },
      {
        id: 'mowj-rose-52',
        label: 'رزگلد · سایز ۵۲ (نمونه)',
        colorName: 'رزگلد ۱۸ عیار',
        colorHex: '#C98A7B',
        optionGroupLabel: 'سایز و وزن نمونه',
        optionValue: 'سایز ۵۲ · حدود ۲.۷ گرم',
        price: 24200000,
        stock: 0,
        image: jewelryRingImg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۷۵۰ (طلای ۱۸ عیار — اطلاعات نمایشی)' },
      { label: 'روش ساخت', value: 'شکل‌دهی و چکش‌کاری دستی توسط طلاساز' },
      { label: 'پرداخت سطح', value: 'بافت ارگانیک نیمه‌مات با لبه‌های صیقلی' },
      { label: 'وزن تقریبی نمونه', value: '۲.۷ تا ۳.۱ گرم (بسته به سایز انتخابی)' },
      { label: 'بسته‌بندی', value: 'جعبه مخملی کارگاهی آتنا جولری' },
    ],
    faqs: [
      {
        question: 'چطور سایز مناسب انگشتر را انتخاب کنم؟',
        answer:
          'در سفارش‌های واقعی می‌توانید قطر داخلی یک انگشتر اندازه خودتان را به میلی‌متر اندازه‌گیری کنید یا از راهنمای سایز در مجله آتنا جولری کمک بگیرید.',
      },
      {
        question: 'آیا امکان ساخت این مدل در سایزهای دیگر وجود دارد؟',
        answer:
          'در این پیش‌نمایش سه نسخه نمونه برای نمایش انتخاب رنگ و سایز قرار گرفته‌اند؛ ساختار طراحی‌های دست‌ساز بر اساس سایز دست شما قابل تنظیم است.',
      },
    ],
  },
  {
    id: 'atena-necklace-khorshid',
    title: 'گردنبند مدالیون دست‌ساز طلا ۱۸ عیار مدل خورشید',
    englishModel: 'Atena Sun Medallion Necklace',
    brandName: 'Atena Jewellery',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و مدالیون',
    image: jewelryNecklaceImg,
    gallery: [jewelryNecklaceImg, jewelrySetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'آویز سکه ارگانیک با بافت دست‌کوب و زنجیر ظریف رول‌و؛ طراحی مینیمال برای استایل روزمره و مجلسی.',
    fullDescription:
      'مدالیون «خورشید» با پرداخت مات و لبه‌های نامتقارن دست‌ساز، حس صمیمیت کار دست هنرمند را در ساده‌ترین فرم منتقل می‌کند. طول‌های متفاوت زنجیر امکان لایه‌لایه بستن با دیگر گردنبندهای ظریف را فراهم می‌سازد.',
    variants: [
      {
        id: 'khorshid-42',
        label: 'طلای زرد · زنجیر ۴۲ سانتی‌متر',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'طول زنجیر نمونه',
        optionValue: '۴۲ سانتی‌متر · حدود ۳.۹ گرم',
        price: 34500000,
        originalPrice: 36800000,
        stock: 4,
        image: jewelryNecklaceImg,
      },
      {
        id: 'khorshid-48',
        label: 'طلای زرد · زنجیر ۴۸ سانتی‌متر',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'طول زنجیر نمونه',
        optionValue: '۴۸ سانتی‌متر · حدود ۴.۳ گرم',
        price: 37900000,
        stock: 2,
        image: jewelryNecklaceImg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۷۵۰ (طلای ۱۸ عیار — اطلاعات نمایشی)' },
      { label: 'نوع زنجیر', value: 'ظریف حلقه‌ای با قفل طوطی' },
      { label: 'قطر پلاک نمونه', value: 'حدود ۱۴ میلی‌متر با بافت چکشی' },
      { label: 'وزن تقریبی نمونه', value: '۳.۹ تا ۴.۳ گرم' },
    ],
    faqs: [
      {
        question: 'طول ۴۲ یا ۴۸ سانتی‌متر کجا قرار می‌گیرد؟',
        answer:
          'زنجیر ۴۲ سانتی‌متری روی استخوان ترقوه می‌نشیند و زنجیر ۴۸ سانتی‌متری کمی پایین‌تر و مناسب استفاده روی لباس‌های یقه بسته یا لایه‌سازی است.',
      },
    ],
  },
  {
    id: 'atena-bracelet-bargu',
    title: 'دستبند بنگل دست‌ساز طلا ۱۸ عیار مدل تک‌خط کوبیده',
    englishModel: 'Atena Forged Cuff Bangle',
    brandName: 'Atena Jewellery',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و بنگل',
    image: jewelryBraceletImg,
    gallery: [jewelryBraceletImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'بنگل باز ظریف با لبه‌های گرد و سطح چکش‌کاری‌شده، طراحی‌شده برای نشست راحت روی مچ.',
    fullDescription:
      'این دستبند بنگل بدون نیاز به قفل و با انعطاف سنجیده طراحی شده است تا به‌سادگی روی مچ قرار بگیرد. ترکیب سطح کوبیده‌کاری دستی با درخشش گرم طلا، آن را به یک قطعه ماندگار برای کلکسیون شخصی تبدیل می‌کند.',
    variants: [
      {
        id: 'bangle-s',
        label: 'طلای زرد · سایز کوچک (S)',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'اندازه مچ نمونه',
        optionValue: 'محیط ۱۵ تا ۱۶.۵ سانتی‌متر · حدود ۵.۲ گرم',
        price: 44600000,
        originalPrice: 47200000,
        stock: 2,
        image: jewelryBraceletImg,
      },
      {
        id: 'bangle-m',
        label: 'طلای زرد · سایز متوسط (M)',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'اندازه مچ نمونه',
        optionValue: 'محیط ۱۶.۵ تا ۱۸ سانتی‌متر · حدود ۵.۶ گرم',
        price: 47900000,
        stock: 3,
        image: jewelryBraceletImg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۷۵۰ (طلای ۱۸ عیار — اطلاعات نمایشی)' },
      { label: 'فرم ساخت', value: 'بنگل باز با انتهای صیقلی و ضدخراش' },
      { label: 'ضخامت شمش', value: 'حدود ۲.۴ میلی‌متر (طراحی ظریف)' },
      { label: 'وزن تقریبی نمونه', value: '۵.۲ تا ۵.۶ گرم' },
    ],
    faqs: [
      {
        question: 'آیا بنگل هنگام استفاده روزمره تغییر شکل می‌دهد؟',
        answer:
          'چکش‌کاری سرد در فرآیند طلاسازی به فلز استحکام بیشتری می‌دهد؛ با این حال بهتر است هنگام فعالیت‌های سنگین ورزشی دستبند را جدا کنید.',
      },
    ],
  },
  {
    id: 'atena-earrings-pechak',
    title: 'گوشواره دست‌ساز طلا ۱۸ عیار مدل پیچک ارگانیک',
    englishModel: 'Atena Sculptural Drop Earrings',
    brandName: 'Atena Jewellery',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره هنری',
    image: jewelryEarringsImg,
    gallery: [jewelryEarringsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'گوشواره‌های مجسمه‌ای سبک با خطوط موج‌دار و قفل میخی مطمئن برای استفاده طولانی‌مدت.',
    fullDescription:
      'گوشواره «پیچک ارگانیک» با الهام از فرم‌های سیال طبیعت و به‌صورت جفت دست‌ساز فرم داده شده است. وزن متعادل آن باعث می‌شود در طول روز احساس کشیدگی روی گوش ایجاد نکند.',
    variants: [
      {
        id: 'pechak-yellow',
        label: 'طلای زرد صیقلی',
        colorName: 'طلای زرد صیقلی',
        colorHex: '#D4AF37',
        optionGroupLabel: 'پرداخت و وزن نمونه',
        optionValue: 'میخی استاندارد · حدود ۳.۴ گرم',
        price: 29600000,
        originalPrice: 31800000,
        stock: 4,
        image: jewelryEarringsImg,
      },
      {
        id: 'pechak-matte',
        label: 'طلای زرد برس‌خورده مات',
        colorName: 'طلای مات کارگاهی',
        colorHex: '#B8923A',
        optionGroupLabel: 'پرداخت و وزن نمونه',
        optionValue: 'میخی استاندارد · حدود ۳.۴ گرم',
        price: 29900000,
        stock: 2,
        image: jewelryEarringsImg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۷۵۰ (طلای ۱۸ عیار — اطلاعات نمایشی)' },
      { label: 'نوع قفل', value: 'میخی طلا ۱۸ عیار با پشت‌گوشی پروانه‌ای' },
      { label: 'ارتفاع تقریبی', value: 'حدود ۲۲ میلی‌متر' },
      { label: 'وزن تقریبی جفت', value: '۳.۴ گرم (نمونه)' },
    ],
    faqs: [
      {
        question: 'تفاوت پرداخت صیقلی و برس‌خورده مات در چیست؟',
        answer:
          'در نسخه برس‌خورده، سطح طلا درخشش مخملی و ملایم‌تری دارد؛ نسخه صیقلی بازتاب نور شفاف‌تر و کلاسیک‌تری ایجاد می‌کند.',
      },
    ],
  },
  {
    id: 'atena-set-hedieh',
    title: 'ست هدیه دست‌ساز آتنا (انگشتر ظریف و گردنبند مدالیون)',
    englishModel: 'Atena Atelier Gift Set',
    brandName: 'Atena Jewellery',
    categoryId: 'sets',
    categoryLabel: 'ست‌های هدیه',
    image: jewelrySetImg,
    gallery: [jewelrySetImg, jewelryRingImg, jewelryNecklaceImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد هدیه',
    bestSellerRank: 5,
    shortDescription:
      'ترکیب هماهنگ انگشتر باریک دست‌ساز و گردنبند مدالیون در جعبه مخمل زیتونی کارگاهی.',
    fullDescription:
      'این ست هدیه برای مناسبت‌های خاص و تقدیم یادگاری ماندگار آماده شده است. انگشتر ظریف بافت‌دار و گردنبند مدالیون مینیمال در کنار بسته‌بندی مخملی هم‌رنگ با هویت آتنا جولری ارائه می‌شوند.',
    variants: [
      {
        id: 'set-hedieh-54',
        label: 'طلای زرد · سایز انگشتر ۵۴',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'بسته‌بندی و سایز نمونه',
        optionValue: 'سایز ۵۴ + جعبه مخمل زیتونی · حدود ۵.۴ گرم',
        price: 46800000,
        originalPrice: 49500000,
        stock: 2,
        image: jewelrySetImg,
      },
      {
        id: 'set-hedieh-56',
        label: 'طلای زرد · سایز انگشتر ۵۶',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'بسته‌بندی و سایز نمونه',
        optionValue: 'سایز ۵۶ + جعبه مخمل زیتونی · حدود ۵.۶ گرم',
        price: 48400000,
        stock: 1,
        image: jewelrySetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: '۱ عدد انگشتر ظریف + ۱ عدد گردنبند مدالیون' },
      { label: 'عیار نمونه', value: '۷۵۰ (طلای ۱۸ عیار — اطلاعات نمایشی)' },
      { label: 'بسته‌بندی ویژه', value: 'جعبه مخمل زیتونی اختصاصی آتنا جولری' },
      { label: 'وزن مجموع نمونه', value: '۵.۴ تا ۵.۶ گرم' },
    ],
    faqs: [
      {
        question: 'آیا امکان تهیه جداگانه هر قطعه وجود دارد؟',
        answer:
          'بله، در دسته‌بندی‌های انگشتر و گردنبند می‌توانید نمونه‌های مشابه را به‌صورت تکی نیز بررسی کنید.',
      },
    ],
  },
  {
    id: 'atena-ring-muhr',
    title: 'انگشتر سیگنت ظریف طلا ۱۸ عیار مدل مهر هنری',
    englishModel: 'Atena Artisan Signet Ring',
    brandName: 'Atena Jewellery',
    categoryId: 'rings',
    categoryLabel: 'انگشترهای دست‌ساز',
    image: signetRingSvg,
    gallery: [signetRingSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'انگشتر سیگنت بیضی با طراحی ظریف و زنانه؛ مناسب انگشت کوچک یا انگشت میانی.',
    fullDescription:
      'سیگنت «مهر هنری» برداشتی مدرن و ظریف از انگشترهای کلاسیک مهر است که با سطح مسطح و لبه‌های نرم دست‌تراش، به‌تنهایی یا کنار حلقه باریک جلوه زیبایی دارد.',
    variants: [
      {
        id: 'muhr-53',
        label: 'طلای زرد · سایز ۵۳',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'سایز و وزن نمونه',
        optionValue: 'سایز ۵۳ · حدود ۳.۳ گرم',
        price: 28900000,
        originalPrice: 30600000,
        stock: 3,
        image: signetRingSvg,
      },
      {
        id: 'muhr-55',
        label: 'طلای زرد · سایز ۵۵',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'سایز و وزن نمونه',
        optionValue: 'سایز ۵۵ · حدود ۳.۶ گرم',
        price: 31400000,
        stock: 2,
        image: signetRingSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۷۵۰ (طلای ۱۸ عیار — اطلاعات نمایشی)' },
      { label: 'طراحی رویه', value: 'بیضی مسطح قابل حکاکی ظریف' },
      { label: 'وزن تقریبی نمونه', value: '۳.۳ تا ۳.۶ گرم' },
    ],
    faqs: [
      {
        question: 'آیا تصویر این محصول تصویرسازی گرافیکی است؟',
        answer:
          'بله، در این پیش‌نمایش برای نمایش تنوع مدل‌ها در کنار عکاسی‌های استودیویی، از تصویرسازی گرافیکی هماهنگ نیز استفاده شده است.',
      },
    ],
  },
  {
    id: 'atena-necklace-morvarid',
    title: 'گردنبند مینیمال طلا ۱۸ عیار با مروارید پرورشی باروک',
    englishModel: 'Atena Baroque Pearl Necklace',
    brandName: 'Atena Jewellery',
    categoryId: 'necklaces',
    categoryLabel: 'گردنبند و مدالیون',
    image: pearlNecklaceSvg,
    gallery: [pearlNecklaceSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'ترکیب لطیف زنجیر طلا ۱۸ عیار و تک‌مروارید نامتقارن باروک با حلقه دست‌ساز.',
    fullDescription:
      'هر مروارید باروک شکل منحصربه‌فرد خود را دارد؛ اتصال مستقیم آن به زنجیر ظریف طلا، گردنبندی سبک و شاعرانه برای استایل‌های بهاری و رسمی می‌سازد.',
    variants: [
      {
        id: 'morvarid-std',
        label: 'طلای زرد + مروارید طبیعی نمونه (۴۲ سانتی‌متر)',
        colorName: 'طلای زرد و مروارید سفید',
        colorHex: '#EAE3D2',
        optionGroupLabel: 'مشخصات نمونه',
        optionValue: '۴۲ سانتی‌متر · حدود ۲.۶ گرم طلا',
        price: 23400000,
        originalPrice: 25200000,
        stock: 5,
        image: pearlNecklaceSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۷۵۰ (طلای ۱۸ عیار — اطلاعات نمایشی)' },
      { label: 'نگین / متریال مکمل', value: 'مروارید پرورشی فرم باروک (نمونه)' },
      { label: 'طول زنجیر', value: '۴۲ سانتی‌متر با حلقه تنظیم کوتاه‌تر' },
    ],
    faqs: [
      {
        question: 'چگونه از مروارید کنار طلا مراقبت کنیم؟',
        answer:
          'بهتر است عطر و کرم پیش از بستن گردنبند استفاده شوند و پس از استفاده با دستمال نرم و خشک تمیز گردد.',
      },
    ],
  },
  {
    id: 'atena-bracelet-zanjir',
    title: 'دستبند زنجیری ظریف طلا ۱۸ عیار با پلاک برگ زیتون',
    englishModel: 'Atena Olive Leaf Bracelet',
    brandName: 'Atena Jewellery',
    categoryId: 'bracelets',
    categoryLabel: 'دستبند و بنگل',
    image: oliveBraceletSvg,
    gallery: [oliveBraceletSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'دستبند سبک روزمره با پلاک برگ دست‌تراش و حلقه رگلاژ ۱۷ تا ۱۹ سانتی‌متر.',
    fullDescription:
      'پلاک برگ زیتون با رگه‌های ظریف قلم‌زده و زنجیر بسیار نرم، گزینه‌ای ظریف برای هدیه دادن و استفاده همیشگی در کنار ساعت یا بنگل است.',
    variants: [
      {
        id: 'olive-bracelet-std',
        label: 'طلای زرد · قابل تنظیم ۱۷ تا ۱۹ سانتی‌متر',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'اندازه نمونه',
        optionValue: '۱۷ تا ۱۹ سانتی‌متر · حدود ۲.۱ گرم',
        price: 19200000,
        stock: 6,
        image: oliveBraceletSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۷۵۰ (طلای ۱۸ عیار — اطلاعات نمایشی)' },
      { label: 'طول قابل تنظیم', value: '۱۷ تا ۱۹ سانتی‌متر' },
      { label: 'وزن تقریبی نمونه', value: '۲.۱ گرم' },
    ],
    faqs: [],
  },
  {
    id: 'atena-earrings-noghte',
    title: 'گوشواره میخی مینیمال طلا ۱۸ عیار مدل نقطه و خط',
    englishModel: 'Atena Minimal Stud Earrings',
    brandName: 'Atena Jewellery',
    categoryId: 'earrings',
    categoryLabel: 'گوشواره هنری',
    image: minimalStudsSvg,
    gallery: [minimalStudsSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'گوشواره‌های سبک هندسی برای سوراخ اول یا دوم گوش با فرم کشیده و امروزی.',
    fullDescription:
      'مدل «نقطه و خط» برای علاقه‌مندان به زیورآلات بسیار سبک و هندسی طراحی شده است تا به‌تنهایی یا همراه گوشواره‌های حلقه‌ای جلوه‌ای مدرن ایجاد کند.',
    variants: [
      {
        id: 'noghte-std',
        label: 'طلای زرد ۱۸ عیار · جفت کامل',
        colorName: 'طلای زرد ۱۸ عیار',
        colorHex: '#D4AF37',
        optionGroupLabel: 'ابعاد و وزن نمونه',
        optionValue: 'طول ۱۴ میلی‌متر · حدود ۱.۶ گرم',
        price: 14900000,
        originalPrice: 16200000,
        stock: 7,
        image: minimalStudsSvg,
      },
    ],
    specs: [
      { label: 'عیار نمونه', value: '۷۵۰ (طلای ۱۸ عیار — اطلاعات نمایشی)' },
      { label: 'نوع قفل', value: 'میخی استاندارد' },
      { label: 'وزن تقریبی جفت', value: '۱.۶ گرم (نمونه)' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
