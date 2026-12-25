import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
  redirects: { '/': '/pt/' },
  devToolbar: { enabled: false },
});
