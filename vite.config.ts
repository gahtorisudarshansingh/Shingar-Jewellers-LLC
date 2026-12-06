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
      // Rewrites root-relative "/images/...", "/assets/...", and "/src/assets/..."
      // paths in code & HTML so they work inside the /Shingar-Jewellers-LLC/ subfolder
      {
        name: 'fix-github-pages-asset-paths',
        apply: 'build',
        transform(code: string, id: string) {
          if (
            id.endsWith('.tsx') ||
            id.endsWith('.ts') ||
            id.endsWith('.jsx') ||
            id.endsWith('.js') ||
            id.endsWith('.css')
          ) {
            return code.replace(
              /(['"`(])\/(images|assets|src\/assets)\//g,
              '$1/Shingar-Jewellers-LLC/$2/'
            );
          }
        },
        transformIndexHtml(html: string) {
          return html.replace(
            /(['"`])\/(images|assets|src\/assets)\//g,
            '$1/Shingar-Jewellers-LLC/$2/'
          );
        },
      },
      // Copies src/assets into dist/ if present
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
