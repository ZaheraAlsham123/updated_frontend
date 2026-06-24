// ===================================================================
// تخطيط الصفحات العامة (PublicLayout)
// يلفّ كل الصفحات العامة: رأس ثابت + منطقة محتوى (Outlet) + تذييل +
// ودجت واتساب عائمة. يضمن أن يمتد التذييل لأسفل الصفحة دائماً.
// ===================================================================
import { Outlet } from 'react-router-dom';
import PublicHeader from './PublicHeader';
import PublicFooter from './PublicFooter';
import WhatsAppWidget from '../common/WhatsAppWidget';

export default function PublicLayout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <PublicHeader />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <PublicFooter />
      <WhatsAppWidget />
    </div>
  );
}
