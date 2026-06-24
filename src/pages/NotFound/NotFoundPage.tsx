// ===================================================================
// صفحة "غير موجودة" (NotFoundPage) — المسار * (أي رابط غير معرّف)
// صفحة خطأ 404 احترافية مطابقة للهوية البصرية للأكاديمية، تُعرض داخل
// التخطيط العام (هيدر + فوتر) لتبقى وسائل التنقّل متاحة.
// فكرة التصميم (UX): ربط الخطأ باسم "المسار" عبر بوصلة تُعيد المستخدم إلى
// الطريق الصحيح، مع رسالة مطمئنة وإجراءين واضحين للمتابعة.
// الأنماط معزولة تحت الصنف الجذر .not-found-page (انظر NotFoundPage.css).
// ===================================================================
import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <div className="not-found-page">
      {/* عناصر زخرفية في الخلفية */}
      <div className="nf-bg" aria-hidden="true">
        <span className="nf-orb nf-orb-1" />
        <span className="nf-orb nf-orb-2" />
        <span className="nf-orb nf-orb-3" />
      </div>

      <div className="container nf-container">
        {/* رمز الخطأ 404 مع بوصلة في موضع الصفر */}
        <div className="nf-code" aria-hidden="true">
          <span className="nf-digit">4</span>
          <span className="nf-compass">
            <span className="nf-compass-ticks" />
            <svg className="nf-compass-needle" viewBox="0 0 100 100" fill="none">
              <polygon points="50,14 60,50 50,44 40,50" fill="var(--error)" />
              <polygon points="50,86 60,50 50,56 40,50" fill="var(--secondary-500)" />
              <circle cx="50" cy="50" r="6" fill="var(--surface)" stroke="var(--secondary-500)" strokeWidth="3" />
            </svg>
          </span>
          <span className="nf-digit">4</span>
        </div>

        <span className="nf-badge">الصفحة غير موجودة</span>

        <h1 className="nf-title">
          يبدو أنك ابتعدت عن <span className="nf-highlight">المسار</span>
        </h1>

        <p className="nf-subtitle">
          الصفحة التي تبحث عنها قد تكون نُقلت أو حُذفت، أو أن الرابط غير صحيح.
          لا تقلق — بوصلتنا جاهزة لتعيدك إلى الطريق الصحيح وتتابع رحلتك التدريبية معنا.
        </p>

        <div className="nf-actions">
          <Link to="/" className="btn-primary nf-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 11.5 12 4l9 7.5" />
              <path d="M5 10v10h14V10" />
            </svg>
            العودة إلى الرئيسية
          </Link>
          <Link to="/contact-us" className="btn-secondary nf-btn">
            تواصل مع الدعم
          </Link>
        </div>
      </div>
    </div>
  );
}
