// Astro's own pass-through image service, except that a picture keeps its format.
// Astro 4 passes the bytes through untouched and still names a PNG .webp.
import passthrough from 'astro/assets/services/noop';

export default {
  ...passthrough,
  validateOptions(options, imageConfig) {
    return passthrough.validateOptions({ ...options, format: options.format ?? options.src?.format }, imageConfig);
  },
};
