import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { content } from './src/content/content';
const hosting = loadEnv('production', '.', 'VERCEL_');
const { title, description, image, imageAlt, openGraphType, twitterCard } =
  content.meta;
const domain = hosting.VERCEL_PROJECT_PRODUCTION_URL ?? hosting.VERCEL_URL;
const preview = domain ? new URL(image, 'https://' + domain).href : image;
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
            {
              tag: 'meta',
              attrs: { name: 'description', content: description },
            },
            {
              tag: 'meta',
              attrs: { property: 'og:description', content: description },
            },
            {
              tag: 'meta',
              attrs: { property: 'og:image:alt', content: imageAlt },
            },
            { tag: 'meta', attrs: { name: 'twitter:title', content: title } },
            {
              tag: 'meta',
              attrs: { name: 'twitter:description', content: description },
            },
            {
              tag: 'meta',
              attrs: { name: 'twitter:image:alt', content: imageAlt },
            },
            { tag: 'meta', attrs: { property: 'og:title', content: title } },
            {
              tag: 'meta',
              attrs: { property: 'og:type', content: openGraphType },
            },
            { tag: 'meta', attrs: { property: 'og:image', content: preview } },
            {
              tag: 'meta',
              attrs: { name: 'twitter:card', content: twitterCard },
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
          ].map((tag) => ({ ...tag, injectTo: 'head' as const })),
        };
      },
    },
  ],
});
