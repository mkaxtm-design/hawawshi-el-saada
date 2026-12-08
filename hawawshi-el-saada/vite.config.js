// ============================================================
// إعدادات Vite
// base: './'  => مسارات نسبية، وده المطلوب عشان الموقع يشتغل على
//                GitHub Pages سواء كان على دومين أو مجلد فرعي (username.github.io/repo)
// build.target => كود متوافق مع المتصفحات القديمة (سبب شائع للشاشة الفاضية)
// ============================================================
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: ['es2017', 'safari11'] },
});
