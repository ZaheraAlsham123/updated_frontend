// ===================================================================
// مكوّن غلاف الفلتر للجوال واللوحي (MobileFilterWrapper)
// إعادة تصميم UX: لوحة فلتر سفلية منزلقة (Bottom Sheet) موحّدة لكل الصفحات.
//
// السلوك:
//   - الشاشات الكبيرة (> 992px): يعرض المحتوى (الشريط الجانبي) كما هو دون تغيير.
//   - الجوال/اللوحي (≤ 992px): يستبدل الأكورديون القديم بزرّ مُشغِّل أنيق
//     يفتح لوحة سفلية منزلقة فوق المحتوى:
//       • خلفية معتمة قابلة للنقر للإغلاق + قفل تمرير الصفحة.
//       • مقبض سحب + ترويسة بعنوان وزرّ إغلاق.
//       • جسم قابل للتمرير يحوي مجموعات الفلاتر.
//       • تذييل ثابت بزرّي «إعادة تعيين» و«تطبيق الفلتر».
//   - يُغلق بمفتاح Escape، أو النقر على الخلفية، أو عند العودة لسطح المكتب.
//
// ملاحظة: زرّ «تطبيق الفلتر» الداخلي في كل صفحة يحمل الصنف .sidebarApply
//         فيُخفى تلقائياً داخل اللوحة (التذييل الثابت يوفّر إجراءً بديلاً).
// الأنماط معزولة تحت الصنف الجذر .mobile-filter (انظر MobileFilterWrapper.css).
// ===================================================================
import React, { useState, useEffect, useCallback, useRef } from 'react';
import './MobileFilterWrapper.css';

export default function MobileFilterWrapper({
  children,
  title = 'الفلتر',
}: {
  children: React.ReactNode;
  title?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  // تتبّع حجم الشاشة (نقطة الكسر: 992px — لوحي وجوال)
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 992);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  // قفل تمرير الصفحة + إغلاق بمفتاح Escape أثناء الفتح
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, close]);

  // إغلاق تلقائي عند تكبير النافذة إلى سطح المكتب
  useEffect(() => {
    if (!isMobile && isOpen) setIsOpen(false);
  }, [isMobile, isOpen]);

  // إعادة تعيين قيم الحقول داخل اللوحة (الفلاتر غير مرتبطة بحالة خارجية)
  const handleReset = () => {
    const root = bodyRef.current;
    if (!root) return;
    root.querySelectorAll<HTMLInputElement>('input[type="checkbox"], input[type="radio"]').forEach((el) => {
      el.checked = false;
    });
    root.querySelectorAll<HTMLInputElement>('input[type="date"], input[type="text"]').forEach((el) => {
      el.value = '';
    });
    root.querySelectorAll<HTMLInputElement>('input[type="range"]').forEach((el) => {
      el.value = el.max || el.defaultValue;
    });
  };

  // سطح المكتب: مرّر المحتوى كما هو (الشريط الجانبي الكامل)
  if (!isMobile) {
    return <>{children}</>;
  }

  return (
    <div className="mobile-filter">
      {/* زرّ فتح الفلتر */}
      <button
        type="button"
        className="mfd-trigger"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span className="mfd-trigger__main">
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="mfd-trigger__icon">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
          </svg>
          <span className="mfd-trigger__text">{title}</span>
        </span>
        <span className="mfd-trigger__hint">
          تخصيص النتائج
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="mfd-trigger__chev">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </span>
      </button>

      {/* اللوحة السفلية المنزلقة */}
      <div
        className={`mfd-overlay ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="mfd-backdrop" onClick={close} aria-hidden="true" />

        <div className="mfd-panel">
          <span className="mfd-grabber" aria-hidden="true" />

          <div className="mfd-header">
            <h3 className="mfd-title">
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 00-.659-1.591L3.659 7.409A2.25 2.25 0 013 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
              </svg>
              {title}
            </h3>
            <button type="button" className="mfd-close" onClick={close} aria-label="إغلاق الفلتر">
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mfd-body" ref={bodyRef}>
            {children}
          </div>

          <div className="mfd-footer">
            <button type="button" className="mfd-reset" onClick={handleReset}>
              إعادة تعيين
            </button>
            <button type="button" className="mfd-apply" onClick={close}>
              تطبيق الفلتر
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
