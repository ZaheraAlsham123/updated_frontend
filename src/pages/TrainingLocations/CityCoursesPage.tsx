// ===================================================================
// صفحة برامج المدينة (CityCoursesPage) — المسار /training-locations/:city
// تعرض Hero خاص بالمدينة ثم شبكة الدورات الحضورية المتاحة فيها (إن وُجدت)،
// وإلا تعرض حالة فارغة تدعو للتواصل. عند عدم وجود المدينة تعرض حالة "غير موجود".
// كل الأنماط معزولة تحت الصنف الجذر .city-courses-page (نفس تصميم in-person).
// ===================================================================
import { Link, useParams, useSearchParams } from 'react-router-dom';
import './CityCoursesPage.css';
import { locationsData } from '../../data/locationsData';
import { getCityCourses } from '../../data/coursesData';
import { getInPersonDescription } from '../../data/courseDescriptions';
import MobileFilterWrapper from '../../components/common/MobileFilterWrapper';
import EmptyState from '../../components/common/EmptyState';
import { cityCoursesEmptyState } from '../../components/common/emptyStateContent';
import Pagination from '../../components/common/Pagination';

export default function CityCoursesPage() {
  const { city: cityId } = useParams<{ city: string }>();
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10) || 1;
  const postsPerPage = 6;
  const location = locationsData.find(loc => loc.id === cityId);

  // المدينة غير موجودة: حالة بديلة لطيفة بدل صفحة 404 الخاصة بـ Next
  if (!location) {
    return (
      <div className="city-courses-page">
        <div className="container" style={{ textAlign: 'center', padding: '120px 0' }}>
          <h1 style={{ fontSize: '28px', color: 'var(--secondary-900)', marginBottom: '16px' }}>
            عذراً، هذه الوجهة غير متوفرة
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--neutral-500)', marginBottom: '32px' }}>
            لم نتمكن من العثور على المدينة المطلوبة. تصفّح جميع وجهاتنا التدريبية المتاحة.
          </p>
          <Link to="/training-locations" className="btn-primary" style={{ padding: '12px 32px', fontSize: '16px' }}>
            العودة إلى أماكن التدريب
          </Link>
        </div>
      </div>
    );
  }

  // دورات المدينة مع تطبيق الترقيم (Pagination)
  const cityCoursesAll = getCityCourses(location.name);
  const totalPages = Math.ceil(cityCoursesAll.length / postsPerPage);
  const cityCourses = cityCoursesAll.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="city-courses-page">
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">وجهتك التدريبية والسياحية المميزة</span>
            <h1 className="title">
              البرامج التدريبية في <span className="highlight">{location.name}</span>
            </h1>
            <p className="subtitle">
              {location.description}
            </p>
          </div>
          <div className="heroVisual">
            <div className="heroImageWrapper">
              <div className="decorativeShape3"></div>
              <div className="heroImageContainer">
                <img
                  src={location.image}
                  alt={`السياحة التدريبية في ${location.name}`}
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

      <div className="container mainContent">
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
          {cityCoursesAll.length > 0 ? (
            <>
              <div className="coursesGrid">
            {cityCourses.map((course, index) => (
              <div key={`${course.id}-${index}`} className="courseCard">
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
            ))}
              </div>
              {totalPages > 1 && (
                <Pagination currentPage={page} totalPages={totalPages} basePath={`/training-locations/${cityId}`} />
              )}
            </>
          ) : (
            <EmptyState {...cityCoursesEmptyState(location.name)} withContainer={false} />
          )}
        </div>
      </div>
    </div>
  );
}
