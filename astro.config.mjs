import { defineConfig, passthroughImageService } from 'astro/config';

export default defineConfig({
  site: 'https://betan90.github.io',
  base: '/rounding-errors',
  // Pictures are published as they are filed. The converter has no build for the laptop's processor.
  image: { service: passthroughImageService() },
});
