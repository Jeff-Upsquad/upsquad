#!/usr/bin/env node
/**
 * Google Fonts sometimes answers `css2` requests with extensionless
 * `/l/font?kit=...` URLs instead of `/s/.../*.woff2`. Next 14's font loader
 * assumes every URL ends in a font extension and crashes the build with:
 *
 *   TypeError: Cannot read properties of null (reading '1')
 *     at .../@next/font/dist/google/loader.js:112
 *
 * The upstream fix only lands in Next 16.4.3, so until this app upgrades we
 * patch the installed loader at the start of every build (`prebuild`).
 * The request always asks for woff2, so an extensionless file is woff2.
 *
 * Upstream issue: https://github.com/vercel/next.js/issues/99114
 */
const fs = require('node:fs')
const path = require('node:path')

const loaderPath = path.join(
  __dirname,
  '..',
  'node_modules',
  'next',
  'dist',
  'compiled',
  '@next',
  'font',
  'dist',
  'google',
  'loader.js',
)

if (!fs.existsSync(loaderPath)) {
  console.warn('[patch-next-font] Next font loader not found; skipping patch.')
  process.exit(0)
}

const source = fs.readFileSync(loaderPath, 'utf8')
const original = 'const ext = /\\.(woff|woff2|eot|ttf|otf)$/.exec(googleFontFileUrl)[1];'
const patched = `const extMatch = /\\.(woff|woff2|eot|ttf|otf)(?:\\?\\S*)?$/i.exec(googleFontFileUrl);
            // Google Fonts can return extensionless URLs; they are woff2.
            const ext = extMatch ? extMatch[1] : 'woff2';`

if (source.includes('extMatch')) {
  console.log('[patch-next-font] already patched')
  process.exit(0)
}

if (!source.includes(original)) {
  console.error(
    '[patch-next-font] Could not find the expected Next font loader line. ' +
      'Check whether Next was upgraded (16.4.3+ includes the upstream fix) and remove this patch.',
  )
  process.exit(1)
}

fs.writeFileSync(loaderPath, source.replace(original, patched))
console.log('[patch-next-font] patched Next Google Fonts loader')
