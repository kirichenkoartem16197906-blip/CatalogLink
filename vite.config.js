import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// NOTE: base is default ('/') for local dev. For GitHub Pages, set base: '/CatalogLink/'
export default defineConfig({
  plugins: [react()],
});
