// ===================================================================
// صفحة نتيجة التحقق من الشهادة (VerifyResultPage) — المسار /verify/:qrId
// تعرض نتيجة التحقق من شهادة دورة (بيانات تجريبية ثابتة): عمود معلومات
// (صندوق التوثيق + بطاقة الدورة + المهارات المكتسبة) وعمود يعرض الشهادة
// بصرياً مع رمز QR ورابط التحقق المبني من معرّف الشهادة (qrId).
// يُقرأ المعرّف من المسار عبر useParams، وكل الأنماط معزولة تحت الصنف
// الجذر .verify-result-page.
// ===================================================================
import { useParams } from 'react-router-dom';
import './VerifyResultPage.css';

export default function VerifyResultPage() {
  const { qrId } = useParams<{ qrId: string }>();

  return (
    <div className="verify-result-page">
      <div className="container verifyWrapper">

        <div className="headerTitle">
          <h1>تحليل البيانات المتقدم باستخدام Power BI</h1>
        </div>

        <div className="contentGrid">
          {/* Left Column - Information */}
          <div className="infoColumn">
            <div className="verificationBox">
              <div className="profileIcon">
                <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                <div className="verifiedBadge">✅</div>
              </div>
              <div className="verificationDetails">
                <h2>تم إكمالها بواسطة سالم عبد الله الرحبي</h2>
                <p className="date">20 مايو 2026</p>
                <p className="duration">15 ساعة </p>
                <p className="verifyText">
                  حساب سالم عبد الله الرحبي موثق. تقر أكاديمية المسار الدولية إكماله بنجاح لدورة <strong>تحليل البيانات المتقدم باستخدام Power BI</strong>.
                </p>
              </div>
            </div>

            <div className="courseBox">
              <div className="courseLogo">
                <span>M</span>
              </div>
              <div className="courseInfo">
                <h3>تحليل البيانات المتقدم باستخدام Power BI</h3>
                <p>أكاديمية المسار الدولية</p>
              </div>
              <div className="enrollBtn">
                <button className="btn-primary">التسجيل في التدريب</button>
              </div>
            </div>

            <div className="skillsSection">
              <h3>المهارات المكتسبة</h3>
              <div className="skillsList">
                <span className="skillPill">تحليل البيانات</span>
                <span className="skillPill">Power BI</span>
                <span className="skillPill">تصور البيانات</span>
                <span className="skillPill">ذكاء الأعمال</span>
                <span className="skillPill">إعداد التقارير</span>
                <span className="skillPill">DAX</span>
                <span className="skillPill">النمذجة</span>
              </div>
            </div>
          </div>

          {/* Right Column - Certificate Visual */}
          <div className="certificateColumn">
            <div className="certificateVisual">
              <div className="certInner">
                <div className="certHeader">
                  <div className="certLogo">
                    <span>M</span> أكاديمية المسار الدولية
                  </div>
                  <div className="certTitleRight">COURSE CERTIFICATE</div>
                </div>

                <div className="certBody">
                  <p className="certDate">20 مايو 2026</p>
                  <h2 className="certName">سالم عبد الله الرحبي</h2>
                  <p className="certHasCompleted">أكمل بنجاح الدورة التدريبية</p>
                  <h3 className="certCourse">تحليل البيانات المتقدم باستخدام Power BI</h3>
                  <p className="certAuth">دورة تدريبية معتمدة ومقدمة عن بُعد عبر منصة أكاديمية المسار الدولية ومصرحة رسمياً.</p>
                </div>

                <div className="certFooter">
                  <div className="certSignatures">
                    <div className="sign">
                      <div className="signImage">Ahmad Al-Masar</div>
                      <p>المدير العام للأكاديمية</p>
                    </div>
                  </div>
                  <div className="certVerifyLink">
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=80x80&data=http://mita.edu.om/verify/${qrId}`} alt="QR Code" width={80} height={80} className="qrCode" />
                    <div>
                      <p>التحقق من صحة الشهادة:</p>
                      <a href={`http://localhost:3000/verify/${qrId}`} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
                        mita.edu.om/verify/{qrId}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
