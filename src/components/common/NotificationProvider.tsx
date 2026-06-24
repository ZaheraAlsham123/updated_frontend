// ===================================================================
// مزوّد الإشعارات العامة (NotificationProvider)
// نظام إشعارات (Toast) موحّد لكل الموقع: يُركّب مرّة واحدة في الجذر
// (انظر main.tsx) ويوفّر دالة notify عبر سياق React (Context).
// أي مكوّن يستدعي useNotify() ليُظهر إشعاراً عند:
//   - تواصل العميل / إرسال رسالة.
//   - إنشاء حساب جديد.
//   - الاشتراك في القائمة البريدية ... إلخ.
// الإشعارات تختفي تلقائياً، مع شريط تقدّم وزر إغلاق يدوي.
// كل الأنماط معزولة تحت الصنف الجذر .app-notifications.
// ===================================================================
import { createContext, useCallback, useContext, useState, ReactNode } from 'react';
import './NotificationProvider.css';

// أنواع الإشعار: نجاح / معلومة / خطأ
type NotificationType = 'success' | 'info' | 'error';

interface NotifyOptions {
  type?: NotificationType;
  title: string;
  message?: string;
  duration?: number; // مدة العرض بالملّي ثانية قبل الاختفاء التلقائي
}

interface NotificationItem extends Required<Omit<NotifyOptions, 'message'>> {
  id: number;
  message?: string;
}

// السياق يحمل دالة إطلاق الإشعار (قيمة افتراضية فارغة آمنة)
const NotificationContext = createContext<(opts: NotifyOptions) => void>(() => {});

// خطّاف الوصول للإشعارات من أي مكوّن
// eslint-disable-next-line react-refresh/only-export-components
export const useNotify = () => useContext(NotificationContext);

// عدّاد تصاعدي لتوليد مُعرّفات فريدة للإشعارات (بديل آمن عن Math.random)
let notificationCounter = 0;

// أيقونة كل نوع من الإشعارات (SVG مضمّن)
function ToastIcon({ type }: { type: NotificationType }) {
  if (type === 'success') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <path d="M22 4 12 14.01l-3-3" />
      </svg>
    );
  }
  if (type === 'error') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="15" y1="9" x2="9" y2="15" />
        <line x1="9" y1="9" x2="15" y2="15" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

export default function NotificationProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<NotificationItem[]>([]);

  // إزالة إشعار من القائمة بمُعرّفه
  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // إطلاق إشعار جديد مع جدولة اختفائه تلقائياً
  const notify = useCallback(
    (opts: NotifyOptions) => {
      const id = ++notificationCounter;
      const duration = opts.duration ?? 4500;
      const item: NotificationItem = {
        id,
        type: opts.type ?? 'success',
        title: opts.title,
        message: opts.message,
        duration,
      };
      setItems((prev) => [...prev, item]);
      window.setTimeout(() => remove(id), duration);
    },
    [remove]
  );

  return (
    <NotificationContext.Provider value={notify}>
      {children}
      <div className="app-notifications" role="region" aria-live="polite" aria-label="الإشعارات">
        {items.map((n) => (
          <div key={n.id} className={`notificationToast ${n.type}`} role="alert">
            <span className="toastIcon">
              <ToastIcon type={n.type} />
            </span>
            <div className="toastBody">
              <p className="toastTitle">{n.title}</p>
              {n.message && <p className="toastMessage">{n.message}</p>}
            </div>
            <button
              type="button"
              className="toastClose"
              onClick={() => remove(n.id)}
              aria-label="إغلاق الإشعار"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="toastProgress" style={{ animationDuration: `${n.duration}ms` }} />
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}
