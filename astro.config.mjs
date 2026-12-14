import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const legalDirectory = new URL('./src/content/legal/', import.meta.url);
const draftLegalPaths = readdirSync(legalDirectory)
  .filter((name) => name.endsWith('.md'))
  .filter((name) => {
    const source = readFileSync(new URL(name, legalDirectory), 'utf8');
    const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
    if (!frontmatter) throw new Error(`Missing frontmatter in legal document: ${name}`);
    return parse(frontmatter).status === 'draft';
  })
  .map((name) => `/${name.slice(0, -3)}`);

const excludedFromSitemap = ['/404', '/404.html', '/kontakt/dziekujemy', '/vouchery/dziekujemy', ...draftLegalPaths];

export default defineConfig({
  site: 'https://stajniazlotapodkowa.pl',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
  integrations: [
    sitemap({
      filter: (page) => !excludedFromSitemap.includes(new URL(page).pathname.replace(/\/$/, '')),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // The CSP in public/.htaccess forbids inline scripts, so Vite must always emit them as files.
    build: { assetsInlineLimit: 0 },
  },
});
