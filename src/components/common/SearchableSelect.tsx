// ===================================================================
// مكوّن القائمة المنسدلة القابلة للبحث (SearchableSelect)
// قائمة اختيار احترافية موحّدة الهوية تُستخدم لحقول مثل «البلد» و«المدينة»:
//   - زر تحكّم يعرض القيمة المختارة (أو نصاً إرشادياً)، مع علم اختياري للدول.
//   - قائمة منسدلة بعرض الحقل نفسه مع خانة بحث (تصفية فورية بالاسم/كلمات مفتاحية).
//   - إغلاق عند النقر خارجها أو الضغط على Escape، وتركيز تلقائي على البحث.
//   - دعم القيمة المخصّصة (allowCustom): إن لم تكن المدينة مدرجة يكتبها المستخدم.
//   - حالة معطّلة مع تلميح (مثلاً: «اختر البلد أولاً» لحقل المدينة).
// كل الأنماط معزولة تحت الصنف الجذر .searchable-select (keyframes ببادئة ss-).
// مبني على نفس لغة تصميم حقل الهاتف (PhoneInput) للحفاظ على اتساق الهوية.
// ===================================================================
import { useEffect, useMemo, useRef, useState } from 'react';
import './SearchableSelect.css';

export interface SelectOption {
  /** القيمة المخزَّنة (والمُصدَّرة عبر onChange) */
  value: string;
  /** النص المعروض والقابل للبحث (بالعربية) */
  label: string;
  /** كلمات بحث إضافية (مثل الاسم الإنجليزي) — لا تُعرض */
  keywords?: string;
  /** رمز الدولة لعرض العلم (اختياري، عند showFlags) */
  iso?: string;
}

export interface SearchableSelectProps {
  /** معرّف الزر (لربط <label> عبر htmlFor) */
  id?: string;
  /** القيمة الحالية */
  value: string;
  /** يُستدعى عند الاختيار ويمرّر القيمة الجديدة */
  onChange: (value: string) => void;
  /** الخيارات المتاحة */
  options: SelectOption[];
  /** نص إرشادي عند عدم وجود قيمة */
  placeholder?: string;
  /** نص إرشادي داخل خانة البحث */
  searchPlaceholder?: string;
  /** هل الحقل مطلوب؟ (يضيف عنصراً مخفياً للتحقق إن وُجد <form>) */
  required?: boolean;
  /** تعطيل الحقل */
  disabled?: boolean;
  /** تلميح يظهر بدل النص الإرشادي عند التعطيل */
  disabledHint?: string;
  /** عرض أعلام الدول بجانب الخيارات */
  showFlags?: boolean;
  /** السماح بقيمة مخصّصة (خارج القائمة) عبر خيار «استخدام …» */
  allowCustom?: boolean;
  /** نص حالة «لا نتائج» */
  emptyText?: string;
}

/** رابط علم الدولة (SVG قابل للتحجيم بوضوح على كل الأنظمة) */
function flagUrl(iso: string) {
  return `https://flagcdn.com/${iso}.svg`;
}

export default function SearchableSelect({
  id,
  value,
  onChange,
  options,
  placeholder = 'اختر…',
  searchPlaceholder = 'ابحث…',
  required,
  disabled,
  disabledHint,
  showFlags = false,
  allowCustom = false,
  emptyText = 'لا توجد نتائج مطابقة',
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // الخيار المطابق للقيمة الحالية (قد تكون القيمة مخصّصة فلا يوجد مطابق)
  const selected = useMemo(
    () => options.find((o) => o.value === value),
    [options, value],
  );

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

  // تركيز خانة البحث تلقائياً عند الفتح
  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => {
      if (o.label.toLowerCase().includes(q)) return true;
      if (o.keywords && o.keywords.toLowerCase().includes(q)) return true;
      return false;
    });
  }, [query, options]);

  // إظهار خيار «استخدام …» عندما يُسمح بالقيمة المخصّصة ولا يطابق البحثُ أيَّ خيار
  const trimmedQuery = query.trim();
  const showCustom =
    allowCustom &&
    trimmedQuery.length > 0 &&
    !options.some((o) => o.label.trim().toLowerCase() === trimmedQuery.toLowerCase());

  const select = (val: string) => {
    onChange(val);
    setOpen(false);
    setQuery('');
  };

  const displayText = value
    ? selected?.label ?? value
    : disabled && disabledHint
      ? disabledHint
      : placeholder;

  return (
    <div
      className={`searchable-select ${disabled ? 'ss-disabled' : ''}`}
      ref={rootRef}
    >
      <button
        type="button"
        id={id}
        className={`ss-control ${open ? 'ss-open' : ''} ${!value ? 'ss-is-placeholder' : ''}`}
        onClick={() => !disabled && setOpen((v) => !v)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {showFlags && selected?.iso && (
          <img className="ss-flag" src={flagUrl(selected.iso)} alt="" loading="lazy" />
        )}
        <span className="ss-value">{displayText}</span>
        <svg
          className="ss-chevron"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {/* عنصر مخفي لدعم التحقق المطلوب (required) إن وُجد <form> محيط */}
      {required && (
        <input
          className="ss-required-mirror"
          tabIndex={-1}
          aria-hidden="true"
          value={value}
          required
          onChange={() => {}}
        />
      )}

      {open && (
        <div className="ss-dropdown" role="listbox">
          <div className="ss-search">
            <svg
              className="ss-search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              className="ss-search-input"
              placeholder={searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button
                type="button"
                className="ss-search-clear"
                onClick={() => setQuery('')}
                aria-label="مسح البحث"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <ul className="ss-list">
            {filtered.length === 0 && !showCustom ? (
              <li className="ss-empty">{emptyText}</li>
            ) : (
              <>
                {filtered.map((o) => (
                  <li key={o.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={o.value === value}
                      className={`ss-option ${o.value === value ? 'ss-option-active' : ''}`}
                      onClick={() => select(o.value)}
                    >
                      {showFlags && o.iso && (
                        <img className="ss-flag ss-flag-lg" src={flagUrl(o.iso)} alt="" loading="lazy" />
                      )}
                      <span className="ss-option-label">{o.label}</span>
                      {o.value === value && (
                        <svg className="ss-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  </li>
                ))}

                {showCustom && (
                  <li>
                    <button
                      type="button"
                      className="ss-option ss-option-custom"
                      onClick={() => select(trimmedQuery)}
                    >
                      <svg className="ss-custom-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      <span className="ss-option-label">استخدام «{trimmedQuery}»</span>
                    </button>
                  </li>
                )}
              </>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
