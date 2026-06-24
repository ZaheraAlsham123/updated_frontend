// ===================================================================
// صفحة إتمام التسجيل (CheckoutPage)
// المسار /checkout
// تتيح للمستخدم تعبئة بيانات مشارك واحد أو أكثر لإتمام حجز برنامج تدريبي.
// تقرأ عنوان الدورة وسعرها (وبيانات أخرى) من سلسلة الاستعلام عبر
// useSearchParams (title, price, startDate, endDate, city, attendance).
// الأقسام الرئيسية:
//  - شريط دعوة للتواصل للحصول على عروض مخصصة للشركات.
//  - نموذج المشاركين (إضافة/إزالة مشارك + حقول البيانات) مع ملاحظة هامة.
//  - ملخص الطلب (السعر، المجموع، الموافقة على الشروط، زر الدفع، ملاحظة الخصوصية).
// تبقى كل حالات React (useState) ومنطق إدارة المشاركين والدفع كما هي.
// كل الأنماط معزولة تحت الصنف الجذر .checkout-page (keyframes ببادئة co-).
// ===================================================================
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PhoneInput from '../../components/common/PhoneInput';
import SearchableSelect, { type SelectOption } from '../../components/common/SearchableSelect';
import { COUNTRIES } from '../../data/countries';
import { getCitiesByIso } from '../../data/cities';
import './CheckoutPage.css';

interface Participant {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  jobTitle: string;
  company: string;
  address: string;
  city: string;
  country: string;
}

// خيارات البلد لكل دول العالم (تُبنى مرّة واحدة): العربية أولاً ثم البقية،
// مع علم كل دولة وكلمات بحث إنجليزية. القيمة المخزَّنة هي اسم الدولة بالعربية.
const COUNTRY_OPTIONS: SelectOption[] = COUNTRIES.map((c) => ({
  value: c.ar,
  label: c.ar,
  keywords: c.en,
  iso: c.iso,
}));

// إيجاد رمز الدولة (iso) من اسمها العربي المخزَّن — لاشتقاق قائمة المدن.
const isoFromArabicName = (name: string): string | undefined =>
  COUNTRIES.find((c) => c.ar === name)?.iso;

export default function CheckoutPage() {
  const [searchParams] = useSearchParams();
  const courseTitle = searchParams.get('title') || 'برنامج تدريبي مخصص';
  const priceStr = searchParams.get('price') || '299';
  // Extract number from price string
  const basePrice = parseInt(priceStr.replace(/[^0-9]/g, '')) || 299;

  const [participants, setParticipants] = useState<Participant[]>([
    { id: 1, firstName: '', lastName: '', email: '', phone: '', jobTitle: '', company: '', address: '', city: '', country: '' }
  ]);
  const [agreed, setAgreed] = useState(false);

  const addParticipant = () => {
    setParticipants([...participants, {
      id: participants.length + 1,
      firstName: '', lastName: '', email: '', phone: '', jobTitle: '', company: '', address: '', city: '', country: ''
    }]);
  };

  const removeParticipant = (idToRemove: number) => {
    if (participants.length > 1) {
      setParticipants(participants.filter(p => p.id !== idToRemove).map((p, idx) => ({ ...p, id: idx + 1 })));
    }
  };

  const updateParticipant = (index: number, field: keyof Participant, value: string) => {
    const newParticipants = [...participants];
    newParticipants[index] = { ...newParticipants[index], [field]: value };
    // عند تغيير البلد، تُصفَّر المدينة لأن قائمة المدن تتبع البلد المختار.
    if (field === 'country') {
      newParticipants[index].city = '';
    }
    setParticipants(newParticipants);
  };

  const totalPrice = basePrice * participants.length;

  return (
    <div className="checkout-page">
      <div className="container checkoutWrapper">

        <div className="custom-offer-box">
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>

            <p style={{ margin: 0, color: 'var(--secondary-900)', fontSize: '16px', lineHeight: '1.6' }}>
              تواصلوا معنا للحصول على عروض مخصصة  <strong>لشركتكم</strong>
            </p>
          </div>
          <Link
            to={`/customized-training/contact?title=${encodeURIComponent(courseTitle)}&startDate=${encodeURIComponent(searchParams.get('startDate') || '')}&endDate=${encodeURIComponent(searchParams.get('endDate') || '')}&city=${encodeURIComponent(searchParams.get('city') || '')}&attendance=${encodeURIComponent(searchParams.get('attendance') || '')}`}
            className="btn-primary"
            style={{ whiteSpace: 'nowrap', margin: '0 36px', padding: '8px 48px', fontSize: '16px', flexShrink: 0 }}
          >
            تواصل معنا
          </Link>
        </div>


        <div className="header">
          <h1>إتمام التسجيل</h1>
          <p>يرجى تعبئة بيانات المشاركين بدقة لإتمام عملية الحجز</p>
        </div>

        <div className="grid">
          {/* Registration Form */}
          <div className="paymentSection">
            {participants.map((p, index) => {
              // اشتقاق رمز البلد المختار ثم قائمة مدنه (تتحدّث تلقائياً مع البلد).
              const countryIso = isoFromArabicName(p.country);
              const cityOptions: SelectOption[] = getCitiesByIso(countryIso).map((name) => ({
                value: name,
                label: name,
              }));

              return (
                <div key={p.id} className="card">
                  <div className="cardHeader">
                    <h2>مشارك {p.id}</h2>
                    {participants.length > 1 && (
                      <button type="button" onClick={() => removeParticipant(p.id)} className="removeBtn">
                        إزالة
                      </button>
                    )}
                  </div>

                  <div className="form">
                    <div className="formGroup">
                      <label>الاسم الأول <span className="req">*</span></label>
                      <input type="text" required value={p.firstName} onChange={(e) => updateParticipant(index, 'firstName', e.target.value)} placeholder="الاسم الأول" />
                    </div>
                    <div className="formGroup">
                      <label>اسم العائلة <span className="req">*</span></label>
                      <input type="text" required value={p.lastName} onChange={(e) => updateParticipant(index, 'lastName', e.target.value)} placeholder="اسم العائلة" />
                    </div>

                    <div className="formGroup span-2-sm">
                      <label>البريد الإلكتروني <span className="req">*</span></label>
                      <input type="email" required value={p.email} onChange={(e) => updateParticipant(index, 'email', e.target.value)} placeholder="example@email.com" />
                    </div>
                    <div className="formGroup span-2-sm">
                      <label htmlFor={`phone-${p.id}`}>رقم الهاتف <span className="req">*</span></label>
                      <PhoneInput id={`phone-${p.id}`} required onChange={(value) => updateParticipant(index, 'phone', value)} />
                    </div>

                    <div className="formGroup span-2-sm">
                      <label>المسمى الوظيفي <span className="req">*</span></label>
                      <input type="text" required value={p.jobTitle} onChange={(e) => updateParticipant(index, 'jobTitle', e.target.value)} placeholder="مثال: مدير مشروع" />
                    </div>
                    <div className="formGroup span-2-sm">
                      <label>اسم الشركة <span className="req">*</span></label>
                      <input type="text" required value={p.company} onChange={(e) => updateParticipant(index, 'company', e.target.value)} placeholder="اسم جهة العمل" />
                    </div>

                    <div className="formGroup">
                      <label htmlFor={`country-${p.id}`}>البلد <span className="req">*</span></label>
                      <SearchableSelect
                        id={`country-${p.id}`}
                        value={p.country}
                        onChange={(value) => updateParticipant(index, 'country', value)}
                        options={COUNTRY_OPTIONS}
                        placeholder="اختر الدولة"
                        searchPlaceholder="ابحث عن دولة..."
                        showFlags
                        required
                      />
                    </div>
                    <div className="formGroup">
                      <label htmlFor={`city-${p.id}`}>المدينة <span className="req">*</span></label>
                      <SearchableSelect
                        id={`city-${p.id}`}
                        value={p.city}
                        onChange={(value) => updateParticipant(index, 'city', value)}
                        options={cityOptions}
                        placeholder="اختر المدينة"
                        searchPlaceholder="ابحث عن مدينة..."
                        disabled={!countryIso}
                        disabledHint="اختر البلد أولاً"
                        allowCustom
                        emptyText="لا توجد مدن مطابقة — اكتب اسم مدينتك"
                        required
                      />
                    </div>

                    <div className="formGroup span-2">
                      <label>العنوان <span className="req">*</span></label>
                      <input type="text" required value={p.address} onChange={(e) => updateParticipant(index, 'address', e.target.value)} placeholder="الشارع، المبنى، الحي، الرمز البريدي..." />
                    </div>
                  </div>
                </div>
              );
            })}

            <button type="button" onClick={addParticipant} className="addParticipantBtn">
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
              </svg>
              إضافة مشارك
            </button>

            <div style={{ marginTop: '24px', padding: '16px 20px', backgroundColor: 'var(--primary-50)', borderRight: '4px solid var(--primary-500)', borderRadius: '8px', display: 'flex', gap: '16px', alignItems: 'flex-start', textAlign: 'right' }}>
              <svg fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="var(--primary-600)" style={{ width: '24px', height: '24px', flexShrink: 0, marginTop: '2px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
              </svg>
              <p style={{ margin: 0, color: 'var(--secondary-900)', fontSize: '15px', lineHeight: '1.6' }}>
                <strong>ملاحظة هامة:</strong> سيتم إرسال تفاصيل الحجز، تذاكر الدخول، وأي تحديثات متعلقة بالبرنامج التدريبي مباشرة وبشكل تلقائي إلى <strong>البريد الإلكتروني</strong> الخاص بكل مشارك. يرجى التأكد من صحة العناوين المدخلة.
              </p>
            </div>

          </div>

          {/* Order Summary */}
          <div className="summarySection">
            <div className="card">
              <h2>ملخص الطلب</h2>
              <div className="orderItem">
                <div>
                  <h3>{courseTitle}</h3>
                  <p>{participants.length} مشارك</p>
                </div>
                <div className="price">${basePrice}</div>
              </div>

              <div className="divider"></div>

              <div className="totals">
                <div className="totalRow">
                  <span>المجموع الفرعي</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="totalRow finalTotal">
                  <span>الإجمالي</span>
                  <span>${totalPrice}</span>
                </div>
              </div>

              <div className="checkboxGroup">
                <input type="checkbox" id="terms" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                <label htmlFor="terms">أوافق على الشروط و الأحكام</label>
              </div>

              <button className={`btn-primary payBtn ${!agreed ? 'disabledBtn' : ''}`} disabled={!agreed}>
                ادفع عبر الانترنت (${totalPrice})
              </button>

              <div className="privacyNote">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
                <p>
                  خصوصيتك مهمة بالنسبة لنا. نحن ملتزمون بحماية معلوماتك الشخصية. ستُستخدم البيانات التي تقدمها فقط لإنشاء حسابك وتحسين تجربتك. لن نشارك معلوماتك مع أطراف ثالثة دون موافقتك. لمزيد من المعلومات، يرجى الرجوع إلى <Link to="/terms">سياسة الخصوصية الخاصة بنا</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div >
  );
}
