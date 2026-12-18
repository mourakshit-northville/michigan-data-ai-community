import { cp, mkdir, readFile, readdir, rm, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Only the contents of dist are public. Photo source files stay outside this output.
const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'dist');
const inventory = JSON.parse(await readFile(path.join(root, 'private-gallery-inventory.json'), 'utf8'));
const allowedAssets = new Set(inventory.publicAssetAllowlist);
const excludedScripts = new Set(['site-gallery.js', 'community-interactions.js']);
const publicFiles = [];
for (const item of await readdir(root, { withFileTypes: true })) {
  if (item.isFile() && (/\.(html|css|js)$/.test(item.name) || ['robots.txt', 'sitemap.xml'].includes(item.name))) {
    if (!excludedScripts.has(item.name)) publicFiles.push(item.name);
  }
}
for (const folder of ['events', 'michigan-data-ai']) {
  for (const item of await readdir(path.join(root, folder), { withFileTypes: true })) {
    if (item.isFile() && /\.(html|css)$/.test(item.name)) publicFiles.push(`${folder}/${item.name}`);
  }
}
publicFiles.push(...allowedAssets);
for (const name of publicFiles) {
  if (name.includes('..') || path.isAbsolute(name)) throw new Error(`Invalid public path: ${name}`);
  const info = await lstat(path.join(root, name));
  if (!info.isFile()) throw new Error(`Not a regular public file: ${name}`);
  if (/\.(html|css|js|xml|txt)$/.test(name)) {
    const body = await readFile(path.join(root, name), 'utf8');
    for (const photo of inventory.protectedPhotos) {
      if (body.includes(photo.path)) throw new Error(`Private photo referenced by public file: ${name}`);
    }
    if (/api\.github\.com|raw\.githubusercontent\.com/.test(body)) {
      throw new Error(`Public GitHub media fallback requires review: ${name}`);
    }
  }
}
// Never use a broad recursive source copy: new photos must remain private by default.
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
for (const name of publicFiles) {
  const target = path.join(out, name);
  await mkdir(path.dirname(target), { recursive: true });
  await cp(path.join(root, name), target, { dereference: false });
}
console.log(`Built ${publicFiles.length} public files; excluded ${inventory.protectedPhotos.length} gallery photos.`);
