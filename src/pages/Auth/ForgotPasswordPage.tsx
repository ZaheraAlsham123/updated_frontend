// ===================================================================
// صفحة استعادة كلمة المرور (ForgotPasswordPage) — المسار /forgot-password
// نموذج إدخال البريد الإلكتروني لإرسال رابط إعادة التعيين:
//   - حالة email لتخزين القيمة، وحالة isSubmitted للتبديل بين العرضين.
//   - عند الإرسال تُعرض رسالة نجاح مع البريد، وزر "إرسال رابط آخر".
//   - رابط أسفل النموذج للعودة إلى صفحة تسجيل الدخول.
// تُعرض داخل AuthLayout. تعتمد أنماطاً سطرية (inline) بالكامل، لذا لا يوجد
// ملف CSS مرافق. الصنف الجذر .forgot-password-page للعزل فقط.
// ===================================================================
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      // Simulate API call
      setIsSubmitted(true);
    }
  };

  return (
    <div className="forgot-password-page" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--background)',
      padding: 'var(--spacing-2xl)'
    }}>
      <div style={{
        backgroundColor: 'var(--surface)',
        padding: 'var(--spacing-3xl) var(--spacing-2xl)',
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-lg)',
        maxWidth: '450px',
        width: '100%',
        borderTop: '4px solid var(--primary-500)'
      }}>

        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>
          <h1 style={{ fontSize: 'var(--text-h2)', color: 'var(--secondary-900)', marginBottom: 'var(--spacing-xs)' }}>
            استعادة كلمة المرور
          </h1>
          <p style={{ color: 'var(--neutral-500)', fontSize: 'var(--text-body2)' }}>
            أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور.
          </p>
        </div>

        {isSubmitted ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '64px',
              height: '64px',
              backgroundColor: 'var(--primary-50)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto var(--spacing-lg) auto',
              color: 'var(--success)'
            }}>
              <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 style={{ color: 'var(--secondary-900)', marginBottom: 'var(--spacing-sm)' }}>
              تم إرسال الرابط بنجاح!
            </h3>
            <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-2xl)', fontSize: 'var(--text-body2)', lineHeight: '1.6' }}>
              يرجى التحقق من بريدك الإلكتروني ({email}) للحصول على تعليمات استعادة كلمة المرور.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="btn-secondary"
              style={{ width: '100%' }}
            >
              إرسال رابط آخر
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
              <label htmlFor="email" style={{ fontSize: 'var(--text-body2)', color: 'var(--secondary-900)', fontWeight: 'bold' }}>
                البريد الإلكتروني
              </label>
              <input
                id="email"
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  padding: 'var(--spacing-md)',
                  border: '1px solid var(--neutral-300)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 'var(--text-body1)',
                  outline: 'none',
                  transition: 'border-color 0.2s ease',
                  direction: 'ltr',
                  textAlign: 'left'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary-500)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--neutral-300)'}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: 'var(--spacing-md)' }}>
              إرسال رابط الاستعادة
            </button>
          </form>
        )}

        <div style={{
          marginTop: 'var(--spacing-2xl)',
          textAlign: 'center',
          borderTop: '1px solid var(--neutral-300)',
          paddingTop: 'var(--spacing-lg)'
        }}>
          <p style={{ color: 'var(--neutral-500)', fontSize: 'var(--text-body2)' }}>
            تذكرت كلمة المرور؟{' '}
            <Link to="/login" style={{ color: 'var(--primary-500)', fontWeight: 'bold' }}>
              تسجيل الدخول
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
}
