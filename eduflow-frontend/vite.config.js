import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: [
      '@reduxjs/toolkit',
      'react-redux',
      'next-auth',
      'react-hot-toast',
      'socket.io-client'
    ]
  },
  build: {
    rollupOptions: {
      input: {
        main: './app/layout.jsx'
      }
    }
  }
}); 