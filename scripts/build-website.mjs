import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { buildWebsiteClient } from '../website/build.mjs';
import { createZip } from './zip.mjs';
import { validateData } from './validate-data.mjs';
await validateData();

// The website is a view of canonical data. Never keep a second data snapshot
// under website/ or fetch the previous site's ZIP during a build.
const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'website-dist');
const sourceFiles = ['index.html', 'app.js', 'style.css', 'favicon.svg', 'trends-config.json'];
const dataFiles = ['dataset.json', 'evidence.json', 'collections.json', 'schema.json', 'metadata.json', 'open-source.json', 'open-source-schema.json', 'commercial.json', 'commercial-schema.json', 'providers.json', 'providers-schema.json', 'provider-evidence.json'];
const licenses = path.join(root, 'licenses');

const data = {};
for (const filename of dataFiles) {
  data[filename] = JSON.parse(await readFile(path.join(root, 'data', filename), 'utf8'));
}
if (!Array.isArray(data['dataset.json'])) {
  throw new Error('data/dataset.json must contain an array of application records');
}

const indexSource = await readFile(path.join(root, 'website', 'index.html'), 'utf8');

const brandSvg = await readFile(path.join(root, 'website', 'favicon.svg'));
const brandText = brandSvg.toString();
if (/<(?:script|foreignObject|iframe|image|use|style)\b|\bon[a-z]+\s*=|\b(?:href|src)\s*=|<!DOCTYPE|<!ENTITY/i.test(brandText) || [...brandText.matchAll(/url\(([^)]+)\)/g)].some(([, value]) => !value.trim().startsWith('#'))) throw new Error('Brand SVG must be passive and self-contained');
const brandHash = createHash('sha256').update(brandSvg).digest('hex').slice(0, 12);
const metadata = data['metadata.json'];
if (!/^\d+(?:\.\d+)*$/.test(metadata.dataVersion) || !/^\d{4}-\d{2}-\d{2}$/.test(metadata.snapshotDate)) {
  throw new Error('Invalid metadata version or snapshot date');
}
const index = indexSource
  .replaceAll('__BRAND_HASH__', brandHash)
  .replaceAll('__DATA_VERSION__', metadata.dataVersion)
  .replaceAll('__SNAPSHOT_DATE__', metadata.snapshotDate.replaceAll('-', '.'));

// Check all prerequisites before deleting the previous build.
await Promise.all(sourceFiles.map((filename) => stat(path.join(root, 'website', filename))));
const notices = await readFile(path.join(root, 'THIRD_PARTY_NOTICES.md'), 'utf8');
const licenseFiles = (await readdir(licenses)).filter((filename) => filename.endsWith('.txt')).sort();
if (licenseFiles.length === 0) throw new Error('Original third-party license texts are missing');
const iconFiles = (await readdir(path.join(root, 'assets', 'icons')))
  .filter((filename) => /\.(svg|png)$/.test(filename))
  .sort();
const availableIcons = new Set(iconFiles.map((filename) => `icons/${filename}`));
for (const app of data['dataset.json']) {
  if (app.icon && !availableIcons.has(app.icon)) {
    throw new Error(`Missing Logo for ${app.id}: ${app.icon}`);
  }
}
for (const provider of data['providers.json']) {
  if (provider.icon && !availableIcons.has(provider.icon)) {
    throw new Error(`Missing provider Logo for ${provider.id}: ${provider.icon}`);
  }
}

await rm(output, { recursive: true, force: true });
await mkdir(path.join(output, 'icons'), { recursive: true });
await mkdir(path.join(output, 'licenses'), { recursive: true });
await Promise.all([
  writeFile(path.join(output, 'index.html'), index),
  ...sourceFiles.filter((filename) => filename !== 'index.html' && filename !== 'app.js').map((filename) => cp(path.join(root, 'website', filename), path.join(output, filename))),
  ...dataFiles.map((filename) => cp(path.join(root, 'data', filename), path.join(output, filename))),
  ...iconFiles.map((filename) => cp(path.join(root, 'assets', 'icons', filename), path.join(output, 'icons', filename))),
  ...licenseFiles.map((filename) => cp(path.join(licenses, filename), path.join(output, 'licenses', filename))),
  writeFile(path.join(output, 'THIRD_PARTY_NOTICES.md'), notices.replaceAll('](./data/evidence.json)', '](./evidence.json)')),
]);

await buildWebsiteClient(path.join(output, 'app.js'));
const uiNotice = await readFile(path.join(root, 'website', 'website-notices.txt'), 'utf8');
await writeFile(path.join(output, 'website-notices.txt'), uiNotice);

// Preserve the original complete dataset download, now generated from canonical files.
const csvKeys = Object.keys(data['schema.json'].items.properties);
const quote = value => '"' + (Array.isArray(value) ? value.join(' | ') : String(value)).replaceAll('"', '""') + '"';
const csv = '\uFEFF' + [csvKeys.map(quote).join(','), ...data['dataset.json'].map(app => csvKeys.map(key => quote(app[key])).join(','))].join('\r\n') + '\r\n';
await writeFile(path.join(output, 'dataset.csv'), csv);
const sourceKeys = ['id','repository_url','source_model','license','license_url','classification','maintenance_status','checked_at','last_push_at','github_archived','notes'];
const sourceRows = Object.entries(data['open-source.json']).map(([id, info]) => ({ ...info, id, maintenance_status: info.maintenance.status, checked_at: info.maintenance.checked_at, last_push_at: info.maintenance.last_push_at ?? '', github_archived: info.maintenance.github_archived ?? '' }));
await writeFile(path.join(output, 'open-source.csv'), '\uFEFF' + [sourceKeys.map(quote).join(','), ...sourceRows.map(row => sourceKeys.map(key => quote(row[key])).join(','))].join('\r\n') + '\r\n');
const providerKeys = ['id','name','operator','type','trust_level','website','sites','status','region','api_compat','backend','last_checked'];
const providerRows = data['providers.json'].map(provider => ({ ...provider, sites: provider.sites.map(site => site.website).join(' | '), api_compat: provider.api_compat.join(' | '), backend: [provider.backend.software, provider.backend.version].filter(Boolean).join(' ') }));
await writeFile(path.join(output, 'providers.csv'), '\uFEFF' + [providerKeys.map(quote).join(','), ...providerRows.map(row => providerKeys.map(key => quote(row[key])).join(','))].join('\r\n') + '\r\n');
const zipNames = [...dataFiles, 'dataset.csv', 'open-source.csv', 'providers.csv', 'THIRD_PARTY_NOTICES.md', ...iconFiles.map(name => `icons/${name}`), ...licenseFiles.map(name => `licenses/${name}`)];
const zipEntries = await Promise.all(zipNames.map(async name => ({ name, bytes: await readFile(path.join(output, name)) })));
const zipName = `agent-atlas-v${metadata.dataVersion}.zip`;
await writeFile(path.join(output, zipName), createZip(zipEntries, metadata.snapshotDate));
console.log(`Built website-dist: ${data['dataset.json'].length} records, ${data['providers.json'].length} providers / ${data['providers.json'].reduce((n, p) => n + p.sites.length, 0)} sites, ${iconFiles.length} Logo assets, ${licenseFiles.length} license texts, ${zipName}`);
