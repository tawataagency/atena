export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  accentGold: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'atenajewellery',
  persianName: 'آتنا جولری',
  latinName: 'Atena Jewellery',
  domainTitle: 'طراحی و ساخت زیورآلات دست‌ساز طلا',
  slogan: 'ظرافت دست‌ساز، امضای استایل شخصی تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی آتنا جولری برای نمایش زیورآلات ظریف، هنری و دست‌ساز طلا شامل انگشتر، گردنبند، دستبند و گوشواره که با ایده‌پردازی و ساخت مستقیم هنرمند طلاساز شکل گرفته‌اند.',
  previewNotice: 'پیشنمایش طراحی؛ مشخصات، وزن، قیمت و موجودی زیورآلات نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/730748726_18016192790900124_2141248495172308741_n_23af4885.jpg`,
  palette: {
    primary: '#566139',
    primaryHover: '#444d2c',
    primarySoft: 'rgba(86, 97, 57, 0.11)',
    secondary: '#8d6620',
    accentGold: '#c99e48',
    background: '#faf9f6',
    surface: '#ffffff',
    surfaceAlt: '#f3f1ec',
    text: '#1d1a16',
    muted: '#635d53',
    border: '#e6e1d6',
    dark: '#221f1a',
    darkElevated: '#2d2923',
  },
  searchKeywords: [
    'انگشتر دست‌ساز',
    'گردنبند مدالیون',
    'دستبند بنگل',
    'گوشواره طلا',
    'ست هدیه',
    'مروارید باروک',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-accent-gold', palette.accentGold);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
