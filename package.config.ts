import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  dist: 'dist',
  tsconfig: 'tsconfig.dist.json',
  // Leaves `sideEffects: false` in package.json as written, instead of listing `dist/index.js`
  // for its `@sanity/ui/styles.css` import.
  sideEffects: false,

  // Remove this block to enable stricter TSDoc / API Extractor checks
  tsdoc: {
    rules: {
      'ae-incompatible-release-tags': 'off',
      'ae-internal-missing-underscore': 'off',
      'ae-missing-release-tag': 'off',
    },
  },
})
