// ===================================================================
// صفحة أماكن التدريب (TrainingLocationsPage) — المسار /training-locations
// تعرض:
//   1) قسم Hero ترويجي لوجهات السياحة التعليمية.
//   2) شريط جانبي لفلترة المدن حسب البلد (يُطوى على الجوال عبر MobileFilterWrapper).
//   3) شبكة بطاقات المدن مع ترقيم صفحات (6 لكل صفحة).
//   4) لافتة دعوة للتواصل (CTA) لتخصيص وجهة تدريبية.
// الفلترة وترقيم الصفحات يعتمدان على معاملات الرابط ?country= و ?page=.
// كل الأنماط معزولة تحت الصنف الجذر .training-locations-page.
// ===================================================================
import { Link, useSearchParams } from 'react-router-dom';
import './TrainingLocationsPage.css';
import MobileFilterWrapper from '../../components/common/MobileFilterWrapper';
import Pagination from '../../components/common/Pagination';
import { locationsData } from '../../data/locationsData';
import EmptyState from '../../components/common/EmptyState';
import { emptyStateContent } from '../../components/common/emptyStateContent';

export default function TrainingLocationsPage() {
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10) || 1;
  const countryFilter = searchParams.get('country') || 'all';

  // قائمة البلدان الفريدة لتبويبات الفلتر (مع خيار "الكل")
  const countries = ['الكل', ...Array.from(new Set(locationsData.map(loc => loc.country)))];

  // فلترة المدن حسب البلد المختار
  const filteredLocations = countryFilter === 'all' || countryFilter === 'الكل'
    ? locationsData
    : locationsData.filter(loc => loc.country === countryFilter);

  // منطق ترقيم الصفحات
  const postsPerPage = 6;
  const totalPages = Math.ceil(filteredLocations.length / postsPerPage) || 1;
  const currentLocations = filteredLocations.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="training-locations-page">
      {/* قسم الـ Hero */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">رحلة استثنائية من التعلم والسياحة</span>
            <h1 className="title">
              وجهات <span className="highlight">السياحة التعليمية</span> حول العالم
            </h1>
            <p className="subtitle">
              نقدم لك تجربة تدريبية استثنائية في أجمل المدن العالمية، نجمع فيها الارتقاء بمسارك المهني عبر برامج احترافية, ورفاهية الإقامة   االفندقية مع الجولات السياحية لأبرز المعالم. كما لديك التحكم الكامل في تخصيص وجهتك وموقع تدريبك الذي يتوافق مع أهدافك و رؤيتك الاستراتيجية .
            </p>
            <div className="heroActions" style={{ marginTop: 'var(--spacing-lg)' }}>
              <Link to="/customized-training" className="btn-primary" style={{ fontSize: '18px', padding: '14px 32px', display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                اختر وجهتك التدريبية القادمة معنا
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '20px', height: '20px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="heroVisual">
            <div className="heroImageWrapper">
              <div className="decorativeShape3"></div>
              <div className="heroImageContainer">
                <img
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="السياحة التدريبية حول العالم"
                  className="heroImage"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mainContent">
        {/* الشريط الجانبي للفلاتر */}
        <MobileFilterWrapper>
          <aside className="sidebar">
            <div className="filterGroup">
              <h3>اختر البلد</h3>
              {countries.map(country => {
                const isActive = (countryFilter === country) || (countryFilter === 'all' && country === 'الكل');
                return (
                  <Link
                    key={country}
                    to={`/training-locations?country=${country}&page=1`}
                    className="filterLabel"
                    style={{ textDecoration: 'none' }}
                  >
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '16px',
                      height: '16px',
                      border: '1px solid',
                      borderColor: isActive ? 'var(--primary-500)' : 'var(--neutral-300)',
                      borderRadius: '4px',
                      marginLeft: '8px',
                      backgroundColor: isActive ? 'var(--primary-500)' : 'white',
                      transition: 'all 0.2s'
                    }}>
                      {isActive && (
                        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ width: '10px', height: '10px' }}>
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      )}
                    </span>
                    <span style={{ fontWeight: isActive ? '600' : 'normal', color: isActive ? 'var(--primary-600)' : 'inherit' }}>
                      {country}
                    </span>
                  </Link>
                );
              })}
            </div>

            <button className="btn-primary sidebarApply" style={{ width: '100%', padding: '10px', marginTop: '10px' }}>تطبيق الفلتر</button>
          </aside>
        </MobileFilterWrapper>

        {/* الشبكة الرئيسية */}
        <div>
          {filteredLocations.length === 0 ? (
            <EmptyState
              {...emptyStateContent.locations}
              title={countryFilter === 'all' || countryFilter === 'الكل'
                ? emptyStateContent.locations.title
                : `لا توجد وجهات تدريبية في ${countryFilter} حالياً`}
              withContainer={false}
            />
          ) : (
          <>
          <div className="coursesGrid" style={{ marginTop: 0 }}>
            {currentLocations.map((location) => (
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
                    <Link to={`/training-locations/${location.id}`} className="btn-secondary" style={{ padding: '6px 20px', fontSize: '14px' }}>
                      عرض البرامج
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '40px' }}>
            <Pagination currentPage={page} totalPages={totalPages} basePath="/training-locations" />
          </div>
          </>
          )}
        </div>
      </div>

      {/* لافتة الدعوة للتواصل (CTA) */}
      <div className="container">
        <div className="ctaBanner">
          <div className="ctaPattern"></div>
          <div className="ctaContent">
            <h2 className="ctaTitle">اختر وجهتك التدريبية القادمة معنا!</h2>
            <p className="ctaDesc">
              هل تبحث عن وجهة سياحية محددة للتدريب ولم تجدها في القائمة؟ تواصل معنا وسنقوم بتنسيق برنامج تدريبي خاص لك في وجهتك المفضلة مع أرقى الخدمات.
            </p>
            <Link to="/customized-training" className="btn-primary" style={{ padding: '12px 32px', fontSize: '16px' }}>
              تواصل معنا الآن
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
