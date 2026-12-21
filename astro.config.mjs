import { defineConfig } from 'astro/config';

const enGitHub = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: enGitHub ? 'https://rubendlpz.github.io' : undefined,
  base: enGitHub ? '/portfolio' : '/',
});
