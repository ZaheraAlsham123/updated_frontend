// ===================================================================
// مكوّن ترقيم الصفحات (Pagination)
// يعرض سهمَي التنقّل وأرقام الصفحات كروابط تُحدّث المعامل ?page=N.
// - basePath اختياري: عند تمريره يصبح الرابط basePath?page=N
//   وإلا فالرابط النسبي ?page=N (يبقى ضمن نفس المسار).
// - عند الانتقال بين الصفحات يُمرَّر المستخدم بانزلاق ناعم إلى الأعلى
//   نحو قسم البحث (.searchSection)، أو إلى بداية المحتوى (.mainContent)
//   في الصفحات التي لا تحتوي شريط بحث، مع مراعاة ارتفاع الرأس الثابت.
// الأنماط معزولة تحت الصنف الجذر .pagination (انظر Pagination.css).
// ===================================================================
import { Link } from 'react-router-dom';
import './Pagination.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath?: string; // مثال: "/blog" — وإلا يُستخدم ?page=N نسبياً
}

// انزلاق ناعم إلى أعلى الصفحة عند قسم البحث (أو بداية المحتوى)،
// مع طرح ارتفاع الرأس الثابت (sticky) حتى لا يحجب القسم المقصود.
function scrollToSearchSection() {
  const target =
    document.querySelector<HTMLElement>('.searchSection') ||
    document.querySelector<HTMLElement>('.mainContent');

  if (!target) {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    return;
  }

  const header = document.querySelector<HTMLElement>('.public-header');
  const headerOffset = header ? header.offsetHeight : 0;
  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({ top: Math.max(top, 0), left: 0, behavior: 'smooth' });
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null;

  const buildHref = (p: number) =>
    basePath ? `${basePath}?page=${p}` : `?page=${p}`;

  return (
    <div className="pagination">
      {/* السهم السابق */}
      {currentPage > 1 && (
        <Link to={buildHref(currentPage - 1)} onClick={scrollToSearchSection} className="pageArrow" aria-label="الصفحة السابقة">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </Link>
      )}

      {/* أرقام الصفحات */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <Link
          key={p}
          to={buildHref(p)}
          onClick={scrollToSearchSection}
          className={`pageItem ${currentPage === p ? 'active' : ''}`}
          aria-current={currentPage === p ? 'page' : undefined}
        >
          {p}
        </Link>
      ))}

      {/* السهم التالي */}
      {currentPage < totalPages && (
        <Link to={buildHref(currentPage + 1)} onClick={scrollToSearchSection} className="pageArrow" aria-label="الصفحة التالية">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </Link>
      )}
    </div>
  );
}
