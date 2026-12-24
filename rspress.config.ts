import { defineConfig } from '@rspress/core';

export default defineConfig({
  base: '/',
  description: 'The missing NPM wrapper for Gitleaks',
  root: 'docs',
  siteOrigin: 'https://gitleaks.b12k.com',
  themeConfig: { socialLinks: [{ content: 'https://github.com/b12k/gitleaks', icon: 'github', mode: 'link' }] },
  title: 'Gitleaks npm wrapper',
});
