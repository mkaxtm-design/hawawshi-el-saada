// ============================================================
// نقطة بداية التطبيق
// HashRouter: الروابط بتبقى بالشكل  /#/track/HS-1001
// وده بيمنع خطأ 404 على GitHub Pages.
// ErrorBoundary: بيمنع الشاشة الفاضية لو حصل أي خطأ ويعرض رسالة بدلها.
// ============================================================
import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import ErrorBoundary from './components/ErrorBoundary';
import { StoreProvider } from './context/StoreContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <HashRouter>
        <StoreProvider>
          <App />
        </StoreProvider>
      </HashRouter>
    </ErrorBoundary>
  </React.StrictMode>
);
