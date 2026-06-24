// ===================================================================
// بيانات افتراضية (mock): وجهات/مدن التدريب السياحي
// تُستخدم في الصفحة الرئيسية (أبرز الأماكن) وصفحة أماكن التدريب.
// ===================================================================

export interface LocationData {
  id: string;
  name: string;
  image: string;
  description: string;
  country: string;
}

export const locationsData: LocationData[] = [
  {
    id: 'istanbul',
    name: 'اسطنبول',
    country: 'تركيا',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'تجمع برامجنا في اسطنبول بين التدريب الاحترافي بأحدث التقنيات وسحر القارتين، مع إقامة فاخرة وجولات حصرية في البوسفور وأرقى المعالم التاريخية.'
  },
  {
    id: 'trabzon',
    name: 'طرابزون',
    country: 'تركيا',
    image: 'https://images.unsplash.com/photo-1605022936264-d57a9e20942a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'استكشف آفاقاً مهنية جديدة في أحضان طبيعة طرابزون الخلابة، حيث تتناغم الدورات المتقدمة مع الهواء النقي وبرامج سياحية استثنائية في البحر الأسود.'
  },
  {
    id: 'bursa',
    name: 'بورصة',
    country: 'تركيا',
    image: 'https://plus.unsplash.com/premium_photo-1664475030299-590e428e77c0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'طور كفاءاتك في مدينة بورصة الخضراء ضمن بيئة تدريبية متطورة، واستمتع بتجربة سياحية متكاملة تشمل القمم الثلجية والمواقع الأثرية العريقة.'
  },
  {
    id: 'izmir',
    name: 'ازمير',
    country: 'تركيا',
    image: 'https://images.unsplash.com/photo-1554388761-825ad61db772?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'صقل مهاراتك المتقدمة على سواحل بحر إيجة في إزمير، واستمتع بمزيج فريد يجمع بين النمو المهني المتميز والإطلالات البحرية مع أرقى خدمات الاستضافة.'
  },
  {
    id: 'antalya',
    name: 'أنطاليا',
    country: 'تركيا',
    image: 'https://images.unsplash.com/photo-1542050868-b391754407b4?q=80&w=800&auto=format&fit=crop',
    description: 'التميز المهني يكتمل على شواطئ البحر الأبيض المتوسط في أنطاليا عبر برامج تدريبية تدمج التعليم بالتجربة السياحية المتكاملة.'
  },
  {
    id: 'kuala-lumpur',
    name: 'كوالالمبور',
    country: 'ماليزيا',
    image: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1164&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    description: 'ارتقِ بخبراتك في قلب آسيا النابض كوالالمبور عبر تدريب عصري، مقترن بتجربة رفاهية مطلقة بين ناطحات السحاب والمزارات الثقافية المتنوعة.'
  },
  {
    id: 'muscat',
    name: 'مسقط',
    country: 'عمان',
    image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'عزز مسارك المهني في العاصمة العمانية مسقط ببرامج تدريبية تدمج الأصالة بالتطور، مدعومة بخدمات فندقية استثنائية وتجارب سياحية لن تُنسى.'
  },
  {
    id: 'salalah',
    name: 'صلالة',
    country: 'عمان',
    image: 'https://images.unsplash.com/photo-1629851759556-91e8ea36a8be?q=80&w=800&auto=format&fit=crop',
    description: 'التدريب الاستثنائي يتلألأ في طبيعة صلالة الساحرة. استمتع بأجواء الخريف وبرامج تطوير مهني ذات جودة عالمية.'
  },
  {
    id: 'dubai',
    name: 'دبي',
    country: 'الإمارات',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop',
    description: 'حيث يلتقي المستقبل بالتعليم المهني. برامجنا في دبي تضعك في صميم الابتكار والإدارة المتقدمة مع رفاهية لا تضاهى.'
  },
  {
    id: 'abu-dhabi',
    name: 'أبو ظبي',
    country: 'الإمارات',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800&auto=format&fit=crop',
    description: 'استفد من الدورات المتقدمة في قلب العاصمة أبو ظبي، حيث الخدمات الفاخرة والتطور التكنولوجي والإداري.'
  },
  {
    id: 'riyadh',
    name: 'الرياض',
    country: 'السعودية',
    image: 'https://images.unsplash.com/photo-1588693822181-e28a2a75878d?q=80&w=800&auto=format&fit=crop',
    description: 'واكب رؤية المستقبل والتطور السريع عبر برامجنا التدريبية الرائدة في الرياض، مع إقامة رفيعة المستوى.'
  },
  {
    id: 'jeddah',
    name: 'جدة',
    country: 'السعودية',
    image: 'https://images.unsplash.com/photo-1579294576352-4752b57579bd?q=80&w=800&auto=format&fit=crop',
    description: 'دورات تدريبية متميزة على ضفاف عروس البحر الأحمر جدة، مدمجة ببرامج ترفيهية وثقافية عالية الجودة.'
  },
  {
    id: 'london',
    name: 'لندن',
    country: 'بريطانيا',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800&auto=format&fit=crop',
    description: 'طور خبراتك الإدارية والمالية في العاصمة البريطانية لندن عبر برامج عالمية، واحظَ بفرصة التعرف على المعالم الكلاسيكية.'
  },
  {
    id: 'paris',
    name: 'باريس',
    country: 'فرنسا',
    image: 'https://images.unsplash.com/photo-1502602881469-4478ae9b17de?q=80&w=800&auto=format&fit=crop',
    description: 'ارتقِ بكفاءاتك في مدينة النور باريس عبر دورات تدريبية مكثفة مع جولات سياحية لأبرز المزارات والمعالم العالمية.'
  }
];
