// ===================================================================
// صفحة التواصل لتخصيص التدريب (CustomizedContactPage)
//   — المسار /customized-training/contact
// نموذج طلب تدريب مخصّص يستقبل قيمه الابتدائية من سلسلة الاستعلام
// (title / startDate / endDate / city / attendance) ويتكوّن من:
//   1) قسم Hero تعريفي.
//   2) نموذج بأقسام: معلومات التواصل، تفاصيل التدريب المطلوب،
//      خيارات الحضور (حضوري/أونلاين) وخدمات إضافية للبرامج الحضورية
//      (جولة سياحية، تذاكر طيران، حجز فندق).
//   3) حالة نجاح بعد الإرسال مع رابط للعودة لصفحة التدريبات المخصصة.
// حالات React (useState) والمعالجات محفوظة كما هي. الأنماط معزولة تحت
// الصنف الجذر .customized-contact-page (بادئة الأنيميشن: ctc-).
// ===================================================================
import { useState, FormEvent } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import './CustomizedContactPage.css';
import PhoneInput from '../../components/common/PhoneInput';
import SearchableSelect, { type SelectOption } from '../../components/common/SearchableSelect';
import { COUNTRIES } from '../../data/countries';
import { getCitiesByIso } from '../../data/cities';
import { useNotify } from '../../components/common/NotificationProvider';

// خيارات البلد لكل دول العالم (تُبنى مرّة واحدة): العلم + كلمات بحث إنجليزية،
// والقيمة المخزَّنة هي اسم الدولة بالعربية.
const COUNTRY_OPTIONS: SelectOption[] = COUNTRIES.map((c) => ({
  value: c.ar,
  label: c.ar,
  keywords: c.en,
  iso: c.iso,
}));

// إيجاد رمز الدولة (iso) من اسمها العربي — لاشتقاق قائمة المدن.
const isoFromArabicName = (name: string): string | undefined =>
  COUNTRIES.find((c) => c.ar === name)?.iso;

export default function CustomizedTrainingContact() {
  const [searchParams] = useSearchParams();
  const notify = useNotify();
  const initialTitle = searchParams.get('title') || '';
  const initialStartDate = searchParams.get('startDate') || '';
  const initialEndDate = searchParams.get('endDate') || '';
  const initialAttendance = searchParams.get('attendance') || 'in-person';

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [attendanceMode, setAttendanceMode] = useState<'online' | 'in-person'>(
    (initialAttendance === 'online' || initialAttendance === 'in-person') ? initialAttendance : 'in-person'
  );
  const [tourismTour, setTourismTour] = useState<'with' | 'without'>('without');
  const [flightTicket, setFlightTicket] = useState<'with' | 'without'>('without');
  const [hotel, setHotel] = useState<'with' | 'without'>('without');
  const [participantCount, setParticipantCount] = useState('1');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');

  // عند تغيير البلد تُصفَّر المدينة لأن قائمة المدن تتبع البلد المختار.
  const handleCountryChange = (value: string) => {
    setCountry(value);
    setCity('');
  };

  // اشتقاق رمز البلد ثم قائمة مدنه (للحقل التابع «المدينة»).
  const countryIso = isoFromArabicName(country);
  const cityOptions: SelectOption[] = getCitiesByIso(countryIso).map((name) => ({
    value: name,
    label: name,
  }));
  const isOnline = attendanceMode === 'online';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Here we would normally send the data to an API
    notify({
      type: 'success',
      title: 'تم استلام طلب التخصيص بنجاح 🎯',
      message: 'سيتواصل معك أحد مستشارينا الأكاديميين قريباً لمناقشة التفاصيل.',
    });
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="customized-contact-page">
        <div className="container mainContainer">
          <div className="formWrapper">
            <div className="successState">
              <div className="successIconWrapper">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="successIcon">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <h2 className="successTitle">تم استلام طلبك بنجاح!</h2>
              <p className="successText">
                شكراً لثقتكم بأكاديمية المسار  الدولية للتدريب. لقد قمنا باستلام طلب تخصيص التدريب الخاص بكم، وسيقوم أحد مستشارينا الأكاديميين بالتواصل معكم في أقرب وقت ممكن لمناقشة التفاصيل وتقديم العرض الأنسب.
              </p>
              <Link to="/customized-training" className="btn-primary backBtn">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '20px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                العودة للتدريبات المخصصة
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="customized-contact-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="heroBackground"></div>
        <div className="container heroContainer">
          <span className="badge">تواصل معنا لتخصيص التدريب</span>
          <h1 className="title">صمم تجربة تدريبية متكاملة لفريقك</h1>
          <p className="subtitle">
            نسعد بتلقي طلباتكم لتخصيص برامج تدريبية تتناسب تماماً مع أهدافكم الاستراتيجية. املأ النموذج أدناه وسنتواصل معك بأسرع وقت.
          </p>
        </div>
      </section>

      {/* Main Form Container */}
      <div className="container mainContainer">
        <div className="formWrapper">
          <div className="formHeader">
            <h2>
              <span className="formHeaderIcon">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </span>
              نموذج طلب تدريب مخصص
            </h2>
          </div>

          <form onSubmit={handleSubmit}>
            {/* 1. معلومات العميل */}
            <h3 className="sectionTitle">معلومات التواصل</h3>
            <div className="formGrid">
              <div className="formGroup">
                <label className="label">الاسم الأول <span style={{ color: 'red' }}>*</span></label>
                <input type="text" required className="input" placeholder="الاسم الأول" />
              </div>
              <div className="formGroup">
                <label className="label">اسم العائلة  <span style={{ color: 'red' }}>*</span></label>
                <input type="text" required className="input" placeholder="الكنية" />
              </div>
              <div className="formGroup">
                <label className="label">المسمى الوظيفي</label>
                <input type="text" className="input" placeholder="مثال: مدير الموارد البشرية" />
              </div>
              <div className="formGroup">
                <label className="label">اسم الشركة / الجهة <span style={{ color: 'red' }}>*</span></label>
                <input type="text" required className="input" placeholder="اسم الشركة" />
              </div>
              <div className="formGroup">
                <label className="label" htmlFor="customized-phone">رقم الهاتف <span style={{ color: 'red' }}>*</span></label>
                <PhoneInput id="customized-phone" required />
              </div>
              <div className="formGroup">
                <label className="label">البريد الإلكتروني <span style={{ color: 'red' }}>*</span></label>
                <input type="email" required className="input" placeholder="example@company.com" />
              </div>
            </div>

            {/* 2. تفاصيل التدريب */}
            <h3 className="sectionTitle">تفاصيل التدريب المطلوب</h3>
            <div className="formGrid">
              <div className="formGroup" style={{ gridColumn: '1 / -1' }}>
                <label className="label">موضوع التدريب المطلوب <span style={{ color: 'red' }}>*</span></label>
                <input
                  type="text"
                  required
                  className="input"
                  defaultValue={initialTitle}
                  placeholder="مثال: التطوير القيادي المتقدم"
                />
              </div>

              <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-lg)' }}>
                <div className="formGroup">
                  <label className="label">تاريخ البداية المقترح <span style={{ color: 'red' }}>*</span></label>
                  <input type="date" required className="input" defaultValue={initialStartDate} />
                </div>
                <div className="formGroup">
                  <label className="label">تاريخ الانتهاء المقترح <span style={{ color: 'red' }}>*</span></label>
                  <input type="date" required className="input" defaultValue={initialEndDate} />
                </div>
              </div>

              <div className="formGroup">
                <label className="label" htmlFor="customized-country">البلد المفضل</label>
                <SearchableSelect
                  id="customized-country"
                  value={country}
                  onChange={handleCountryChange}
                  options={COUNTRY_OPTIONS}
                  placeholder="اختر الدولة"
                  searchPlaceholder="ابحث عن دولة..."
                  showFlags
                  disabled={isOnline}
                  disabledHint="غير مطلوب (أونلاين)"
                />
              </div>

              <div className="formGroup">
                <label className="label" htmlFor="customized-city">المدينة المفضلة</label>
                <SearchableSelect
                  id="customized-city"
                  value={city}
                  onChange={setCity}
                  options={cityOptions}
                  placeholder="اختر المدينة"
                  searchPlaceholder="ابحث عن مدينة..."
                  disabled={isOnline || !countryIso}
                  disabledHint={isOnline ? 'غير مطلوب (أونلاين)' : 'اختر البلد أولاً'}
                  allowCustom
                  emptyText="لا توجد مدن مطابقة — اكتب اسم مدينتك"
                />
              </div>

              <div className="formGroup">
                <label className="label">عدد المشاركين المتوقع</label>
                <div className="participantCountRow">
                  <select
                    className="select"
                    value={participantCount}
                    onChange={(e) => setParticipantCount(e.target.value)}
                  >
                    <option value="1">1 مشارك</option>
                    <option value="2">2 مشاركين</option>
                    <option value="3">3 مشاركين</option>
                    <option value="4">4 مشاركين</option>
                    <option value="5">5 مشاركين</option>
                    <option value="6">6 مشاركين</option>
                    <option value="7">7 مشاركين</option>
                    <option value="8">8 مشاركين</option>
                    <option value="other">عدد آخر (أكثر من 8)</option>
                  </select>

                  {participantCount === 'other' && (
                    <input
                      type="number"
                      min="9"
                      className="input"
                      placeholder="أدخل عدد المشاركين"
                      required
                    />
                  )}
                </div>
              </div>

              <div className="formGroup" style={{ gridColumn: '1 / -1' }}>
                <label className="label">طريقة الحضور <span style={{ color: 'red' }}>*</span></label>
                <div className="radioGroup">
                  <label className={`radioOption ${attendanceMode === 'in-person' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="attendance"
                      className="radioInput"
                      checked={attendanceMode === 'in-person'}
                      onChange={() => setAttendanceMode('in-person')}
                    />
                    حضوري (في القاعات)
                  </label>
                  <label className={`radioOption ${attendanceMode === 'online' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="attendance"
                      className="radioInput"
                      checked={attendanceMode === 'online'}
                      onChange={() => setAttendanceMode('online')}
                    />
                    أونلاين (بث مباشر)
                  </label>
                </div>
              </div>

              {attendanceMode === 'in-person' && (
                <>
                  <div className="formGroup" style={{ gridColumn: '1 / -1' }}>
                    <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '20px', height: '20px', color: 'var(--primary-600)' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
                      </svg>
                      الخدمات السياحية (للبرامج الحضورية)
                    </label>
                    <div className="radioGroup">
                      <label className={`radioOption ${tourismTour === 'with' ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="tourism"
                          className="radioInput"
                          checked={tourismTour === 'with'}
                          onChange={() => setTourismTour('with')}
                        />
                        مع جولة سياحية بالمدينة
                      </label>
                      <label className={`radioOption ${tourismTour === 'without' ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="tourism"
                          className="radioInput"
                          checked={tourismTour === 'without'}
                          onChange={() => setTourismTour('without')}
                        />
                        بدون جولة سياحية (تدريب فقط)
                      </label>
                    </div>
                  </div>

                  <div className="formGroup" style={{ gridColumn: '1 / -1' }}>
                    <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '20px', height: '20px', color: 'var(--primary-600)' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
                      </svg>
                      تذاكر الطيران
                    </label>
                    <div className="radioGroup">
                      <label className={`radioOption ${flightTicket === 'with' ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="flightTicket"
                          className="radioInput"
                          checked={flightTicket === 'with'}
                          onChange={() => setFlightTicket('with')}
                        />
                        مع تذكرة طيران
                      </label>
                      <label className={`radioOption ${flightTicket === 'without' ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="flightTicket"
                          className="radioInput"
                          checked={flightTicket === 'without'}
                          onChange={() => setFlightTicket('without')}
                        />
                        بدون تذكرة طيران
                      </label>
                    </div>
                  </div>

                  <div className="formGroup" style={{ gridColumn: '1 / -1' }}>
                    <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '20px', height: '20px', color: 'var(--primary-600)' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
                      </svg>
                      حجز الفندق
                    </label>
                    <div className="radioGroup">
                      <label className={`radioOption ${hotel === 'with' ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="hotel"
                          className="radioInput"
                          checked={hotel === 'with'}
                          onChange={() => setHotel('with')}
                        />
                        مع فندق
                      </label>
                      <label className={`radioOption ${hotel === 'without' ? 'active' : ''}`}>
                        <input
                          type="radio"
                          name="hotel"
                          className="radioInput"
                          checked={hotel === 'without'}
                          onChange={() => setHotel('without')}
                        />
                        بدون فندق
                      </label>
                    </div>
                  </div>
                </>
              )}




              <div className="formGroup" style={{ gridColumn: '1 / -1' }}>
                <label className="label">تفاصيل أو متطلبات إضافية</label>
                <textarea
                  className="textarea"
                  placeholder="أضف أي متطلبات خاصة ترغب بضمها للبرنامج التدريبي..."
                ></textarea>
              </div>
            </div>

            <button type="submit" className="btn-primary submitBtn">
              إرسال طلب التخصيص
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="submitBtnIcon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
