// ===================================================================
// صفحة تفاصيل الفعالية (EventDetailsPage) — المسار /events/:id
// تعرض:
//   1) قسم Hero بصورة الفعالية وعنوانها وتصنيفها وبياناتها (تاريخ/مكان/حالة).
//   2) العمود الرئيسي: نظرة عامة وأهداف وختام + معرض صور + أزرار مشاركة.
//   3) شريط جانبي بفعاليات أخرى ذات صلة.
// تُولَّد تفاصيل الحدث افتراضياً من العنوان (mock) لأن البيانات تحوي excerpt فقط.
// يُقرأ المعرّف عبر useParams؛ وعند عدم وجود الفعالية تُعرض كتلة "غير موجود"
// لطيفة فيها رابط للعودة بدلاً من notFound().
// كل الأنماط معزولة تحت الصنف الجذر .event-details-page.
// ===================================================================
import { Link, useParams } from 'react-router-dom';
import './EventDetailsPage.css';
import { eventsData } from '../../data/eventsData';
import { useLogoTransition } from '../../components/common/LogoTransitionProvider';

// Function to generate dynamic detailed content since data only has excerpt
const generateEventDetails = (title: string) => {
  return {
    overview: `شهدت الأكاديمية إقبالاً واسعاً وتفاعلاً كبيراً خلال ${title}. هذا الحدث الذي جمع نخبة من الخبراء والمختصين لمناقشة أحدث التطورات وتبادل الخبرات في بيئة احترافية ومحفزة.`,
    objectives: [
      'تعزيز التواصل وبناء الشراكات بين الحضور والجهات المشاركة.',
      'تسليط الضوء على أحدث الممارسات والاتجاهات العالمية.',
      'توفير منصة لتبادل الأفكار والابتكارات الرائدة.',
      'تكريم الإنجازات وتسليط الضوء على قصص النجاح الملهمة.'
    ],
    conclusion: 'في ختام الفعالية، أشاد الحضور بمستوى التنظيم والمحتوى المقدم، مع التأكيد على أهمية استمرار مثل هذه المبادرات التي تسهم بشكل مباشر في رفع مستوى الكفاءة والتطوير المستمر في بيئة الأعمال.'
  };
};

export default function EventDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const eventId = parseInt(id || '', 10);
  const { navigateTo } = useLogoTransition();

  const event = eventsData.find(e => e.id === eventId);

  // حل لطيف بديل عن notFound(): كتلة "غير موجود" فيها رابط للعودة
  if (!event) {
    return (
      <div className="event-details-page">
        <section className="contentSection">
          <div className="container">
            <div className="notFound">
              <h1>الفعالية غير موجودة</h1>
              <p>عذراً، لم نتمكّن من العثور على الفعالية المطلوبة.</p>
              <Link to="/events" className="btn-primary">العودة إلى الفعاليات</Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const details = generateEventDetails(event.title);

  // Get 3 related events (excluding the current one)
  const relatedEvents = eventsData.filter(e => e.id !== eventId).slice(0, 3);

  // Gallery Images (Mock images suitable for events)
  const galleryImages = [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1515169065258-a66db61dc10a?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop',
  ];

  return (
    <div className="event-details-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="heroBackground">
          <img src={event.coverImage} alt={event.title} className="heroImage" />
        </div>
        <div className="container heroContainer">
          <span className="badge">{event.category}</span>
          <h1 className="title">{event.title}</h1>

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
            <div className="metaItem">
              <span style={{
                padding: '4px 10px',
                borderRadius: '4px',
                backgroundColor: 'rgba(255,255,255,0.2)',
                backdropFilter: 'blur(4px)',
                color: 'white',
                fontSize: '13px'
              }}>
                {event.status}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="contentSection">
        <div className="container layout">
          <div className="mainColumn">

            <div className="textContent">
              <p style={{ fontSize: '20px', fontWeight: 600, color: 'var(--primary-600)' }}>
                {event.excerpt}
              </p>

              <h2>نظرة عامة على الحدث</h2>
              <p>{details.overview}</p>

              <h2>أبرز الأهداف والمخرجات</h2>
              <ul style={{ listStyleType: 'disc', paddingRight: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {details.objectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>

              <h2>ختام الفعالية</h2>
              <p>{details.conclusion}</p>
            </div>

            {/* Masonry Photo Gallery */}
            <div className="gallerySection">
              <div className="textContent">
                <h2>مجموعة صور عن الفعالية</h2>
              </div>
              <div className="galleryGrid">
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="galleryImageWrapper">
                    <img src={img} alt={`صورة الفعالية ${idx + 1}`} className="galleryImage" />
                    <div className="galleryOverlay">
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="zoomIcon">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Share Section */}
            <div className="shareSection">
              <span className="shareTitle">شارك الفعالية:</span>
              <button className="shareBtn" title="فيسبوك">
                <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '18px' }}><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </button>
              <button className="shareBtn" title="تويتر (X)">
                <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '18px' }}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </button>
              <button className="shareBtn" title="لينكد إن">
                <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '18px' }}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </button>
            </div>

          </div>

          {/* Sidebar */}
          <aside className="sidebar">
            <div className="sidebarWidget">
              <h3 className="sidebarTitle">اقرأ عن فعاليات أخرى</h3>
              <div className="sidebarEventsList">
                {relatedEvents.map((relEvent) => (
                  <a
                    key={relEvent.id}
                    href={`/events/${relEvent.id}`}
                    className="sidebarEventCard"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/events/${relEvent.id}`);
                    }}
                  >
                    <img src={relEvent.coverImage} alt={relEvent.title} className="sidebarEventImage" />
                    <div className="sidebarEventContent">
                      <span className="sidebarEventCategory">{relEvent.category}</span>
                      <h4 className="sidebarEventTitle">{relEvent.title}</h4>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>


    </div>
  );
}
