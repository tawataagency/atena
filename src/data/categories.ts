export type CategoryId =
  | 'all'
  | 'rings'
  | 'necklaces'
  | 'bracelets'
  | 'earrings'
  | 'sets';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه زیورآلات',
    shortTitle: 'همه',
    description: 'نمایش تمام طراحی‌های دست‌ساز طلا و جواهرات نمونه آتنا جولری',
  },
  {
    id: 'rings',
    title: 'انگشترهای دست‌ساز',
    shortTitle: 'انگشتر',
    description: 'انگشترهای ظریف، چکش‌کاری‌شده و سیگنت با فرم‌های ارگانیک',
  },
  {
    id: 'necklaces',
    title: 'گردنبند و مدالیون',
    shortTitle: 'گردنبند',
    description: 'زنجیرهای ظریف و آویزهای هنری الهام‌گرفته از طبیعت',
  },
  {
    id: 'bracelets',
    title: 'دستبند و بنگل',
    shortTitle: 'دستبند',
    description: 'بنگل‌های کوبیده‌کاری دستی و دستبندهای زنجیری روزمره',
  },
  {
    id: 'earrings',
    title: 'گوشواره هنری',
    shortTitle: 'گوشواره',
    description: 'گوشواره‌های حلقه‌ای، پیچک و میخی ظریف و سبک',
  },
  {
    id: 'sets',
    title: 'ست‌های هدیه',
    shortTitle: 'ست هدیه',
    description: 'ترکیب هماهنگ زیورآلات در بسته‌بندی ویژه هدیه',
  },
];
