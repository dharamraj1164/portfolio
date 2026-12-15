import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// If deploying to GitHub Pages under a repository subpath (e.g. https://dharamraj1164.github.io/portfolio/),
// change base to '/portfolio/'. For custom domains or AWS S3/CloudFront, keep base: './' or '/'.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
