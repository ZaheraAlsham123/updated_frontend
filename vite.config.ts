import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// إعداد Vite: تشغيل خادم التطوير على المنفذ 5000 والسماح بالوصول عبر نفق Cloudflare
// مع تفعيل التحديث الفوري (HMR) عبر الرابط العام
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5000,
    host: true,
    // السماح بأي مضيف (مطلوب للوصول عبر نطاق trycloudflare.com)
    allowedHosts: true,
    // جعل اتصال التحديث الفوري يمر عبر نفق HTTPS على المنفذ 443
    hmr: {
      clientPort: 443,
      protocol: 'wss',
    },
  },
});
