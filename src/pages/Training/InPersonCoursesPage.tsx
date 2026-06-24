// ===================================================================
// صفحة التدريبات الوجاهية (InPersonCoursesPage) — المسار /in-person-courses
// تعرض:
//   1) قسم Hero ترويجي للبرامج الحضورية في الوجهات العالمية.
//   2) شريط بحث.
//   3) شريط جانبي للفلاتر (يُطوى على الجوال عبر MobileFilterWrapper).
//   4) شبكة بطاقات الدورات الحضورية مع ترقيم صفحات (6 لكل صفحة).
// ترقيم الصفحات يعتمد على معامل الرابط ?page=.
// كل الأنماط معزولة تحت الصنف الجذر .in-person-courses-page.
// ===================================================================
import { Link, useSearchParams } from 'react-router-dom';
import './InPersonCoursesPage.css';
import MobileFilterWrapper from '../../components/common/MobileFilterWrapper';
import Pagination from '../../components/common/Pagination';
import { getInPersonDescription } from '../../data/courseDescriptions';
import { allInPersonCourses as allCourses } from '../../data/coursesData';
import EmptyState from '../../components/common/EmptyState';
import { emptyStateContent } from '../../components/common/emptyStateContent';

export default function InPersonCoursesPage() {
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10) || 1;
  const postsPerPage = 6;
  const totalPages = Math.ceil(allCourses.length / postsPerPage);
  const dummyCourses = allCourses.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="in-person-courses-page">
      {/* قسم الـ Hero */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">بيئة تدريبية متكاملة بمعايير عالمية</span>
            <h1 className="title">
              برامج <span className="highlight">وجاهية</span> في أرقى الوجهات العالمية
            </h1>
            <p className="subtitle">سافر نحو التميز المهني وانضم إلى برامجنا الحضورية المصممة لتجمع لك التفاعل المباشر مع نخبة الخبراء، والتدريب العملي المكثف داخل قاعات مجهزة بأحدث التقنيات في أبرز الوجهات العالمية، لتطوير مهاراتك في بيئة احترافية ترتقي بطموحاتك.
            </p>
          </div>
          <div className="heroVisual">
            <div className="heroImageWrapper">
              <div className="decorativeShape1"></div>
              <div className="decorativeShape3"></div>
              <div className="heroImageContainer">
                <img
                  src="/in-person-training-new.jpg"
                  alt="التدريب الوجاهي"
                  className="heroImage"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* قسم شريط البحث */}
      <section className="searchSection">
        <div className="container">
          <div className="searchContainer">
            <div className="searchWrapper">
              <svg className="searchIcon" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
              <input
                type="text"
                className="searchInput"
                placeholder="ابحث عن دورتك التدريبية (مثال: الإدارة، التسويق...)"
              />
              <button className="searchButton">بحث</button>
            </div>
          </div>
        </div>
      </section>

      {allCourses.length === 0 ? (
        <EmptyState {...emptyStateContent.inPerson} />
      ) : (
      <div id="courses" className="container mainContent">
        <MobileFilterWrapper>
          <aside className="sidebar">
            <div className="filterGroup">
              <h3>الموقع</h3>
              <label className="filterLabel">
                <input type="checkbox" /> اسطنبول، تركيا
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> دبي، الإمارات
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> لندن، بريطانيا
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> باريس، فرنسا
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> صلالة، عمان
              </label>
            </div>

            <div className="filterGroup">
              <h3>المجال</h3>
              <label className="filterLabel">
                <input type="checkbox" /> الإدارة والقيادة
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> التكنولوجيا
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> التسويق
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> الموارد البشرية
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> الإدارة المالية
              </label>
            </div>

            <div className="filterGroup">
              <h3>تاريخ البدء</h3>
              <input
                type="date"
                className="datePicker"
              />
            </div>

            <div className="filterGroup">
              <h3>أقصى سعر: $5000</h3>
              <div className="priceSliderContainer">
                <input
                  type="range"
                  min="500"
                  max="5000"
                  step="100"
                  defaultValue={5000}
                  className="priceSlider"
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--neutral-500)' }}>
                  <span>$500</span>
                  <span>$5000</span>
                </div>
              </div>
            </div>

            <div className="filterGroup">
              <h3>مدة البرنامج</h3>
              <label className="filterLabel">
                <input type="checkbox" /> أقل من 5 أيام
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> 5 - 7 أيام
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> أكثر من 7 أيام
              </label>
            </div>

            <button className="btn-primary sidebarApply" style={{ width: '100%', padding: '10px', marginTop: '10px' }}>تطبيق الفلتر</button>
          </aside>
        </MobileFilterWrapper>

        <div>
          <div className="coursesGrid">
            {dummyCourses.map((course) => (
              <div key={course.id} className="courseCard">
                <div className="courseCoverInPerson">
                  <div className="coverPattern">
                    <div className="coverCircle" style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.05 }}></div>
                    <div className="coverCircle2" style={{ backgroundColor: 'var(--secondary-900)', opacity: 0.02 }}></div>
                  </div>
                  <div className="coverInstructor">
                    <img src={course.instructorImg} alt={course.trainer} />
                  </div>
                  <div className="coverContent">
                    <img src="/logo.png" alt="MITA Logo" className="coverLogo" />
                    <h4 className="coverTitle">{course.title}</h4>
                    <p className="coverSubtitle">مع {course.trainer}</p>
                    <div className="coverBadge">
                      {course.type.replace(' ', ' - ')} - {course.location}
                    </div>
                  </div>
                </div>
                <div className="cardContent">
                  <span className="courseTypeInPerson">{course.type.replace(' ', ' - ')} - {course.location}</span>
                  <h3 className="courseTitle">{course.title}</h3>
                  <p className="courseDescription">
                    {getInPersonDescription(course.title, course.location)}
                  </p>

                  {/* أُزيلت صورة بروفايل المدرب الصغيرة في قسم التدريبات الوجاهية (بطلب المستخدم) */}
                  <div className="trainerInfo">
                    <span className="trainerName">المدرب: {course.trainer}</span>
                  </div>

                  <div className="metaInfo">
                    <div className="metaItem">
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="metaIcon">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </div>
                    <div className="metaItem">
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="metaIcon">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                      </svg>
                      {course.date}
                    </div>
                  </div>

                  <div className="cardFooter">
                    <div className="priceContainer">
                      {course.originalPrice && <span className="originalPrice">{course.originalPrice}</span>}
                      <span className="currentPrice">{course.price}</span>
                    </div>
                    <Link to={`/courses/${course.id}`} className="btn-secondary detailsBtn">
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Pagination currentPage={page} totalPages={totalPages} basePath="/in-person-courses" />
        </div>
      </div>
      )}
    </div>
  );
}
