// ===================================================================
// صفحة التدريب والسياحة (TrainingTourismPage) — المسار /training-tourism
// تعرض:
//   1) قسم Hero ترويجي يدمج التدريب الاحترافي بالسياحة العالمية.
//   2) شريط بحث عن البرامج التدريبية السياحية.
//   3) شريط جانبي للفلاتر (الموقع، المجال، التاريخ، السعر، المدة)
//      يُطوى على الجوال عبر MobileFilterWrapper.
//   4) شبكة بطاقات البرامج (تدريب + جولة سياحية) مع ترقيم صفحات (6 لكل صفحة).
// تُحفظ حالات الفلترة (priceFilter / dateFilter) كما في الأصل، وترقيم
// الصفحات يعتمد على معامل الرابط ?page=.
// كل الأنماط معزولة تحت الصنف الجذر .training-tourism-page.
// ===================================================================
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './TrainingTourismPage.css';
import MobileFilterWrapper from '../../components/common/MobileFilterWrapper';
import Pagination from '../../components/common/Pagination';
import { tourismCourses } from '../../data/tourismCoursesData';
import EmptyState from '../../components/common/EmptyState';
import { emptyStateContent } from '../../components/common/emptyStateContent';

export default function TrainingTourismPage() {
  const [priceFilter, setPriceFilter] = useState(5000);
  const [dateFilter, setDateFilter] = useState('');

  const [searchParams] = useSearchParams();
  const pageStr = searchParams.get('page');
  const page = parseInt(pageStr || '1', 10) || 1;
  const postsPerPage = 6;
  const totalPages = Math.ceil(tourismCourses.length / postsPerPage);
  const currentCourses = tourismCourses.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="training-tourism-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">شبكة علاقات عالمية وتدريب احترافي</span>
            <h1 className="title">
              اجمع بين التطوير المهني والتشبيك الدولي  مع<span className="highlight"> أكاديمية المسار الدولية للتدريب  </span>
            </h1>
            <p className="subtitle">طوّر أداء فريقك عبر برامج مؤسسية مبتكرة تدمج التدريب الاحترافي بالسياحة العالمية وحضور كبرى المؤتمرات و لقاءات تجمع الشركات. نمنح فريقك فرصة التشبيك الحصري مع رواد الأعمال لبناء شبكة علاقات دولية تدعم أهدافك الاستراتيجية.
            </p>
          </div>
          <div className="heroVisual">
            <div className="heroImageWrapper">
              <div className="decorativeShape1"></div>
              <div className="decorativeShape3"></div>
              <div className="heroImageContainer">
                <img
                  src="/Image_2.png"
                  alt="التدريب والسياحة"
                  className="heroImage"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar Section */}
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
                placeholder="ابحث عن برنامج تدريبي سياحي..."
              />
              <button className="searchButton">بحث</button>
            </div>
          </div>
        </div>
      </section>

      {tourismCourses.length === 0 ? (
        <EmptyState {...emptyStateContent.tourism} />
      ) : (
      <div className="container mainContent">
        {/* Filters Sidebar */}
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
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
            </div>

            <div className="filterGroup">
              <h3>أقصى سعر: ${priceFilter}</h3>
              <div className="priceSliderContainer">
                <input
                  type="range"
                  min="500"
                  max="5000"
                  step="100"
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(Number(e.target.value))}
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

        {/* Courses Grid */}
        <div>
          <div className="coursesGrid">
            {currentCourses.map((course) => (
              <div key={course.id} className="courseCard">

                {/* Card Cover with City Image */}
                <div className="cardCover">
                  <img src={course.cityImage} alt={course.location} className="coverImage" />

                  {/* Location Badge */}
                  <div className="locationBadge">
                    <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '14px', height: '14px' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    {course.location}
                  </div>
                  {/* Additional Activity Badge (Conference/Gathering) */}
                  {course.additionalActivity && (
                    <div className="additionalActivityBadge">
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '18px', height: '18px' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                      </svg>
                      {course.additionalActivity}
                    </div>
                  )}


                </div>

                {/* Card Info */}
                <div className="cardContent">
                  <h3 className="courseTitle">{course.title}</h3>
                  <p className="courseDescription">{course.description}</p>



                  {/* Trainer Info */}
                  <div className="trainerInfo">
                    <img src={course.instructorImg} alt={course.trainer} className="trainerImage" />
                    <span className="trainerName">المدرب: {course.trainer}</span>
                  </div>

                  {/* Meta Info (Duration & Date) */}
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

                  {/* Footer (Price & CTA) */}
                  <div className="cardFooter">
                    <div className="priceContainer">
                      <span className="originalPrice">{course.originalPrice}</span>
                      <span className="currentPrice">${course.price}</span>
                    </div>
                    <Link to={`/training-tourism/${course.id}`} className="btn-secondary detailsBtn">
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Pagination currentPage={page} totalPages={totalPages} basePath="/training-tourism" />
        </div>
      </div>
      )}
    </div>
  );
}
