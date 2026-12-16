import { createServer } from 'node:http'
import { readFile, realpath, stat } from 'node:fs/promises'
import { extname, isAbsolute, relative, resolve, sep } from 'node:path'
import { dist } from './build.mjs'

const port = Number(process.env.PORT || 4173)
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid PORT.')
const root = await realpath(dist)
const mount = new URL(process.env.SITE_URL || 'http://localhost/').pathname.replace(/\/$/, '')
const contentTypes = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
}

async function send(response, file, status, head) {
  response.writeHead(status, {
    'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream',
    'X-Content-Type-Options': 'nosniff',
  })
  response.end(head ? undefined : await readFile(file))
}

async function serve(request, response) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }
  const url = new URL(request.url, 'http://localhost')
  const head = request.method === 'HEAD'
  if (url.origin !== 'http://localhost' || !request.url.startsWith('/') || request.url.startsWith('//')) {
    response.writeHead(400).end()
    return
  }
  const decoded = decodeURIComponent(url.pathname)
  if (!/^\/[a-z0-9./_-]*$/i.test(decoded) || decoded.split('/').some(part => part.startsWith('.'))) {
    response.writeHead(404).end()
    return
  }
  if (mount && decoded !== mount && !decoded.startsWith(mount + '/')) {
    await send(response, resolve(root, '404.html'), 404, head)
    return
  }
  const candidate = resolve(root, '.' + (decoded.slice(mount.length) || '/'))
  async function inside(target) {
    const file = await realpath(target)
    const rel = relative(root, file)
    if (isAbsolute(rel) || rel === '..' || rel.startsWith('..' + sep)) throw new Error('Outside preview directory.')
    return file
  }
  let file
  try {
    file = await inside(candidate)
    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        response.writeHead(308, { Location: url.pathname + '/' + url.search }).end()
        return
      }
      file = await inside(resolve(file, 'index.html'))
    }
    if (!(await stat(file)).isFile()) throw new Error('Not a file.')
  } catch {
    await send(response, resolve(root, '404.html'), 404, head)
    return
  }
  await send(response, file, 200, head)
}

createServer((request, response) => {
  serve(request, response).catch(() => {
    if (!response.headersSent) response.writeHead(400)
    response.end()
  })
}).listen(port, '127.0.0.1', () => console.log('Preview at http://127.0.0.1:' + port + mount + '/'))
