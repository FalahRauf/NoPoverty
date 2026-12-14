import {
  readFileSync as read,
  writeFileSync as write,
  readdirSync,
} from 'node:fs'
const uri = (file, mime) =>
  'data:' + mime + ';base64,' + read('dist/' + file).toString('base64')
const text = (file) => read('dist/' + file, 'utf8')
let page = text('index.html')
const photos = Object.fromEntries(
  readdirSync('dist/photos')
    .filter((n) => n.endsWith('.webp'))
    .map((n) => [n.slice(0, -5), uri('photos/' + n, 'image/webp')]),
)
const js = page.match(/<script[^>]*src="\/([^" ]+)"[^>]*><\/script>/)[1]
page = page
  .replace(/<script[^>]*src=[^>]*><\/script>/, '')
  .replace(
    /<link [^>]*href="\/(assets\/[^" ]+\.css)"[^>]*>/g,
    (_, file) =>
      '<style>' +
      text(file).replace(
        /url\(["']?\/(assets\/[^)'" ]+\.woff2)["']?\)/g,
        (_, font) => 'url(' + uri(font, 'font/woff2') + ')',
      ) +
      '</style>',
  )
page = page.replace(
  '</body>',
  () =>
    `<script>globalThis.photos=${JSON.stringify(photos)}</script><script type="module">${text(js).replace(/<\/script/gi, '<\\/script')}</script></body>`,
)
write('dist/No-Poverty.html', page)
