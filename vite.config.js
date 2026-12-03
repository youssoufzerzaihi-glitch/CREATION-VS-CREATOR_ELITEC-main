import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Accept both Vite-style and Next-style public env prefixes.
  envPrefix: ['VITE_', 'NEXT_PUBLIC_']
});
