import { createServer } from 'node:http';
import { readFile, realpath, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { renderSiteHtml } from './site-contact.mjs';

const project = fileURLToPath(new URL('../', import.meta.url));
const root = await realpath(path.resolve(project, process.argv[2] || '.'));
const port = Number(process.env.PORT || 4173);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    res.end();
    return;
  }
  try {
    const url = new URL(req.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    const relative = pathname.endsWith('/') ? `${pathname}index.html` : pathname;
    const requested = path.resolve(root, `.${relative}`);
    const allowed = new Set(['index.html', 'entwicklung.html', 'ki-workshops.html', 'praxislabor.html', 'impressum.html', 'datenschutz.html', 'styles.css', 'config.js', 'app.js']);
    const localPath = path.relative(root, requested);
    if (!allowed.has(localPath) && !localPath.startsWith(`assets${path.sep}`) && !localPath.startsWith(`workshops${path.sep}`)) throw new Error('Not found');
    const file = await realpath(requested);
    if (!file.startsWith(`${root}${path.sep}`) || !(await stat(file)).isFile()) throw new Error('Not found');
    let data = await readFile(file);
    if (path.extname(file) === '.html') data = Buffer.from(await renderSiteHtml(data.toString('utf8')));
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Content-Length': data.length, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Nicht gefunden');
  }
});
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
server.listen(port, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:${port}`));
