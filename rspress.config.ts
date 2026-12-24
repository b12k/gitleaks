import { defineConfig } from '@rspress/core';

export default defineConfig({
  base: '/gitleaks/',
  description: 'The missing NPM wrapper for Gitleaks',
  root: 'docs',
  siteOrigin: 'https://b12k.github.io',
  themeConfig: { socialLinks: [{ content: 'https://github.com/b12k/gitleaks', icon: 'github', mode: 'link' }] },
  title: 'Gitleaks npm wrapper',
});
