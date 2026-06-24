// ===================================================================
// صفحة من نحن (AboutPage) — المسار /about-us
// تعرّف بأكاديمية المسار الدولية للتدريب، وتتكوّن من الأقسام التالية بالترتيب:
//   1) Hero احترافي مع نموذج بصري (شعار دائري + 4 بطاقات قيم عائمة).
//   2) كلمة الرئيس التنفيذي (اقتباس + صورة).
//   3) أهداف الأكاديمية (5 بطاقات).
//   4) الرؤية والقيم (بطاقتان مستطيلتان).
//   5) المستفيدون من التدريبات (3 بطاقات + فقرة ختامية).
//   6) مميزات البرامج التدريبية (شبكة Bento من 7 عناصر).
//   7) الشهادات المعتمدة (صندوق داكن مميّز).
// لا يستخدم أي مكوّنات/بيانات مشتركة، والصور من المجلد العام مباشرة.
// كل الأنماط معزولة تحت الصنف الجذر .about-us-page (انظر AboutPage.css).
// ===================================================================
import './AboutPage.css';

export default function AboutPage() {
  return (
    <div className="about-us-page">
      {/* Professional Hero Section */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">عن الأكاديمية</span>
            <h1 className="title">
              وجهتك نحو <span className="highlight">التميّز والإبداع</span>
            </h1>
            <p className="subtitle">تتميز أكاديمية المسارالدولية للتدريب بتقديم برامج تدريبية متطورة تواكب متطلبات سوق العمل. مع التزام راسخ بأعلى معايير الجودة والإبداع, وتجسيداً لمبدأ 'الاستثمار في الإنسان', نسعى لبناء قدرات الأفراد والمؤسسات بدمج المعرفة والتطبيق العملي، تحت إشراف نخبة من الخبراء المعتمدين دولياً.
            </p>
          </div>

          <div className="heroVisual">
            {/* Custom CSS Visual Mockup for Visual Identity */}
            <div className="aboutVisual">
              <div className="centerCircle">
                <img src="/logo.png" alt="أكاديمية المسار الدولية" style={{ width: '80%', height: 'auto', objectFit: 'contain' }} />
              </div>

              {/* Floating Cards for Values */}
              <div className="floatingValueCard val1">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
                التميّز
              </div>
              <div className="floatingValueCard val2">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>
                الجودة
              </div>
              <div className="floatingValueCard val3">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.516 0c.85.493 1.509 1.333 1.509 2.316V18" /></svg>
                الابتكار
              </div>
              <div className="floatingValueCard val4">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                المصداقية
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chairman Message Section */}
      <section className="sectionAlt">
        <div className="container">
          <div className="chairmanGrid">
            <div>
              <h2 className="sectionTitle" style={{ textAlign: 'right' }}>كلمة الرئيس التنفيذي
              </h2>
              <div className="chairmanBlock">
                <svg className="quoteIcon" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="chairmanText">
                  "في أكاديمية المسار الدولية للتدريب نؤمن أن النجاح لا يتحقق بالصدفة، بل هو ثمرة رؤية واضحة، وعمل متقن، وشغف حقيقي بالتميّز والإبداع. ومن هذا الإيمان، جعلنا شعارنا الدائم: 'التميّز والإبداع' ليكون نبراساً يوجّه مسيرتنا نحو بناء جيل واعٍ يمتلك المعرفة والمهارة والقدرة على صناعة التغيير. ورغم حجم الإنجازات المتحققة، فإننا نؤمن أن رحلة التميّز لا تنتهي. إن شعارنا: 'وجهتك نحو التميّز والإبداع' ليس مجرد عبارة.. بل هو منهج عمل ورسالة التزام."
                </p>
                <div className="chairmanName">الدكتور خالد كمال </div>
                <div style={{ color: 'var(--neutral-500)' }}>الرئيس التنفيذي لأكاديمية المسار الدولية للتدريب</div>
              </div>
            </div>
            <div>
              <div className="chairmanImageWrapper">
                <img src="/dr_khaled.jpg" alt="الدكتور خالد كمال هنية" className="chairmanImage" />
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Objectives Section */}
      <section className="sectionAlt">
        <div className="container">
          <div className="sectionHeader">
            <h2 className="sectionTitle">ماهي <span className="highlightGreen">أهدافنا </span>الأكاديمية</h2>


          </div>

          <div className="grid3">
            <div className="card">
              <div className="cardIcon">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.438 4.438 0 002.946 2.946 4.493 4.493 0 004.306-1.758q.15-.215.27-.445m6.14-7.228a3.498 3.498 0 00-5.418-4.42m0 0a3.498 3.498 0 00-4.42 5.418" /></svg>
              </div>
              <h3 className="cardTitle">مهارات المستقبل</h3>
              <p className="cardText">تمكين الكفاءات بأحدث مهارات التحول الرقمي والذكاء الاصطناعي لضمان جاهزيتهم لمواكبة التطورات العالمية المتسارعة.</p>
            </div>

            <div className="card">
              <div className="cardIcon">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="cardTitle">معايير الجودة</h3>
              <p className="cardText">ضمان تطبيق أعلى معايير الجودة في جميع البرامج التدريبية وفق أفضل الممارسات العالمية.</p>
            </div>

            <div className="card">
              <div className="cardIcon">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.75c0 .415.336.75.75.75z" /></svg>
              </div>
              <h3 className="cardTitle">شراكات استراتيجية</h3>
              <p className="cardText">بناء شراكات استراتيجية فاعلة مع المؤسسات الحكومية والخاصة لتعزيز التبادل ودعم المشاريع البحثية والابتكار.</p>
            </div>

            <div className="card">
              <div className="cardIcon">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>
              </div>
              <h3 className="cardTitle">تمكين الشباب</h3>
              <p className="cardText">إعداد وتأهيل القيادات الشابة عبر مبادرات نوعية تطلق إمكاناتهم وتدعم مشاركتهم الفاعلة في التنمية المستدامة.</p>
            </div>

            <div className="card">
              <div className="cardIcon">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" /></svg>
              </div>
              <h3 className="cardTitle">برامج معتمدة</h3>
              <p className="cardText">تقديم برامج تدريبية معتمدة ومبتكرة عالية الجودة مصممة خصيصا لتلبي احتياجات الأفراد والمؤسسات.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision and Values Section */}
      <section className="sectionAlt">
        <div className="container">
          <div className="sectionHeader">
            <h2 className="sectionTitle">رؤيتنا و قيمنا</h2>
            <p className="aboutText" style={{ textAlign: 'center', marginTop: '1rem', maxWidth: '800px', marginInline: 'auto' }}>نلتزم برسم مسار واضح نحو التميز المهني والمؤسسي، مستندين إلى رؤية طموحة وقيم راسخة تقود كل خطوة في رحلتنا لتمكين عملائنا وصناعة أثر مستدام.
            </p>
          </div>

          <div className="visionValuesWrapper">

            {/* Vision Rectangle */}
            <div className="vvCard">
              <div className="vvIcon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm1.5-2a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z" fill="currentColor" fillRule="evenodd" stroke="none" />
                  <path d="M12 0.5v2.5" />
                  <path d="M2.5 3.5l2 2" />
                  <path d="M21.5 3.5l-2 2" />
                  <path d="M12 23.5v-2.5" />
                  <path d="M2.5 20.5l2-2" />
                  <path d="M21.5 20.5l-2-2" />
                </svg>
              </div>
              <div className="vvCardContent">
                <h3 className="vvTitle">رؤﻳﺘﻨـــــــــﺎ</h3>
                <p className="vvText">
                  الريادة في تمكين الأفراد والمؤسسات، وتزويدهم بمهارات المستقبل عبر حلول تدريبية مبتكرة ومتجددة تضمن تفوقهم في سوق العمل.
                </p>
              </div>
            </div>

            {/* Values Rectangle */}
            <div className="vvCard">
              <div className="vvIcon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 10l9 12l9 -12l-4.5 -5h-9z" />
                  <path d="M3 10h18" />
                  <path d="M7.5 5l-4.5 5" />
                  <path d="M16.5 5l4.5 5" />
                  <path d="M12 5l-4.5 5l4.5 12" />
                  <path d="M12 5l4.5 5l-4.5 12" />
                  <path d="M12 0.5v2" />
                  <path d="M7 1l1.5 1.5" />
                  <path d="M17 1l-1.5 1.5" />
                  <path d="M3 3.5l2 1" />
                  <path d="M21 3.5l-2 1" />
                </svg>
              </div>
              <div className="vvCardContent">
                <h3 className="vvTitle">ﻗﻴﻤﻨــــــــﺎ</h3>
                <p className="vvText">
                  <strong style={{ fontSize: '1.1em', color: 'var(--secondary-900)', display: 'inline-block', marginBottom: '8px' }}>
                    اﻟﺘﻤﻴﺰ – اﻟﺘﻤﻜﻴـــﻦ – اﻻﺑﺘﻜﺎر – اﻟﺠــــﻮدة – اﻟﻤﺼﺪاﻗﻴــﺔ
                  </strong>
                  <br />
                  مبادئ أصيلة نترجمها لواقع ملموس ﻓﻲ ﻛﻞ ﺑﺮﻧﺎﻣﺞ, وﺷﺮاﻛﺔ, و تجربة ﻣﺘﺪرب.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Target Audience & Plan */}
      <section className="sectionAlt">
        <div className="container">
          <div className="sectionHeader">
            <h2 className="sectionTitle">من <span className="highlightGreen">المستفيد </span>من التدريبات</h2>
            <p className="aboutText" style={{ textAlign: 'center', marginTop: '1rem', maxWidth: '800px', marginInline: 'auto' }}>نبتكر حلولاً تدريبية متكاملة، مبنية على تحليل دقيق لمتطلبات سوق العمل، بهدف تلبية التطلعات الاستراتيجية للمؤسسات والطموحات الفردية:
            </p>
          </div>

          <div className="targetGrid">
            <div className="targetCard">
              <div className="targetIcon">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              </div>
              <h3 className="targetTitle">الكوادر المهنية</h3>
              <p className="targetText">العاملون في القطاعين العام والخاص، الساعون للارتقاء بمسارهم الوظيفي وتعزيز تنافسيتهم في بيئة العمل.</p>
            </div>

            <div className="targetCard">
              <div className="targetIcon">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                </svg>
              </div>
              <h3 className="targetTitle">رواد الأعمال وصناع القرار</h3>
              <p className="targetText">أصحاب المشاريع والمؤسسات الطامحون لتسريع وتيرة النمو، وبناء استراتيجيات أعمال مرنة ومستدامة.</p>
            </div>

            <div className="targetCard">
              <div className="targetIcon">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
              </div>
              <h3 className="targetTitle">الخريجون والباحثون عن خبرات</h3>
              <p className="targetText">الكفاءات الواعدة والباحثون عن عمل، الراغبون في صقل مهاراتهم المستقبلية لضمان انطلاقة قوية في مسيرتهم.</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: 'var(--spacing-2xl)', textAlign: 'center', maxWidth: '900px', marginInline: 'auto' }}>
            <p className="aboutText">
              لضمان أعلى درجات الاستفادة، ندعم رحلتك بأحدث التقنيات الرقمية وفريق دعم متواجد على مدار الساعة. تعتمد برامجنا على التقييمات القبلية والبعدية، والتطبيقات الميدانية لضمان نتائج ملموسة، مع تزويدك بمصادر علمية تضمن استمرارية تطورك حتى بعد انتهاء البرنامج.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div className="sectionHeader">
            <h2 className="sectionTitle">مميزات <span className="highlightGreen">برامجنا </span>التدريبية</h2>
          </div>

          <div className="featuresGrid">
            <div className="featureItem">
              <div className="featureIconWrapper">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
              </div>
              <h3 className="featureTitle">محتوى بمعايير دولية</h3>
              <span className="featureText">حقائب تدريبية مُصممة بعناية فائقة على يد نخبة من الاستشاريين والخبراء المعتمدين عالمياً لضمان أعلى جودة علمية.</span>
            </div>

            <div className="featureItem">
              <div className="featureIconWrapper">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>
              </div>
              <h3 className="featureTitle">بيئة تعليمية محفزة و راقية</h3>
              <span className="featureText">قاعات مجهزة في أرقى الفنادق، تتخللها جولات سياحية متكاملة تضمن لك تجربة ملهمة ومريحة.</span>
            </div>



            <div className="featureItem">
              <div className="featureIconWrapper">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" /></svg>
              </div>
              <h3 className="featureTitle">حلول مؤسسية مخصصة</h3>
              <span className="featureText">برامج تدريبية تُصمم خصيصاً لتتواءم مع الأهداف الاستراتيجية والمتطلبات التشغيلية لشركتك وفريق عملك.</span>
            </div>


            <div className="featureItem">
              <div className="featureIconWrapper">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" /><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" /></svg>
              </div>
              <h3 className="featureTitle">مواكبة سوق العمل</h3>
              <span className="featureText">دورات تخصصية مصممة بدقة لتسد الفجوة المهارية وتلبي الاحتياجات الفعلية والمتجددة لقطاعات الأعمال.</span>
            </div>

            <div className="featureItem">
              <div className="featureIconWrapper">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" /></svg>
              </div>
              <h3 className="featureTitle">طاقم تدريبي خبير</h3>
              <span className="featureText">تنفيذ البرامج بواسطة مدربين ذوي كفاءة عالية وخبرة عملية واسعة تنعكس إيجاباً على جودة التطبيق. </span>
            </div>

            <div className="featureItem">
              <div className="featureIconWrapper">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
              </div>
              <h3 className="featureTitle">منهجيات تفاعلية حديثة</h3>
              <span className="featureText">أساليب تعلم مبتكرة ترتكز على التفاعل والمشاركة الفعالة لضمان تحقيق أفضل المخرجات العملية الملموسة. </span>
            </div>

            <div className="featureItem">
              <div className="featureIconWrapper">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>
              </div>
              <h3 className="featureTitle">شراكات استراتيجية فاعلة</h3>
              <span className="featureText">تحالفات قوية مع كبرى الجهات لتنفيذ ملتقيات وبرامج دولية تفتح آفاقاً واسعة لتبادل المعرفة والخبرات.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="sectionAlt" style={{ paddingBottom: 'var(--spacing-3xl)' }}>
        <div className="container">
          <div className="certBox">
            <div className="certBoxGlow"></div>


            <div className="certContent">
              <h2 className="certBoxTitle">الشهادات <span className="highlightGreen">المعتمدة</span> </h2>
              <div className="certDivider"></div>

              <div className="certFeatures">
                <div className="certFeature">
                  <div className="certFeatureIcon">
                    <svg fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" /></svg>
                  </div>
                  <span>معتمدة من وزارة التعليم العالي والبحث العلمي</span>
                </div>
                <div className="certFeature">
                  <div className="certFeatureIcon">
                    <svg fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" /></svg>
                  </div>
                  <span>شهادات مشاركة تفصيلية بساعات التدريب</span>
                </div>
                <div className="certFeature">
                  <div className="certFeatureIcon">
                    <svg fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" /></svg>
                  </div>
                  <span>مرجع مهني موثوق يعزز مسيرتك المهنية</span>
                </div>
              </div>

              <p className="certBoxText">
                تمنح أكاديمية المسار الدولية للتدريب شهادات معتمدة، وتُعد هذه الشهادات دليلاً على الالتزام بالجودة والمصداقية في جميع البرامج التدريبية التي تقدمها الأكاديمية لتعزيز ثقة المتدربين.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
