// ===================================================================
// صفحة حالة "حدث خطأ" (ErrorStatePage) — المسار /states/error
// صفحة عرض حالة خطأ بملء الشاشة (min-height:100vh) تعرض:
//   - أيقونة دائرية حمراء وعنوان "حدث خطأ!" ونص توضيحي.
//   - صندوق ملاحظة إضافية يحوي رمز الخطأ.
//   - زرّان: "إعادة المحاولة" (يعيد تحميل الصفحة) ورابط "الرئيسية".
// ملاحظة: المصدر استخدم window.location.reload() مباشرةً (وليس reset
// من حدود خطأ Next)، لذا حُوّل إلى مكوّن صفحة عادي بلا خصائص.
// ===================================================================
import { Link } from 'react-router-dom';

export default function ErrorStatePage() {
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
        borderTop: '4px solid var(--error)'
      }}>
        <div style={{
          width: '80px',
          height: '80px',
          backgroundColor: '#FEE2E2', // tailwind red-100
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto var(--spacing-lg) auto',
          color: 'var(--error)'
        }}>
          <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>حدث خطأ!</h2>
        <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-lg)' }}>
          عذراً، لم نتمكن من معالجة طلبك في الوقت الحالي. يرجى التحقق من اتصالك والمحاولة مرة أخرى.
        </p>

        {/* Error Note Section */}
        <div style={{
          backgroundColor: '#F3F4F6', // tailwind gray-100
          padding: 'var(--spacing-md)',
          borderRadius: 'var(--radius-md)',
          marginBottom: 'var(--spacing-xl)',
          textAlign: 'right',
          borderRight: '4px solid var(--neutral-500)'
        }}>
          <p style={{ fontSize: 'var(--text-body2)', color: 'var(--secondary-500)', fontWeight: 'bold', marginBottom: '4px' }}>
            ملاحظة إضافية:
          </p>
          <p style={{ fontSize: 'var(--text-body2)', color: 'var(--neutral-500)' }}>
            رمز الخطأ: ERR_CONNECTION_TIMEOUT. يرجى التواصل مع الدعم الفني إذا استمرت المشكلة.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', justifyContent: 'center' }}>
          <button className="btn-secondary" style={{ borderColor: 'var(--error)', color: 'var(--error)' }} onClick={() => window.location.reload()}>
            إعادة المحاولة
          </button>
          <Link to="/" className="btn-primary" style={{ backgroundColor: 'var(--secondary-500)' }}>
            الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}
