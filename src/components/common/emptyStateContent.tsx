// ===================================================================
// محتوى الحالات الفارغة لكل صفحة قائمة (نصوص + أيقونات + دعوات إجراء)
// مصدر واحد للحقيقة تستهلكه صفحات القوائم، لضمان اتساق النصوص والأيقونات.
// كُتبت النصوص بأسلوب UX Writing: واضحة، إيجابية، وتوجّه لخطوة تالية مفيدة.
// ===================================================================
import type { ReactNode } from 'react';
import type { EmptyStateProps } from './EmptyState';

/* ----------------------------- أيقونات ----------------------------- */
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const AcademicCapIcon = (
  <svg {...iconProps}>
    <path d="M22 10 12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c0 1.1 2.7 2.5 6 2.5s6-1.4 6-2.5v-5" />
    <path d="M22 10v6" />
  </svg>
);

const GlobePinIcon = (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
  </svg>
);

const VideoIcon = (
  <svg {...iconProps}>
    <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
    <path d="M15.5 10.5 21.5 7v10l-6-3.5" />
  </svg>
);

const CalendarIcon = (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="16" rx="2.5" />
    <path d="M3 9h18M8 3v4M16 3v4" />
    <path d="M8 14h.01M12 14h.01M16 14h.01" />
  </svg>
);

const ArticleIcon = (
  <svg {...iconProps}>
    <path d="M5 3h11l3 3v15a0 0 0 0 1 0 0H5a0 0 0 0 1 0 0z" />
    <path d="M8 8h6M8 12h8M8 16h5" />
  </svg>
);

const PlaneIcon = (
  <svg {...iconProps} style={{ transform: 'translate(-2px, 2px)' }}>
    <path d="M21 4.5c.8-.8.3-2-.8-1.8L4 6 2.2 6.4c-.9.2-1.1 1.4-.3 1.9L6 11l2.7 6.1c.4.9 1.7.8 2-.1L21 4.5z" />
    <path d="M6 11l5-2" />
  </svg>
);

const MapIcon = (
  <svg {...iconProps}>
    <path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4z" />
    <path d="M9 4v13M15 6.5v13" />
  </svg>
);

const MapPinIcon = (
  <svg {...iconProps}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

/* ----------------------- محتوى كل صفحة قائمة ----------------------- */
// نوع المحتوى = خصائص EmptyState عدا التغليف (يُحدّد عند الاستخدام)
type Content = Pick<EmptyStateProps, 'icon' | 'badge' | 'title' | 'description' | 'primaryAction' | 'secondaryAction'>;

export const emptyStateContent = {
  courses: {
    icon: AcademicCapIcon,
    badge: 'يُحدَّث قريباً',
    title: 'لا توجد دورات متاحة حالياً',
    description:
      'نُجهّز باقة جديدة من البرامج التدريبية المعتمدة بعناية. سجّل اهتمامك الآن أو اطلب برنامجاً مصمّماً خصيصاً ليناسب أهدافك المهنية، وسنوافيك فور إطلاق الدورات القادمة.',
    primaryAction: { label: 'اطلب برنامجاً مخصصاً', to: '/customized-training' },
    secondaryAction: { label: 'تواصل معنا', to: '/contact-us' },
  },
  inPerson: {
    icon: GlobePinIcon,
    badge: 'يُحدَّث قريباً',
    title: 'لا توجد برامج حضورية مجدولة حالياً',
    description:
      'نُحدّث جدول وجهاتنا التدريبية حول العالم باستمرار. أخبرنا بالمدينة والمجال الذي يهمّك، وسنرتّب لك برنامجاً حضورياً يلائم تطلعاتك في أرقى الوجهات.',
    primaryAction: { label: 'اطلب برنامجاً مخصصاً', to: '/customized-training' },
    secondaryAction: { label: 'تصفّح أماكن التدريب', to: '/training-locations' },
  },
  online: {
    icon: VideoIcon,
    badge: 'يُحدَّث قريباً',
    title: 'لا توجد دورات أونلاين متاحة حالياً',
    description:
      'نُعدّ جلسات بث مباشر تفاعلية جديدة مع نخبة من الخبراء. سجّل اهتمامك ليصلك جدول الدورات الرقمية القادمة فور إطلاقه، وابدأ التعلّم من أي مكان.',
    primaryAction: { label: 'اطلب برنامجاً مخصصاً', to: '/customized-training' },
    secondaryAction: { label: 'تواصل معنا', to: '/contact-us' },
  },
  events: {
    icon: CalendarIcon,
    badge: 'ترقّب الجديد',
    title: 'لا توجد فعاليات منشورة حالياً',
    description:
      'نُحضّر لمؤتمرات وورش عمل ولقاءات مهنية مميزة — عُد قريباً لمتابعة جديدنا، أو تواصل معنا لمعرفة المزيد.',
    primaryAction: { label: 'تواصل معنا', to: '/contact-us' },
    secondaryAction: { label: 'العودة للرئيسية', to: '/' },
  },
  blog: {
    icon: ArticleIcon,
    badge: 'محتوى قادم',
    title: 'لا توجد مقالات منشورة بعد',
    description:
      'نُعدّ لك محتوى ثرياً من المقالات والرؤى في عالم التدريب والتطوير المهني وسوق العمل. ترقّب أولى مقالاتنا قريباً، وفي هذه الأثناء اكتشف برامجنا التدريبية.',
    primaryAction: { label: 'اكتشف دوراتنا', to: '/courses' },
    secondaryAction: { label: 'العودة للرئيسية', to: '/' },
  },
  tourism: {
    icon: PlaneIcon,
    badge: 'يُحدَّث قريباً',
    title: 'لا توجد برامج سياحة تدريبية حالياً',
    description:
      'نُصمّم رحلات تدريبية تجمع بين التعلّم الاحترافي واستكشاف أجمل الوجهات العالمية والتشبيك الدولي. تواصل معنا لتفصيل تجربتك الخاصة بما يلائم فريقك وأهدافك.',
    primaryAction: { label: 'اطلب برنامجاً مخصصاً', to: '/customized-training' },
    secondaryAction: { label: 'تواصل معنا', to: '/contact-us' },
  },
  locations: {
    icon: MapIcon,
    badge: 'يُحدَّث قريباً',
    title: 'لا توجد وجهات تدريبية متاحة حالياً',
    description:
      'نعمل على إضافة وجهاتنا التدريبية حول العالم. هل تبحث عن وجهة محددة لم تجدها؟ تواصل معنا وسنُنسّق لك برنامجاً تدريبياً في المدينة التي تختارها.',
    primaryAction: { label: 'تواصل معنا', to: '/contact-us' },
    secondaryAction: { label: 'العودة للرئيسية', to: '/' },
  },
} satisfies Record<string, Content>;

export type EmptyStateKey = keyof typeof emptyStateContent;

/* ------------- حالة فارغة ديناميكية لبرامج مدينة معيّنة ------------- */
export function cityCoursesEmptyState(cityName: string): Content {
  return {
    icon: MapPinIcon,
    badge: 'يُحدَّث قريباً',
    title: `لا توجد برامج تدريبية مجدولة حالياً في ${cityName}`,
    description:
      'لم تُجدول بعد أي برامج في هذه الوجهة. استكشف بقية وجهاتنا التدريبية حول العالم، أو اطلب برنامجاً مخصصاً يُنظَّم خصيصاً لك في هذه المدينة الساحرة.',
    primaryAction: { label: 'اطلب برنامجاً مخصصاً', to: '/customized-training' },
    secondaryAction: { label: 'كل أماكن التدريب', to: '/training-locations' },
  };
}

/* ------ صفحات بحالة "قيد الإعداد": السياسات + النسخة الإنجليزية ------ */
// تُعرض على روابط الفوتر (السياسات) ومبدّل اللغة، إلى أن يُكتب محتواها الفعلي.

const ShieldIcon = (
  <svg {...iconProps}>
    <path d="M12 3 4 6v6c0 5 3.5 7.5 8 9 4.5-1.5 8-4 8-9V6l-8-3z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const TermsIcon = (
  <svg {...iconProps}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
    <path d="M9 13h6M9 17h6" />
  </svg>
);

const BookIcon = (
  <svg {...iconProps}>
    <path d="M12 6.5C10.5 5 7.5 4.5 4 5v13c3.5-.5 6.5 0 8 1.5 1.5-1.5 4.5-2 8-1.5V5c-3.5-.5-6.5 0-8 1.5z" />
    <path d="M12 6.5v13" />
  </svg>
);

const UsersIcon = (
  <svg {...iconProps}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    <path d="M16 5.2a3 3 0 0 1 0 5.6" />
    <path d="M21 20c0-2.5-1.6-4.6-4-5.4" />
  </svg>
);

const LanguageIcon = (
  <svg {...iconProps}>
    <path d="M4 5h7" />
    <path d="M7 4c0 4.5-2 7.5-5 9" />
    <path d="M5 9c0 2 2 3.6 5 4.5" />
    <path d="m12 20 4-9 4 9" />
    <path d="M13.2 17h5.6" />
  </svg>
);

export const pagePlaceholders = {
  privacy: {
    icon: ShieldIcon,
    badge: 'حماية متكاملة',
    title: 'بياناتك الشخصية في أمان تام معنا',
    description:
      'نقوم حالياً بتحديث سياسة الخصوصية لتتوافق مع أعلى المعايير المعتمدة في حماية البيانات الرقمية. نحن نلتزم بالشفافية المطلقة، ونضع سرية معلوماتك على رأس أولوياتنا لضمان تجربة آمنة وموثوقة.',
    primaryAction: { label: 'العودة للرئيسية', to: '/' },
    secondaryAction: { label: 'لديك استفسار؟ تواصل معنا', to: '/contact-us' },
  },
  terms: {
    icon: TermsIcon,
    badge: 'شفافية ومصداقية',
    title: 'نُجهّز ضوابط تضمن لك بيئة تدريبية عادلة',
    description:
      'تخضع الشروط والأحكام الخاصة بالأكاديمية لمراجعة قانونية دقيقة، لضمان وضوح الإجراءات وشفافية الخدمات. نهدف إلى بناء بيئة موثوقة تحفظ حقوقك وتضمن سلاسة رحلتك التعليمية معنا.',
    primaryAction: { label: 'استكشف برامجنا', to: '/courses' },
    secondaryAction: { label: 'العودة للرئيسية', to: '/' },
  },
  guidelines: {
    icon: BookIcon,
    badge: 'دليلك للنجاح',
    title: 'مكتبة الأدلة الإرشادية قيد التجهيز',
    description:
      'يعكف خبراؤنا على تصميم مواد إرشادية شاملة ومبسّطة لتأخذ بيدك خطوة بخطوة. هدفنا أن نضمن لك تحقيق أقصى استفادة ممكنة من منصتنا الرقمية وبرامجنا التدريبية بكل سهولة ويسر.',
    primaryAction: { label: 'تصفح دوراتنا', to: '/courses' },
    secondaryAction: { label: 'العودة للرئيسية', to: '/' },
  },
  beneficiary: {
    icon: UsersIcon,
    badge: 'حقوقك أولوية',
    title: 'نصيغ ميثاقاً يركز على نجاحك كمتدرب',
    description:
      'نعمل على توثيق "سياسة المستفيد" لتكون مرجعاً شفافاً يبيّن حقوقك والتزاماتنا بتقديم أعلى درجات الجودة في التدريب. نحن هنا لخدمتك، والتزامنا بنجاحك هو الأساس الذي نبني عليه برامجنا.',
    primaryAction: { label: 'تواصل معنا للاستفسار', to: '/contact-us' },
    secondaryAction: { label: 'العودة للرئيسية', to: '/' },
  },
  english: {
    icon: LanguageIcon,
    badge: 'Coming Soon',
    title: 'We are expanding our digital horizons',
    description:
      'To deliver our high standard of professional training globally, we are carefully crafting the full English experience of Al-Masar Academy. Thank you for your patience.\n(نعمل حالياً على إطلاق النسخة الإنجليزية بمعايير احترافية تعكس جودة تدريبنا).',
    primaryAction: { label: 'Continue in Arabic (الرئيسية)', to: '/' },
    secondaryAction: { label: 'Contact Us (تواصل معنا)', to: '/contact-us' },
  },
} satisfies Record<string, Content>;

export type PagePlaceholderKey = keyof typeof pagePlaceholders;

// تصدير الأيقونات للاستخدام المباشر إن لزم
export const emptyStateIcons: Record<string, ReactNode> = {
  AcademicCapIcon,
  GlobePinIcon,
  VideoIcon,
  CalendarIcon,
  ArticleIcon,
  PlaneIcon,
  MapIcon,
  MapPinIcon,
};
