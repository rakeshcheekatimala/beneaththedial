// Package the static build for local review without a web server.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
const read = (path) => readFileSync('dist' + path, 'utf8')
const url = (file, type) => 'data:' + type + ';base64,' + readFileSync('dist' + file).toString('base64')
const licenses = readdirSync('dist/fonts')
  .filter((name) => name.endsWith('-LICENSE.txt'))
  .map((name) => read('/fonts/' + name))
  .join('\n')
const html = read('/index.html')
  .replace(/<link rel="preload" as="image" [^>]+>/, '')
  .replace(/<link rel="stylesheet" href="([^"]+)">/, (_, path) => '<style>' + read(path) + '</style>')
  .replace(
    /<script type="module" src="([^"]+)"><\/script>/,
    (_, path) => '<script type="module">' + read(path) + '</script>',
  )
  .replaceAll('/mark.svg', url('/mark.svg', 'image/svg+xml'))
  .replace(/\/_astro\/[\w.-]+\.woff2/g, (file) => url(file, 'font/woff2'))
  .replace(/\/images\/[\w-]+\.webp/g, (file) => url(file, 'image/webp'))
writeFileSync('BeneathTheDial.html', html + '\n<!-- ' + licenses + ' -->')
