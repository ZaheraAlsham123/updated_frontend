// ===================================================================
// مكوّن حقل الهاتف الاحترافي (PhoneInput)
// حقل رقم هاتف موحّد يجمع بين:
//   - مُحدِّد رمز الدولة عبر زر يعرض علم الدولة ورمز الاتصال الدولي.
//   - قائمة منسدلة قابلة للبحث تضم جميع دول العالم مع أعلامها الواضحة،
//     وتُفتح بعرض الحقل نفسه (نفس مساحة عرض مجال الهاتف).
//   - حقل إدخال للرقم المحلي.
// تُستخدم أعلام SVG عبر flagcdn (تظهر بوضوح على كل الأنظمة بما فيها ويندوز،
// حيث لا تُعرض رموز الأعلام التعبيرية Emoji كأعلام).
// يُصدّر المكوّن القيمة الكاملة (رمز الاتصال + الرقم) عبر onChange.
// كل الأنماط معزولة تحت الصنف الجذر .phone-input (keyframes ببادئة pi-).
// ===================================================================
import { useEffect, useMemo, useRef, useState } from 'react';
import { COUNTRIES, DEFAULT_COUNTRY, type Country } from '../../data/countries';
import './PhoneInput.css';

export interface PhoneInputProps {
  /** معرّف حقل الإدخال (لربط <label>) */
  id?: string;
  /** هل الحقل مطلوب؟ */
  required?: boolean;
  /** نص إرشادي داخل حقل الرقم */
  placeholder?: string;
  /** الدولة المبدئية (الافتراضي: السعودية) */
  defaultCountry?: Country;
  /** يُستدعى عند أي تغيير، ويمرّر القيمة الكاملة "رمز الاتصال + الرقم" */
  onChange?: (fullValue: string) => void;
}

/** رابط علم الدولة (SVG قابل للتحجيم بوضوح) */
function flagUrl(iso: string) {
  return `https://flagcdn.com/${iso}.svg`;
}

export default function PhoneInput({
  id,
  required,
  placeholder = '5X XXX XXXX',
  defaultCountry = DEFAULT_COUNTRY,
  onChange,
}: PhoneInputProps) {
  const [country, setCountry] = useState<Country>(defaultCountry);
  const [national, setNational] = useState('');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // إغلاق القائمة عند النقر خارجها أو الضغط على Escape
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery('');
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setQuery('');
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // تركيز حقل البحث تلقائياً عند فتح القائمة
  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  const emit = (c: Country, n: string) => {
    onChange?.(n.trim() ? `${c.dial} ${n.trim()}` : c.dial);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    const digits = q.replace(/[^\d]/g, '');
    return COUNTRIES.filter((c) => {
      if (c.ar.includes(query.trim())) return true;
      if (c.en.toLowerCase().includes(q)) return true;
      if (digits && c.dial.replace(/[^\d]/g, '').includes(digits)) return true;
      return false;
    });
  }, [query]);

  const selectCountry = (c: Country) => {
    setCountry(c);
    setOpen(false);
    setQuery('');
    emit(c, national);
  };

  const handleNationalChange = (value: string) => {
    // أرقام ومسافات وشرطات وأقواس فقط
    const cleaned = value.replace(/[^\d\s()\-]/g, '');
    setNational(cleaned);
    emit(country, cleaned);
  };

  return (
    <div className="phone-input" ref={rootRef}>
      <div className={`pi-field ${open ? 'pi-open' : ''}`}>
        {/* زر اختيار الدولة */}
        <button
          type="button"
          className="pi-country-btn"
          onClick={() => setOpen((v) => !v)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`رمز الدولة: ${country.ar} ${country.dial}`}
          title={`${country.ar} (${country.dial})`}
        >
          <img className="pi-flag" src={flagUrl(country.iso)} alt="" loading="lazy" />
          <span className="pi-dial">{country.dial}</span>
          <svg className="pi-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>

        <span className="pi-divider" aria-hidden="true" />

        {/* حقل الرقم المحلي */}
        <input
          id={id}
          type="tel"
          className="pi-number"
          dir="ltr"
          required={required}
          value={national}
          placeholder={placeholder}
          onChange={(e) => handleNationalChange(e.target.value)}
          autoComplete="tel-national"
        />
      </div>

      {/* القائمة المنسدلة — تُفتح بعرض الحقل نفسه */}
      {open && (
        <div className="pi-dropdown" role="listbox">
          <div className="pi-search">
            <svg className="pi-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              className="pi-search-input"
              placeholder="ابحث عن دولة أو رمز..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button type="button" className="pi-search-clear" onClick={() => setQuery('')} aria-label="مسح البحث">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <ul className="pi-list">
            {filtered.length === 0 ? (
              <li className="pi-empty">لا توجد نتائج مطابقة</li>
            ) : (
              filtered.map((c) => (
                <li key={c.iso}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={c.iso === country.iso}
                    className={`pi-option ${c.iso === country.iso ? 'pi-option-active' : ''}`}
                    onClick={() => selectCountry(c)}
                  >
                    <img className="pi-flag pi-flag-lg" src={flagUrl(c.iso)} alt="" loading="lazy" />
                    <span className="pi-option-name">{c.ar}</span>
                    <span className="pi-option-dial">{c.dial}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
