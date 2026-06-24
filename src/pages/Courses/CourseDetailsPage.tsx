// ===================================================================
// صفحة تفاصيل الدورة الحضورية (CourseDetailsPage)
// المسار /courses/:id
// تعرض Hero بمعلومات الدورة (النوع، الموقع، المدة، التاريخ) + شبكة
// محتوى (نظرة عامة، ماذا ستتعلم، المدرب، الأسئلة الشائعة) + بطاقة
// تسجيل جانبية بالسعر والمزايا.
// تُولَّد تفاصيل الدورة افتراضياً من العنوان والمدرب (mock).
// عند عدم وجود الدورة يُستخدم كائن دورة افتراضي بديلاً عن notFound().
// كل الأنماط معزولة تحت الصنف الجذر .course-details-page
// (مصدرها courses/[id]/details.module.css).
// ===================================================================
import { Link, useParams } from 'react-router-dom';
import './CourseDetailsPage.css';
import { allInPersonCourses } from '../../data/coursesData';

// وظيفة مساعدة لاختيار صورة مناسبة لعنوان الكورس
const getCourseImage = (title: string) => {
  if (title.includes('الذكاء الاصطناعي')) return 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80';
  if (title.includes('المالية')) return 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80';
  if (title.includes('البيانات')) return 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80';
  if (title.includes('التسويق')) return 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80';
  if (title.includes('القيادة') || title.includes('الإدارة')) return 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80';
  return 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80';
};

// وظيفة مساعدة لتوليد محتوى احترافي ديناميكي يتناسب مع عنوان الكورس وأهداف الأكاديمية
const generateCourseDetails = (title: string, trainer: string) => {
  return {
    shortDescription: `فرصة استثنائية لإتقان مهارات "${title}" وتطبيقها عملياً بخطوات استراتيجية. يهدف هذا التدريب المكثف إلى تزويدك بأحدث الأدوات والمنهجيات العالمية التي تمكنك من اتخاذ قرارات حاسمة، تحسين كفاءة العمليات، والتفوق في بيئة العمل التنافسية. ستكتسب معرفة متعمقة تساعدك على قيادة فرقك بنجاح وتحقيق أهداف مؤسستك بفاعلية عالية ومهنية مطلقة.`,
    description: `صُمم برنامج "${title}" خصيصاً لتلبية احتياجات سوق العمل المتسارعة، حيث يجمع بين النظريات الأكاديمية الحديثة والتطبيق العملي. يهدف هذا البرنامج إلى تزويد المشاركين بأحدث المنهجيات والأدوات التي تمكنهم من التميز في بيئات العمل المعقدة وتحقيق أهداف أكاديمية المسار في بناء كوادر محترفة قادرة على قيادة التغيير وصناعة المستقبل.\n\nيعتمد التدريب على ورش عمل تفاعلية ودراسات حالة واقعية لضمان أقصى استفادة ونقل مباشر للخبرات المتقدمة من الخبير ${trainer}.`,
    whatYouWillLearn: title.includes('الذكاء الاصطناعي') ? [
      {
        title: 'أساسيات الذكاء الاصطناعي',
        topics: [
          'مقدمة في الذكاء الاصطناعي'
        ]
      },
      {
        title: 'أنواع الذكاء الاصطناعي',
        topics: [
          'الذكاء الاصطناعي الضيق',
          'الذكاء الاصطناعي العام'
        ]
      },
      {
        title: 'تطور الذكاء الاصطناعي',
        topics: [
          'الأنظمة التقليدية المعتمدة على القواعد',
          'تعلم الآلة Machine Learning',
          'التعلم العميق Deep Learning'
        ]
      }
    ] : [
      {
        title: `أساسيات ${title}`,
        topics: [
          `مقدمة شاملة ومفصلة في ${title}`,
          'المفاهيم والمصطلحات الأساسية والمبادئ التأسيسية'
        ]
      },
      {
        title: 'المنهجيات والأدوات المتقدمة',
        topics: [
          'أحدث الاستراتيجيات المطبقة في بيئات العمل العالمية',
          'مهارات التحليل الاستراتيجي واتخاذ القرارات الحاسمة'
        ]
      },
      {
        title: 'التطبيق العملي والاحترافية',
        topics: [
          'ورش عمل تطبيقية وتفاعلية لحل التحديات المعقدة',
          'تحويل المعارف النظرية إلى نتائج عملية ملموسة'
        ]
      }
    ],
    trainerBio: `يعد ${trainer} من أبرز الخبراء والممارسين، حيث يمتلك سجلًا حافلاً وخبرة عملية واسعة تمتد لسنوات في تقديم الاستشارات وتدريب الكوادر القيادية والتنفيذية. يتميز بأسلوبه التفاعلي وقدرته العالية على ربط الجانب الأكاديمي بالتطبيق العملي لضمان تحقيق أعلى مستويات الاستفادة للمتدربين ونقل المعرفة بطرق مبتكرة.`,
    faq: [
      {
        q: 'هل الشهادة الممنوحة بعد الدورة معتمدة؟',
        a: 'نعم، بعد اجتيازك للبرنامج بنجاح ستحصل على شهادة احترافية معتمدة وموثوقة تعزز من سيرتك الذاتية وقيمتك المهنية في سوق العمل محلياً ودولياً.'
      },
      {
        q: 'لمن يوجه هذا البرنامج التدريبي؟',
        a: 'يوجه هذا البرنامج للمدراء، التنفيذيين، المهنيين، وكل من يسعى لتطوير مهاراته واكتساب خبرات رائدة تتواكب مع متطلبات وتحديات السوق الحديثة.'
      },
      {
        q: 'هل يتم توفير المواد العلمية للمشاركين؟',
        a: 'بكل تأكيد، سيتم تزويد جميع المشاركين بنسخة كاملة من الحقيبة التدريبية والمواد العلمية للرجوع إليها والاستفادة منها في أي وقت.'
      },
      {
        q: 'هل يمكنني تأجيل حضوري لنسخة قادمة من البرنامج؟',
        a: 'نعم، وفقاً لسياسة الأكاديمية المرنة، يمكنك طلب تأجيل الحضور لدورة قادمة في حال إبلاغنا قبل موعد بدء الدورة بوقت كافٍ.'
      }
    ]
  };
};

export default function CourseDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const courseId = parseInt(id || '', 10);

  // البحث عن الكورس في قاعدة البيانات، وإذا لم يوجد نعرض كورس افتراضي
  const foundCourse = allInPersonCourses.find(c => c.id === courseId);

  const course = foundCourse || {
    id: 0,
    title: 'القيادة الاستراتيجية المتقدمة',
    trainer: 'د. خالد كمال',
    instructorImg: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    type: 'حضوري',
    location: 'اسطنبول',
    duration: '5 أيام',
    date: 'مفتوح',
    price: '$900',
    originalPrice: '$1200'
  };

  const details = generateCourseDetails(course.title, course.trainer);
  const hasDiscount = !!course.originalPrice;

  return (
    <div className="course-details-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="heroBackground"></div>
        <div className="container heroContainer">

          <div className="heroContent">
            <span className="badge">{course.type} - {course.location}</span>
            <h1 className="title">{course.title}</h1>
            <p className="subtitle">{details.shortDescription}</p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <img src={course.instructorImg} alt={course.trainer} style={{ width: '45px', height: '45px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary-500)' }} />
              <div>
                <span style={{ display: 'block', fontSize: '13px', color: 'var(--neutral-500)' }}>تقديم الخبير</span>
                <span style={{ display: 'block', fontSize: '15px', fontWeight: 'bold', color: 'var(--secondary-900)' }}>{course.trainer}</span>
              </div>
            </div>

            <div className="metaTags">
              <div className="metaTag">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="metaIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {course.duration}
              </div>
              <div className="metaTag">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="metaIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
                {course.date}
              </div>
              <div className="metaTag">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="metaIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                {course.location}
              </div>
            </div>

            <div className="heroActions">
              <Link to={`/checkout?title=${encodeURIComponent(course.title)}&price=${course.price.replace(/[^0-9]/g, '')}`} className="heroBtn">
                سجل الآن                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="heroVisual">
            <img src={getCourseImage(course.title)} alt={course.title} />
          </div>

        </div>
      </section>

      {/* Main Content Area */}
      <div className="container contentGrid">

        <div className="mainCol">

          {/* Overview Section */}
          <div className="sectionCard">
            <h2 className="sectionTitle">نظرة عامة على البرنامج</h2>
            <p className="description">{details.description}</p>
          </div>

          {/* What You Will Learn Section */}
          <div className="sectionCard">
            <h2 className="sectionTitle">ماذا ستتعلم؟</h2>
            <div className="accordionList">
              {details.whatYouWillLearn.map((module, index) => (
                <details key={index} className="accordionItem">
                  <summary className="accordionHeader">
                    المرحلة {index + 1}: {module.title}
                  </summary>
                  <div className="accordionContent">
                    <ul style={{ listStyleType: 'disc', paddingRight: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--neutral-600)' }}>
                      {module.topics.map((topic, tIndex) => (
                        <li key={tIndex}>{topic}</li>
                      ))}
                    </ul>
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Trainer Section */}
          <div className="sectionCard">
            <h2 className="sectionTitle">تعرف على المدربين</h2>
            <div className="trainerCard">
              <img src={course.instructorImg} alt={course.trainer} className="trainerImageLarge" />
              <div className="trainerInfo">
                <h3>{course.trainer}</h3>
                <span className="trainerTitle">خبير دولي واستشاري متخصص</span>
                <p>{details.trainerBio}</p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="sectionCard">
            <h2 className="sectionTitle">الأسئلة الشائعة حول التدريب</h2>
            <div className="accordionList">
              {details.faq.map((faqItem, index) => (
                <details key={index} className="accordionItem">
                  <summary className="accordionHeader">
                    {faqItem.q}
                  </summary>
                  <div className="accordionContent">
                    {faqItem.a}
                  </div>
                </details>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="enrollCard">
            {hasDiscount ? (
              <div className="badgeHighlight">خصم لفترة محدودة</div>
            ) : (
              <div className="badgeLimited">المقاعد محدودة</div>
            )}

            <div className="priceRow">
              <span className="price">{course.price}</span>
              {hasDiscount && <span className="originalPrice">{course.originalPrice}</span>}
            </div>

            <Link to={`/checkout?title=${encodeURIComponent(course.title)}&price=${course.price.replace(/[^0-9]/g, '')}`} className="actionBtn btnPrimary">
              سجل الآن
            </Link>

            <div className="includesList">
              <h4 className="includesTitle">ماذا يشمل هذا البرنامج:</h4>
              <li className="includesItem">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="includesIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                شهادة معتمدة دولياً
              </li>
              <li className="includesItem">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="includesIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
                الحقيبة التدريبية الكاملة
              </li>
              <li className="includesItem">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="includesIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
                جلسات استشارية مع المدرب
              </li>
              <li className="includesItem">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="includesIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                استراحة القهوة والضيافة (للحضوري)
              </li>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}
