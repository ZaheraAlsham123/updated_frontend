// ===================================================================
// صفحة التدريب المخصص (CustomizedTrainingPage) — المسار /customized-training
// تعرض برامج تدريبية مخصّصة بالكامل لاحتياجات الشركات، وتتكوّن من:
//   1) قسم Hero ترويجي مع صورة وأشكال زخرفية.
//   2) شريط بحث.
//   3) شريط جانبي للفلاتر (المجال / مدة البرنامج).
//   4) شبكة بطاقات الدورات المخصّصة مع ترقيم صفحات (6 لكل صفحة)،
//      وكل بطاقة فيها زر "تواصل معنا لتخصيص التدريب" يحمل عنوان الدورة.
// البيانات هنا تجريبية (12 دورة) مع جلب بيانات المدرّب من allInPersonCourses.
// كل الأنماط معزولة تحت الصنف الجذر .customized-training-page
// (مصدرها customized-training.module.css). بادئة الأنيميشن: ctr-.
// ===================================================================
import { Link, useSearchParams } from 'react-router-dom';
import MobileFilterWrapper from '../../components/common/MobileFilterWrapper';
import './CustomizedTrainingPage.css';
import { allInPersonCourses } from '../../data/coursesData';
import Pagination from '../../components/common/Pagination';

// --- Dummy Data ---
const customizedCourses = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: [
    'التطوير القيادي المتقدم',
    'إدارة المشاريع الاستراتيجية',
    'التسويق الرقمي وبناء العلامات',
    'إدارة الموارد البشرية الشاملة',
    'الابتكار في ريادة الأعمال',
    'تحليل البيانات لصناع القرار',
    'استراتيجيات التفاوض المتقدمة',
    'الذكاء العاطفي في بيئة العمل',
    'حوكمة الشركات والأمن السيبراني',
    'تخطيط الموارد المؤسسية',
    'الإدارة الرشيقة والتحول الرقمي',
    'التخطيط المالي وتطوير الأعمال'
  ][i],
  description: 'دورة تدريبية مخصصة بالكامل لتلبي احتياجاتك وأهدافك. يتم تصميم المحتوى بناءً على متطلبات عملك لضمان أقصى استفادة عملية.',
  field: [
    'الإدارة', 'إدارة المشاريع', 'التسويق', 'الموارد البشرية', 'ريادة الأعمال', 'التقنية',
    'الإدارة', 'الموارد البشرية', 'التقنية', 'الإدارة', 'إدارة المشاريع', 'المالية'
  ][i],
  duration: ['3 أيام', '5 أيام', '7 أيام', '4 أيام', '10 أيام', '6 أيام'][i % 6],
  trainer: allInPersonCourses[i]?.trainer || 'أحمد محمود',
  instructorImg: allInPersonCourses[i]?.instructorImg || `https://i.pravatar.cc/150?img=${i + 10}`,
  coverImage: [
    'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=800&auto=format&fit=crop', // Leadership (Chess)
    'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800&auto=format&fit=crop', // Project Management (Agile Board)
    'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=800&auto=format&fit=crop', // Marketing (Digital Workspace)
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop', // HR/Business (Desk Planning)
    'https://images.unsplash.com/photo-1493612276216-ee3925520721?q=80&w=800&auto=format&fit=crop', // Innovation (Lightbulb)
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop', // Data (Graphs)
    'https://images.unsplash.com/photo-1536859355448-76f92ebdc33d?q=80&w=800&auto=format&fit=crop', // Negotiation
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop', // Emotional Intelligence
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop', // Cyber Security
    'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop', // ERP
    'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=800&auto=format&fit=crop', // Agile/Digital Transform
    'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop', // Financial
  ][i],
}));

export default function CustomizedTraining() {
  // Parse pagination
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10) || 1;
  const postsPerPage = 6;
  const totalPages = Math.ceil(customizedCourses.length / postsPerPage);
  const currentCourses = customizedCourses.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="customized-training-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">تخصيص التدريب حسب رغبتكم</span>
            <h1 className="title">
              برامج تدريبية <span className="highlight">مخصصة</span> بالكامل لاحتياجات شركتك          </h1>
            <p className="subtitle">ارتقِ بأداء فريقك عبر حلول تدريبية مخصصة لأهدافك الاستراتيجية. بمرونة تامة في تحديد الوجهة والتاريخ، نصنع لك تجربة متكاملة تمزج بين إشراف الخبراء العالميين والخدمات اللوجستية الفاخرة.
            </p>
          </div>
          <div className="heroVisual">
            <div className="heroImageWrapper">
              <div className="decorativeShape1"></div>
              <div className="decorativeShape3"></div>
              <div className="heroImageContainer">
                <img
                  src="/image.png"
                  alt="تدريبات مخصصة"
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
                placeholder="ابحث عن دورتك المخصصة (مثال: الإدارة، التسويق...)"
              />
              <button className="searchButton">بحث</button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div id="courses" className="container mainContent">
        {/* Sidebar Filters */}
        <MobileFilterWrapper>
          <aside className="sidebar">
            <div className="filterGroup">
              <h3>المجال</h3>
              <label className="filterLabel">
                <input type="checkbox" /> الإدارة والقيادة
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> التسويق والمبيعات
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> الموارد البشرية
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> المالية والمحاسبة
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> تقنية المعلومات
              </label>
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
                {/* Card Cover */}
                <div className="cardCover">
                  <img src={course.coverImage} alt={course.title} className="coverImage" />
                  {/* Custom Location Badge */}

                </div>

                {/* Card Info */}
                <div className="cardContent">
                  <h3 className="courseTitle">{course.title}</h3>
                  <p className="courseDescription">{course.description}</p>

                  {/* Note about customization */}
                  <div style={{ backgroundColor: 'var(--primary-50)', padding: '8px', borderRadius: '4px', marginBottom: '16px', borderLeft: '3px solid var(--primary-500)', fontSize: '12px', color: 'var(--primary-700)', fontWeight: 600 }}>
                    تحديد الموقع و التاريخ حسب رغبتكم
                  </div>

                  {/* Trainer Info */}
                  <div className="trainerInfo">
                    <img src={course.instructorImg} alt={course.trainer} className="trainerImage" />
                    <span className="trainerName">المدرب: {course.trainer}</span>
                  </div>

                  {/* Meta Info */}
                  <div className="metaInfo">
                    <div className="metaItem">
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="metaIcon">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </div>
                    <div className="metaItem">
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="metaIcon">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
                      </svg>
                      {course.field}
                    </div>
                  </div>

                  {/* Footer CTA */}
                  <div className="cardFooter">
                    <Link to={`/customized-training/contact?title=${encodeURIComponent(course.title)}`} className="btn-primary" style={{ width: '100%', textAlign: 'center', display: 'block', padding: '10px' }}>
                      تواصل معنا لتخصيص التدريب
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Pagination currentPage={page} totalPages={totalPages} basePath="/customized-training" />
        </div>
      </div>
    </div>
  );
}
