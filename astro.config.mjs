// @ts-check
import { defineConfig } from 'astro/config';

// User site (werewolf-65.github.io) → served from the domain root, so no `base`.
// If this ever moves to a project repo, set `base: '/<repo>'` and keep using
// `import.meta.env.BASE_URL` (via `url()` in src/lib/url.ts) for internal links.
export default defineConfig({
  site: 'https://werewolf-65.github.io',
  trailingSlash: 'ignore',
  image: {
    // Photography-friendly defaults; per-image widths are set in components.
    responsiveStyles: true,
  },
});
