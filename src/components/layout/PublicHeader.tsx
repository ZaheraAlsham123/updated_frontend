// ===================================================================
// رأس الموقع العام (PublicHeader)
// شريط علوي ثابت يحتوي على الشعار، قوائم التنقل لسطح المكتب مع قوائم
// منسدلة (التدريبات / للشركات)، أزرار الدخول وإنشاء حساب، مبدّل اللغة،
// إضافةً إلى قائمة جانبية (Drawer) مُعاد تصميمها للأجهزة المحمولة واللوحية
// تحتوي على *جميع* عناصر الهيدر: روابط التنقل + أكورديون للمجموعات +
// مبدّل اللغة + أزرار الحساب.
// ===================================================================
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './PublicHeader.css';

// -------------------------------------------------------------------
// أيقونات التنقل (Heroicons outline) — مكوّنات صغيرة معزولة لإبقاء الـ JSX
// نظيفًا. كل أيقونة ترث اللون عبر currentColor وتأخذ صنفًا اختياريًا.
// -------------------------------------------------------------------
type IconProps = { className?: string };
const svgBase = {
  fill: 'none',
  viewBox: '0 0 24 24',
  strokeWidth: 1.8,
  stroke: 'currentColor',
} as const;

const HomeIcon = ({ className }: IconProps) => (
  <svg {...svgBase} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
  </svg>
);
const TrainingIcon = ({ className }: IconProps) => (
  <svg {...svgBase} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.62 48.62 0 0112 20.904a48.62 48.62 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
  </svg>
);
const BusinessIcon = ({ className }: IconProps) => (
  <svg {...svgBase} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h1.5c.621 0 1.125.504 1.125 1.125V21" />
  </svg>
);
const AboutIcon = ({ className }: IconProps) => (
  <svg {...svgBase} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
  </svg>
);
const ContactIcon = ({ className }: IconProps) => (
  <svg {...svgBase} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
  </svg>
);
const EventsIcon = ({ className }: IconProps) => (
  <svg {...svgBase} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
  </svg>
);
const BlogIcon = ({ className }: IconProps) => (
  <svg {...svgBase} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25M16.5 7.5V18a2.25 2.25 0 002.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 002.25 2.25h13.5M6 7.5h3v3H6v-3z" />
  </svg>
);
const GlobeIcon = ({ className }: IconProps) => (
  <svg {...svgBase} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
  </svg>
);
const ChevronIcon = ({ className }: IconProps) => (
  <svg {...svgBase} strokeWidth={2} className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

// مجموعات الأكورديون ومساراتها — تُستخدم لفتح المجموعة الصحيحة تلقائيًا
// عندما يكون المسار الحالي بداخلها.
const GROUP_PATHS: Record<string, string[]> = {
  trainings: ['/in-person-courses', '/online-courses'],
  business: ['/training-tourism', '/customized-training'],
};

export default function PublicHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const pathname = useLocation().pathname;

  // منع تمرير الصفحة عند فتح القائمة الجانبية
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // فتح مجموعة الأكورديون التي تحتوي على الصفحة الحالية تلقائيًا
  useEffect(() => {
    const active = Object.keys(GROUP_PATHS).find((key) =>
      GROUP_PATHS[key].includes(pathname)
    );
    setOpenGroup(active ?? null);
  }, [pathname]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleGroup = (group: string) =>
    setOpenGroup((prev) => (prev === group ? null : group));

  return (
    <header className="public-header">
      <div className="container headerContainer">

        <div className="logo">
          <Link to="/">
            <img
              src="/logo.png"
              alt="أكاديمية المسار الدولية"
              width={130}
              height={65}
              className="logoImage"
            />
          </Link>
        </div>

        {/* زر القائمة (الهامبرغر) للأجهزة المحمولة واللوحية */}
        <button
          className="menuButton"
          onClick={toggleMenu}
          aria-label="فتح القائمة"
          aria-expanded={isMenuOpen}
        >
          <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="menuIcon">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M12 17.25h8.25" />
          </svg>
        </button>

        {/* قائمة التنقل لسطح المكتب */}
        <nav className="nav">
          <ul className="navList">
            <li><Link to="/" className={`navLink ${pathname === '/' ? 'active' : ''}`}>الرئيسية</Link></li>


            <li className="dropdown">
              <span className={`navLink dropdownTrigger ${(pathname === '/in-person-courses' || pathname === '/online-courses') ? 'active' : ''}`}>
                التدريبات
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="dropdownIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
              <div className="dropdownMenu">
                <Link to="/in-person-courses" className={`dropdownItem ${pathname === '/in-person-courses' ? 'activeDropdownItem' : ''}`}>
                  <span className="dropdownItemTitle">التدريبات الوجاهية</span>
                </Link>
                <Link to="/online-courses" className={`dropdownItem ${pathname === '/online-courses' ? 'activeDropdownItem' : ''}`}>
                  <span className="dropdownItemTitle"> الدورات الأونلاين التفاعلية</span>
                </Link>
              </div>
            </li>


            <li className="dropdown">
              <span className={`navLink dropdownTrigger ${(pathname === '/training-tourism' || pathname === '/customized-training') ? 'active' : ''}`}>
                للشركات
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="dropdownIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </span>
              <div className="dropdownMenu">
                <Link to="/training-tourism" className={`dropdownItem ${pathname === '/training-tourism' ? 'activeDropdownItem' : ''}`}>
                  <span className="dropdownItemTitle">التدريب و السياحة</span>
                </Link>
                <Link to="/customized-training" className={`dropdownItem ${pathname === '/customized-training' ? 'activeDropdownItem' : ''}`}>
                  <span className="dropdownItemTitle"> تدريبات مخصصة</span>
                </Link>
              </div>
            </li>


            <li><Link to="/about-us" className={`navLink ${pathname === '/about-us' ? 'active' : ''}`}>من نحن</Link></li>
            <li><Link to="/contact-us" className={`navLink ${pathname === '/contact-us' ? 'active' : ''}`}>تواصل معنا</Link></li>
            <li><Link to="/events" className={`navLink ${pathname === '/events' ? 'active' : ''}`} onClick={closeMenu}>الفعاليات</Link></li>
            <li><Link to="/blog" className={`navLink ${pathname === '/blog' ? 'active' : ''}`} onClick={closeMenu}>المدونة</Link></li>
          </ul>
        </nav>

        {/* أزرار الإجراءات لسطح المكتب */}
        <div className="actions">
          <Link to="/login" className="btn-secondary">تسجيل الدخول</Link>
          <Link to="/login?register=true" className="btn-primary">إنشاء حساب</Link>

          <div className="headerDivider"></div>

          <Link to="/en" aria-label="تغيير اللغة إلى الإنجليزية" className="iconButton">
            <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
            </svg>
            <span>EN</span>
          </Link>
        </div>

        {/* طبقة التعتيم خلف القائمة الجانبية */}
        {isMenuOpen && (
          <div className="overlay" onClick={closeMenu}></div>
        )}

        {/* =============================================================
            القائمة الجانبية المنزلقة (Drawer) — للهاتف واللوحي
            مُعاد تصميمها لتضمّ جميع عناصر الهيدر بشكل احترافي:
            رأس + تنقّل بأيقونات + أكورديون للمجموعات + مبدّل لغة + حساب.
            ============================================================= */}
        <aside
          className={`sideMenu ${isMenuOpen ? 'sideMenuOpen' : ''}`}
          aria-hidden={!isMenuOpen}
          role="dialog"
          aria-label="القائمة الرئيسية"
        >
          {/* رأس القائمة: الشعار + زر الإغلاق */}
          <div className="sideMenuHeader">
            <img
              src="/logo.png"
              alt="أكاديمية المسار الدولية"
              width={100}
              height={50}
              className="logoImage"
            />
            <button className="closeButton" onClick={closeMenu} aria-label="إغلاق القائمة">
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="closeIcon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* جسم القائمة القابل للتمرير */}
          <nav className="sideNav">
            <ul className="sideNavList">
              <li className="sideNavItem">
                <Link to="/" className={`sideNavLink ${pathname === '/' ? 'active' : ''}`} onClick={closeMenu}>
                  <HomeIcon className="sideNavIcon" />
                  <span>الرئيسية</span>
                </Link>
              </li>

              {/* مجموعة: التدريبات (أكورديون) */}
              <li className={`sideNavItem sideAccordion ${openGroup === 'trainings' ? 'open' : ''}`}>
                <button
                  type="button"
                  className={`sideNavLink sideAccordionTrigger ${GROUP_PATHS.trainings.includes(pathname) ? 'active' : ''}`}
                  onClick={() => toggleGroup('trainings')}
                  aria-expanded={openGroup === 'trainings'}
                >
                  <TrainingIcon className="sideNavIcon" />
                  <span>التدريبات</span>
                  <ChevronIcon className="sideAccordionChevron" />
                </button>
                <div className="sideAccordionPanel">
                  <div className="sideAccordionInner">
                    <ul className="sideNavSubList">
                      <li><Link to="/in-person-courses" className={`subNavLink ${pathname === '/in-person-courses' ? 'active' : ''}`} onClick={closeMenu}>التدريبات الوجاهية</Link></li>
                      <li><Link to="/online-courses" className={`subNavLink ${pathname === '/online-courses' ? 'active' : ''}`} onClick={closeMenu}>الدورات الأونلاين التفاعلية</Link></li>
                    </ul>
                  </div>
                </div>
              </li>

              {/* مجموعة: للشركات (أكورديون) */}
              <li className={`sideNavItem sideAccordion ${openGroup === 'business' ? 'open' : ''}`}>
                <button
                  type="button"
                  className={`sideNavLink sideAccordionTrigger ${GROUP_PATHS.business.includes(pathname) ? 'active' : ''}`}
                  onClick={() => toggleGroup('business')}
                  aria-expanded={openGroup === 'business'}
                >
                  <BusinessIcon className="sideNavIcon" />
                  <span>للشركات</span>
                  <ChevronIcon className="sideAccordionChevron" />
                </button>
                <div className="sideAccordionPanel">
                  <div className="sideAccordionInner">
                    <ul className="sideNavSubList">
                      <li><Link to="/training-tourism" className={`subNavLink ${pathname === '/training-tourism' ? 'active' : ''}`} onClick={closeMenu}>التدريب و السياحة</Link></li>
                      <li><Link to="/customized-training" className={`subNavLink ${pathname === '/customized-training' ? 'active' : ''}`} onClick={closeMenu}>تدريبات مخصصة</Link></li>
                    </ul>
                  </div>
                </div>
              </li>

              <li className="sideNavItem">
                <Link to="/about-us" className={`sideNavLink ${pathname === '/about-us' ? 'active' : ''}`} onClick={closeMenu}>
                  <AboutIcon className="sideNavIcon" />
                  <span>من نحن</span>
                </Link>
              </li>
              <li className="sideNavItem">
                <Link to="/contact-us" className={`sideNavLink ${pathname === '/contact-us' ? 'active' : ''}`} onClick={closeMenu}>
                  <ContactIcon className="sideNavIcon" />
                  <span>تواصل معنا</span>
                </Link>
              </li>
              <li className="sideNavItem">
                <Link to="/events" className={`sideNavLink ${pathname === '/events' ? 'active' : ''}`} onClick={closeMenu}>
                  <EventsIcon className="sideNavIcon" />
                  <span>الفعاليات</span>
                </Link>
              </li>
              <li className="sideNavItem">
                <Link to="/blog" className={`sideNavLink ${pathname === '/blog' ? 'active' : ''}`} onClick={closeMenu}>
                  <BlogIcon className="sideNavIcon" />
                  <span>المدونة</span>
                </Link>
              </li>
            </ul>
          </nav>

          {/* تذييل القائمة: مبدّل اللغة + أزرار الحساب */}
          <div className="sideMenuFooter">
            <Link to="/en" className="sideLangSwitch" onClick={closeMenu} aria-label="تغيير اللغة إلى الإنجليزية">
              <span className="sideLangSwitchMain">
                <GlobeIcon className="sideNavIcon" />
                <span>English</span>
              </span>
              <span className="sideLangBadge">EN</span>
            </Link>

            <div className="sideActions">
              <Link to="/login" className="btn-secondary" onClick={closeMenu}>تسجيل الدخول</Link>
              <Link to="/login?register=true" className="btn-primary" onClick={closeMenu}>إنشاء حساب</Link>
            </div>
          </div>

        </aside>

      </div>
    </header>
  );
}
