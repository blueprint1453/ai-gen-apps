import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@color-art': path.resolve(__dirname, './src/apps/color-art'),
      '@poker-master': path.resolve(__dirname, './src/apps/poker-master'),
      '@baby-name': path.resolve(__dirname, './src/apps/baby-name'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'animation-vendor': ['framer-motion'],
          'db-vendor': ['dexie', 'dexie-react-hooks'],
        },
      },
    },
  },
});
