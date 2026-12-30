import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gradmy.academy',
  output: 'static',
  trailingSlash: 'never',
  build: {
    inlineStylesheets: 'auto',
  },
});
