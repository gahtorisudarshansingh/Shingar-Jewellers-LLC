import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/Shingar-Jewellers-LLC/',
    plugins: [
      react(),
      tailwindcss(),
      // Automatically rewrites root-relative "/src/assets/" paths in code & HTML
      // so they include the GitHub Pages repo base path
      {
        name: 'fix-github-pages-asset-paths',
        apply: 'build',
        transform(code: string, id: string) {
          if (id.endsWith('.tsx') || id.endsWith('.ts') || id.endsWith('.jsx') || id.endsWith('.js')) {
            return code.replace(/(['"`])\/src\/assets\//g, '$1/Shingar-Jewellers-LLC/src/assets/');
          }
        },
        transformIndexHtml(html: string) {
          return html.replace(/(['"`])\/(src\/assets|images|assets)\//g, '$1/Shingar-Jewellers-LLC/$2/');
        },
      },
      // Copies src/assets into dist/ so root-relative URLs still resolve
      // in production builds.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'motion/react'],
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
