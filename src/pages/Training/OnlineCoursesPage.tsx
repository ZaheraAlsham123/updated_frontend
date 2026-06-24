// ===================================================================
// صفحة الدورات الأونلاين التفاعلية (OnlineCoursesPage) — المسار /online-courses
// تعرض:
//   1) قسم Hero ترويجي للدورات الأونلاين (بث مباشر تفاعلي).
//   2) شريط بحث.
//   3) شريط جانبي للفلاتر (يُطوى على الجوال عبر MobileFilterWrapper).
//   4) شبكة بطاقات الدورات الأونلاين مع ترقيم صفحات (6 لكل صفحة).
// ترقيم الصفحات يعتمد على معامل الرابط ?page=.
// كل الأنماط معزولة تحت الصنف الجذر .online-courses-page.
// ===================================================================
import { Link, useSearchParams } from 'react-router-dom';
import './OnlineCoursesPage.css';
import MobileFilterWrapper from '../../components/common/MobileFilterWrapper';
import Pagination from '../../components/common/Pagination';
import { getOnlineDescription } from '../../data/courseDescriptions';
import { allOnlineCourses } from '../../data/coursesData';
import EmptyState from '../../components/common/EmptyState';
import { emptyStateContent } from '../../components/common/emptyStateContent';

export default function OnlineCoursesPage() {
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10) || 1;
  const postsPerPage = 6;
  const totalPages = Math.ceil(allOnlineCourses.length / postsPerPage);
  const currentCourses = allOnlineCourses.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="online-courses-page">
      {/* قسم الـ Hero */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">تدريب تفاعلي بلا حدود جغرافية</span>
            <h1 className="title">
              دورات تدريبية <span className="highlight">أونلاين تفاعلية</span>  مباشرة
            </h1>
            <p className="subtitle">
              تجاوز حدود المكان وتفاعل مباشرة مع نخبة الخبراء. نقدم لك تجربة تدريب رقمية حية تحاكي التدريب الحضوري، مصممة لتطوير مهاراتك في أحدث التخصصات عبر  تطبيقات عملية ومناقشات تفاعلية، كل ذلك بمرونة تامة ومن أي مكان في العالم.
            </p>
          </div>
          <div className="heroVisual">
            <div className="heroImageWrapper">
              <div className="decorativeShape1"></div>
              <div className="decorativeShape3"></div>
              <div className="heroImageContainer">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="التدريب الأونلاين"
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

      {allOnlineCourses.length === 0 ? (
        <EmptyState {...emptyStateContent.online} />
      ) : (
      <div id="courses" className="container mainContent">
        <MobileFilterWrapper>
          <aside className="sidebar">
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
            {currentCourses.map((course) => (
              <div key={course.id} className="courseCard">
                <div className="courseCoverOnline">
                  <div className="coverPattern"></div>
                  <div className="coverCircle"></div>
                  <div className="coverCircle2"></div>
                  <div className="coverInstructorOnline">
                    <img src={course.instructorImg} alt={course.trainer} />
                  </div>
                  <div className="coverContentOnline">
                    <img src="/logo.png" alt="MITA Logo" className="coverLogo" />
                    <h4 className="coverTitle">{course.title}</h4>
                    <p className="coverSubtitle">مع {course.trainer}</p>
                    <div className="coverBadge">
                      أونلاين بث مباشر
                      <span className="liveDot"></span>
                    </div>
                  </div>
                </div>
                <div className="cardContent">
                  <span className="courseTypeOnline">أونلاين بث مباشر</span>
                  <h3 className="courseTitle">{course.title}</h3>
                  <p className="courseDescription">
                    {getOnlineDescription(course.title)}
                  </p>

                  {/* أُزيلت صورة بروفايل المدرب الصغيرة في قسم التدريبات الأونلاين (بطلب المستخدم) */}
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
                    <Link to={`/online-courses/${course.id}`} className="btn-secondary detailsBtn">
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Pagination currentPage={page} totalPages={totalPages} basePath="/online-courses" />
        </div>
      </div>
      )}
    </div>
  );
}
