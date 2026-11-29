import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: false
  },
  build: {
    rollupOptions: {
      output: {
        // Separate long-lived vendor code so browsers cache it between site updates
        manualChunks: {
          react: ['react', 'react-dom'],
          firebase: ['firebase/app', 'firebase/auth', 'firebase/firestore']
        }
      }
    },
    // The Firebase SDK chunk is ~715 kB minified (~180 kB gzip); warn only on real regressions
    chunkSizeWarningLimit: 800
  }
});
