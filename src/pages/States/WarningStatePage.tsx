// ===================================================================
// صفحة حالة "تنبيه" (WarningStatePage) — المسار /states/warning
// صفحة عرض حالة تحذير بملء الشاشة (min-height:100vh) تعرض:
//   - أيقونة دائرية بعلامة تعجّب وعنوان "تنبيه!" ونص توضيحي.
//   - زرّان: رابط "إلغاء" (للرئيسية) وزر "متابعة".
// صفحة ثابتة بدون حالة React كما في المصدر.
// ===================================================================
import { Link } from 'react-router-dom';

export default function WarningStatePage() {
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
        borderTop: '4px solid var(--accent-300)'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          backgroundColor: 'var(--accent-50)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto var(--spacing-lg) auto',
          color: 'var(--accent-400)'
        }}>
          <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>تنبيه!</h2>
        <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-xl)' }}>
          يرجى الانتباه إلى أن هذه العملية قد تؤثر على البيانات المرتبطة. هل أنت متأكد من رغبتك في المتابعة؟
        </p>
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'center' }}>
          <Link to="/" className="btn-secondary">
            إلغاء
          </Link>
          <button className="btn-primary" style={{ backgroundColor: 'var(--accent-400)' }}>
            متابعة
          </button>
        </div>
      </div>
    </div>
  );
}
