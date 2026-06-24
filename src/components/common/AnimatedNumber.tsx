// ===================================================================
// رقم متحرّك (AnimatedNumber)
// يعرض رقماً يتصاعد تدريجياً من 0 إلى القيمة النهائية عند ظهوره في
// الشاشة (عبر IntersectionObserver) مع تنعيم easeOutExpo. يدعم بادئة
// ولاحقة وعدد المنازل العشرية.
// ===================================================================
import { useState, useEffect, useRef } from 'react';

interface AnimatedNumberProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
}

export default function AnimatedNumber({
  end,
  duration = 2000,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}: AnimatedNumberProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      // دالة easeOutExpo لتباطؤ ناعم
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

      setValue(easeProgress * end);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setValue(end);
      }
    };

    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  const formattedValue = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
}
