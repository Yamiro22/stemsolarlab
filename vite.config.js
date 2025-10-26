import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'components'),
      '@pages': resolve(__dirname, 'pages'),
      '@context': resolve(__dirname, 'context'),
      '@data': resolve(__dirname, 'data')
    }
  },
  server: {
    port: 5173,
    open: true
  }
});
