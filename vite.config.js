import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { notesPlugin } from './scripts/markdown.mjs';
import { existsSync, readFileSync } from 'node:fs';

function aliases(server) {
  server.middlewares.use((req, res, next) => {
    const path = req.url.split('?')[0].replace(/\/$/, '');
    if (path === '/blogs') {
      res.writeHead(308, { Location: '/writing' }).end();
      return;
    }
    if (path === '/cv') req.url = '/assets/Animesh_CV.pdf';
    next();
  });
}
export default defineConfig({
  plugins: [
    react(),
    notesPlugin(),
    {
      name: 'dev-html',
      apply: 'serve',
      async transformIndexHtml(html, ctx) {
        if (!ctx.server) return html;
        const { render } = await ctx.server.ssrLoadModule('/src/server.jsx');
        return render(html, ctx.originalUrl.split('?')[0].replace(/\/$/, '') || '/');
      },
    },
    {
      name: 'static-pages',
      configureServer: aliases,
      configurePreviewServer(server) {
        aliases(server);
        server.middlewares.use((req, res, next) => {
          const path = req.url.split('?')[0].replace(/\/$/, '');
          if (/^\/[a-z0-9/-]+$/.test(path)) {
            if (existsSync('dist' + path + '.html')) req.url = path + '.html';
            else {
              res
                .writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
                .end(readFileSync('dist/404.html'));
              return;
            }
          }
          next();
        });
      },
    },
  ],
});
