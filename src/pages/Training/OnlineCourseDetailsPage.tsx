// ===================================================================
// صفحة تفاصيل الدورة الأونلاين (OnlineCourseDetailsPage)
// المسار /online-courses/:id
// تعرض Hero بمعلومات الدورة + شبكة محتوى (نظرة عامة، ماذا ستتعلم،
// المدرب، الأسئلة الشائعة) + بطاقة تسجيل جانبية بالسعر والمزايا.
// تُولَّد تفاصيل الدورة افتراضياً من العنوان والمدرب (mock).
// عند عدم وجود الدورة يُستخدم كائن دورة افتراضي بديلاً عن notFound().
// كل الأنماط معزولة تحت الصنف الجذر .online-course-details-page
// (مصدرها courses/[id]/details.module.css لتوحيد الهوية البصرية).
// ===================================================================
import { Link, useParams } from 'react-router-dom';
import './OnlineCourseDetailsPage.css';
import { allOnlineCourses } from '../../data/coursesData';

// اختيار صورة الغلاف بحسب موضوع الدورة
const getCourseImage = (title: string) => {
  if (title.includes('الذكاء الاصطناعي')) return 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80';
  if (title.includes('المالية')) return 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80';
  if (title.includes('البيانات')) return 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80';
  if (title.includes('التسويق')) return 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80';
  if (title.includes('القيادة') || title.includes('الإدارة')) return 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80';
  return 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80';
};

// توليد تفاصيل الدورة الافتراضية (نظرة عامة، محاور، سيرة المدرب، الأسئلة الشائعة)
const generateCourseDetails = (title: string, trainer: string) => {
  return {
    shortDescription: `فرصة استثنائية لإتقان مهارات "${title}" وتطبيقها عملياً عن بعد بخطوات استراتيجية. يهدف هذا التدريب التفاعلي المباشر إلى تزويدك بأحدث الأدوات والمنهجيات العالمية التي تمكنك من التفوق في بيئة العمل التنافسية بكل مرونة ومن أي مكان.`,
    description: `صُمم برنامج "${title}" الأونلاين خصيصاً لتلبية احتياجات سوق العمل المتسارعة، حيث يجمع بين النظريات الأكاديمية الحديثة والتطبيق العملي عبر فصول افتراضية تفاعلية. يهدف هذا البرنامج إلى تزويد المشاركين بأحدث المنهجيات والأدوات التي تمكنهم من التميز وتحقيق أهداف أكاديمية المسار في بناء كوادر محترفة.\n\nيعتمد التدريب على ورش عمل تفاعلية مباشرة ودراسات حالة واقعية لضمان أقصى استفادة ونقل مباشر للخبرات المتقدمة من الخبير ${trainer}.`,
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
    trainerBio: `يعد ${trainer} من أبرز الخبراء والممارسين، حيث يمتلك سجلًا حافلاً وخبرة عملية واسعة. يتميز بأسلوبه التفاعلي وقدرته العالية على تقديم تجربة تدريبية أونلاين استثنائية، وربط الجانب الأكاديمي بالتطبيق العملي لضمان تحقيق أعلى مستويات الاستفادة للمتدربين ونقل المعرفة بطرق مبتكرة عبر المنصات الرقمية.`,
    faq: [
      {
        q: 'هل التدريب مسجل أم تفاعلي مباشر؟',
        a: 'التدريب تفاعلي مباشر (Live) عبر منصة Zoom لضمان أعلى درجات التفاعل مع المدرب والمشاركين، ولكن سيتم توفير تسجيلات المحاضرات للمشاركين للرجوع إليها لاحقاً.'
      },
      {
        q: 'هل الشهادة الممنوحة بعد الدورة معتمدة؟',
        a: 'نعم، بعد اجتيازك للبرنامج بنجاح ستحصل على شهادة احترافية معتمدة لا تختلف عن شهادات التدريب الحضوري، وتعزز من سيرتك الذاتية وقيمتك المهنية.'
      },
      {
        q: 'هل يتم توفير المواد العلمية للمشاركين؟',
        a: 'بكل تأكيد، سيتم تزويد جميع المشاركين بنسخة رقمية كاملة من الحقيبة التدريبية والمواد العلمية للرجوع إليها والاستفادة منها في أي وقت.'
      },
      {
        q: 'كيف يمكنني الانضمام إلى الجلسات؟',
        a: 'بعد إتمام عملية التسجيل، سيصلك بريد إلكتروني يحتوي على رابط الانضمام المباشر للقاعة الافتراضية، بالإضافة إلى دليل سريع لاستخدام المنصة.'
      }
    ]
  };
};

export default function OnlineCourseDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const courseId = parseInt(id || '', 10);

  const foundCourse = allOnlineCourses.find(c => c.id === courseId);

  const course = foundCourse || {
    id: 0,
    title: 'برنامج تدريبي أونلاين',
    trainer: 'خبير متخصص',
    instructorImg: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80',
    type: 'أونلاين',
    location: 'بث مباشر',
    duration: '15 ساعة',
    date: 'قريباً',
    price: '$200',
    originalPrice: '$300'
  };

  const details = generateCourseDetails(course.title, course.trainer);
  const hasDiscount = !!course.originalPrice;

  return (
    <div className="online-course-details-page">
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
                {parseInt(course.duration) ? Math.max(1, Math.round(parseInt(course.duration) / 4)) + ' أيام' : '3 أيام'}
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
                بث مباشر أونلاين
              </div>
            </div>

            <div className="heroActions">
              <Link to={`/checkout?title=${encodeURIComponent(course.title)}&price=${course.price.replace(/[^0-9]/g, '')}`} className="heroBtn">
                سجل الآن
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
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

      <div className="container contentGrid">
        <div className="mainCol">
          <div className="sectionCard">
            <h2 className="sectionTitle">نظرة عامة على البرنامج</h2>
            <p className="description">{details.description}</p>
          </div>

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

          <div className="sectionCard">
            <h2 className="sectionTitle">الأسئلة الشائعة حول التدريب الأونلاين</h2>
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
              <h4 className="includesTitle">البرنامج يشمل:</h4>
              <div className="includesItem">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="includesIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
                شهادة إتمام معتمدة
              </div>
              <div className="includesItem">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="includesIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                </svg>
                حقيبة تدريبية رقمية
              </div>
              <div className="includesItem">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="includesIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121 12v.75m-8.25 6H11.25m2.25-2.4H10.5m0 0h.008v.008h-.008v-.008zm0-3h.008v.008h-.008v-.008z" />
                </svg>
                تطبيقات ومشاريع عملية
              </div>
              <div className="includesItem">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="includesIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9v6m-4.5 0V9M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                تسجيلات مرئية للمحاضرات
              </div>
              <div className="includesItem">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="includesIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
                متابعة مع المدرب
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
