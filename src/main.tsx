import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { initDatabase } from '@color-art/services/database';
import '@color-art/styles/global.css';
import '@poker-master/index.css';

// 初始化 Color Art 数据库
initDatabase().catch((error) => {
  console.error('Failed to initialize database:', error);
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
