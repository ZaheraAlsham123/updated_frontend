// ===================================================================
// صفحة تسجيل الدخول / إنشاء حساب (LoginPage) — المسار /login
// نموذج موحّد يتبدّل بين وضعَي "تسجيل الدخول" و"إنشاء حساب جديد":
//   - الوضع الابتدائي يُحدَّد من معامل الرابط ?register=true.
//   - زر رجوع للرئيسية + شعار الأكاديمية في الأعلى.
//   - حقول (الاسم عند التسجيل، البريد، كلمة المرور) + رابط نسيت كلمة المرور.
//   - عند التسجيل: حقل "تأكيد كلمة المرور" للتحقق من تطابق الكلمتين.
//   - أيقونة "عين" بجانب كل حقل كلمة مرور لإظهار/إخفاء النص أثناء الكتابة.
//   - عند الإرسال: إشعار نجاح (أو خطأ إن لم تتطابق كلمتا المرور).
//   - زر تبديل في الأسفل ينقل بين الوضعين عبر حالة isLogin.
// تُعرض داخل AuthLayout. كل الأنماط معزولة تحت الصنف الجذر .login-page.
// ===================================================================
import { useState, FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import './LoginPage.css';
import { useNotify } from '../../components/common/NotificationProvider';

// أيقونة العين (مفتوحة/مغلقة) لإظهار أو إخفاء كلمة المرور
function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

export default function LoginPage() {
  const [searchParams] = useSearchParams();
  const notify = useNotify();
  const [isLogin, setIsLogin] = useState(searchParams.get('register') !== 'true');

  // قيم وحالات إظهار كلمتي المرور
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // التبديل بين الوضعين مع تصفير حقول كلمة المرور
  const switchMode = (login: boolean) => {
    setIsLogin(login);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  // معالجة الإرسال: التحقق من تطابق كلمتي المرور عند التسجيل ثم إطلاق الإشعار
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!isLogin) {
      if (password !== confirmPassword) {
        notify({
          type: 'error',
          title: 'كلمتا المرور غير متطابقتين',
          message: 'يرجى التأكد من إدخال نفس كلمة المرور في الحقلين.',
        });
        return;
      }
      notify({
        type: 'success',
        title: 'تم إنشاء حسابك بنجاح 🎉',
        message: 'أهلاً بك في أكاديمية المسار الدولية للتدريب. ابدأ رحلتك التعليمية الآن.',
      });
      return;
    }

    notify({
      type: 'success',
      title: 'تم تسجيل الدخول بنجاح',
      message: 'مرحباً بعودتك إلى أكاديمية المسار.',
    });
  };

  return (
    <div className="login-page">
      <div className="card">
        <Link to="/" className="backButton" aria-label="العودة للرئيسية">
          <span className="backText">رجوع</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </Link>
        <div className="header">
          <Link to="/" className="logoLink">
            <img src="/logo.png" alt="أكاديمية المسار" width={160} height={80} className="logoImage" />
          </Link>
          <h2>{isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}</h2>
          <p>{isLogin ? 'مرحباً بعودتك! يرجى إدخال بياناتك للمتابعة.' : 'ابدأ رحلتك التعليمية معنا اليوم.'}</p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="formGroup">
              <label>الاسم الكامل</label>
              <input type="text" placeholder="أدخل اسمك الكريم" required />
            </div>
          )}
          <div className="formGroup">
            <label>البريد الإلكتروني</label>
            <input type="email" placeholder="example@domain.com" required />
          </div>
          <div className="formGroup">
            <label>كلمة المرور</label>
            <div className="passwordField">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
              <button
                type="button"
                className="passwordToggle"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
              >
                <EyeIcon visible={showPassword} />
              </button>
            </div>
          </div>

          {!isLogin && (
            <div className="formGroup">
              <label>تأكيد كلمة المرور</label>
              <div className="passwordField">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  className="passwordToggle"
                  onClick={() => setShowConfirmPassword((v) => !v)}
                  aria-label={showConfirmPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                >
                  <EyeIcon visible={showConfirmPassword} />
                </button>
              </div>
            </div>
          )}

          {isLogin && (
            <div className="forgotPassword">
              <Link to="/forgot-password">نسيت كلمة المرور؟</Link>
            </div>
          )}

          <button type="submit" className="btn-primary submitBtn">
            {isLogin ? 'دخول' : 'إنشاء حساب'}
          </button>
        </form>

        <div className="toggleText">
          {isLogin ? (
            <p>ليس لديك حساب؟ <button type="button" onClick={() => switchMode(false)} className="toggleBtn">سجل الآن</button></p>
          ) : (
            <p>لديك حساب بالفعل؟ <button type="button" onClick={() => switchMode(true)} className="toggleBtn">تسجيل الدخول</button></p>
          )}
        </div>
      </div>
    </div>
  );
}
