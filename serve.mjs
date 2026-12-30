import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./site/', import.meta.url));
const port = Number(process.env.EBC_PREVIEW_PORT || 4186);
const { routes, aliases } = JSON.parse(await fs.readFile(path.join(root, 'preview/routes.json'), 'utf8'));
const types = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8',
  '.json':'application/json; charset=utf-8', '.svg':'image/svg+xml',
  '.png':'image/png', '.webp':'image/webp', '.avif':'image/avif', '.jpg':'image/jpeg',
  '.jpeg':'image/jpeg', '.gif':'image/gif', '.ico':'image/x-icon', '.woff':'font/woff',
  '.woff2':'font/woff2', '.ttf':'font/ttf', '.otf':'font/otf',
};
const dynamic = new Map([
  ['/api/visitor-country', { code: 1, data: { restricted: false } }],
  ['/portal/api_chatwoot/config', { code: 1, data: { enabled: false, enable: false } }],
]);
const csp = "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; media-src 'self' data:; frame-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'";
const server = http.createServer(async (request, response) => {
  response.setHeader('Content-Security-Policy', csp);
  response.setHeader('X-Content-Type-Options', 'nosniff');
  const send = (status, content, contentType = 'text/plain; charset=utf-8') => {
    response.writeHead(status, { 'Content-Type': contentType });
    response.end(request.method === 'HEAD' ? undefined : content);
  };
  try {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.setHeader('Allow', 'GET, HEAD');
      return send(405, 'This local preview does not submit data.');
    }
    const url = new URL(request.url, 'http://127.0.0.1');
    const pathname = decodeURIComponent(url.pathname);
    const key = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
    if (Object.hasOwn(aliases, key)) {
      response.writeHead(302, { Location: aliases[key] + url.search });
      return response.end();
    }
    if (dynamic.has(key)) return send(200, JSON.stringify(dynamic.get(key)), types['.json']);
    const relative = key === '/portal/api/getSymbolAll'
      ? 'preview/symbols.json'
      : Object.hasOwn(routes, key) ? routes[key] : '.' + pathname;
    const file = path.resolve(root, relative);
    if (!file.startsWith(path.resolve(root) + path.sep)) return send(404, 'Not found');
    const body = await fs.readFile(file);
    return send(200, body, types[path.extname(file).toLowerCase()] || 'application/octet-stream');
  } catch (error) {
    if (error.code !== 'ENOENT' && error.code !== 'EISDIR' && !(error instanceof URIError)) {
      console.error(error.message);
      return send(500, 'Could not serve this file');
    }
    return send(404, 'Not found');
  }
});
server.listen(port, '127.0.0.1', () => console.log('EBC local preview http://127.0.0.1:' + port + '/'));


