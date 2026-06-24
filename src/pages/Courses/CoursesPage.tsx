// ===================================================================
// صفحة الدورات (CoursesPage) — المسار /courses
// تعرض كل الدورات (حضورية + أونلاين) مدموجة بالتناوب في شبكة واحدة:
//   1) قسم Hero ترويجي للتدريب الحضوري والرقمي.
//   2) شريط بحث.
//   3) شريط جانبي للفلاتر.
//   4) شبكة بطاقات الدورات (بطاقة حضورية صفراء / بطاقة أونلاين خضراء)
//      مع ترقيم صفحات (6 لكل صفحة).
// كل الأنماط معزولة تحت الصنف الجذر .courses-page (مصدرها وحدتا
// in-person-courses.module.css و online-courses.module.css مدموجتان؛
// أنماط غلاف الأونلاين معزولة تحت .courseCoverOnline لتفادي التضارب).
// ===================================================================
import { Link, useSearchParams } from 'react-router-dom';
import './CoursesPage.css';
import { getInPersonDescription, getOnlineDescription } from '../../data/courseDescriptions';
import { allInPersonCourses, allOnlineCourses } from '../../data/coursesData';
import Pagination from '../../components/common/Pagination';
import MobileFilterWrapper from '../../components/common/MobileFilterWrapper';
import EmptyState from '../../components/common/EmptyState';
import { emptyStateContent } from '../../components/common/emptyStateContent';

// دمج الدورات الحضورية والأونلاين بالتناوب لإظهار تنوّع البطاقات
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const combinedCourses: any[] = [];
const maxLen = Math.max(allInPersonCourses.length, allOnlineCourses.length);
for (let i = 0; i < maxLen; i++) {
  if (allInPersonCourses[i]) combinedCourses.push({ ...allInPersonCourses[i], isOnline: false });
  if (allOnlineCourses[i]) combinedCourses.push({ ...allOnlineCourses[i], isOnline: true });
}

export default function CoursesPage() {
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10) || 1;
  const postsPerPage = 6;
  const totalPages = Math.ceil(combinedCourses.length / postsPerPage);
  const currentCourses = combinedCourses.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="courses-page">
      {/* قسم الـ Hero */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">تدريب حضوري ورقمي</span>
            <h1 className="title">
              خبرات <span className="highlight">تدريبية متكاملة </span>  و مسارات متنوعة
            </h1>
            <p className="subtitle">
              ندمج بين جودة التدريب الحضوري في أفضل الوجهات الدولية، ومرونة التعلم عبر برامج الأونلاين التفاعلية المباشرة. نستخدم أحدث التقنيات لنقدم لك ولشركتك تجربة استثنائية، تبني مهارات حقيقية وتصنع الفارق في مسيرتك المهنية.            </p>
          </div>
          <div className="heroVisual">
            <div className="heroImageWrapper">
              <div className="decorativeShape1"></div>
              <div className="decorativeShape3"></div>
              <div className="heroImageContainer">
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop"
                  alt="التدريب بجميع أنواعه"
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
                placeholder="ابحث عن دورتك التدريبية "
              />
              <button className="searchButton">بحث</button>
            </div>
          </div>
        </div>
      </section>

      {combinedCourses.length === 0 ? (
        <EmptyState {...emptyStateContent.courses} />
      ) : (
        <div id="courses" className="container mainContent">
          <MobileFilterWrapper>
            <aside className="sidebar">
              <div className="filterGroup">
                <h3>الموقع</h3>
                <label className="filterLabel">
                  <input type="checkbox" /> أونلاين
                </label>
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
              {currentCourses.map((course) => {
                if (course.isOnline) {
                  return (
                    <div key={`online-${course.id}`} className="courseCard">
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
                  );
                } else {
                  return (
                    <div key={`inperson-${course.id}`} className="courseCard">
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
                  );
                }
              })}
            </div>

            <Pagination currentPage={page} totalPages={totalPages} basePath="/courses" />
          </div>
        </div>
      )}
    </div>
  );
}
