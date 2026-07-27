import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000, // Forces the frontend web server to run consistently on port 3000
    open: true,  // Automatically launches your default web browser on server startup
    proxy: {
      // Proxy rule: local requests made to /api are redirected to the Express server running on port 5000
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      }
    }
  },
  build: {
    outDir: 'dist', // Target bundle distribution folder directory name for production deployment 
    sourcemap: false // Disables source maps in production to reduce asset bundle size and protect source code privacy
  }
});