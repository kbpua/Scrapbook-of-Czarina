import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { content } from './src/content/content';
const hosting = loadEnv('production', '.', 'VERCEL_');
const title = 'A little something for ' + content.herName;
const domain = hosting.VERCEL_PROJECT_PRODUCTION_URL ?? hosting.VERCEL_URL;
const preview = (domain ? 'https://' + domain : '') + '/preview.jpg';
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'scrapbook-preview',
      transformIndexHtml(html) {
        return {
          html: html.replace(
            '<title>Birthday scrapbook</title>',
            '<title>' +
              title.replaceAll('&', '&amp;').replaceAll('<', '&lt;') +
              '</title>',
          ),
          tags: [
            { tag: 'meta', attrs: { property: 'og:title', content: title } },
            { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
            { tag: 'meta', attrs: { property: 'og:image', content: preview } },
            {
              tag: 'meta',
              attrs: { name: 'twitter:card', content: 'summary_large_image' },
            },
            { tag: 'meta', attrs: { name: 'twitter:image', content: preview } },
            {
              tag: 'meta',
              attrs: {
                name: 'theme-color',
                content: {
                  ocean: '#def1f2',
                  autumn: '#f2dfc1',
                  blush: '#f4dfe2',
                  sage: '#e1eada',
                }[content.theme],
              },
            },
          ],
        };
      },
    },
  ],
});
