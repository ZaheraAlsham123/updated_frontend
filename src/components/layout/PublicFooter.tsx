// ===================================================================
// تذييل الموقع العام (PublicFooter)
// يضم: العلامة والوصف، روابط سريعة، الأقسام، القائمة البريدية مع نموذج
// اشتراك وأيقونات التواصل الاجتماعي، وسطر الحقوق في الأسفل.
// ===================================================================
import { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import './PublicFooter.css';
import { useNotify } from '../common/NotificationProvider';

export default function PublicFooter() {
  const notify = useNotify();

  // الاشتراك في القائمة البريدية: إشعار نجاح وتفريغ الحقل (mock)
  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    notify({
      type: 'success',
      title: 'تم اشتراكك بنجاح 📩',
      message: 'ستصلك أحدث العروض والتدريبات الجديدة على بريدك الإلكتروني.',
    });
    e.currentTarget.reset();
  };

  return (
    <footer className="public-footer">
      <div className="footerContainer">
        <div className="footerGrid">

          {/* العمود الأيمن: الشعار والوصف */}
          <div className="footerBrand">
            <Link to="/" className="logoLink">
              <img
                src="/logo.png"
                alt="أكاديمية المسار الدولية"
                width={200}
                height={150}
                className="logoImage"
              />
            </Link>
            <p className="brandDesc"> وجهتك الرائدة للتدريب الاحترافي. نقدم بيئة تعليمية تدمج بين التطبيق العملي، والتفاعل الرقمي، والسياحة العالمية، لتمكينك من تحقيق التميز المهني والمؤسسي.
            </p>
          </div>

          {/* العمود الأوسط: روابط سريعة */}
          <div className="footerLinks">
            <h3 className="linksTitle">روابط سريعة</h3>
            <ul>
              <li><Link to="/">الرئيسية</Link></li>
              <li><Link to="/in-person-courses">التدريبات الوجاهية</Link></li>
              <li><Link to="/online-courses">التدريبات الاونلاين</Link></li>
              <li><Link to="/training-tourism">التدريب و السياحة</Link></li>
              <li><Link to="/customized-training">التدريبات المخصصة</Link></li>
              <li><Link to="/about-us">من نحن</Link></li>
              <li><Link to="/beneficiary-policy">سياسة المستفيد</Link></li>
              <li><Link to="/guidelines">الأدلة الارشادية</Link></li>
            </ul>
          </div>

          {/* العمود الأيسر: الأقسام */}
          <div className="footerLinks">
            <h3 className="linksTitle">الأقسام</h3>
            <ul>
              <li><Link to="/verify">تحقق من شهادة صادرة</Link></li>
              <li><Link to="/privacy">سياسة الخصوصية</Link></li>
              <li><Link to="/terms">الشروط و الأحكام</Link></li>
            </ul>
          </div>

          {/* العمود الأقصى يساراً: القائمة البريدية */}
          <div className="newsletter">
            <h3 className="linksTitle">القائمة البريدية</h3>
            <p className="newsletterText">
              كن أول من يعلم بالعروض الحصرية و التدريبات الجديدة  - اشترك في قائمتنا البريدية
            </p>
            <form className="newsletterForm" onSubmit={handleSubscribe}>
              <input type="email" placeholder="ادخل بريدك الالكتروني ..." className="newsletterInput" required />
              <button type="submit" className="newsletterSubmit">
                اشترك
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'rotate(180deg)' }}>
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </form>
            <div className="socialIcons">
              <a href="#" className="socialIcon" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="socialIcon" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="socialIcon" aria-label="X">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                </svg>
              </a>
              <a href="#" className="socialIcon" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="var(--primary-50)" />
                </svg>
              </a>
              <a href="#" className="socialIcon" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>

        </div>

        <div className="footerBottom">
          <p>© 2026 أكاديمية المسار الدولية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
