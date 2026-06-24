// ===================================================================
// تخطيط صفحات المصادقة (AuthLayout)
// تخطيط مشترك لصفحات الدخول/استعادة كلمة المرور — لا يستخدم رأس/تذييل
// الموقع العام، بل حاوية متمركزة (flex) تعرض نموذج المصادقة في الوسط.
// المنطقة الداخلية (Outlet) تستقبل صفحة /login أو /forgot-password.
// كل الأنماط معزولة تحت الصنف الجذر .auth-layout.
// ===================================================================
import { Outlet } from 'react-router-dom';
import './AuthLayout.css';

export default function AuthLayout() {
  return (
    <div className="auth-layout">
      <div className="authFormWrapper">
        <Outlet />
      </div>
    </div>
  );
}
