// ===================================================================
// صفحة حالة "لا توجد بيانات" (EmptyStatePage) — المسار /states/empty
// صفحة عرض حالة فارغة بملء الشاشة (min-height:100vh) تعرض:
//   - أيقونة دائرية متحركة (تطفو + توهّج نابض).
//   - عنوان ونص توضيحي بأنه لا يوجد محتوى لعرضه حالياً.
//   - زر للعودة إلى الصفحة الرئيسية.
// الأنماط (keyframes + أصناف مساعدة) محفوظة داخل كتلة <style> مضمّنة
// كما في المصدر دون إعادة تسمية، لأن كل مسار يُعرض بمفرده.
// ===================================================================
import { Link } from 'react-router-dom';

export default function EmptyStatePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }
        @keyframes pulseGlow {
          0% { box-shadow: 0 0 0 0 rgba(209, 213, 219, 0.5); }
          70% { box-shadow: 0 0 0 20px rgba(209, 213, 219, 0); }
          100% { box-shadow: 0 0 0 0 rgba(209, 213, 219, 0); }
        }
        .animate-container {
          animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
        .animate-icon-wrapper {
          animation: float 4s ease-in-out infinite, pulseGlow 2.5s infinite;
        }
        .hover-lift {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .hover-lift:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }
      `}} />
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--background)'
      }}>
        <div className="animate-container" style={{
          backgroundColor: 'var(--surface)',
          padding: 'var(--spacing-4xl) var(--spacing-xl)',
          borderRadius: 'var(--radius-xl)',
          boxShadow: 'var(--shadow-lg)',
          textAlign: 'center',
          maxWidth: '500px',
          width: '90%',
          opacity: 0, /* Initial state for animation */
        }}>
          <div className="animate-icon-wrapper" style={{
            width: '90px',
            height: '90px',
            backgroundColor: 'var(--neutral-300)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto var(--spacing-xl) auto',
            color: 'var(--surface)'
          }}>
            <svg width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h2 style={{ marginBottom: 'var(--spacing-md)' }}>لا توجد بيانات</h2>
          <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-2xl)', fontSize: 'var(--text-body1)', lineHeight: '1.8' }}>
            عذراً، لا يوجد أي محتوى لعرضه هنا في الوقت الحالي. يرجى المحاولة مرة أخرى لاحقاً أو العودة إلى الصفحة الرئيسية.
          </p>
          <Link to="/" className="btn-primary hover-lift" style={{ display: 'inline-block', padding: 'var(--spacing-md) var(--spacing-2xl)' }}>
            العودة للرئيسية
          </Link>
        </div>
      </div>
    </>
  );
}
