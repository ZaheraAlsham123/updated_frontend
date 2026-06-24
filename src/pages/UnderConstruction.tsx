// ===================================================================
// صفحة "قيد الإنشاء" (UnderConstruction)
// عنصر نائب احترافي يظهر للمسارات التي لم تُبنَ بعد، حتى تبقى روابط
// الهيدر والفوتر فعّالة أثناء التحويل التدريجي (صفحة بصفحة).
// ===================================================================
import { Link, useLocation } from 'react-router-dom';

export default function UnderConstruction() {
  const pathname = useLocation().pathname;

  return (
    <div
      className="container"
      style={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        gap: 'var(--spacing-lg)',
        padding: 'var(--spacing-3xl) 0',
      }}
    >
      <span
        style={{
          fontSize: '56px',
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        🚧
      </span>
      <h1 style={{ color: 'var(--secondary-900)', fontSize: 'var(--text-h2)' }}>
        هذه الصفحة قيد الإنشاء
      </h1>
      <p style={{ color: 'var(--neutral-500)', maxWidth: '520px', lineHeight: 1.8 }}>
        نعمل على بناء هذه الصفحة ضمن خطة التحويل التدريجي إلى React + Vite. سيتم
        إطلاقها قريباً بنفس الهوية البصرية والتفاصيل الكاملة.
      </p>
      <code
        style={{
          fontSize: '13px',
          color: 'var(--neutral-600)',
          backgroundColor: 'var(--neutral-50)',
          border: '1px solid var(--neutral-100)',
          padding: '6px 14px',
          borderRadius: 'var(--radius-full)',
        }}
        dir="ltr"
      >
        {pathname}
      </code>
      <Link to="/" className="btn-primary" style={{ marginTop: 'var(--spacing-sm)' }}>
        العودة إلى الرئيسية
      </Link>
    </div>
  );
}
