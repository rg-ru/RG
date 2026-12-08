import { mkdir, copyFile, cp, readFile, writeFile } from 'node:fs/promises';
import { renderSiteHtml } from './site-contact.mjs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
await mkdir(output, { recursive: true });
for (const file of ['index.html', 'entwicklung.html', 'ki-workshops.html', 'praxislabor.html', 'impressum.html', 'datenschutz.html', 'styles.css', 'config.js', 'app.js']) {
  if (file.endsWith('.html')) {
    await writeFile(path.join(output, file), await renderSiteHtml(await readFile(path.join(root, file), 'utf8')));
  } else {
    await copyFile(path.join(root, file), path.join(output, file));
  }
}
await cp(path.join(root, 'workshops'), path.join(output, 'workshops'), { recursive: true });
await cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
console.log('Build fertig: dist/ enthält die Website und alle Assets.');
