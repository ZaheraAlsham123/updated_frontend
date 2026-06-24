// ===================================================================
// صفحة الفعاليات والأخبار (EventsPage) — المسار /events
// تعرض:
//   1) قسم Hero ترويجي لأخبار وفعاليات الأكاديمية مع صورة وعناصر زخرفية.
//   2) شريط جانبي للفلاتر (التصنيفات وحالة الفعالية) يُطوى على الجوال
//      عبر MobileFilterWrapper.
//   3) شبكة بطاقات الفعاليات مع ترقيم صفحات (4 لكل صفحة).
// ترقيم الصفحات يعتمد على معامل الرابط ?page= ويُمرَّر basePath="/events".
// كل الأنماط معزولة تحت الصنف الجذر .events-page.
// ===================================================================
import { Link, useSearchParams } from 'react-router-dom';
import './EventsPage.css';
import MobileFilterWrapper from '../../components/common/MobileFilterWrapper';
import Pagination from '../../components/common/Pagination';
import { eventsData } from '../../data/eventsData';
import EmptyState from '../../components/common/EmptyState';
import { emptyStateContent } from '../../components/common/emptyStateContent';

export default function EventsPage() {
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10) || 1;
  const eventsPerPage = 4;
  const totalPages = Math.ceil(eventsData.length / eventsPerPage);
  const currentEvents = eventsData.slice((page - 1) * eventsPerPage, page * eventsPerPage);

  return (
    <div className="events-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">الأخبار والأنشطة</span>
            <h1 className="title">
              فعاليات وإنجازات <span className="highlight">الأكاديمية</span>
            </h1>
            <p className="subtitle">
              واكب أحدث أخبارنا وفعالياتنا المتجددة. نشاركك هنا أبرز محطات نجاحنا وبرامجنا المصممة لتصنع أثراً ملموساً في مسارك المهني والمؤسسي.            </p>
          </div>

          <div className="heroVisual">
            <div className="heroImageWrapper">
              <div className="decorativeShape1"></div>
              <div className="decorativeShape3"></div>
              <div className="heroImageContainer">
                <img
                  src="/image_4.png"
                  alt="فعاليات الأكاديمية"
                  className="heroImage"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      {eventsData.length === 0 ? (
        <EmptyState {...emptyStateContent.events} />
      ) : (
      <div className="container mainContent">
        {/* Sidebar Filters */}
        <MobileFilterWrapper>
          <aside className="sidebar">
            <div className="filterGroup">
              <h3>التصنيفات</h3>
              <label className="filterLabel">
                <input type="checkbox" /> أخبار الأكاديمية
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> مؤتمرات
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> ورش عمل
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> فعاليات قادمة
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> إنجازات وشراكات
              </label>
            </div>

            <div className="filterGroup">
              <h3>حالة الفعالية</h3>
              <label className="filterLabel">
                <input type="checkbox" /> قريباً
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> مكتمل
              </label>
            </div>

            <button className="btn-primary sidebarApply" style={{ width: '100%', padding: '10px', marginTop: '10px' }}>تطبيق الفلتر</button>
          </aside>
        </MobileFilterWrapper>

        {/* Events Grid */}
        <div>
          <div className="eventsGrid">
            {currentEvents.map((event) => (
              <div key={event.id} className="eventCard">
                {/* Card Cover */}
                <div className="cardCover">
                  <img src={event.coverImage} alt={event.title} className="coverImage" />
                  <div className="categoryBadge">
                    {event.category}
                  </div>
                  <div className="statusBadge" style={{ color: event.status === 'قريباً' ? 'var(--primary-600)' : 'var(--neutral-600)' }}>
                    {event.status}
                  </div>
                </div>

                {/* Card Info */}
                <div className="cardContent">
                  <h3 className="eventTitle">{event.title}</h3>
                  <p className="eventDescription">{event.excerpt}</p>

                  <div className="metaInfo">
                    <div className="metaItem">
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="metaIcon">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                      </svg>
                      {event.publishDate}
                    </div>
                    <div className="metaItem">
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="metaIcon">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                      {event.location}
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className="cardFooter">
                    <Link to={`/events/${event.id}`} className="btn-primary detailsBtn" style={{ width: '100%', textAlign: 'center', display: 'block' }}>
                      التفاصيل
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <Pagination currentPage={page} totalPages={totalPages} basePath="/events" />
        </div>
      </div>
      )}
    </div>
  );
}
