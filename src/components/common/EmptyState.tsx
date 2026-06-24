// ===================================================================
// مكوّن الحالة الفارغة الموحّد (EmptyState)
// عنصر عرض احترافي يُستخدم في كل صفحات القوائم عندما لا يتوفّر محتوى بعد
// (لا دورات/فعاليات/مقالات... إلخ). صُمّم وفق مبادئ UX:
//   - رسالة واضحة وإيجابية تشرح "لماذا" الصفحة فارغة (لا خطأ بل قيد التحديث).
//   - أيقونة سياقية متحركة بلطف تجذب الانتباه دون إزعاج.
//   - دعوة إجراء أساسية (Primary CTA) تنقل المستخدم لمسار بديل مفيد،
//     ودعوة ثانوية اختيارية كبديل أخف.
// الأنماط معزولة تحت الصنف الجذر .empty-state (انظر EmptyState.css)،
// ومتغيّرات الهوية البصرية مستهلكة عبر var(--token).
// ===================================================================
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './EmptyState.css';

export interface EmptyStateAction {
  label: string;
  to: string;
}

export interface EmptyStateProps {
  /** أيقونة سياقية (SVG) تُعرض داخل الدائرة المتحركة */
  icon?: ReactNode;
  /** نص شارة صغيرة أعلى الأيقونة (اختياري) مثل: "قريباً" */
  badge?: string;
  /** العنوان الرئيسي للحالة الفارغة */
  title: string;
  /** نص توضيحي يشرح السبب ويوجّه المستخدم */
  description: string;
  /** دعوة الإجراء الأساسية (زر ممتلئ) */
  primaryAction?: EmptyStateAction;
  /** دعوة الإجراء الثانوية (زر محدّد) */
  secondaryAction?: EmptyStateAction;
  /** تغليف داخل .container افتراضياً (true). مرّر false عند الاستخدام داخل حاوية موجودة */
  withContainer?: boolean;
  /** صنف إضافي اختياري */
  className?: string;
}

/** أيقونة افتراضية (صندوق فارغ) تُستخدم عند عدم تمرير أيقونة مخصّصة */
function DefaultIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <path d="M3.27 6.96 12 12.01l8.73-5.05" />
      <path d="M12 22.08V12" />
    </svg>
  );
}

export default function EmptyState({
  icon,
  badge,
  title,
  description,
  primaryAction,
  secondaryAction,
  withContainer = true,
  className = '',
}: EmptyStateProps) {
  const card = (
    <div className={`empty-state ${className}`} role="status" aria-live="polite">
      <div className="es-decor" aria-hidden="true">
        <span className="es-ring es-ring-1" />
        <span className="es-ring es-ring-2" />
      </div>

      <div className="es-icon-wrapper">
        <span className="es-icon-pulse" aria-hidden="true" />
        <span className="es-icon">{icon ?? <DefaultIcon />}</span>
      </div>

      {badge && <span className="es-badge">{badge}</span>}

      <h2 className="es-title">{title}</h2>
      <p className="es-description">{description}</p>

      {(primaryAction || secondaryAction) && (
        <div className="es-actions">
          {primaryAction && (
            <Link to={primaryAction.to} className="btn-primary es-btn">
              {primaryAction.label}
            </Link>
          )}
          {secondaryAction && (
            <Link to={secondaryAction.to} className="btn-secondary es-btn">
              {secondaryAction.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );

  if (!withContainer) return card;

  return <div className="container es-container">{card}</div>;
}
