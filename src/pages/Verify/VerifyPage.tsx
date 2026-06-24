// ===================================================================
// صفحة التحقق من الشهادة (VerifyPage) — المسار /verify
// نموذج بسيط مركزي يطلب رقم مرجع الشهادة (Certificate ID)، وعند الإرسال
// ينتقل إلى صفحة نتيجة التحقق /verify/<id>. لا تحتوي هذه الصفحة على
// ملف CSS module — كل التنسيقات مضمّنة (inline) كما في الأصل تماماً.
// تستخدم حالة React لحقل الإدخال وتنقّل react-router للانتقال للنتيجة.
// ===================================================================
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function VerifyPage() {
  const [certId, setCertId] = useState('');
  const navigate = useNavigate();

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (certId.trim()) {
      navigate(`/verify/${certId.trim()}`);
    }
  };

  return (
    <div className="verify-page" style={{
      minHeight: 'calc(100vh - 80px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--background)',
      padding: 'var(--spacing-2xl)'
    }}>
      <div style={{
        backgroundColor: 'var(--surface)',
        padding: 'var(--spacing-3xl) var(--spacing-xl)',
        borderRadius: 'var(--radius-xl)',
        boxShadow: 'var(--shadow-lg)',
        maxWidth: '500px',
        width: '100%',
        textAlign: 'center'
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
          color: 'var(--primary-500)'
        }}>
          <svg width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
          </svg>
        </div>

        <h1 style={{ fontSize: 'var(--text-h2)', color: 'var(--secondary-900)', marginBottom: 'var(--spacing-sm)' }}>
          التحقق من صحة الشهادة
        </h1>
        <p style={{ color: 'var(--neutral-500)', marginBottom: 'var(--spacing-2xl)', lineHeight: '1.6' }}>
          يرجى إدخال رقم المرجع (Certificate ID) للتحقق من صحة الشهادة وسريانها. يمكنك العثور عليه في أسفل شهادتك.
        </p>

        <form onSubmit={handleVerify} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <input
            type="text"
            placeholder="مثال: CERT-2026-1234"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            style={{
              padding: 'var(--spacing-md)',
              border: '1px solid var(--neutral-300)',
              borderRadius: 'var(--radius-md)',
              fontSize: 'var(--text-body1)',
              outline: 'none',
              textAlign: 'center',
              fontFamily: 'monospace',
              transition: 'border-color 0.2s ease'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--primary-500)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--neutral-300)'}
            required
          />
          <button type="submit" className="btn-primary" style={{ width: '100%', padding: 'var(--spacing-md)' }}>
            التحقق الآن
          </button>
        </form>
      </div>
    </div>
  );
}
