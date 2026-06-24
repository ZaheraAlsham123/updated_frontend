// ===================================================================
// صفحة تفاصيل المقال (BlogDetailsPage) — المسار /blog/:id
// تعرض:
//   1) ترويسة المقال (التصنيف، العنوان، بيانات الكاتب).
//   2) الصورة البارزة.
//   3) محتوى المقال (مولّد ديناميكياً مع اقتباس وصورة داخلية اختيارية).
//   4) قسم المشاركة على الشبكات الاجتماعية.
//   5) شريط جانبي بمقالات ذات صلة.
// تُقرأ معرّف المقال من الرابط عبر useParams، وعند عدم وجود المقال
// تُعرض كتلة "غير موجود" لطيفة مع رابط للعودة (بدل notFound).
// كل الأنماط معزولة تحت الصنف الجذر .blog-details-page.
// ===================================================================
import { Link, useParams } from 'react-router-dom';
import './BlogDetailsPage.css';
import { blogPosts } from '../../data/blogData';
import { useLogoTransition } from '../../components/common/LogoTransitionProvider';

// Generate dynamic rich content for the blog post
const generateArticleContent = (_title: string, excerpt: string, includeImage: boolean) => {
  return (
    <div className="articleBody">
      <p style={{ fontWeight: 600, fontSize: '22px' }}>{excerpt}</p>

      <p>في عصر يتسارع فيه التطور التكنولوجي وتتغير فيه ديناميكيات الأسواق بشكل يومي، لم يعد الاعتماد على المهارات التقليدية كافياً لتحقيق النجاح المهني أو المؤسسي. يمثل هذا الموضوع أحد أهم المحاور التي يجب على المهنيين وصناع القرار الالتفات إليها لضمان الاستدامة والتميز في بيئة تنافسية.</p>

      <h2>أهمية الاستعداد للمستقبل</h2>
      <p>من الضروري أن ندرك أن التحولات الحالية لا تقتصر فقط على الجانب التقني، بل تشمل أيضاً طرق العمل، نماذج القيادة، وكيفية التواصل. إن القدرة على التكيف والتعلم المستمر هي العملة الأغلى في اقتصاد المعرفة الحديث.</p>

      {includeImage && (
        <img
          src="https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=800&auto=format&fit=crop"
          alt="صورة توضيحية للمقال"
          className="inlineImage"
        />
      )}

      <div className="articleQuote">
        "الاستثمار في الذات وفي تطوير المهارات الناعمة والصلبة على حد سواء هو الضمان الوحيد للنجاح في عالم دائم التغير."
      </div>

      <h3>خطوات عملية للتطبيق</h3>
      <p>لتحقيق أقصى استفادة من هذه المفاهيم، يجب البدء بتحليل الفجوات الحالية في المهارات أو العمليات، ومن ثم وضع خطة تدريجية للتحسين. يشمل ذلك الاستفادة من البرامج التدريبية المتخصصة، قراءة التحليلات المتعمقة، وبناء شبكة علاقات مهنية قوية تدعم مسيرة التطور.</p>

      <p>ختاماً، إن الفرص العظيمة تأتي لأولئك الذين يستعدون لها اليوم. لذلك، فإن البدء بخطوات صغيرة نحو التغيير الإيجابي سيحدث فرقاً كبيراً في المدى الطويل.</p>
    </div>
  );
};

export default function BlogDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const postId = parseInt(id ?? '', 10);
  const { navigateTo } = useLogoTransition();

  const post = blogPosts.find(p => p.id === postId);

  // حل لطيف بدل notFound: كتلة "غير موجود" مع رابط للعودة
  if (!post) {
    return (
      <div className="blog-details-page">
        <div className="container layout" style={{ paddingTop: 'var(--spacing-3xl)' }}>
          <div className="mainColumn">
            <header className="articleHeader">
              <h1 className="title">المقال غير موجود</h1>
              <p>عذراً، لم نتمكن من العثور على المقال المطلوب.</p>
              <Link to="/blog" className="btn-primary">العودة إلى المدونة</Link>
            </header>
          </div>
        </div>
      </div>
    );
  }

  // Get 3 related posts (excluding the current one)
  const relatedPosts = blogPosts.filter(p => p.id !== postId).slice(0, 3);

  // Decide whether to include an inline image (for example, even IDs get an image)
  const hasInlineImage = postId % 2 === 0;

  return (
    <div className="blog-details-page">

      <div className="container layout" style={{ paddingTop: 'var(--spacing-3xl)' }}>
        <div className="mainColumn">
          <article>
            {/* Article Header (White Background) */}
        <header className="articleHeader">
          <span className="categoryBadge">{post.category}</span>
          <h1 className="title">{post.title}</h1>

          <div className="metaInfo">
            <div className="authorProfile">
              <img src={post.authorImg} alt={post.author} className="authorImage" />
              <div className="authorDetails">
                <span className="authorName">{post.author}</span>
                <span className="publishDate">{post.publishDate}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="featuredImageWrapper">
          <img src={post.coverImage} alt={post.title} className="featuredImage" />
        </div>

        {/* Article Content */}
        {generateArticleContent(post.title, post.excerpt, hasInlineImage)}

        {/* Share Section */}
        <div className="shareSection">
          <span className="shareTitle">شارك هذا المقال:</span>
          <button className="shareBtn" title="تويتر (X)">
            <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '20px' }}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </button>
          <button className="shareBtn" title="لينكد إن">
            <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '20px' }}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </button>
          <button className="shareBtn" title="فيسبوك">
            <svg fill="currentColor" viewBox="0 0 24 24" style={{ width: '20px' }}><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
          </button>
        </div>
      </article>
        </div>

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebarWidget">
            <h3 className="sidebarTitle">اقرأ مقالات أخرى</h3>
            <div className="sidebarEventsList">
              {relatedPosts.map((relPost) => (
                <a
                  key={relPost.id}
                  href={`/blog/${relPost.id}`}
                  className="sidebarEventCard"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/blog/${relPost.id}`);
                  }}
                >
                  <img src={relPost.coverImage} alt={relPost.title} className="sidebarEventImage" />
                  <div className="sidebarEventContent">
                    <span className="sidebarEventCategory">{relPost.category}</span>
                    <h4 className="sidebarEventTitle">{relPost.title}</h4>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

    </div>
  );
}
