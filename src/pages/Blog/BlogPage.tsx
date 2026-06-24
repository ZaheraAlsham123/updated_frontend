// ===================================================================
// صفحة المدونة (BlogPage) — المسار /blog
// تعرض:
//   1) قسم Hero ترويجي للمقالات والرؤى.
//   2) شريط جانبي للتصنيفات (يُطوى على الجوال عبر MobileFilterWrapper).
//   3) شبكة بطاقات المقالات مع ترقيم صفحات (6 لكل صفحة).
//   4) حالة فارغة احترافية موحّدة عند عدم وجود مقالات (EmptyState).
// ترقيم الصفحات يعتمد على معامل الرابط ?page=.
// كل الأنماط معزولة تحت الصنف الجذر .blog-page.
// ===================================================================
import { Link, useSearchParams } from 'react-router-dom';
import './BlogPage.css';
import MobileFilterWrapper from '../../components/common/MobileFilterWrapper';
import Pagination from '../../components/common/Pagination';
import { blogPosts } from '../../data/blogData';
import EmptyState from '../../components/common/EmptyState';
import { emptyStateContent } from '../../components/common/emptyStateContent';

export default function BlogPage() {
  const [searchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1', 10) || 1;
  const postsPerPage = 6;
  const totalPages = Math.ceil(blogPosts.length / postsPerPage);
  const currentPosts = blogPosts.slice((page - 1) * postsPerPage, page * postsPerPage);

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container heroContainer">
          <div className="heroContent">
            <span className="badge">استكشف وتعلم</span>
            <h1 className="title">
              أحدث <span className="highlight">المقالات</span> والرؤى
            </h1>
            <p className="subtitle">
              اكتشف أحدث التوجهات العالمية في سوق العمل. نقدم مقالات تخصصية ورؤى ملهمة تُبقيك في طليعة التطور، وتزودك بالمهارات اللازمة لقيادة مسيرتك المهنية وتنمية أعمالك بنجاح.            </p>
          </div>

          <div className="heroVisual">
            <div className="heroImageWrapper">
              <div className="decorativeShape1"></div>
              <div className="decorativeShape3"></div>
              <div className="heroImageContainer">
                <img
                  src="/image_3.jpg"
                  alt="مساحة عمل رقمية"
                  className="heroImage"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      {blogPosts.length === 0 ? (
        <EmptyState {...emptyStateContent.blog} />
      ) : (
      <div className="container mainContent">
        {/* Sidebar Filters */}
        <MobileFilterWrapper>
          <aside className="sidebar">
            <div className="filterGroup">
              <h3>التصنيفات</h3>
              <label className="filterLabel">
                <input type="checkbox" /> سوق العمل
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> القيادة
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> التقنية
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> تعليم
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> التسويق الشخصي
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> إدارة المشاريع
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> مهارات ناعمة
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> الموارد البشرية
              </label>
              <label className="filterLabel">
                <input type="checkbox" /> ريادة الأعمال
              </label>
            </div>

            <button className="btn-primary sidebarApply" style={{ width: '100%', padding: '10px', marginTop: '10px' }}>تطبيق</button>
          </aside>
        </MobileFilterWrapper>

        {/* Blog Grid */}
        <div>
          <div className="coursesGrid">
            {currentPosts.map((post) => (
              <div key={post.id} className="courseCard">
                {/* Card Cover */}
                <div className="cardCover">
                  <img src={post.coverImage} alt={post.title} className="coverImage" />
                  <div className="locationBadge">
                    {post.category}
                  </div>
                </div>

                {/* Card Info */}
                <div className="cardContent">
                  <h3 className="courseTitle">{post.title}</h3>
                  <p className="courseDescription">{post.excerpt}</p>

                  <div className="trainerInfo">
                    <div className="trainerProfile">
                      <img src={post.authorImg} alt={post.author} className="trainerImage" />
                      <span className="trainerName">بقلم: {post.author}</span>
                    </div>
                    <span className="publishDate">{post.publishDate}</span>
                  </div>

                  {/* Footer CTA */}
                  <div className="cardFooter">
                    <Link to={`/blog/${post.id}`} className="btn-primary detailsBtn" style={{ width: '100%', textAlign: 'center' }}>
                      اقرأ المزيد
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <Pagination currentPage={page} totalPages={totalPages} basePath="/blog" />
        </div>
      </div>
      )}
    </div>
  );
}
