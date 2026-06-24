// ===================================================================
// صفحة حالة "تمت العملية بنجاح" (SuccessStatePage) — المسار /states/success
// صفحة عرض حالة نجاح بملء الشاشة (min-height:100vh) تعرض:
//   - أيقونة دائرية بعلامة صح وعنوان "تمت العملية بنجاح!" ونص توضيحي.
//   - زر "الاستمرار" يعيد إلى الصفحة الرئيسية.
// صفحة ثابتة بدون حالة React كما في المصدر.
// ===================================================================
import { Link } from 'react-router-dom';

export default function SuccessStatePage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--background)'
    }}>
      <div style={{
        backgroundColor: 'var(--surface)',
        padding: 'var(--spacing-3xl) var(--spacing-xl)',
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-md)',
        textAlign: 'center',
        maxWidth: '500px',
        width: '90%',
        borderTop: '4px solid var(--success)'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          backgroundColor: 'var(--primary-50)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto var(--spacing-lg) auto',
          color: 'var(--success)'
        }}>
          <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>تمت العملية بنجاح!</h2>
        <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-xl)' }}>
          تم حفظ التغييرات وتحديث البيانات بنجاح بدون أي مشاكل.
        </p>
        <Link to="/" className="btn-primary" style={{ display: 'inline-block' }}>
          الاستمرار
        </Link>
      </div>
    </div>
  );
}
