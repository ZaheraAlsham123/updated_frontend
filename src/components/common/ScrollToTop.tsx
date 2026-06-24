import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop Component
 * 
 * وظيفة هذا المكوّن هي إرجاع المستخدم إلى أعلى الصفحة تلقائياً عند تغيير المسار (الانتقال لصفحة أخرى).
 * يعمل بشكل احترافي مع React Router لضمان تجربة استخدام (UX) ممتازة، 
 * حيث أن التطبيقات ذات الصفحة الواحدة (SPA) تحتفظ عادة بموضع التمرير السابق.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth' // يوفر حركة ناعمة وانسيابية للتمرير إلى الأعلى
      });
    } catch (error) {
      // كحل بديل (Fallback) للمتصفحات القديمة التي قد لا تدعم كائن الخيارات
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}
