// ===================================================================
// بيانات افتراضية (mock): دورات السياحة التدريبية (Training Tourism)
//   tourismCourses : برامج تدريبية مدمجة مع جولات سياحية في وجهات عالمية.
// منقولة حرفياً من مشروع Next (utils/tourismCoursesData.ts) للحفاظ على التطابق.
// ===================================================================

export interface TourismCourse {
  id: number;
  title: string;
  trainer: string;
  instructorImg: string;
  cityImage: string;
  location: string;
  field: string;
  duration: string;
  date: string;
  price: number;
  originalPrice?: string;
  description: string;
  additionalActivity?: string;
}

export const tourismCourses: TourismCourse[] = [
  {
    id: 1,
    title: 'القيادة الاستراتيجية في العصر الرقمي',
    trainer: 'د. فهد الحوسيني',
    instructorImg: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&q=80', // Istanbul
    location: 'اسطنبول، تركيا',
    field: 'الإدارة والقيادة',
    duration: '5 أيام',
    date: '2024-11-15',
    price: 1500,
    originalPrice: '$2000',
    description: 'برنامج تدريبي مكثف يدمج بين تطوير المهارات القيادية وجولات سياحية لاستكشاف معالم اسطنبول التاريخية.',
    additionalActivity: 'يشمل حضور مؤتمر الابتكار القيادي 2024'
  },
  {
    id: 2,
    title: 'الإدارة المالية الحديثة للمدراء غير الماليين',
    trainer: 'أ. يوسف السالم',
    instructorImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80', // Dubai
    location: 'دبي، الإمارات',
    field: 'الإدارة المالية',
    duration: '7 أيام',
    date: '2024-12-05',
    price: 2200,
    description: 'تعلم أساسيات الإدارة المالية في قلب دبي النابض بالمال والأعمال، مترافقاً مع جولات ترفيهية وزيارات لأكبر الشركات.',
  },
  {
    id: 3,
    title: 'التسويق الرقمي وبناء العلامة التجارية',
    trainer: 'م. طارق',
    instructorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80', // London
    location: 'لندن، بريطانيا',
    field: 'التسويق',
    duration: '10 أيام',
    date: '2025-01-20',
    price: 3500,
    originalPrice: '$4200',
    description: 'دورة متقدمة في التسويق الرقمي مع فرصة للاستمتاع بجولات في معالم لندن السياحية وحضور فعاليات تسويقية عالمية.',
    additionalActivity: 'يشمل حضور مؤتمر التسويق الرقمي العالمي بلندن'
  },
  {
    id: 4,
    title: 'الذكاء الاصطناعي وتطبيقاته في الأعمال',
    trainer: 'د. سامر المنصور',
    instructorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=600&q=80', // Kuala Lumpur
    location: 'كوالالمبور، ماليزيا',
    field: 'التكنولوجيا',
    duration: '6 أيام',
    date: '2025-02-10',
    price: 1800,
    originalPrice: '$2300',
    description: 'تعرف على أحدث تقنيات الذكاء الاصطناعي في بيئة تقنية متقدمة، مع برنامج سياحي لاستكشاف جمال ماليزيا.',
    additionalActivity: ''
  },
  {
    id: 5,
    title: 'تطوير الكفاءات القيادية وصناعة القرار',
    trainer: 'أ. خالد الجابر',
    instructorImg: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=600&q=80', // Paris/Europe scenery
    location: 'باريس، فرنسا',
    field: 'الإدارة والقيادة',
    duration: '8 أيام',
    date: '2025-03-05',
    price: 4000,
    originalPrice: '$4800',
    description: 'ارتق بمهاراتك القيادية في مدينة النور، برنامج متكامل يجمع بين المحتوى العلمي المكثف والزيارات الثقافية العميقة.',
    additionalActivity: 'يشمل حضور المعرض الأوروبي لتطوير الأعمال'
  },
  {
    id: 6,
    title: 'إدارة الموارد البشرية وفق أفضل الممارسات',
    trainer: 'د. ناصر الدوسري',
    instructorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1549479361-ec207578ebc6?auto=format&fit=crop&w=600&q=80', // Riyadh/Oman
    location: 'صلالة، عمان',
    field: 'الموارد البشرية',
    duration: '5 أيام',
    date: '2024-11-25',
    price: 1200,
    originalPrice: '$1600',
    description: 'تطوير مهارات إدارة الكفاءات واكتساب أفضل الممارسات وسط طبيعة صلالة الخلابة والبرامج السياحية الترفيهية.',
    additionalActivity: 'يشمل تجمع لشركات الموارد البشرية الإقليمية'
  },
  {
    id: 7,
    title: 'استراتيجيات التسويق السياحي المتقدم',
    trainer: 'د. أمل عبد الله',
    instructorImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80', // Rome
    location: 'روما، إيطاليا',
    field: 'التسويق',
    duration: '6 أيام',
    date: '2024-12-10',
    price: 2800,
    originalPrice: '$3500',
    description: 'دورة متخصصة في تطوير الحملات السياحية وتجربة العميل، تتخللها جولات في أبرز المعالم الرومانية القديمة.',
    additionalActivity: 'جولة حصرية في الكولوسيوم والبانثيون'
  },
  {
    id: 8,
    title: 'إدارة المشاريع الرشيقة (Agile)',
    trainer: 'م. زياد القحطاني',
    instructorImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80', // Singapore
    location: 'سنغافورة',
    field: 'الإدارة والقيادة',
    duration: '5 أيام',
    date: '2025-01-15',
    price: 3100,
    originalPrice: '$3800',
    description: 'تعلم أسس الأجايل في بيئة سنغافورة المتطورة، مع برنامج يركز على الابتكار وزيارات لأبرز الشركات التكنولوجية.',
    additionalActivity: 'حضور ورشة عمل في مجمع العلوم والتكنولوجيا'
  },
  {
    id: 9,
    title: 'مهارات التفاوض وحل النزاعات',
    trainer: 'أ. ليلى الشمري',
    instructorImg: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=600&q=80', // Geneva
    location: 'جنيف، سويسرا',
    field: 'الموارد البشرية',
    duration: '7 أيام',
    date: '2025-02-20',
    price: 4200,
    originalPrice: '$5000',
    description: 'طور قدراتك التفاوضية في المقر الأوروبي للمنظمات الدولية، مع رحلات للاستمتاع بطبيعة جبال الألب السويسرية الخلابة.',
    additionalActivity: 'زيارة مقر الأمم المتحدة في جنيف'
  },
  {
    id: 10,
    title: 'الأمن السيبراني للمؤسسات',
    trainer: 'د. رامي إبراهيم',
    instructorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=600&q=80', // Seoul
    location: 'سيول، كوريا الجنوبية',
    field: 'التكنولوجيا',
    duration: '8 أيام',
    date: '2025-03-10',
    price: 3800,
    originalPrice: '$4500',
    description: 'تعرف على أحدث استراتيجيات الأمن السيبراني، ضمن برنامج يدمج بين التطور التقني الحديث والثقافة الكورية الفريدة.',
    additionalActivity: 'زيارة مدينة كوريا الذكية (سونغدو)'
  },
  {
    id: 11,
    title: 'الابتكار في الخدمات اللوجستية',
    trainer: 'أ. عبد الرحمن حسن',
    instructorImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1587330979470-3595ac045ab0?auto=format&fit=crop&w=600&q=80', // Frankfurt
    location: 'فرانكفورت، ألمانيا',
    field: 'الإدارة والقيادة',
    duration: '6 أيام',
    date: '2025-04-05',
    price: 3400,
    originalPrice: '$4100',
    description: 'استكشف أفضل ممارسات الإمداد والخدمات اللوجستية في قلب أوروبا الصناعي، مع جولات ترفيهية في نهر الماين.',
    additionalActivity: 'جولة ميدانية في مطار فرانكفورت الدولي'
  },
  {
    id: 12,
    title: 'التحليل المالي وصناعة القرارات',
    trainer: 'د. مريم الصائغ',
    instructorImg: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    cityImage: 'https://images.unsplash.com/photo-1539037116277-4db20202d685?auto=format&fit=crop&w=600&q=80', // Madrid
    location: 'مدريد، إسبانيا',
    field: 'الإدارة المالية',
    duration: '5 أيام',
    date: '2025-05-12',
    price: 2600,
    originalPrice: '$3200',
    description: 'عزز مهاراتك في التحليل المالي في العاصمة الإسبانية مدريد، مع الاستمتاع بالفن المعماري والتاريخ العريق.',
    additionalActivity: 'زيارة القصر الملكي والمتاحف الكبرى'
  }
];
