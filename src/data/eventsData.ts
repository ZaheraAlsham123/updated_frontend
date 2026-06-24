// ===================================================================
// بيانات افتراضية (mock): الفعاليات والأخبار
//   eventsData : قائمة الفعاليات المعروضة في صفحة الفعاليات وصفحة التفاصيل.
// منقولة حرفياً من مشروع Next (utils/eventsData.ts) للحفاظ على التطابق.
// ===================================================================

export interface EventItem {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  publishDate: string;
  location: string;
  status: string;
}

export const eventsData: EventItem[] = [
  {
    id: 1,
    title: 'تخريج الدفعة السادسة من برنامج إعداد القادة',
    excerpt: 'احتفلت الأكاديمية بتخريج 50 متدرباً من برنامج إعداد القادة بحضور نخبة من رواد الأعمال والشخصيات البارزة في حفل استثنائي.',
    category: 'أخبار الأكاديمية',
    coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop',
    publishDate: '10 مايو 2026',
    location: 'فندق الريتز كارلتون',
    status: 'مكتمل'
  },
  {
    id: 2,
    title: 'مؤتمر مستقبل الموارد البشرية 2026',
    excerpt: 'استضافت الأكاديمية المؤتمر السنوي للموارد البشرية لمناقشة أحدث استراتيجيات التوظيف بمشاركة خبراء من 15 دولة.',
    category: 'مؤتمرات',
    coverImage: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800&auto=format&fit=crop',
    publishDate: '28 أبريل 2026',
    location: 'مركز المعارض الدولي',
    status: 'مكتمل'
  },
  {
    id: 3,
    title: 'توقيع اتفاقية تعاون مع جامعة أكسفورد',
    excerpt: 'خطوة استراتيجية جديدة للأكاديمية بتوقيع شراكة علمية لتقديم برامج تدريبية مشتركة ومعتمدة دولياً.',
    category: 'إنجازات وشراكات',
    coverImage: '/image.png',
    publishDate: '15 أبريل 2026',
    location: 'المقر الرئيسي',
    status: 'مكتمل'
  },
  {
    id: 4,
    title: 'ورشة عمل الذكاء الاصطناعي في الأعمال',
    excerpt: 'جلسة تفاعلية عملية استهدفت المدراء التنفيذيين لتمكينهم من دمج تقنيات الذكاء الاصطناعي في مؤسساتهم بنجاح.',
    category: 'ورش عمل',
    coverImage: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=800&auto=format&fit=crop',
    publishDate: '20 مارس 2026',
    location: 'قاعة الابتكار',
    status: 'مكتمل'
  },
  {
    id: 5,
    title: 'ملتقى ريادة الأعمال للشباب',
    excerpt: 'ملتقى سنوي يجمع أصحاب الأفكار الناشئة مع المستثمرين لبحث فرص الدعم والتمويل لتطوير المشاريع الواعدة.',
    category: 'فعاليات قادمة',
    coverImage: 'https://images.unsplash.com/photo-1475721025505-1113af1922c0?q=80&w=800&auto=format&fit=crop',
    publishDate: '15 يوليو 2026',
    location: 'قصر المؤتمرات',
    status: 'قريباً'
  },
  {
    id: 6,
    title: 'أسبوع الابتكار المالي والتسويق',
    excerpt: 'أسبوع حافل بالندوات والمحاضرات المتخصصة في الابتكار المالي وأحدث الاتجاهات في التسويق الرقمي الحديث.',
    category: 'فعاليات قادمة',
    coverImage: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?q=80&w=800&auto=format&fit=crop',
    publishDate: '01 أغسطس 2026',
    location: 'أونلاين وحضوري',
    status: 'قريباً'
  },
  {
    id: 7,
    title: 'القمة الدولية للتحول الرقمي والذكاء الاصطناعي',
    excerpt: 'قمة عالمية تستضيف نخبة من خبراء التقنية لمناقشة مستقبل الذكاء الاصطناعي وأثره على بيئات الأعمال والمؤسسات الحكومية.',
    category: 'مؤتمرات',
    coverImage: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?q=80&w=800&auto=format&fit=crop',
    publishDate: '20 أغسطس 2026',
    location: 'مركز دبي التجاري العالمي',
    status: 'قريباً'
  },
  {
    id: 8,
    title: 'ورشة تطوير المهارات القيادية للسيدات',
    excerpt: 'برنامج تدريبي مكثف يستهدف تمكين القيادات النسائية وتزويدهن بأدوات اتخاذ القرار وإدارة الفرق بكفاءة عالية.',
    category: 'ورش عمل',
    coverImage: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=800&auto=format&fit=crop',
    publishDate: '05 سبتمبر 2026',
    location: 'قاعة الابتكار',
    status: 'قريباً'
  },
  {
    id: 9,
    title: 'إطلاق منصة التعلم الإلكتروني الجديدة',
    excerpt: 'كشفت الأكاديمية عن منصتها الرقمية المطوّرة التي تتيح للمتدربين الوصول إلى المحتوى التفاعلي والتسجيلات من أي مكان.',
    category: 'أخبار الأكاديمية',
    coverImage: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?q=80&w=800&auto=format&fit=crop',
    publishDate: '12 يونيو 2026',
    location: 'المقر الرئيسي',
    status: 'مكتمل'
  },
  {
    id: 10,
    title: 'معرض الفرص التدريبية والمهنية 2026',
    excerpt: 'معرض سنوي يجمع المؤسسات الرائدة والباحثين عن التطوير المهني لاستكشاف أحدث البرامج التدريبية وفرص بناء الشراكات.',
    category: 'فعاليات قادمة',
    coverImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop',
    publishDate: '25 سبتمبر 2026',
    location: 'مركز المعارض الدولي',
    status: 'قريباً'
  }
];
