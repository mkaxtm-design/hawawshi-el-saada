// ============================================================
// إعدادات Vite
// base: './'  => مسارات نسبية، وده المطلوب عشان الموقع يشتغل على
//                GitHub Pages سواء كان على دومين أو مجلد فرعي (username.github.io/repo)
// ============================================================
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
});
