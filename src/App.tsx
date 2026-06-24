// ===================================================================
// جذر التطبيق (App): تعريف المسارات (Routing)
// - الصفحات العامة تُلفّ بتخطيط PublicLayout (هيدر + فوتر + واتساب).
// - صفحات الدخول (login / forgot-password) تُلفّ بتخطيط AuthLayout
//   (تخطيط موسّط بدون هيدر/فوتر).
// - صفحات الحالات (states) صفحات مستقلة بملء الشاشة بلا تخطيط مشترك.
// كل صفحة معزولة الأنماط تحت صنفها الجذر الخاص (انظر دليل المتابعة §5).
// ===================================================================
import { Routes, Route } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import AuthLayout from './components/layout/AuthLayout';
import ScrollToTop from './components/common/ScrollToTop';

// الصفحة الرئيسية
import HomePage from './pages/Home/HomePage';

// من نحن
import AboutPage from './pages/About/AboutPage';

// أماكن التدريب
import TrainingLocationsPage from './pages/TrainingLocations/TrainingLocationsPage';
import CityCoursesPage from './pages/TrainingLocations/CityCoursesPage';

// قسم التدريبات (الوجاهية + الأونلاين + تفاصيل الدورة الأونلاين)
import InPersonCoursesPage from './pages/Training/InPersonCoursesPage';
import OnlineCoursesPage from './pages/Training/OnlineCoursesPage';
import OnlineCourseDetailsPage from './pages/Training/OnlineCourseDetailsPage';

// الدورات (القائمة المدموجة + تفاصيل الدورة الحضورية)
import CoursesPage from './pages/Courses/CoursesPage';
import CourseDetailsPage from './pages/Courses/CourseDetailsPage';

// المدونة
import BlogPage from './pages/Blog/BlogPage';
import BlogDetailsPage from './pages/Blog/BlogDetailsPage';

// التواصل
import ContactPage from './pages/Contact/ContactPage';

// إتمام الطلب
import CheckoutPage from './pages/Checkout/CheckoutPage';

// التدريب المخصّص (الصفحة + نموذج التواصل)
import CustomizedTrainingPage from './pages/CustomizedTraining/CustomizedTrainingPage';
import CustomizedContactPage from './pages/CustomizedTraining/CustomizedContactPage';

// الفعاليات (القائمة + التفاصيل)
import EventsPage from './pages/Events/EventsPage';
import EventDetailsPage from './pages/Events/EventDetailsPage';

// السياحة التدريبية (القائمة + التفاصيل)
import TrainingTourismPage from './pages/TrainingTourism/TrainingTourismPage';
import TourismDetailsPage from './pages/TrainingTourism/TourismDetailsPage';

// التحقق من الشهادات (البحث + النتيجة)
import VerifyPage from './pages/Verify/VerifyPage';
import VerifyResultPage from './pages/Verify/VerifyResultPage';

// صفحات الدخول
import LoginPage from './pages/Auth/LoginPage';
import ForgotPasswordPage from './pages/Auth/ForgotPasswordPage';

// صفحات الحالات (states)
import EmptyStatePage from './pages/States/EmptyStatePage';
import ErrorStatePage from './pages/States/ErrorStatePage';
import SuccessStatePage from './pages/States/SuccessStatePage';
import WarningStatePage from './pages/States/WarningStatePage';

// صفحة 404 (غير موجودة) — تظهر على أي مسار غير معرّف
import NotFoundPage from './pages/NotFound/NotFoundPage';

// صفحات بحالة "قيد الإعداد": السياسات + النسخة الإنجليزية (تعرض EmptyState)
import PlaceholderPage from './pages/Legal/PlaceholderPage';
import { pagePlaceholders } from './components/common/emptyStateContent';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* ===== الصفحات العامة (هيدر + فوتر + واتساب) ===== */}
        <Route element={<PublicLayout />}>
        {/* الصفحة الرئيسية */}
        <Route path="/" element={<HomePage />} />

        {/* من نحن */}
        <Route path="/about-us" element={<AboutPage />} />

        {/* أماكن التدريب: القائمة + صفحة تفاصيل المدينة (:city) */}
        <Route path="/training-locations" element={<TrainingLocationsPage />} />
        <Route path="/training-locations/:city" element={<CityCoursesPage />} />

        {/* قسم التدريبات: الوجاهية + الأونلاين + تفاصيل الدورة الأونلاين (:id) */}
        <Route path="/in-person-courses" element={<InPersonCoursesPage />} />
        <Route path="/online-courses" element={<OnlineCoursesPage />} />
        <Route path="/online-courses/:id" element={<OnlineCourseDetailsPage />} />

        {/* الدورات: القائمة المدموجة + تفاصيل الدورة الحضورية (:id) */}
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/:id" element={<CourseDetailsPage />} />

        {/* المدونة: القائمة + التفاصيل (:id) */}
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogDetailsPage />} />

        {/* التواصل */}
        <Route path="/contact-us" element={<ContactPage />} />

        {/* إتمام الطلب */}
        <Route path="/checkout" element={<CheckoutPage />} />

        {/* التدريب المخصّص + نموذج التواصل */}
        <Route path="/customized-training" element={<CustomizedTrainingPage />} />
        <Route path="/customized-training/contact" element={<CustomizedContactPage />} />

        {/* الفعاليات: القائمة + التفاصيل (:id) */}
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetailsPage />} />

        {/* السياحة التدريبية: القائمة + التفاصيل (:id) */}
        <Route path="/training-tourism" element={<TrainingTourismPage />} />
        <Route path="/training-tourism/:id" element={<TourismDetailsPage />} />

        {/* التحقق من الشهادات: البحث + النتيجة (:qrId) */}
        <Route path="/verify" element={<VerifyPage />} />
        <Route path="/verify/:qrId" element={<VerifyResultPage />} />

        {/* صفحات السياسات والنسخة الإنجليزية — حالات "قيد الإعداد" مؤقتة */}
        <Route path="/privacy" element={<PlaceholderPage {...pagePlaceholders.privacy} />} />
        <Route path="/terms" element={<PlaceholderPage {...pagePlaceholders.terms} />} />
        <Route path="/guidelines" element={<PlaceholderPage {...pagePlaceholders.guidelines} />} />
        <Route path="/beneficiary-policy" element={<PlaceholderPage {...pagePlaceholders.beneficiary} />} />
        <Route path="/en" element={<PlaceholderPage {...pagePlaceholders.english} />} />

        {/* بقية المسارات غير المعرّفة → صفحة 404 الاحترافية */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* ===== صفحات الدخول (تخطيط موسّط بلا هيدر/فوتر) ===== */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      </Route>

      {/* ===== صفحات الحالات (مستقلة بملء الشاشة) ===== */}
      <Route path="/states/empty" element={<EmptyStatePage />} />
      <Route path="/states/error" element={<ErrorStatePage />} />
      <Route path="/states/success" element={<SuccessStatePage />} />
      <Route path="/states/warning" element={<WarningStatePage />} />
    </Routes>
    </>
  );
}
