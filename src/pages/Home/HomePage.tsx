// ===================================================================
// الصفحة الرئيسية (HomePage)
// تتكوّن من الأقسام التالية بالترتيب:
//   1) Hero مع نموذج شهادة وبطاقتين عائمتين.
//   2) المميزات (4 بطاقات).
//   3) أبرز أماكن التدريب السياحي (من بيانات locationsData).
//   4) أحدث البرامج التدريبية (3 بطاقات تجريبية).
//   5) لماذا أكاديمية المسار؟ (قائمة مزايا + صور).
//   6) آراء المشاركين (3 بطاقات تقييم).
//   7) كلمة الرئيس التنفيذي.
//   8) الأسئلة الشائعة (accordion).
// كل الأنماط معزولة تحت الصنف الجذر .home-page (انظر HomePage.css).
// ===================================================================
import { Link } from 'react-router-dom';

import './HomePage.css';
import { getInPersonDescription, getOnlineDescription } from '../../data/courseDescriptions';
import { locationsData } from '../../data/locationsData';

export default function HomePage() {
  return (
    <div className="home-page">
      {/* قسم الـ Hero */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">معتمد من وزارة التعليم العالي والبحث العلمي </span>
            <h1 className="title">
              استثمر في مستقبلك مع <span className="highlight">أكاديمية المسار الدولية للتدريب الاحترافي</span>
            </h1>
            <p className="subtitle">ارتقِ بمسارك وطوّر فريقك عبر برامج تدريبية عملية وتفاعلية تتجاوز القاعات. نقدم للأفراد والمؤسسات  تجربة استثنائية تشمل جولات سياحية, حضور مؤتمرات دولية, والمشاركة في لقاءات نوعية تجمع الشركات, لتتوج رحلتك بشبكة علاقات دولية تفتح آفاق التميز.
            </p>
            <div className="heroActions">
              <Link to="/courses" className="btn-primary">
                استكشف الدورات
              </Link>
              <Link to="/training-tourism" className="btn-secondary">
                حلول الشركات و المؤسسات
              </Link>
            </div>
          </div>
          <div className="heroVisual">
            <div className="certificateWrapper">
              {/* تمثيل الشهادة عبر CSS */}
              <div className="certificateMockup">
                <div className="certBorder">
                  <div className="certHeader">
                    <img src="/logo.png" alt="MITA Logo" className="certLogo" />
                  </div>
                  <div className="certBody">
                    <div className="certTitle">شهادة إتمام دورة تدريبية</div>
                    <div className="certLine"></div>
                    <div className="certText">تُمنح هذه الشهادة تقديراً لإتمام البرنامج التدريبي بنجاح</div>
                    <div className="certLineShort"></div>
                  </div>
                  <div className="certFooter">
                    <div className="certSeal">
                      <div className="sealInner"></div>
                    </div>
                    <div className="certSignature">
                      <div className="sigLine"></div>
                      <div>المدير العام</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* البطاقة العائمة العلوية اليسرى (دائرة زرقاء) */}
              <div className="floatingCard floatingCardTopLeft">
                <div className="cardIcon">
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="iconOutline">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                </div>
                <div>
                  <h4>مدربين وخبراء محترفين</h4>
                </div>
              </div>

              {/* البطاقة العائمة السفلية اليمنى (دائرة خضراء) */}
              <div className="floatingCard floatingCardBottomRight">
                <div className="cardIcon">
                  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="iconOutline">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                  </svg>
                </div>
                <div>
                  <h4>شهادة معتمدة</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* قسم المميزات */}
      <section className="featuresSection">
        <div className="container featuresContainer">
          <div className="featuresHeader">
            <span className="featuresSubtitle">البداية من هنا</span>
            <h2 className="featuresTitle">كل ما تحتاجه <span className="highlight">للاستثمار في مستقبلك</span></h2>
          </div>
          <div className="featuresGrid">
            <div className="featureCard">
              <div className="featureIcon iconGreen">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                </svg>
              </div>
              <h3>شهادة دولية معتمدة</h3>
              <p>عزز سيرتك الذاتية وارتقِ بمسارك المهني بشهادات موثوقة تفتح لك آفاقاً واسعة في سوق العمل العالمي.</p>
            </div>


            <div className="featureCard">
              <div className="featureIcon iconPurple">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                </svg>
              </div>
              <h3>سياحة تعليمية متكاملة</h3>
              <p>عِش تجربة فريدة تدمج بين التدريب الاحترافي المتقدم ومتعة السفر و السياحة في أجمل الوجهات العالمية.</p>
            </div>

            <div className="featureCard">
              <div className="featureIcon iconRed">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
                </svg>
              </div>
              <h3>نخبة من المدربين والخبراء</h3>
              <p>اكتسب المعرفة مباشرة من صناع القرار وأفضل الكفاءات العالمية لتطوير مهاراتك في الإدارة والقيادة.</p>
            </div>
            <div className="featureCard">
              <div className="featureIcon iconOrange">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
                </svg>
              </div>
              <h3>مؤتمرات و شبكة علاقات </h3>
              <p>
                وسّع دائرة تأثيرك المهني والمؤسسي عبر حضور مؤتمرات دولية والمشاركة في لقاءات تجمع الشركات,  لتبادل الخبرات وبناء شراكات استراتيجية.</p>
            </div>


          </div>
        </div>
      </section>

      {/* قسم أماكن التدريب */}
      <section className="locationsSection">
        <div className="container">
          <div className="sectionHeader">
            <div>
              <h2 className="sectionTitle">أبرز أماكن التدريب السياحي لدينا</h2>
              <p className="sectionSubtitle">وجهات سياحية ساحرة تحتضن برامجنا التدريبية الاحترافية بأرقى المعايير.</p>
            </div>

            <Link to="/training-locations" className="linkText">عرض كل الأماكن &larr;</Link>
          </div>

          <div className="locationsGrid">
            {locationsData.slice(0, 3).map((location) => (
              <div key={location.id} className="cityCard">
                <div className="cityCover">
                  <img src={location.image} alt={location.name} className="cityImage" />
                  <div className="cityOverlay">
                    <h3 className="cityTitle">{location.name}</h3>
                  </div>
                </div>
                <div className="cityContent">
                  <p className="cityDesc">{location.description}</p>
                  <div className="cityFooter">
                    <Link to={`/training-locations/${location.id}`} className="btn-secondary" style={{ padding: '6px 20px', fontSize: '14px' }}>عرض البرامج</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* قسم أحدث البرامج التدريبية */}
      <section className="coursesSection">
        <div className="container sectionContainer">
          <div className="sectionHeader">
            <div>
              <h2 className="sectionTitle">أحدث البرامج التدريبية</h2>
              <p className="sectionSubtitle">برامج مصممة بعناية لتواكب أحدث التوجهات التقنية والإدارية.</p>
            </div>
            <Link to="/courses" className="linkText">عرض كل الدورات &larr;</Link>
          </div>

          <div className="coursesGrid">
            {/* بطاقة دورة تجريبية 1 */}
            <div className="courseCard">
              <div className="courseCover">
                <div className="coverPattern">
                  <div className="coverCircle"></div>
                  <div className="coverCircle2"></div>
                </div>
                <div className="coverInstructor">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" alt="د. عبد المنعم عبد الوهاب" style={{ mixBlendMode: 'multiply', filter: 'contrast(1.1)' }} />
                </div>
                <div className="coverContent">
                  <img src="/logo_footer.png" alt="MITA Logo" className="coverLogo" />
                  <h4 className="coverTitle">تحليل البيانات المتقدم باستخدام Power BI</h4>
                  <p className="coverSubtitle">مع د. عبد المنعم عبد الوهاب</p>
                  <div className="coverBadgeOnline">
                    <span className="coverBadgeDot"></span>
                    أونلاين بث مباشر
                  </div>
                </div>
              </div>
              <div className="courseContent">
                <span className="courseType">أونلاين بث مباشر</span>
                <h3 className="courseTitle">تحليل البيانات المتقدم باستخدام Power BI</h3>
                <p className="courseDescription">
                  {getOnlineDescription('تحليل البيانات المتقدم باستخدام Power BI')}
                </p>
                <p className="courseTrainer">المدرب: د. عبد المنعم عبد الوهاب</p>
                <div className="courseMeta">
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="iconSmall"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    20 ساعة
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="iconSmall"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                    15 أكتوبر
                  </span>
                </div>
                <div className="courseFooter">
                  <div className="priceContainer">
                    <span className="courseOriginalPrice">$299</span>
                    <span className="coursePrice">$199</span>
                  </div>
                  <Link to="/online-courses/1" className="btn-outline-green">التفاصيل</Link>
                </div>
              </div>
            </div>

            {/* بطاقة دورة تجريبية 2 */}
            <div className="courseCard">
              <div className="courseCoverInPerson">
                <div className="coverPattern">
                  <div className="coverCircle" style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.05 }}></div>
                  <div className="coverCircle2" style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.02 }}></div>
                </div>
                <div className="coverInstructor">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" alt="د. فايزة الحوسيني" style={{ mixBlendMode: 'multiply', filter: 'contrast(1.1)' }} />
                </div>
                <div className="coverContent">
                  <img src="/logo.png" alt="MITA Logo" className="coverLogo" />

                  <h4 className="coverTitle">حوكمة الموارد البشرية والذكاء الاصطناعي</h4>
                  <p className="coverSubtitle">مع د. فايزة الحوسيني</p>
                  <div className="coverBadge">
                    حضوري - مسقط
                  </div>
                </div>
              </div>
              <div className="courseContent">
                <span className="courseTypeInPerson">حضوري - مسقط</span>
                <h3 className="courseTitle">حوكمة الموارد البشرية والذكاء الاصطناعي</h3>

                <p className="courseDescription">
                  {getInPersonDescription('حوكمة الموارد البشرية والذكاء الاصطناعي', 'مسقط')}
                </p>
                <p className="courseTrainer">المدرب: د. فايزة الحوسيني</p>
                <div className="courseMeta">
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="iconSmall"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    3 أيام
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="iconSmall"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                    22 أكتوبر
                  </span>
                </div>
                <div className="courseFooter">
                  <div className="priceContainer">
                    <span className="coursePrice">$450</span>
                  </div>
                  <Link to="/courses/1" className="btn-outline-green">التفاصيل</Link>
                </div>
              </div>
            </div>

            {/* بطاقة دورة تجريبية 3 */}
            <div className="courseCard">
              <div className="courseCoverInPerson">
                <div className="coverPattern">
                  <div className="coverCircle" style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.05 }}></div>
                  <div className="coverCircle2" style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.02 }}></div>
                </div>
                <div className="coverInstructor">
                  <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=256&q=80" alt="أ. يوسف السالم" style={{ mixBlendMode: 'multiply', filter: 'contrast(1.1)' }} />
                </div>
                <div className="coverContent">
                  <img src="/logo.png" alt="MITA Logo" className="coverLogo" />
                  <h4 className="coverTitle">الإدارة المالية الحديثة والتحول الرقمي</h4>
                  <p className="coverSubtitle">مع أ. يوسف السالم</p>
                  <div className="coverBadge">
                    حضوري - اسطنبول
                  </div>
                </div>
              </div>
              <div className="courseContent">
                <span className="courseTypeInPerson">حضوري - اسطنبول</span>
                <h3 className="courseTitle">الإدارة المالية الحديثة والتحول الرقمي</h3>
                <p className="courseDescription">
                  {getInPersonDescription('الإدارة المالية الحديثة والتحول الرقمي', 'اسطنبول')}
                </p>
                <p className="courseTrainer">المدرب: أ. يوسف السالم</p>
                <div className="courseMeta">
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="iconSmall"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    5 أيام
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="iconSmall"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                    5 نوفمبر
                  </span>
                </div>
                <div className="courseFooter">
                  <div className="priceContainer">
                    <span className="courseOriginalPrice">$6500</span>
                    <span className="coursePrice">$4500</span>
                  </div>
                  <Link to="/courses/2" className="btn-outline-green">التفاصيل</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* قسم لماذا أكاديمية المسار */}
      <section className="whySection">
        <div className="container whyContainer">

          <div className="whyContent">
            <span className="whySubtitle">لماذا أكاديمية المسار الدولية للتدريب؟</span>
            <h2 className="whyTitle">من الخبرة إلى <span className="highlightGreen">التميّز المهني </span> في سوق العمل</h2>
            <p className="whyDescription">نتجاوز حدود التدريب التقليدي لنقدم برامج متكاملة تلبي طموح الأفراد واحتياجات المؤسسات. نصنع بيئة تعليمية تدمج التطبيق العملي، والأدوات الرقمية، والتجارب الميدانية، لنزودك بمهارات حقيقية ذات أثر مستدام.</p>
            <ul className="whyList">
              <li>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="iconCheckOrange"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                تدريب تفاعلي يمزج بين التطبيق العملي، والجولات السياحية الملهمة في أرقى الوجهات العالمية.              </li>
              <li>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="iconCheckOrange"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                طاقم تدريبي من الخبراء المعتمدين، لنقل خبرات وتجارب حقيقية مستمدة من صميم سوق العمل.              </li>
              <li>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="iconCheckOrange"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                فرص استثنائية للتشبيك المؤسسي وبناء شراكات مهنية قوية تدعم نمو أعمالك ومسارك الوظيفي.            </li>
              <li>
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="iconCheckOrange"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                برامج أونلاين تفاعلية (Live) تلائم جدولك، مع صلاحية وصول دائم للمواد التدريبية المسجلة لضمان استمرارية التعلم.              </li>
            </ul>
          </div>

          <div className="whyVisual">
            <div className="whyVisualBg"></div>
            <div className="dotsTop"></div>
            <div className="dotsBottom"></div>

            <div className="imageMain">
              <img src="/image_8.jpg" alt="تدريب شامل في أجمل المدن السياحية" />
            </div>
            <div className="imageOverlay">
              <img src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="برامج أونلاين تفاعلية" />
            </div>
          </div>

        </div>
      </section>

      {/* قسم آراء المشاركين */}
      <section className="reviewsSection">
        <div className="container reviewsContainer">

          <div className="reviewsHeader">
            <span className="reviewsSubtitle">آراء المشاركين</span>
            <h2 className="reviewsTitle">ماذا يقول <span className="highlightGreen">شركاء النجاح</span> عن تجربتهم معنا؟</h2>
          </div>

          <div className="reviewsGrid">

            {/* تقييم 1 */}
            <div className="reviewCard">
              <div className="cardRating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} fill="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="starIcon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                ))}
              </div>
              <p className="cardText">
                "كان تعاوننا مع الأكاديمية لتطوير الكوادر القيادية تجربة استثنائية. المناهج التدريبية متميزة والمدربون ذوو كفاءة عملية عالية جداً."
              </p>
              <div className="cardUser">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80"
                  alt="أ/ سارة الحربي"
                  className="userAvatar"
                />
                <div className="userInfo">
                  <span className="userName">أ/ سارة الحربي</span>
                  <span className="userTitle">مديرة الموارد البشرية - مجموعة الفطيم</span>
                </div>
              </div>
              <span className="courseBadge badgeInPerson">برنامج القيادة التنفيذية (حضوري)</span>
            </div>

            {/* تقييم 2 */}
            <div className="reviewCard">
              <div className="cardRating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} fill="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="starIcon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                ))}
              </div>
              <p className="cardText">
                "حضرت دورة إدارة التحول الرقمي أونلاين، وذهلت بمستوى التفاعل والأنشطة العملية. لم أشعر بأي فارق بينها وبين التدريب الحضوري التقليدي."
              </p>
              <div className="cardUser">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80"
                  alt="المهندس/ أحمد الشمري"
                  className="userAvatar"
                />
                <div className="userInfo">
                  <span className="userName">المهندس/ أحمد الشمري</span>
                  <span className="userTitle">محلل نظم أول - شركة الاتصالات</span>
                </div>
              </div>
              <span className="courseBadge badgeOnline">إدارة التحول الرقمي (أونلاين)</span>
            </div>

            {/* تقييم 3 */}
            <div className="reviewCard">
              <div className="cardRating">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} fill="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="starIcon">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                  </svg>
                ))}
              </div>
              <p className="cardText">
                "تميز البرنامج التدريبي بالتركيز على الجوانب التطبيقية ودراسة الحالات الواقعية. الشهادة المعتمدة والسمعة المتميزة للأكاديمية أضافت قيمة حقيقية لمسيرتي المهنية."
              </p>
              <div className="cardUser">
                <img
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&h=150&q=80"
                  alt="د/ فيصل السعيد"
                  className="userAvatar"
                />
                <div className="userInfo">
                  <span className="userName">د/ فيصل السعيد</span>
                  <span className="userTitle">مستشار مالي مستقل</span>
                </div>
              </div>
              <span className="courseBadge badgeInPerson">التحليل المالي المتقدم (حضوري - اسطنبول)</span>
            </div>

          </div>



        </div>
      </section>


      {/* قسم كلمة الرئيس التنفيذي */}
      <section className="chairmanSection">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-md)' }}>
            <span className="chairmanSubtitle">أكاديمية المسار معك أينما كنت</span>
          </div>
          <h2 className="chairmanTitle">كلمة الرئيس التنفيذي</h2>
          <div className="chairmanGrid">
            <div>
              <div className="chairmanBlock">
                <svg className="quoteIcon" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="chairmanText">
                  "في أكاديمية المسار الدولية للتدريب نؤمن أن النجاح لا يتحقق بالصدفة، بل هو ثمرة رؤية واضحة، وعمل متقن، وشغف حقيقي بالتميّز والإبداع. ومن هذا الإيمان، جعلنا شعارنا الدائم: 'التميّز والإبداع' ليكون نبراساً يوجّه مسيرتنا نحو بناء جيل واعٍ يمتلك المعرفة والمهارة والقدرة على صناعة التغيير. ورغم حجم الإنجازات المتحققة، فإننا نؤمن أن رحلة التميّز لا تنتهي. إن شعارنا: 'وجهتك نحو التميّز والإبداع' ليس مجرد عبارة.. بل هو منهج عمل ورسالة التزام."
                </p>
                <div className="chairmanName">الدكتور خالد كمال </div>
                <div style={{ color: 'var(--neutral-500)' }}>الرئيس التنفيذي لأكاديمية المسار الدولية للتدريب
                </div>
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


      {/* قسم الأسئلة الشائعة */}
      <section className="faqSection">
        <div className="container faqContainer">
          <div className="faqVisual">
            <div className="faqVisualBg"></div>
            <img src="/pictur-2.png" alt="الأسئلة الشائعة - التدريب الاحترافي" className="faqImage" />
          </div>

          <div className="faqContent">
            <span className="faqSubtitle">الأسئلة الشائعة</span>
            <h2 className="faqTitle">الأسئلة التي تدور ببالك؟ </h2>

            <div className="faqList">
              <details className="faqItem" open>
                <summary className="faqQuestion">هل شهادات الأكاديمية معتمدة محلياً ودولياً؟</summary>
                <div className="faqAnswer">
                  نعم، جميع دوراتنا وبرامجنا التدريبية تنتهي بشهادات معتمدة من وزارة التعليم العالي والبحث العلمي وجهات اعتماد دولية مرموقة.
                </div>
              </details>

              <details className="faqItem">
                <summary className="faqQuestion">ما الفرق بين الدورات الحضورية والدورات الأونلاين؟</summary>
                <div className="faqAnswer">
                  الدورات الحضورية تُعقد في قاعات مجهزة وفي وجهات سياحية مختلفة لتجربة تفاعلية مباشرة. أما دورات الأونلاين فهي بث مباشر (Live) تتيح لك التفاعل مع المدرب من أي مكان بنفس الجودة وبشكل تفاعلي بالكامل.
                </div>
              </details>



              <details className="faqItem">
                <summary className="faqQuestion">هل توجد خصومات للمجموعات ؟</summary>
                <div className="faqAnswer">
                  بكل تأكيد، نحن نوفر باقات مخصصة وخصومات مميزة للمجموعات لتطوير مهارات فريق العمل لديكم بأسعار تنافسية.
                </div>
              </details>

              <details className="faqItem">
                <summary className="faqQuestion">كيف يمكنني الوصول للمواد العلمية بعد انتهاء الدورة؟</summary>
                <div className="faqAnswer">
                  يتم تزويد جميع المتدربين بحساب شخصي على منصتنا التعليمية، مما يتيح لك الوصول إلى جميع الحقائب التدريبية والمراجع العلمية والتسجيلات (للدورات الأونلاين) .
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
