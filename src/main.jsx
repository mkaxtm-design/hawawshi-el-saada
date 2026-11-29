// ============================================================
// نقطة بداية التطبيق
// HashRouter: الروابط بتبقى بالشكل  /#/manage-order/HS-1001
// وده بيمنع خطأ 404 على GitHub Pages لما الرابط يتفتح من واتساب.
// ============================================================
import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { StoreProvider } from './context/StoreContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </HashRouter>
  </React.StrictMode>
);
