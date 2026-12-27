import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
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
          // Duplicate static product & legal pages as extensionless .html files so GitHub Pages
          // returns HTTP 200 OK directly without issuing a 301 redirect.
          for (const route of ['nexaura-one', 'privacy-policy', 'terms', 'refund-policy', 'contact', 'copyright']) {
            const nestedHtml = path.join(distDir, route, 'index.html');
            const flatHtml = path.join(distDir, `${route}.html`);
            if (fs.existsSync(nestedHtml)) {
              fs.copyFileSync(nestedHtml, flatHtml);
            }
          }
        },
      },
      {
        name: 'serve-static-legal-pages-dev',
        apply: 'serve',
        configureServer(server) {
          const staticRoutes = [
            'nexaura-one',
            'privacy-policy',
            'terms',
            'refund-policy',
            'contact',
            'copyright',
          ];
          const legalRoutes = new Set(
            staticRoutes.flatMap((slug) => [`/${slug}`, `/${slug}/`])
          );
          server.middlewares.use((req, res, next) => {
            const reqPath = (req.url || '').split('?')[0];
            if (legalRoutes.has(reqPath)) {
              const slug = reqPath.replace(/^\/|\/$/g, '');
              const htmlPath = path.resolve(__dirname, 'public', slug, 'index.html');
              if (fs.existsSync(htmlPath)) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.end(fs.readFileSync(htmlPath, 'utf-8'));
                return;
              }
            }
            next();
          });
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
