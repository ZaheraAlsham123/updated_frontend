// نقطة دخول التطبيق: تركيب React داخل عنصر #root وتفعيل التوجيه (Router)
// مع تحميل ملفات الأنماط العامة (الرموز التصميمية ثم الأنماط العامة).
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import './styles/tokens.css';
import './styles/global.css';
import App from './App';
import NotificationProvider from './components/common/NotificationProvider';
import LogoTransitionProvider from './components/common/LogoTransitionProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      {/* مزوّد الإشعارات يلفّ التطبيق كاملاً ليعمل في الصفحات العامة وصفحات الدخول */}
      <LogoTransitionProvider>
        <NotificationProvider>
          <App />
        </NotificationProvider>
      </LogoTransitionProvider>
    </BrowserRouter>
  </StrictMode>,
);
