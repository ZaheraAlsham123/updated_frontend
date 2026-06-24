// ===================================================================
// بيانات افتراضية (mock): الدورات التدريبية
//   - allInPersonCourses : الدورات الحضورية (تُستخدم في صفحات الحضوري
//     وأماكن التدريب وتفاصيل المدينة).
//   - allOnlineCourses   : الدورات أونلاين (بث مباشر).
// منقولة حرفياً من مشروع Next (utils/coursesData.ts) للحفاظ على التطابق.
// ===================================================================

export interface Course {
  id: number;
  title: string;
  trainer: string;
  instructorImg: string;
  type: string;
  location: string;
  duration: string;
  date: string;
  price: string;
  originalPrice?: string;
}

export const allInPersonCourses: Course[] = [
  { id: 1, title: 'حوكمة الموارد البشرية والذكاء الاصطناعي', trainer: 'د. فهد الحوسيني', instructorImg: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'مسقط', duration: '3 أيام', date: '22 أكتوبر', price: '$450', originalPrice: '$650' },
  { id: 2, title: 'الإدارة المالية الحديثة والتحول الرقمي', trainer: 'أ. يوسف السالم', instructorImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'اسطنبول', duration: '5 أيام', date: '5 نوفمبر', price: '$850' },
  { id: 3, title: 'القيادة الاستراتيجية في الأزمات', trainer: 'م. طارق ', instructorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'الرياض', duration: '4 أيام', date: '12 نوفمبر', price: '$600', originalPrice: '$800' },
  { id: 4, title: 'إدارة المشاريع الاحترافية (PMP)', trainer: 'د. سامر المنصور', instructorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'دبي', duration: '5 أيام', date: '20 نوفمبر', price: '$900', originalPrice: '$1300' },
  { id: 5, title: 'تحليل البيانات الضخمة للمدراء', trainer: 'أ. خالد الجابر', instructorImg: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'كوالالمبور', duration: '7 أيام', date: '1 ديسمبر', price: '$1200' },
  { id: 6, title: 'التسويق الرقمي وبناء العلامة التجارية', trainer: 'د. ناصر الدوسري', instructorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'الدوحة', duration: '3 أيام', date: '5 ديسمبر', price: '$500', originalPrice: '$700' },
  { id: 7, title: 'إدارة المخاطر المؤسسية', trainer: 'أ. ماجد العتيبي', instructorImg: 'https://images.unsplash.com/photo-1718209881014-83732ea8376d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'الكويت', duration: '4 أيام', date: '15 ديسمبر', price: '$750', originalPrice: '$950' },
  { id: 8, title: 'تطوير الكفاءات القيادية ', trainer: 'م. لؤي الشمري', instructorImg: 'https://images.unsplash.com/photo-1624797432677-6f803a98acb3?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'المنامة', duration: '3 أيام', date: '20 ديسمبر', price: '$550', originalPrice: '$800' },
  { id: 9, title: 'الأمن السيبراني في بيئة العمل', trainer: 'د. عمر القحطاني', instructorImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'لندن', duration: '10 أيام', date: '10 يناير', price: '$2500', originalPrice: '$3000' },
  { id: 10, title: 'استراتيجيات التفاوض المتقدمة', trainer: 'أ. رائد المطيري', instructorImg: 'https://images.unsplash.com/photo-1613181013804-1dcba09e6a9d?q=80&w=789&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'جدة', duration: '3 أيام', date: '15 يناير', price: '$600', originalPrice: '$850' },
  { id: 11, title: 'الابتكار في تصميم المنتجات', trainer: 'م. فهد السعيد', instructorImg: 'https://images.unsplash.com/flagged/photo-1573603867003-89f5fd7a7576?q=80&w=746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'الرياض', duration: '4 أيام', date: '22 يناير', price: '$700', originalPrice: '$1000' },
  { id: 12, title: 'العلاقات العامة وبروتوكول الشركات', trainer: 'د. هشام النعيمي', instructorImg: 'https://images.unsplash.com/photo-1581382575275-97901c2635b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'باريس', duration: '7 أيام', date: '5 فبراير', price: '$2200', originalPrice: '$2800' },
  { id: 13, title: 'الإدارة الرشيقة (Agile Management)', trainer: 'أ. سلطان الرويلي', instructorImg: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'الخبر', duration: '3 أيام', date: '12 فبراير', price: '$650', originalPrice: '$900' },
  { id: 14, title: 'تخطيط الموارد المؤسسية (ERP)', trainer: 'د. ماجد الهاجري', instructorImg: 'https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'صلالة', duration: '5 أيام', date: '20 فبراير', price: '$850', originalPrice: '$1100' },
  { id: 15, title: 'الذكاء العاطفي في بيئة العمل', trainer: 'م. سامي العازمي', instructorImg: 'https://images.unsplash.com/photo-1559718062-361155fad299?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGJ1c2luZXNzJTIwbWFufGVufDB8fDB8fHww', type: 'حضوري', location: 'اسطنبول', duration: '6 أيام', date: '1 مارس', price: '$1400', originalPrice: '$1800' },
  { id: 16, title: 'الاستدامة والمسؤولية المجتمعية', trainer: 'أ. نايف الحربي', instructorImg: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'عمان', duration: '3 أيام', date: '10 مارس', price: '$550', originalPrice: '$750' },
  { id: 17, title: 'إدارة الجودة الشاملة (TQM)', trainer: 'د. حسن الكندري', instructorImg: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'الكويت', duration: '4 أيام', date: '18 مارس', price: '$750', originalPrice: '$950' },
  { id: 18, title: 'استراتيجيات المبيعات الحديثة', trainer: 'أ. عادل الشهراني', instructorImg: 'https://images.unsplash.com/photo-1675869940341-d495d49010b5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'حضوري', location: 'الرياض', duration: '3 أيام', date: '25 مارس', price: '$600', originalPrice: '$800' },

  // دورات إضافية لتغطية مدن قد لا تملك عدداً كافياً من البرامج
  { id: 19, title: 'القيادة التنفيذية الحديثة', trainer: 'د. عبد الله الهاشمي', instructorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'طرابزون', duration: '5 أيام', date: '15 أبريل', price: '$900', originalPrice: '$1200' },
  { id: 20, title: 'إدارة سلاسل الإمداد العالمية', trainer: 'م. أحمد العلي', instructorImg: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'بورصة', duration: '4 أيام', date: '20 مايو', price: '$850', originalPrice: '$1100' },
  { id: 21, title: 'استراتيجيات الابتكار المؤسسي', trainer: 'د. ليلى السعيد', instructorImg: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'حضوري', location: 'ازمير', duration: '6 أيام', date: '10 يونيو', price: '$1100', originalPrice: '$1400' }
];

export const allOnlineCourses: Course[] = [
  { id: 1, title: 'تحليل البيانات المتقدم باستخدام Power BI', trainer: 'د. عبد المنعم عبد الوهاب', instructorImg: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '20 ساعة', date: '15 أكتوبر', price: '$199' },
  { id: 2, title: 'القيادة الاستراتيجية في العصر الرقمي', trainer: 'أ. يوسف السالم', instructorImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '15 ساعة', date: '22 أكتوبر', price: '$150', originalPrice: '$250' },
  { id: 3, title: 'الذكاء الاصطناعي للمدراء التنفيذيين', trainer: 'م. طارق العبدالله', instructorImg: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '25 ساعة', date: '1 نوفمبر', price: '$220', originalPrice: '$350' },
  { id: 4, title: 'إدارة المشاريع الرشيقة (Agile)', trainer: 'د. سامر المنصور', instructorImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '30 ساعة', date: '5 نوفمبر', price: '$299' },
  { id: 5, title: 'التسويق الرقمي المتقدم', trainer: 'أ. خالد الجابر', instructorImg: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '18 ساعة', date: '10 نوفمبر', price: '$180', originalPrice: '$280' },
  { id: 6, title: 'الأمن السيبراني السحابي', trainer: 'د. ناصر الدوسري', instructorImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '40 ساعة', date: '15 نوفمبر', price: '$350', originalPrice: '$500' },
  { id: 7, title: 'تصميم تجربة المستخدم (UX/UI)', trainer: 'أ. ماجد العتيبي', instructorImg: 'https://images.unsplash.com/photo-1718209881014-83732ea8376d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'أونلاين', location: 'بث مباشر', duration: '20 ساعة', date: '22 نوفمبر', price: '$210', originalPrice: '$320' },
  { id: 8, title: 'تحليل النظم المالية الحديثة', trainer: 'م. لؤي الشمري', instructorImg: 'https://images.unsplash.com/photo-1624797432677-6f803a98acb3?q=80&w=1972&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'أونلاين', location: 'بث مباشر', duration: '25 ساعة', date: '1 ديسمبر', price: '$240', originalPrice: '$360' },
  { id: 9, title: 'بناء استراتيجيات التجارة الإلكترونية', trainer: 'د. عمر القحطاني', instructorImg: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '15 ساعة', date: '5 ديسمبر', price: '$160', originalPrice: '$250' },
  { id: 10, title: 'التحول الرقمي في الموارد البشرية', trainer: 'أ. رائد المطيري', instructorImg: 'https://images.unsplash.com/photo-1613181013804-1dcba09e6a9d?q=80&w=789&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'أونلاين', location: 'بث مباشر', duration: '12 ساعة', date: '12 ديسمبر', price: '$140', originalPrice: '$200' },
  { id: 11, title: 'علم البيانات وتعلم الآلة', trainer: 'م. فهد السعيد', instructorImg: 'https://images.unsplash.com/flagged/photo-1573603867003-89f5fd7a7576?q=80&w=746&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'أونلاين', location: 'بث مباشر', duration: '45 ساعة', date: '18 ديسمبر', price: '$399', originalPrice: '$550' },
  { id: 12, title: 'التفكير التصميمي للابتكار', trainer: 'د. هشام النعيمي', instructorImg: 'https://images.unsplash.com/photo-1581382575275-97901c2635b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '10 ساعة', date: '25 ديسمبر', price: '$120', originalPrice: '$180' },
  { id: 13, title: 'إدارة العمليات وسلاسل الإمداد', trainer: 'أ. سلطان الرويلي', instructorImg: 'https://images.unsplash.com/photo-1504257432389-52343af06ae3?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '22 ساعة', date: '5 يناير', price: '$220', originalPrice: '$330' },
  { id: 14, title: 'الحوسبة السحابية (AWS & Azure)', trainer: 'د. ماجد الهاجري', instructorImg: 'https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '35 ساعة', date: '12 يناير', price: '$280', originalPrice: '$420' },
  { id: 15, title: 'تطوير تطبيقات الويب الحديثة', trainer: 'م. سامي العازمي', instructorImg: 'https://images.unsplash.com/photo-1559718062-361155fad299?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzV8fGJ1c2luZXNzJTIwbWFufGVufDB8fDB8fHww', type: 'أونلاين', location: 'بث مباشر', duration: '50 ساعة', date: '20 يناير', price: '$450', originalPrice: '$650' },
  { id: 16, title: 'استراتيجيات التسعير المتقدمة', trainer: 'أ. نايف الحربي', instructorImg: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '14 ساعة', date: '1 فبراير', price: '$170', originalPrice: '$260' },
  { id: 17, title: 'إدارة التغيير المؤسسي', trainer: 'د. حسن الكندري', instructorImg: 'https://images.unsplash.com/photo-1507591064344-4c6ce005b128?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80', type: 'أونلاين', location: 'بث مباشر', duration: '16 ساعة', date: '10 فبراير', price: '$190', originalPrice: '$290' },
  { id: 18, title: 'المالية لغير الماليين', trainer: 'أ. عادل الشهراني', instructorImg: 'https://images.unsplash.com/photo-1675869940341-d495d49010b5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', type: 'أونلاين', location: 'بث مباشر', duration: '20 ساعة', date: '15 فبراير', price: '$200', originalPrice: '$300' }
];

// ===================================================================
// إرجاع دورات حضورية لمدينة معيّنة بعدد ثابت (10 افتراضياً):
//   - تبدأ بالدورات الحقيقية المجدولة فعلاً في تلك المدينة.
//   - ثم تُكمَّل من بقية الدورات (بنسخها وتغيير موقعها إلى المدينة) حتى
//     يكتمل العدد المطلوب، لضمان عرض 10 برامج لكل وجهة تدريبية.
// تعتمد روابط التفاصيل على id الحقيقي لتعمل صفحة تفاصيل الدورة بشكل سليم.
// ملاحظة: قد يتكرّر id بين النسخ، لذا يُستخدم مفتاح يتضمّن الفهرس عند العرض.
// ===================================================================
export function getCityCourses(cityName: string, count = 10): Course[] {
  const native = allInPersonCourses.filter((c) => c.location === cityName);
  if (native.length >= count) return native.slice(0, count);

  const others = allInPersonCourses.filter((c) => c.location !== cityName);
  const result: Course[] = [...native];
  let i = 0;
  while (result.length < count && others.length > 0) {
    const base = others[i % others.length];
    result.push({ ...base, location: cityName });
    i++;
  }
  return result;
}
