import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1000 },
  server: {
    port: 5173,
    // Any request that starts with /api is forwarded to our Express server.
    // This avoids CORS problems while developing.
    proxy: { '/api': 'http://localhost:5000' },
  },
});
