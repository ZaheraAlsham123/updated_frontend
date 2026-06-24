// ===================================================================
// صفحة عنصر نائب بحالة "قيد الإعداد" (PlaceholderPage)
// مكوّن صفحة عام يُستخدم لصفحات السياسات (الخصوصية/الشروط/الأدلة/المستفيد)
// والنسخة الإنجليزية — يعرض حالة فارغة احترافية (EmptyState) إلى أن يُكتب
// محتواها الفعلي. تُعرض داخل التخطيط العام (هيدر/فوتر) ليبقى التنقّل متاحاً.
// الأنماط معزولة تحت الصنف الجذر .placeholder-page (انظر PlaceholderPage.css).
// ===================================================================
import EmptyState from '../../components/common/EmptyState';
import type { EmptyStateProps } from '../../components/common/EmptyState';
import './PlaceholderPage.css';

// محتوى الصفحة = خصائص EmptyState عدا التغليف (يُمرَّر من جدول المحتوى)
type PlaceholderPageProps = Pick<
  EmptyStateProps,
  'icon' | 'badge' | 'title' | 'description' | 'primaryAction' | 'secondaryAction'
>;

export default function PlaceholderPage(props: PlaceholderPageProps) {
  return (
    <div className="placeholder-page">
      <EmptyState {...props} />
    </div>
  );
}
