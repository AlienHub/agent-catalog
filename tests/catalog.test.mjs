import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import * as catalog from '../dist/esm/index.js';
import * as icons from '../dist/esm/icons.js';
const require = createRequire(import.meta.url);
const raw = JSON.parse(await readFile(new URL('../data/dataset.json', import.meta.url)));

test('canonical snapshot preserved, including all record fields and IDs', () => {
  assert.deepEqual(catalog.apps, raw);
  assert.equal(catalog.catalogMeta.recordCount, raw.length);
  assert.equal(catalog.catalogMeta.productCount, new Set(raw.map(app => app.product_id)).size);
  assert.equal(catalog.catalogMeta.dataVersion, '0.76');
  for (const id of ['qwenwork-desktop-cn', 'qwenwork-web-cn', 'doubao-desktop', 'dropstone-cli', 'muse-code', 'hermes-agent-desktop', 'xxl-ai-web', 'manus-desktop', 'xiryn-web', 'kai-web', 'kai-desktop', 'sugabots-web', 'agency-orchestrator-cli', 'orca-desktop', 'pilotdeck-web', 'openbitfun-desktop', 'craft-agents-desktop', 'openharness-cli', 'talorys-web', 'openmuse-web', 'reason-agent-web', 'viktor-web', 'octop-web', 'lobsterai-desktop', 'starkomand-desktop', 'fade-cli', 'readywhen-web', 'rea-cli', 'openfilm-cli', 'openfilm-web', 'openfilm-desktop', 'craig-cli', 'halis-code-cli', 'halis-code-desktop', 'emdash-desktop', 'claude-duet-web', 'pandacode-desktop', 'maka-desktop', 'maka-cli', 'band-desktop', 'aulos-cli', 'aulos-desktop', 'monkeyai-web', 'monkeyai-desktop', 'fx-cli', 'bits-web', 'cutbay-web', 'heal-web', 'offrun-desktop', 'dumate-web', 'dumate-desktop', 'whiteboard-desktop', 'breken-web', 'thinkrail-cli', 'thinkrail-desktop', 'cindy-desktop', 'junior-desktop', 'shogunai-desktop', 'vibeide-desktop', 'manyagents-desktop', 'aibridge-desktop', 'paradev-desktop', 'paradev-cli', 'tabsh-cli', 'tabsh-web', 'hob-desktop', 'botnow-web', 'openduet-web', 'meta-muse-web', 'meta-muse-desktop', 'strawberry-desktop', 'openbot-desktop', 't3-code-desktop', 't3-code-web', 'cusp-desktop', 'cusp-cli', 'switch-desktop', 'herdr-desktop', 'herdr-cli', 'mao-desktop', 'yardlet-desktop', 'mudroom-desktop', 'mudroom-cli', 'zest-desktop', 'jimmy-desktop', 'empacer-web', 'intrascope-web', 'mo-desktop', 'pluto-door-desktop', 'clawsgo-science-web', 'clawsgo-science-desktop', 'fluent-desktop', 'agentmash-web', 'agentmash-cli', 'termy-desktop', 'aura-autopilot-ide', 'craft-anything-desktop', 'craft-anything-cli', 'craft-anything-web', 'fastbrowse-cli', 'fastbrowse-web', 'vaani-web', 'embage-web', 'coincide-desktop', 'caprock-desktop', 'ai-codeops-web', 'mercury-cli', 'friday-desktop', 'wavefunction-desktop', 'nana-desktop', 'teamily-web', 'teamily-desktop', 'looper-web', 'prism-desktop', 'testifly-web', 'momentic-mo-web', 'digpool-desktop', 'aipy-pro-desktop', 'aipyapp-cli', 'autocua-desktop', 'one-code-cli', 'soiawork-web', 'wanaka-studio-web', 'cxagent-cli', 'apus-reflex-desktop', 'cowboy-web', 'kino-desktop', 'cinnamon-web', 'dessn-web', 'rerun-web', 'everywhere-desktop', 'mooring-desktop', 'getvector-desktop', 'nico-desktop', 'ztc-cli', 'ztc-desktop', 'stitch-ai-web', 'turnstone-desktop', 'wonder-desktop', 'crystl-desktop', 'agent-clan-desktop', 'letronna-desktop', 'letronna-cli', 'alysis-code-desktop', 'alysis-code-cli', 'termexo-desktop', 'cobalt-web', 'cobalt-desktop', 'relay-desktop', 'desk-desktop', 'voyager-desktop', 'byteask-cli', 'wdx-cli', 'nekotrail-desktop', 'orkas-desktop', 'nod-desktop', 'linger-desktop', 'mimzie-desktop', 'ducter-desktop', 'ducter-cli', 'buzz-desktop', 'kwant-desktop', 'kwant-web', 'grok-bot-desktop', 'youart-desktop', 'rakazo-desktop', 'rakazo-web', 'caveman-code-desktop', 'caveman-code-web', 'timon-desktop', 'timon-web', 'copilotkit-openbot-desktop', 'kilo-code-desktop', 'lumo-desktop', 'lumo-web', 'hako-desktop', 'dusk-bot-desktop', 'toone-desktop', 's-space-desktop', 's-space-web', 'fieldwork-code-desktop', 'testsprite-web', 'testsprite-cli', 'gemini-desktop', 'mistral-vibe-desktop', 'tecla-desktop', 'oovi-desktop', 'omi-cli', 'omi-ide', 'openvorld-desktop', 'tamekoshi-desktop', 'chat-with-work-web', 'chat-with-work-desktop', 'omi-work-web', 'mingent-desktop', 'pi-bot-desktop', 'granular-desktop', 'fleetify-desktop', 'pax-cli', 'hub-web', 'myclaw-web', 'stardust-desktop', 'deskfleet-desktop', 'deskfleet-web', 'doodle-desktop', 'doubao-work-desktop', 'doubao-work-web', 'lumo-code-cli', 'lumo-workbench-desktop', 'phasor-desktop', 'freehand-cli', 'freehand-web', 'freehand-desktop', 'soduwork-desktop', 'mira-desktop', 'mira-cli', 'youju-web', 'youju-desktop', 'obvious-desktop', 'obvious-web', 'baizhi-cloud-web', 'sakana-code-cli', 'sakana-code-desktop', 'perplexity-cli', 'pi-roam-web', 'pi-roam-desktop', 'ling-harness-cli', 'openhack-cli', 'openhack-web', 'vibe-trading-cli', 'vibe-trading-web']) assert(catalog.getApp(id));
  assert.equal(catalog.getApp('not-an-app'), undefined);
});
test('ESM and CommonJS core exports agree', () => {
  const cjs = require('../dist/cjs/index.js');
  assert.deepEqual(cjs.apps, catalog.apps);
  assert.deepEqual(cjs.catalogMeta, catalog.catalogMeta);
  assert.deepEqual(cjs.searchApps('openai CLI'), catalog.searchApps('openai CLI'));
});
test('Sentra additions preserve product families, renamed aliases and license boundaries', async () => {
  assert.notEqual(catalog.getApp('qoder-wake-cn-cli').product_id, catalog.getApp('qoder-cn-cli').product_id);
  assert.equal(catalog.getApp('qoder-wake-cn-cli').product_id, 'qoder-wake');
  assert.equal(catalog.getApp('qoder-wake-cn-web').product_id, 'qoder-wake');
  assert.equal(catalog.getApp('trae-cn-vscode').product_id, catalog.getApp('trae-cn').product_id);
  assert.deepEqual(catalog.getApp('trae-cn-vscode').interfaces, ['IDE 插件']);
  assert(catalog.searchApps('Mux').some(app => app.id === 'xum-desktop'));
  assert.notEqual(catalog.getApp('aider-desk-desktop').product_id, catalog.getApp('aider').product_id);
  assert.notEqual(catalog.getApp('reasonix-cli').vendor_id, 'deepseek');
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  assert.equal(source['crush-cli'].source_model, 'source-available');
  assert.equal(source['crush-cli'].license, 'FSL-1.1-MIT');
  assert.equal(source['roo-code-vscode'].maintenance.status, 'archived');
  assert.match(catalog.getEvidence('iflow-cli').notes, /2026-04-17/);
});
test('shared data and result arrays are deeply frozen', () => {
  assert(Object.isFrozen(catalog.apps));
  assert(Object.isFrozen(catalog.apps[0]));
  assert(Object.isFrozen(catalog.apps[0].interfaces));
  assert(Object.isFrozen(catalog.evidence.chatgpt.sources[0]));
  assert(Object.isFrozen(catalog.collections.chinese_agents));
  assert(Object.isFrozen(catalog.schema.items.properties));
  assert(Object.isFrozen(catalog.catalogMeta));
  assert.throws(() => { catalog.apps[0].name = 'mutated'; }, TypeError);
  assert.throws(() => catalog.apps[0].interfaces.push('bad'), TypeError);
  assert.throws(() => catalog.findApps().push(catalog.apps[0]), TypeError);
  assert.throws(() => { catalog.evidence.chatgpt.notes = 'bad'; }, TypeError);
});
test('filters AND across fields, OR within arrays, and handle empty arrays', () => {
  const expected = raw.filter(app => app.vendor_id === 'openai' && app.interfaces.includes('CLI'));
  assert.deepEqual(catalog.findApps({ vendorId: 'openai', interface: 'CLI' }), expected);
  assert.deepEqual(catalog.findApps({ productId: ['codex','chatgpt'] }), raw.filter(app => ['codex','chatgpt'].includes(app.product_id)));
  assert.equal(catalog.findApps({ productId: [] }).length, 0);
  assert.deepEqual(catalog.findApps({ hasSvg: false }), raw.filter(app => !app.icon.endsWith('.svg')));
  const app = raw[0];
  assert(catalog.findApps({ type: app.type, platform: app.platforms[0] }).some(item => item.id === app.id));
});
test('product and vendor helpers use stable IDs', () => {
  for (const app of raw) {
    assert(catalog.getAppsByProduct(app.product_id).every(item => item.product_id === app.product_id));
    assert(catalog.getAppsByVendor(app.vendor_id).every(item => item.vendor_id === app.vendor_id));
  }
  assert.deepEqual(catalog.getAppsByVendor('does-not-exist'), []);
});
test('search supports case, aliases, Unicode normalization, Chinese and combined filters', () => {
  assert.deepEqual(catalog.searchApps('ＣＯＤＥＸ'), catalog.searchApps('codex'));
  assert.deepEqual(catalog.searchApps('  '), catalog.apps);
  assert(catalog.searchApps('OpenAI CLI').length > 0);
  assert(catalog.searchApps('OpenAI CLI').every(app => app.vendor_id === 'openai' && app.interfaces.includes('CLI')));
  assert(catalog.searchApps('千问').length > 0);
  const app = raw.find(item => item.aliases.length);
  assert(catalog.searchApps(app.aliases[0]).some(item => item.id === app.id));
  assert(catalog.searchApps('codex', { interface: 'CLI' }).every(app => app.interfaces.includes('CLI')));
  assert.deepEqual(catalog.searchApps('never-matching-unicorn-128392'), []);
});
test('collections and evidence preserve exact provenance and unknown-key behavior', () => {
  assert.deepEqual(new Set(catalog.getCollection('chinese_agents').map(a=>a.id)), new Set(catalog.collections.chinese_agents));
  assert.deepEqual(catalog.getCollection('not-a-collection'), []);
  assert.deepEqual(catalog.findApps({ collection: '__proto__' }), []);
  assert.equal(catalog.getEvidence('__proto__'), undefined);
  assert.equal(catalog.getEvidence('constructor'), undefined);
  for (const app of raw) assert(catalog.getEvidence(app.id).sources.length);
});
test('all SVG lookups are bundled and portable, with explicit absence', async () => {
  const providers = JSON.parse(await readFile(new URL('../data/providers.json', import.meta.url)));
  const bundled = new Set(icons.iconPaths);
  for (const app of raw) {
    const icon = icons.getAppIcon(app.id);
    if (!app.icon.endsWith('.svg')) { assert.equal(icon, undefined); continue; }
    assert(Object.isFrozen(icon));
    assert.equal(icon.path, app.icon);
    assert.equal(icon.svg, await readFile(new URL(`../assets/${app.icon}`, import.meta.url), 'utf8'));
    assert.equal(decodeURIComponent(icon.dataUri.split(',').slice(1).join(',')), icon.svg);
    assert(icon.dataUri.startsWith('data:image/svg+xml;charset=utf-8,'));
  }
  for (const provider of providers) {
    if (!provider.icon.endsWith('.svg')) continue;
    assert(bundled.has(provider.icon), provider.id);
    assert.equal(icons.getIconSvg(provider.icon), await readFile(new URL(`../assets/${provider.icon}`, import.meta.url), 'utf8'));
  }
  assert.equal(icons.getAppIcon('unknown'), undefined);
  assert.equal(icons.getIconSvg('__proto__'), undefined);
  assert.equal(icons.getIconSvg('icons/missing.svg'), undefined);
  assert(Object.isFrozen(icons.iconPaths));
  assert.equal(catalog.catalogMeta.svgFileCount, new Set(raw.filter(app => app.icon.endsWith('.svg')).map(app => app.icon)).size);
  assert.equal(icons.iconPaths.length, new Set([...raw, ...providers].filter(record => record.icon.endsWith('.svg')).map(record => record.icon)).size);
});

test('each application has one canonical form and split applications keep product identity', async () => {
  const forms = new Set(['GUI', 'CLI', 'IDE 插件', 'Web', '浏览器插件', '小程序']);
  for (const app of catalog.apps) {
    assert.equal(app.interfaces.length, 1, app.id);
    assert(forms.has(app.interfaces[0]), app.id);
  }
  assert.deepEqual(catalog.getApp('chatgpt').interfaces, ['Web']);
  assert.deepEqual(catalog.getApp('chatgpt-gui').interfaces, ['GUI']);
  assert.deepEqual(catalog.getApp('chatgpt-browser-extension').interfaces, ['浏览器插件']);
  assert.equal(catalog.getAppsByProduct('chatgpt').length, 3);
  for (const app of catalog.getAppsByProduct('chatgpt')) assert.equal(app.vendor_id, 'openai');
  assert(!catalog.getApp('chatgpt-gui').platforms.includes('Web'));
  assert.deepEqual(catalog.getApp('dify').interfaces, ['Web']);
  assert.equal(catalog.getApp('dify-gui'), undefined);
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  assert.equal(source['mistral-vibe'], undefined);
  assert.equal(source['mistral-vibe-cli'].source_model, 'open-source');
  assert.equal(source['mistral-vibe-ide-plugin'], undefined);
  assert.equal(catalog.schema.items.properties.interfaces.maxItems, 1);
});

test('extension identities are independent from application IDs and store IDs are searchable', () => {
  const app = catalog.getApp('chatgpt-browser-extension');
  assert.equal(app.name, 'ChatGPT search');
  assert.equal(app.chrome_extension_id, 'ejcfepkfckglbgocfkanmcdngdijcgld');
  assert.equal(app.edge_extension_id, '');
  assert.deepEqual(catalog.searchApps(app.chrome_extension_id), [app]);
  const word = catalog.getApp('wordtune-browser-extension');
  assert.notEqual(word.chrome_extension_id, word.edge_extension_id);
  assert.deepEqual(catalog.searchApps(word.edge_extension_id), [word]);
  assert(catalog.findApps({interface:'浏览器插件'}).every(a => !a.name.includes('（浏览器插件）')));
  assert(catalog.apps.filter(a => a.interfaces[0] !== '浏览器插件').every(a => !a.chrome_extension_id && !a.edge_extension_id));
});

test('catalog excludes mobile applications and keeps desktop HarmonyOS and mini programs', () => {
  for (const id of ['amp-mobile','anythingllm-android','deepseek-gui','meta-ai-gui','replit-mobile','v0-ios','gemini-notebook-gui']) {
    assert.equal(catalog.getApp(id), undefined);
    assert.equal(catalog.getEvidence(id), undefined);
  }
  assert(catalog.apps.every(a => !a.platforms.some(p => ['iOS','iPadOS','Android','Mobile'].includes(p))));
  assert(catalog.getApp('qwenwork-desktop-cn').platforms.includes('HarmonyOS PC'));
  assert.deepEqual(catalog.getApp('workbuddy-cn-mini-program').interfaces, ['小程序']);
});

test('display names omit form suffixes and China editions use CN', () => {
 assert.equal(catalog.getApp('chatgpt').name,'ChatGPT');
 assert.equal(catalog.getApp('chatgpt-gui').name,'ChatGPT');
 assert.deepEqual(catalog.getApp('chatgpt').interfaces,['Web']);
 assert.deepEqual(catalog.getApp('chatgpt-gui').interfaces,['GUI']);
 assert.equal(catalog.getApp('trae-work-cn').name,'TraeWork CN');
 assert(catalog.apps.every(a => !a.name.includes('中国版') && !/（(?:Web|GUI|CLI|IDE|IDE 插件)）$/.test(a.name)));
});

test('edition field is removed from records and schema', () => {
 assert.equal(catalog.catalogMeta.schemaVersion,8);
 assert(catalog.apps.every(a=>!Object.hasOwn(a,'edition')));
 assert(!catalog.schema.items.required.includes('edition'));
 assert(!Object.hasOwn(catalog.schema.items.properties,'edition'));
});

test('application version is per record and is not copied across forms', () => {
  assert(catalog.schema.items.required.includes('version'));
  assert.equal(catalog.schema.items.properties.version.type, 'string');
  for (const app of catalog.apps) {
    assert.equal(typeof app.version, 'string', app.id);
    assert(!/^(latest|stable|current|unknown)$/i.test(app.version), app.id);
  }
  assert.match(catalog.getApp('aider').version, /^v?\d/);
  assert.equal(catalog.getApp('chatgpt').version, '');
  assert(catalog.getApp('opencode').version);
  assert.equal(catalog.getApp('opencode-desktop').version, '');
  assert.notEqual(catalog.getApp('reasonix-cli').version, catalog.getApp('reasonix-desktop').version);
  assert(catalog.searchApps(catalog.getApp('aider').version).some(app => app.id === 'aider'));
});

test('coding logo assets retain verified hashes and provenance across application forms', async () => {
 const { createHash } = await import('node:crypto');
 const review = JSON.parse(await readFile(new URL('../docs/research/coding-logo-assets-2026-10-11.json', import.meta.url)));
 for (const asset of review.assets) {
  const bytes = await readFile(new URL(`../assets/${asset.path}`, import.meta.url));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256, asset.path);
  for (const id of asset.application_ids) {
   assert.equal(catalog.getApp(id).icon, asset.path, id);
   assert(catalog.getEvidence(id).sources.some(source => source.url === asset.url), id);
   const logo = icons.getAppLogo(id);
   assert.equal(logo.format, asset.format);
   if (asset.format === 'SVG') assert.equal(icons.getAppIcon(id).svg, bytes.toString(), id);
   else {
    assert.equal(icons.getAppIcon(id), undefined);
    assert.equal(icons.getIconSvg(asset.path), undefined);
    assert.equal(logo.mimeType, 'image/png');
    assert(Buffer.from(logo.dataUri.split(',')[1], 'base64').equals(bytes));
    assert(!catalog.findApps({hasSvg:true}).some(app => app.id === id));
    assert(catalog.getApp(id).svg_status.includes('PNG 位图'));
   }
  }
 }
});


test('Web AI additions preserve original asset hashes, format and per-application sources', async () => {
  const { createHash } = await import('node:crypto');
  const audit = JSON.parse(await readFile(new URL('../docs/research/web-ai-assets-2026-10-11.json', import.meta.url)));
  for (const id of audit.new_application_ids) {
    assert.deepEqual(catalog.getApp(id).interfaces, ['Web']);
    assert.equal(catalog.getApp(id).chrome_extension_id, '');
  }
  for (const asset of audit.assets) {
    const bytes = await readFile(new URL(`../assets/${asset.path}`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), asset.sha256, asset.path);
    for (const id of asset.application_ids) {
      assert.equal(catalog.getApp(id).icon, asset.path);
      assert(catalog.getEvidence(id).sources.some(source => source.url === asset.url));
      assert.equal(icons.getAppLogo(id).format, asset.format);
    }
  }
  assert.equal(catalog.getApp('scispace').icon, 'icons/scispace.svg');
  assert.equal(catalog.getApp('genspark').icon, 'icons/genspark.png');
});

test('2026-10-13 CLI additions and OpenCode version evidence', () => {
  const dropstone = catalog.getApp('dropstone-cli');
  assert.equal(dropstone.vendor_id, 'blankline');
  assert.equal(dropstone.product_id, 'dropstone');
  assert.deepEqual(dropstone.interfaces, ['CLI']);
  assert.equal(dropstone.icon, 'icons/dropstone.png');
  assert.match(catalog.getEvidence('dropstone-cli').notes, /v1\.0\.59/);
  const muse = catalog.getApp('muse-code');
  assert.equal(muse.vendor_id, 'meta');
  assert.equal(muse.product_id, 'muse-code');
  assert.deepEqual(muse.interfaces, ['CLI']);
  assert.notEqual(muse.product_id, catalog.getApp('meta-ai').product_id);
  assert.match(catalog.getEvidence('muse-code').notes, /1\.4\.6/);
  assert.match(catalog.getEvidence('opencode').notes, /v2\.0\.27/);
  assert(catalog.getEvidence('opencode').sources.some(source => source.url === 'https://opencode.ai/changelog'));
});

test('2026-10-13 daily candidates, Manus Studio and logo gap fill', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const hermes = catalog.getApp('hermes-agent-desktop');
  assert.equal(hermes.product_id, catalog.getApp('hermes-agent-cli').product_id);
  assert.deepEqual(hermes.interfaces, ['GUI']);
  assert.equal(hermes.icon, 'icons/hermes-agent.svg');
  assert.equal(catalog.getApp('xxl-ai-web').product_id, catalog.getApp('xxl-ai-desktop').product_id);
  assert.deepEqual(catalog.getApp('xxl-ai-web').interfaces, ['Web']);
  assert.deepEqual(catalog.getApp('xxl-ai-desktop').interfaces, ['GUI']);
  assert.equal(source['xxl-ai-web'].source_model, 'source-available');
  assert.equal(source['xxl-ai-web'].license, 'GPL-3.0');
  assert.equal(source['guilds-web'].license, 'AGPL-3.0');
  assert.equal(source['warp-terminal'].license, 'AGPL-3.0');
  assert.equal(source['openhands'].license, 'MIT');
  assert.equal(source['tabby'].source_model, 'source-available');
  const manus = catalog.getApp('manus-desktop');
  assert.equal(manus.product_id, catalog.getApp('manus').product_id);
  assert.deepEqual(manus.interfaces, ['GUI']);
  assert.equal(manus.icon, catalog.getApp('manus').icon);
  assert.equal(catalog.getApp('openclaw-cli').icon, 'icons/openclaw.svg');
  assert.equal(catalog.getApp('coze-desktop-cn').icon, 'icons/coze-cn.svg');
  assert.equal(catalog.getApp('astrbot-web').icon, 'icons/astrbot.svg');
  assert.equal(source['gpt4all'].maintenance.status, 'unknown');
  assert.equal(source['roo-code-vscode'].maintenance.status, 'archived');
  assert.match(catalog.getEvidence('openpilot-desktop').notes, /LICENSE/);
  assert.equal(source['openpilot-desktop'], undefined);
});

test('2026-10-14 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const xiryn = catalog.getApp('xiryn-web');
  assert.deepEqual(xiryn.interfaces, ['Web']);
  assert.equal(xiryn.web_domain_status, 'self-hosted');
  assert.equal(xiryn.icon, 'icons/xiryn.svg');
  assert.equal(source['xiryn-web'].license, 'MIT');
  assert.match(catalog.getEvidence('xiryn-web').notes, /v0\.4\.1/);
  const kaiWeb = catalog.getApp('kai-web');
  const kaiDesk = catalog.getApp('kai-desktop');
  assert.equal(kaiWeb.product_id, kaiDesk.product_id);
  assert.equal(kaiWeb.vendor_id, 'morgen');
  assert.deepEqual(kaiWeb.interfaces, ['Web']);
  assert.deepEqual(kaiDesk.interfaces, ['GUI']);
  assert.deepEqual(kaiDesk.platforms, ['macOS']);
  assert.deepEqual(kaiWeb.web_domains, ['web.hirekai.ai']);
  assert.equal(kaiWeb.web_domain_status, 'verified');
  assert.equal(source['kai-web'], undefined);
  assert.equal(source['kai-desktop'], undefined);
  const suga = catalog.getApp('sugabots-web');
  assert.deepEqual(suga.interfaces, ['Web']);
  assert.equal(suga.web_domain_status, 'self-hosted');
  assert.equal(source['sugabots-web'].license, 'MIT');
  assert.match(catalog.getEvidence('sugabots-web').notes, /v0\.2\.0/);
  const aoCli = catalog.getApp('agency-orchestrator-cli');
  const aoWeb = catalog.getApp('agency-orchestrator-web');
  const aoDesk = catalog.getApp('agency-orchestrator-desktop');
  assert.equal(aoCli.product_id, aoWeb.product_id);
  assert.equal(aoDesk.product_id, aoCli.product_id);
  assert.deepEqual(aoCli.interfaces, ['CLI']);
  assert.deepEqual(aoWeb.interfaces, ['Web']);
  assert.deepEqual(aoDesk.interfaces, ['GUI']);
  assert.equal(aoWeb.web_domain_status, 'self-hosted');
  assert.deepEqual(aoDesk.platforms, ['macOS', 'Linux']);
  assert.equal(source['agency-orchestrator-cli'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('agency-orchestrator-cli').notes, /0\.20\.0/);
  assert.match(catalog.getEvidence('agency-orchestrator-desktop').notes, /desktop-v0\.4\.12/);
});

test('2026-10-19 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const orca = catalog.getApp('orca-desktop');
  assert.deepEqual(orca.interfaces, ['GUI']);
  assert.deepEqual(orca.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(orca.icon, 'icons/orca.png');
  assert.equal(source['orca-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('orca-desktop').notes, /v1\.4\.229/);
  assert.equal(catalog.getApp('orca-cli'), undefined);
  const pdWeb = catalog.getApp('pilotdeck-web');
  const pdCli = catalog.getApp('pilotdeck-cli');
  const pdDesk = catalog.getApp('pilotdeck-desktop');
  assert.equal(pdWeb.product_id, pdCli.product_id);
  assert.equal(pdDesk.product_id, pdWeb.product_id);
  assert.deepEqual(pdWeb.interfaces, ['Web']);
  assert.equal(pdWeb.web_domain_status, 'self-hosted');
  assert.deepEqual(pdDesk.interfaces, ['GUI']);
  assert.equal(source['pilotdeck-web'].license, 'AGPL-3.0');
  assert.match(catalog.getEvidence('pilotdeck-desktop').notes, /v2026\.10\.17/);
  const obfDesk = catalog.getApp('openbitfun-desktop');
  const obfCli = catalog.getApp('openbitfun-cli');
  assert.equal(obfDesk.product_id, obfCli.product_id);
  assert.deepEqual(obfCli.platforms, ['Linux']);
  assert.equal(source['openbitfun-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('openbitfun-desktop').notes, /v1\.0\.6/);
  const craft = catalog.getApp('craft-agents-desktop');
  assert.deepEqual(craft.interfaces, ['GUI']);
  assert.equal(craft.icon, 'icons/craft-agents.svg');
  assert.notEqual(craft.vendor_id, 'craft-rpgs');
  assert.equal(source['craft-agents-desktop'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('craft-agents-desktop').notes, /v0\.15\.3/);
  const hnDesk = catalog.getApp('openharness-desktop');
  const hnCli = catalog.getApp('openharness-cli');
  assert.equal(hnDesk.product_id, hnCli.product_id);
  assert.deepEqual(hnDesk.platforms, ['macOS', 'Linux']);
  assert.deepEqual(hnCli.interfaces, ['CLI']);
  assert.equal(source['openharness-cli'].license, 'MIT');
  assert.match(catalog.getEvidence('openharness-desktop').notes, /v1\.2\.90_desktop/);
  assert.match(catalog.getEvidence('openharness-cli').notes, /v0\.4\.19_cli/);
  assert.equal(catalog.getApp('openharness-web'), undefined);
  const talorys = catalog.getApp('talorys-web');
  assert.equal(talorys.web_domain_status, 'self-hosted');
  assert.equal(source['talorys-web'].license, 'MIT');
  assert.match(catalog.getEvidence('talorys-web').notes, /0\.1\.7/);
  const muse = catalog.getApp('openmuse-web');
  assert.deepEqual(muse.interfaces, ['Web']);
  assert.equal(muse.web_domain_status, 'self-hosted');
  assert.equal(source['openmuse-web'].license, 'MIT');
  assert.equal(source['openmuse-web'].source_model, 'open-source');
  const reasonWeb = catalog.getApp('reason-agent-web');
  const reasonDesk = catalog.getApp('reason-agent-desktop');
  assert.equal(reasonWeb.product_id, reasonDesk.product_id);
  assert.deepEqual(reasonWeb.web_domains, ['reasonmachines.com']);
  assert.equal(reasonWeb.web_domain_status, 'verified');
  assert.deepEqual(reasonDesk.platforms, ['macOS']);
  assert.equal(source['reason-agent-web'], undefined);
  assert.match(catalog.getEvidence('reason-agent-web').notes, /1\.1/);
  const viktor = catalog.getApp('viktor-web');
  assert.deepEqual(viktor.web_domains, ['app.viktor.com']);
  assert.equal(viktor.vendor_id, 'zeta-ai');
  assert.equal(source['viktor-web'], undefined);
  assert.equal(catalog.getApp('junie-local-desktop'), undefined);
  assert.equal(catalog.getApp('scout-web'), undefined);
  assert.equal(catalog.getApp('agibot-desktop'), undefined);
});

test('2026-10-20 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const octopWeb = catalog.getApp('octop-web');
  const octopCli = catalog.getApp('octop-cli');
  const octopDesk = catalog.getApp('octop-desktop');
  assert.equal(octopWeb.product_id, octopCli.product_id);
  assert.equal(octopDesk.product_id, octopWeb.product_id);
  assert.notEqual(octopWeb.product_id, catalog.getApp('octo-web').product_id);
  assert.notEqual(octopWeb.vendor_id, catalog.getApp('octo-web').vendor_id);
  assert.deepEqual(octopWeb.interfaces, ['Web']);
  assert.equal(octopWeb.web_domain_status, 'self-hosted');
  assert.deepEqual(octopCli.interfaces, ['CLI']);
  assert.deepEqual(octopDesk.interfaces, ['GUI']);
  assert.deepEqual(octopDesk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(octopWeb.icon, 'icons/octop.svg');
  assert.equal(source['octop-web'].license, 'MIT');
  assert.match(catalog.getEvidence('octop-desktop').notes, /v1\.0\.2/);
  const lobster = catalog.getApp('lobsterai-desktop');
  assert.deepEqual(lobster.interfaces, ['GUI']);
  assert.deepEqual(lobster.platforms, ['macOS', 'Windows']);
  assert.equal(lobster.icon, 'icons/lobsterai.png');
  assert.equal(source['lobsterai-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('lobsterai-desktop').notes, /2026\.10\.16/);
  const stark = catalog.getApp('starkomand-desktop');
  assert.deepEqual(stark.interfaces, ['GUI']);
  assert.deepEqual(stark.platforms, ['macOS']);
  assert.equal(stark.icon, 'icons/starkomand.svg');
  assert.equal(source['starkomand-desktop'], undefined);
  assert.match(catalog.getEvidence('starkomand-desktop').notes, /v1\.0\.7/);
  const fade = catalog.getApp('fade-cli');
  assert.deepEqual(fade.interfaces, ['CLI']);
  assert.equal(fade.icon, '');
  assert.equal(source['fade-cli'].license, 'MIT');
  assert.match(catalog.getEvidence('fade-cli').notes, /0\.5\.0/);
  const ready = catalog.getApp('readywhen-web');
  assert.deepEqual(ready.web_domains, ['app.readywhen.ai']);
  assert.equal(ready.web_domain_status, 'verified');
  assert.equal(ready.vendor_id, 'oliva-health');
  assert.equal(ready.icon, 'icons/readywhen.svg');
  assert.equal(source['readywhen-web'], undefined);
  assert.equal(catalog.getApp('octop-ide'), undefined);
});

test('2026-10-21 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const rea = catalog.getApp('rea-cli');
  assert.equal(rea.vendor_id, 'morluto');
  assert.equal(rea.product_id, 'rea');
  assert.deepEqual(rea.interfaces, ['CLI']);
  assert.equal(rea.icon, 'icons/rea.svg');
  assert.equal(source['rea-cli'].license, 'MIT');
  assert.match(catalog.getEvidence('rea-cli').notes, /v6\.7\.0/);
  const filmCli = catalog.getApp('openfilm-cli');
  const filmWeb = catalog.getApp('openfilm-web');
  const filmDesk = catalog.getApp('openfilm-desktop');
  assert.equal(filmCli.product_id, filmWeb.product_id);
  assert.equal(filmDesk.product_id, filmCli.product_id);
  assert.deepEqual(filmCli.interfaces, ['CLI']);
  assert.deepEqual(filmWeb.interfaces, ['Web']);
  assert.equal(filmWeb.web_domain_status, 'self-hosted');
  assert.deepEqual(filmDesk.interfaces, ['GUI']);
  assert.deepEqual(filmDesk.platforms, ['macOS', 'Windows']);
  assert.equal(filmWeb.icon, 'icons/openfilm.svg');
  assert.equal(source['openfilm-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('openfilm-desktop').notes, /v0\.2\.4/);
  const craig = catalog.getApp('craig-cli');
  assert.equal(craig.vendor_id, 'hallsamuel90');
  assert.deepEqual(craig.interfaces, ['CLI']);
  assert.equal(craig.icon, 'icons/craig.svg');
  assert.equal(source['craig-cli'].license, 'MIT');
  assert.match(catalog.getEvidence('craig-cli').notes, /0\.17\.5/);
  const halisCli = catalog.getApp('halis-code-cli');
  const halisDesk = catalog.getApp('halis-code-desktop');
  assert.equal(halisCli.product_id, halisDesk.product_id);
  assert.deepEqual(halisCli.interfaces, ['CLI']);
  assert.deepEqual(halisDesk.interfaces, ['GUI']);
  assert.deepEqual(halisDesk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(halisCli.icon, 'icons/halis-code.png');
  assert.equal(source['halis-code-cli'].license, 'MIT');
  assert.match(catalog.getEvidence('halis-code-cli').notes, /v1\.0\.0/);
  const emdash = catalog.getApp('emdash-desktop');
  assert.equal(emdash.vendor_id, 'general-action');
  assert.deepEqual(emdash.interfaces, ['GUI']);
  assert.deepEqual(emdash.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(emdash.icon, 'icons/emdash.png');
  assert.equal(source['emdash-desktop'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('emdash-desktop').notes, /v1\.2\.8/);
  assert.equal(catalog.getApp('rea-web'), undefined);
  assert.equal(catalog.getApp('craig-desktop'), undefined);
  assert.equal(catalog.getApp('emdash-cli'), undefined);
  assert.equal(catalog.getApp('openfilm-linux'), undefined);
});

test('2026-10-22 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const duet = catalog.getApp('claude-duet-web');
  assert.equal(duet.vendor_id, 'anthropic');
  assert.notEqual(duet.product_id, catalog.getApp('claude').product_id);
  assert.notEqual(duet.product_id, catalog.getApp('claude-code-web').product_id);
  assert.deepEqual(duet.interfaces, ['Web']);
  assert.deepEqual(duet.web_domains, ['claude.ai']);
  assert.equal(duet.web_domain_status, 'verified');
  assert.equal(duet.icon, catalog.getApp('claude').icon);
  assert.equal(source['claude-duet-web'], undefined);
  assert.equal(catalog.getApp('claude-duet-gui'), undefined);
  const panda = catalog.getApp('pandacode-desktop');
  assert.deepEqual(panda.interfaces, ['GUI']);
  assert.deepEqual(panda.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(panda.icon, 'icons/pandacode.svg');
  assert.equal(source['pandacode-desktop'].license, 'LicenseRef-PandaCode');
  assert.equal(source['pandacode-desktop'].source_model, 'source-available');
  assert.match(catalog.getEvidence('pandacode-desktop').notes, /v0\.3\.16/);
  const makaDesk = catalog.getApp('maka-desktop');
  const makaCli = catalog.getApp('maka-cli');
  assert.equal(makaDesk.product_id, makaCli.product_id);
  assert.deepEqual(makaDesk.interfaces, ['GUI']);
  assert.deepEqual(makaCli.interfaces, ['CLI']);
  assert.equal(makaDesk.icon, '');
  assert.equal(source['maka-desktop'].license, 'Apache-2.0');
  assert.equal(source['maka-cli'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('maka-desktop').notes, /0\.2\.0/);
  assert.match(catalog.getEvidence('maka-cli').notes, /maka-agent@nightly/);
  assert.equal(catalog.getApp('maka-web'), undefined);
  const band = catalog.getApp('band-desktop');
  assert.equal(band.vendor_id, 'thenvoi');
  assert.deepEqual(band.interfaces, ['GUI']);
  assert.deepEqual(band.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(band.icon, 'icons/band.svg');
  assert.equal(source['band-desktop'], undefined);
  assert.equal(catalog.getApp('band-cli'), undefined);
  const aulosCli = catalog.getApp('aulos-cli');
  const aulosDesk = catalog.getApp('aulos-desktop');
  assert.equal(aulosCli.product_id, aulosDesk.product_id);
  assert.deepEqual(aulosCli.interfaces, ['CLI']);
  assert.deepEqual(aulosDesk.interfaces, ['GUI']);
  assert.equal(aulosDesk.icon, 'icons/aulos.png');
  assert.equal(source['aulos-cli'].license, 'MIT');
  assert.match(catalog.getEvidence('aulos-desktop').notes, /v5\.5\.0/);
  assert.equal(catalog.getApp('scout-web'), undefined);
  assert.equal(catalog.getApp('aulos-web'), undefined);
});

test('2026-10-23 百智办公 MonkeyAI is a sibling product, not a MonkeyCode rename', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const web = catalog.getApp('monkeyai-web');
  const desk = catalog.getApp('monkeyai-desktop');
  assert.equal(web.product_id, desk.product_id);
  assert.equal(web.product_id, 'monkeyai');
  assert.notEqual(web.product_id, catalog.getApp('monkeycode-web').product_id);
  assert.equal(web.vendor_id, 'chaitin');
  assert.equal(web.name, '百智办公');
  assert.equal(desk.name, '百智办公');
  assert(web.aliases.includes('MonkeyAI'));
  assert.equal(web.aliases.includes('MonkeyCode'), false);
  assert.deepEqual(web.interfaces, ['Web']);
  assert.deepEqual(web.web_domains, ['demo.monkeycode-ai.com']);
  assert.equal(web.web_domain_status, 'verified');
  assert.deepEqual(desk.interfaces, ['GUI']);
  assert.deepEqual(desk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(web.icon, 'icons/monkeyai.png');
  assert.equal(desk.icon, 'icons/monkeyai.png');
  assert.equal(catalog.getApp('monkeycode-web').name, 'MonkeyCode');
  assert.equal(catalog.getApp('monkeycode-work-desktop').name, 'MonkeyCode Work');
  assert.equal(source['monkeyai-web'].license, 'AGPL-3.0');
  assert.equal(source['monkeyai-desktop'].license, 'AGPL-3.0');
  assert.match(catalog.getEvidence('monkeyai-web').notes, /v26102201/);
  assert.match(catalog.getEvidence('monkeyai-desktop').notes, /26\.1021\.5/);
  assert(catalog.searchApps('百智办公').some(app => app.id === 'monkeyai-web'));
  assert(catalog.searchApps('MonkeyAI').some(app => app.id === 'monkeyai-desktop'));
  assert.equal(catalog.getApp('monkeyai-cli'), undefined);
  assert.equal(catalog.getApp('monkeyai-ide'), undefined);
  const chaitin = catalog.getAppsByVendor('chaitin');
  assert(chaitin.every(app => app.vendor === '长亭科技 Chaitin' && app.vendor_id === 'chaitin'));
  assert(chaitin.some(app => app.id === 'baizhi-cloud-web'));
  assert(chaitin.some(app => app.id === 'monkeycode-web'));
  assert(chaitin.some(app => app.id === 'monkeyai-web'));
});

test('2026-10-23 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const fx = catalog.getApp('fx-cli');
  assert.equal(fx.vendor_id, 'vercel-labs');
  assert.deepEqual(fx.interfaces, ['CLI']);
  assert.deepEqual(fx.platforms, ['macOS', 'Linux']);
  assert.equal(fx.icon, 'icons/fx.svg');
  assert.equal(source['fx-cli'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('fx-cli').notes, /v0\.0\.14/);
  assert.equal(catalog.getApp('fx-web'), undefined);
  const bits = catalog.getApp('bits-web');
  assert.deepEqual(bits.interfaces, ['Web']);
  assert.equal(bits.web_domain_status, 'self-hosted');
  assert.equal(bits.icon, 'icons/bits.svg');
  assert.equal(source['bits-web'], undefined);
  assert.equal(catalog.getApp('bits-desktop'), undefined);
  const cutbay = catalog.getApp('cutbay-web');
  assert.deepEqual(cutbay.web_domains, ['app.cutbay.ai']);
  assert.equal(cutbay.web_domain_status, 'verified');
  assert.equal(cutbay.vendor_id, 'pearlmountain');
  assert.equal(cutbay.icon, '');
  assert.equal(source['cutbay-web'], undefined);
  const heal = catalog.getApp('heal-web');
  assert.equal(heal.vendor_id, 'myia');
  assert.deepEqual(heal.web_domains, ['app.heal.dev']);
  assert.equal(heal.icon, 'icons/heal.svg');
  assert.equal(source['heal-web'], undefined);
  const offrun = catalog.getApp('offrun-desktop');
  assert.deepEqual(offrun.interfaces, ['GUI']);
  assert.deepEqual(offrun.platforms, ['macOS']);
  assert.equal(offrun.icon, 'icons/offrun.svg');
  assert.match(catalog.getEvidence('offrun-desktop').notes, /6\.5\.1/);
  assert.equal(source['offrun-desktop'], undefined);
  const dumateWeb = catalog.getApp('dumate-web');
  const dumateDesk = catalog.getApp('dumate-desktop');
  assert.equal(dumateWeb.product_id, dumateDesk.product_id);
  assert.equal(dumateWeb.vendor_id, 'baidu');
  assert.equal(dumateWeb.name, '百度搭子');
  assert(dumateWeb.aliases.includes('DuMate'));
  assert.deepEqual(dumateWeb.interfaces, ['Web']);
  assert.deepEqual(dumateWeb.web_domains, ['dumate.baidu.com']);
  assert.deepEqual(dumateDesk.interfaces, ['GUI']);
  assert.deepEqual(dumateDesk.platforms, ['macOS', 'Windows']);
  assert.equal(dumateWeb.icon, 'icons/dumate.png');
  const whiteboard = catalog.getApp('whiteboard-desktop');
  assert.deepEqual(whiteboard.interfaces, ['GUI']);
  assert.deepEqual(whiteboard.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(whiteboard.icon, 'icons/whiteboard.svg');
  assert.equal(source['whiteboard-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('whiteboard-desktop').notes, /v0\.3\.4/);
  assert.equal(catalog.getApp('whiteboard-web'), undefined);
  const breken = catalog.getApp('breken-web');
  assert.deepEqual(breken.web_domains, ['breken.ai']);
  assert.equal(breken.icon, 'icons/breken.png');
  assert.equal(source['breken-web'], undefined);
  assert.equal(catalog.getApp('scout-web'), undefined);
  assert.equal(catalog.getApp('agibot-desktop'), undefined);
});

test('2026-10-26 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const trCli = catalog.getApp('thinkrail-cli');
  const trDesk = catalog.getApp('thinkrail-desktop');
  assert.equal(trCli.product_id, trDesk.product_id);
  assert.equal(trCli.product_id, 'thinkrail');
  assert.equal(trCli.vendor_id, 'jetbrains');
  assert.notEqual(trCli.product_id, catalog.getApp('junie-cli').product_id);
  assert.notEqual(trCli.product_id, catalog.getApp('pi-cli').product_id);
  assert.notEqual(trCli.product_id, catalog.getApp('jetbrains-air-ide').product_id);
  assert.deepEqual(trCli.interfaces, ['CLI']);
  assert.deepEqual(trDesk.interfaces, ['GUI']);
  assert.deepEqual(trDesk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(trCli.icon, 'icons/thinkrail.svg');
  assert.equal(source['thinkrail-cli'].license, 'Apache-2.0');
  assert.equal(source['thinkrail-desktop'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('thinkrail-cli').notes, /v0\.3\.0-nightly\.6/);
  assert.equal(catalog.getApp('thinkrail-web'), undefined);
  const cindy = catalog.getApp('cindy-desktop');
  assert.deepEqual(cindy.interfaces, ['GUI']);
  assert.deepEqual(cindy.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(cindy.type, '通用任务 Agent');
  assert.equal(cindy.icon, 'icons/cindy.svg');
  assert.equal(source['cindy-desktop'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('cindy-desktop').notes, /v0\.1\.115/);
  assert.equal(catalog.getApp('cindy-ios'), undefined);
  assert.equal(catalog.getApp('cindy-android'), undefined);
  const junior = catalog.getApp('junior-desktop');
  assert.deepEqual(junior.interfaces, ['GUI']);
  assert.deepEqual(junior.platforms, ['macOS']);
  assert(junior.aliases.includes('Triage'));
  assert.equal(junior.icon, 'icons/junior.svg');
  assert.equal(source['junior-desktop'], undefined);
  assert.match(catalog.getEvidence('junior-desktop').notes, /v1\.0\.6/);
  const shogun = catalog.getApp('shogunai-desktop');
  assert.deepEqual(shogun.interfaces, ['GUI']);
  assert.deepEqual(shogun.platforms, ['macOS']);
  assert.equal(shogun.type, '通用任务 Agent');
  assert.equal(shogun.icon, 'icons/shogunai.svg');
  assert.equal(source['shogunai-desktop'], undefined);
  assert.match(catalog.getEvidence('shogunai-desktop').notes, /2026-10-23/);
  assert.equal(catalog.getApp('ovren-web'), undefined);
  assert.equal(catalog.getApp('scout-web'), undefined);
  assert.equal(catalog.getApp('agibot-desktop'), undefined);
});

test('2026-10-27 daily additions keep distinct products and verified forms', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const vibe = catalog.getApp('vibeide-desktop');
  assert.equal(vibe.vendor_id, 'crowie');
  assert.deepEqual(vibe.interfaces, ['GUI']);
  assert.deepEqual(vibe.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(vibe.icon, 'icons/vibeide.svg');
  assert.match(catalog.getEvidence('vibeide-desktop').notes, /0\.8\.21/);
  assert.equal(source['vibeide-desktop'], undefined);

  const many = catalog.getApp('manyagents-desktop');
  assert.equal(many.vendor_id, 'ailogy');
  assert.deepEqual(many.platforms, ['macOS']);
  assert.equal(many.icon, 'icons/manyagents.png');
  assert.match(many.svg_status, /PNG/);
  assert.match(catalog.getEvidence('manyagents-desktop').notes, /1\.3\.5/);

  const bridge = catalog.getApp('aibridge-desktop');
  assert.equal(bridge.vendor, 'CyberNucleus Pty Ltd');
  assert.equal(bridge.icon, 'icons/aibridge.svg');

  const paradevDesk = catalog.getApp('paradev-desktop');
  const paradevCli = catalog.getApp('paradev-cli');
  assert.equal(paradevDesk.product_id, paradevCli.product_id);
  assert.equal(paradevDesk.product_id, 'paradev');
  assert(paradevDesk.aliases.includes('Superset'));
  assert.deepEqual(paradevDesk.interfaces, ['GUI']);
  assert.deepEqual(paradevCli.interfaces, ['CLI']);
  assert.deepEqual(paradevDesk.platforms, ['macOS', 'Linux']);
  assert.equal(paradevDesk.icon, '');
  assert.equal(source['paradev-desktop'].source_model, 'source-available');
  assert.equal(source['paradev-desktop'].license, 'ELv2');
  assert.match(catalog.getEvidence('paradev-desktop').notes, /desktop-v2\.0\.0/);
  assert.equal(catalog.getApp('paradev-web'), undefined);

  const tabshCli = catalog.getApp('tabsh-cli');
  const tabshWeb = catalog.getApp('tabsh-web');
  assert.equal(tabshCli.product_id, tabshWeb.product_id);
  assert.deepEqual(tabshCli.interfaces, ['CLI']);
  assert.deepEqual(tabshWeb.interfaces, ['Web']);
  assert.equal(tabshWeb.web_domain_status, 'self-hosted');
  assert.deepEqual(tabshWeb.web_domains, []);
  assert.equal(source['tabsh-cli'].license, 'MIT');
  assert.equal(source['tabsh-web'].license, 'MIT');
  assert.match(catalog.getEvidence('tabsh-cli').notes, /v1\.5\.0/);

  const hob = catalog.getApp('hob-desktop');
  assert.equal(hob.vendor_id, 'frigadehq');
  assert.equal(hob.type, '通用助手');
  assert.equal(hob.icon, 'icons/hob.svg');
  assert.equal(source['hob-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('hob-desktop').notes, /hob\.dev/);
  assert.equal(catalog.searchApps('hob.dev').some(app => app.id === 'hob-desktop'), false);

  const botnow = catalog.getApp('botnow-web');
  assert.equal(botnow.vendor_id, 'lingkuai');
  assert.deepEqual(botnow.interfaces, ['Web']);
  assert.deepEqual(botnow.web_domains, ['console.botnow.cn', 'cowork.botnow.cn']);
  assert.equal(botnow.web_domain_status, 'verified');
  assert.equal(botnow.icon, '');
  assert(catalog.collections.chinese_agents.includes('botnow-web'));
  assert.equal(catalog.getApp('botnow-desktop'), undefined);
  assert.equal(catalog.getApp('scout-web'), undefined);
});

test('2026-10-28 daily additions keep distinct products and verified forms', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const duet = catalog.getApp('openduet-web');
  assert.equal(duet.vendor_id, 'copilotkit');
  assert.equal(duet.product_id, 'openduet');
  assert.notEqual(duet.product_id, catalog.getApp('openmuse-web').product_id);
  assert.notEqual(duet.product_id, catalog.getApp('claude-duet-web').product_id);
  assert.deepEqual(duet.interfaces, ['Web']);
  assert.equal(duet.web_domain_status, 'self-hosted');
  assert.deepEqual(duet.web_domains, []);
  assert.equal(duet.icon, 'icons/openduet.svg');
  assert.equal(source['openduet-web'].license, 'MIT');
  assert.equal(source['openduet-web'].source_model, 'open-source');
  assert.match(catalog.getEvidence('openduet-web').notes, /2026-10-27/);

  const museWeb = catalog.getApp('meta-muse-web');
  const museDesk = catalog.getApp('meta-muse-desktop');
  assert.equal(museWeb.product_id, museDesk.product_id);
  assert.equal(museWeb.product_id, 'meta-muse');
  assert.notEqual(museWeb.product_id, catalog.getApp('muse-code').product_id);
  assert.notEqual(museWeb.product_id, catalog.getApp('openmuse-web').product_id);
  assert.equal(museWeb.vendor_id, 'meta');
  assert.equal(museWeb.name, 'Muse');
  assert(museWeb.aliases.includes('Meta Muse'));
  assert.deepEqual(museWeb.interfaces, ['Web']);
  assert.deepEqual(museWeb.web_domains, ['muse.ai']);
  assert.equal(museWeb.web_domain_status, 'verified');
  assert.deepEqual(museDesk.interfaces, ['GUI']);
  assert.deepEqual(museDesk.platforms, ['macOS']);
  assert.equal(museWeb.icon, 'icons/meta-muse.svg');
  assert.equal(source['meta-muse-web'], undefined);
  assert.equal(catalog.getApp('meta-muse-ios'), undefined);
  assert.equal(catalog.getApp('meta-muse-android'), undefined);

  const berry = catalog.getApp('strawberry-desktop');
  assert.equal(berry.vendor_id, 'dendrite-systems');
  assert.equal(berry.product_id, 'strawberry');
  assert.deepEqual(berry.interfaces, ['GUI']);
  assert.deepEqual(berry.platforms, ['macOS', 'Windows']);
  assert.equal(berry.type, 'AI 浏览器');
  assert.equal(berry.icon, 'icons/strawberry.svg');
  assert.equal(source['strawberry-desktop'], undefined);
  assert.match(catalog.getEvidence('strawberry-desktop').notes, /1\.0/);
  assert.equal(catalog.getApp('strawberry-web'), undefined);

  assert.equal(catalog.getApp('scout-web'), undefined);
  assert.equal(catalog.getApp('scout-cli'), undefined);
  assert.equal(catalog.getApp('openbot-web'), undefined);
  assert.equal(catalog.getApp('agibot-desktop'), undefined);
});

test('2026-10-29 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const openbot = catalog.getApp('openbot-desktop');
  assert.equal(openbot.vendor_id, 'nightly-labs');
  assert.equal(openbot.product_id, 'openbot');
  assert.deepEqual(openbot.interfaces, ['GUI']);
  assert.deepEqual(openbot.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(openbot.icon, 'icons/openbot.svg');
  assert.equal(source['openbot-desktop'].source_model, 'source-available');
  assert.equal(source['openbot-desktop'].license, 'PolyForm-Noncommercial-1.0.0');
  assert.match(catalog.getEvidence('openbot-desktop').notes, /v0\.53\.2/);
  assert.match(catalog.getEvidence('openbot-desktop').notes, /CopilotKit/);
  assert.equal(catalog.getApp('openbot-web'), undefined);
  assert.equal(catalog.getApp('openbot-ios'), undefined);
  assert.notEqual(openbot.product_id, catalog.getApp('openduet-web').product_id);

  const t3Desk = catalog.getApp('t3-code-desktop');
  const t3Web = catalog.getApp('t3-code-web');
  assert.equal(t3Desk.product_id, t3Web.product_id);
  assert.equal(t3Desk.product_id, 't3-code');
  assert.notEqual(t3Desk.product_id, catalog.getApp('t3-chat-web').product_id);
  assert.notEqual(t3Desk.vendor_id, catalog.getApp('t3-chat-web').vendor_id);
  assert.deepEqual(t3Desk.interfaces, ['GUI']);
  assert.deepEqual(t3Web.interfaces, ['Web']);
  assert.deepEqual(t3Web.web_domains, ['app.t3.codes']);
  assert.equal(t3Web.web_domain_status, 'verified');
  assert.equal(t3Desk.icon, '');
  assert.equal(source['t3-code-desktop'].license, 'MIT');
  assert.equal(source['t3-code-web'].source_model, 'open-source');
  assert.match(catalog.getEvidence('t3-code-desktop').notes, /v0\.1\.4-nightly\.20261028\.3841/);
  assert.match(catalog.getEvidence('t3-code-desktop').notes, /v0\.1\.3/);
  assert.equal(catalog.getApp('t3-code-cli'), undefined);
  assert.equal(catalog.getApp('t3-code-ios'), undefined);

  const cuspDesk = catalog.getApp('cusp-desktop');
  const cuspCli = catalog.getApp('cusp-cli');
  assert.equal(cuspDesk.product_id, cuspCli.product_id);
  assert.equal(cuspDesk.vendor, 'Wex Labs Limited');
  assert.deepEqual(cuspDesk.interfaces, ['GUI']);
  assert.deepEqual(cuspCli.interfaces, ['CLI']);
  assert.equal(cuspDesk.icon, 'icons/cusp.svg');
  assert.equal(source['cusp-desktop'], undefined);
  assert.match(catalog.getEvidence('cusp-desktop').notes, /v0\.1\.0/);
  assert.equal(catalog.getApp('cusp-web'), undefined);

  const sw = catalog.getApp('switch-desktop');
  assert.equal(sw.vendor_id, 'sandboxaq');
  assert.equal(sw.product_id, 'switch-agents');
  assert.deepEqual(sw.interfaces, ['GUI']);
  assert.deepEqual(sw.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(sw.icon, '');
  assert.equal(source['switch-desktop'].source_model, 'source-available');
  assert.match(source['switch-desktop'].license, /Commons-Clause/);
  assert.match(catalog.getEvidence('switch-desktop').notes, /0\.40\.1/);
  assert.equal(catalog.getApp('switch-web'), undefined);
  assert.notEqual(sw.product_id, catalog.getApp('strawberry-desktop').product_id);
});

test('2026-10-30 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const herdrDesk = catalog.getApp('herdr-desktop');
  const herdrCli = catalog.getApp('herdr-cli');
  assert.equal(herdrDesk.vendor_id, herdrCli.vendor_id);
  assert.notEqual(herdrDesk.product_id, herdrCli.product_id);
  assert.deepEqual(herdrDesk.interfaces, ['GUI']);
  assert.deepEqual(herdrCli.interfaces, ['CLI']);
  assert.deepEqual(herdrDesk.platforms, ['macOS', 'Linux', 'Windows']);
  assert.equal(herdrDesk.icon, 'icons/herdr-app.svg');
  assert.equal(herdrCli.icon, 'icons/herdr.svg');
  assert.equal(source['herdr-desktop'].license, 'Apache-2.0');
  assert.equal(source['herdr-cli'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('herdr-desktop').notes, /0\.1\.9/);
  assert.match(catalog.getEvidence('herdr-cli').notes, /v0\.9\.5/);
  assert.equal(catalog.getApp('herdr-core-cli'), undefined);
  assert.equal(catalog.getApp('herdr-web'), undefined);

  const mao = catalog.getApp('mao-desktop');
  assert.deepEqual(mao.interfaces, ['GUI']);
  assert.deepEqual(mao.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(mao.icon, 'icons/mao.svg');
  assert.equal(source['mao-desktop'], undefined);
  assert.equal(commercial['mao-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('mao-desktop').notes, /0\.12\.1/);
  assert.equal(catalog.getApp('mao-cli'), undefined);

  const yardlet = catalog.getApp('yardlet-desktop');
  assert.deepEqual(yardlet.platforms, ['macOS']);
  assert.deepEqual(yardlet.interfaces, ['GUI']);
  assert.equal(yardlet.icon, 'icons/yardlet.svg');
  assert.equal(source['yardlet-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('yardlet-desktop').notes, /v0\.11\.4/);

  const mudDesk = catalog.getApp('mudroom-desktop');
  const mudCli = catalog.getApp('mudroom-cli');
  assert.equal(mudDesk.product_id, mudCli.product_id);
  assert.deepEqual(mudDesk.platforms, ['macOS']);
  assert.deepEqual(mudCli.platforms, ['macOS', 'Linux', 'Windows']);
  assert.deepEqual(mudDesk.interfaces, ['GUI']);
  assert.deepEqual(mudCli.interfaces, ['CLI']);
  assert.equal(mudDesk.icon, '');
  assert.equal(source['mudroom-desktop'].license, 'MIT');
  assert.equal(source['mudroom-cli'].source_model, 'open-source');
  assert.match(catalog.getEvidence('mudroom-desktop').notes, /v0\.3\.0/);

  const zest = catalog.getApp('zest-desktop');
  assert.deepEqual(zest.platforms, ['macOS']);
  assert.deepEqual(zest.interfaces, ['GUI']);
  assert.equal(zest.icon, '');
  assert.equal(source['zest-desktop'], undefined);
  assert.equal(commercial['zest-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('zest-desktop').notes, /1\.1\.0/);

  const jimmy = catalog.getApp('jimmy-desktop');
  assert.deepEqual(jimmy.platforms, ['Windows']);
  assert.deepEqual(jimmy.interfaces, ['GUI']);
  assert.equal(jimmy.icon, '');
  assert.equal(commercial['jimmy-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('jimmy-desktop').notes, /0\.3\.1/);
  assert.equal(catalog.getApp('jimmy-browser-extension'), undefined);

  const empacer = catalog.getApp('empacer-web');
  assert.deepEqual(empacer.interfaces, ['Web']);
  assert.deepEqual(empacer.web_domains, ['app.empacer.com']);
  assert.equal(empacer.web_domain_status, 'verified');
  assert.equal(empacer.icon, 'icons/empacer.svg');
  assert.equal(commercial['empacer-web'].offer, 'paid-service');
  assert.equal(catalog.getApp('empacer-android'), undefined);

  const intra = catalog.getApp('intrascope-web');
  assert.deepEqual(intra.interfaces, ['Web']);
  assert.deepEqual(intra.web_domains, ['platform.intrascope.app']);
  assert.equal(intra.web_domain_status, 'verified');
  assert.equal(intra.icon, 'icons/intrascope.svg');
  assert.equal(commercial['intrascope-web'].offer, 'paid-service');
  assert.match(catalog.getEvidence('intrascope-web').notes, /2\.0/);

  assert.equal(catalog.getApp('scout-cli'), undefined);
  assert.equal(catalog.getApp('scout-web'), undefined);
});

test('2026-11-02 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const mo = catalog.getApp('mo-desktop');
  assert.equal(mo.vendor_id, 'apps-by-mo');
  assert.deepEqual(mo.interfaces, ['GUI']);
  assert.deepEqual(mo.platforms, ['macOS']);
  assert.equal(mo.icon, '');
  assert.match(catalog.getEvidence('mo-desktop').notes, /1\.0\.2/);
  assert.equal(source['mo-desktop'], undefined);

  const pluto = catalog.getApp('pluto-door-desktop');
  assert.equal(pluto.vendor_id, 'pluto-door');
  assert.deepEqual(pluto.interfaces, ['GUI']);
  assert.deepEqual(pluto.platforms, ['macOS']);
  assert.match(catalog.getEvidence('pluto-door-desktop').notes, /Ori/);
  assert.equal(catalog.getApp('ori-desktop'), undefined);

  const clawsWeb = catalog.getApp('clawsgo-science-web');
  const clawsDesk = catalog.getApp('clawsgo-science-desktop');
  assert.equal(clawsWeb.product_id, clawsDesk.product_id);
  assert.equal(clawsWeb.vendor_id, 'bitmiracle');
  assert.deepEqual(clawsWeb.interfaces, ['Web']);
  assert.deepEqual(clawsWeb.web_domains, ['clawsgo.ai']);
  assert.equal(clawsWeb.web_domain_status, 'verified');
  assert.deepEqual(clawsDesk.interfaces, ['GUI']);
  assert.deepEqual(clawsDesk.platforms, ['macOS', 'Windows']);
  assert.match(catalog.getEvidence('clawsgo-science-desktop').notes, /v1\.1\.4/);
  assert(catalog.collections.chinese_agents.includes('clawsgo-science-web'));

  const fluent = catalog.getApp('fluent-desktop');
  assert.equal(fluent.vendor, 'Epic Bits');
  assert.equal(fluent.type, '通用助手');
  assert.deepEqual(fluent.platforms, ['macOS']);
  assert.match(catalog.getEvidence('fluent-desktop').notes, /2\.3\.3/);
  assert.equal(catalog.getApp('fluent-web'), undefined);

  const mashWeb = catalog.getApp('agentmash-web');
  const mashCli = catalog.getApp('agentmash-cli');
  assert.equal(mashWeb.product_id, mashCli.product_id);
  assert.deepEqual(mashWeb.web_domains, ['agentmash.dev']);
  assert.deepEqual(mashCli.interfaces, ['CLI']);
  assert.equal(source['agentmash-cli'].license, 'MIT');
  assert.equal(source['agentmash-web'], undefined);
  assert.match(catalog.getEvidence('agentmash-cli').notes, /0\.13\.5/);

  const termy = catalog.getApp('termy-desktop');
  assert.equal(termy.website, 'https://apptermy.com/');
  assert.deepEqual(termy.interfaces, ['GUI']);
  assert.match(catalog.getEvidence('termy-desktop').notes, /1\.4\.5/);
  assert(!/termyapp\.com/.test(termy.website));

  const autopilot = catalog.getApp('aura-autopilot-ide');
  assert.equal(autopilot.vendor_id, 'ramen');
  assert.deepEqual(autopilot.interfaces, ['IDE 插件']);
  assert.equal(source['aura-autopilot-ide'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('aura-autopilot-ide').notes, /v1\.0\.0-848084e/);
  assert.equal(catalog.getApp('aura-desktop'), undefined);

  const craftDesk = catalog.getApp('craft-anything-desktop');
  const craftCli = catalog.getApp('craft-anything-cli');
  const craftWeb = catalog.getApp('craft-anything-web');
  assert.equal(craftDesk.product_id, craftCli.product_id);
  assert.equal(craftWeb.product_id, craftDesk.product_id);
  assert.deepEqual(craftWeb.interfaces, ['Web']);
  assert.equal(craftWeb.web_domain_status, 'self-hosted');
  assert.equal(source['craft-anything-desktop'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('craft-anything-desktop').notes, /v0\.2\.0/);
  assert.notEqual(craftDesk.product_id, catalog.getApp('craft-agents-desktop').product_id);
  assert.notEqual(craftDesk.product_id, catalog.getApp('craft-rpgs-web').product_id);

  const fbCli = catalog.getApp('fastbrowse-cli');
  const fbWeb = catalog.getApp('fastbrowse-web');
  assert.equal(fbCli.product_id, fbWeb.product_id);
  assert.deepEqual(fbWeb.web_domains, ['console.fastbrowse.ai']);
  assert.equal(source['fastbrowse-cli'].license, 'MIT');
  assert.equal(source['fastbrowse-web'], undefined);
  assert.match(catalog.getEvidence('fastbrowse-cli').notes, /v0\.9\.1/);

  const vaani = catalog.getApp('vaani-web');
  assert.deepEqual(vaani.web_domains, ['platform.vaani.dev', 'app.vaanivoice.ai']);
  assert(vaani.aliases.includes('Vaani Developer Platform'));
  assert.equal(source['vaani-web'], undefined);

  const embage = catalog.getApp('embage-web');
  assert.deepEqual(embage.web_domains, ['app.embage.com']);
  assert.equal(embage.icon, 'icons/embage.svg');
  assert.equal(source['embage-web'], undefined);

  assert.equal(catalog.getApp('speakon-agent'), undefined);
  assert.equal(catalog.getApp('dsh-superagent-prototype'), undefined);
});

test('2026-11-03 daily additions keep distinct products and verified forms', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const coincide = catalog.getApp('coincide-desktop');
  assert.equal(coincide.vendor_id, 'apoorvdarshan');
  assert.equal(coincide.product_id, 'coincide');
  assert.notEqual(coincide.product_id, catalog.getApp('t3-code-desktop').product_id);
  assert.notEqual(coincide.vendor_id, catalog.getApp('t3-code-desktop').vendor_id);
  assert.deepEqual(coincide.interfaces, ['GUI']);
  assert.deepEqual(coincide.platforms, ['macOS']);
  assert.equal(coincide.icon, '');
  assert.equal(source['coincide-desktop'].license, 'MIT');
  assert.equal(source['coincide-desktop'].source_model, 'open-source');
  assert.match(catalog.getEvidence('coincide-desktop').notes, /v0\.1\.0/);
  assert.match(catalog.getEvidence('coincide-desktop').notes, /T3 Code/);
  assert.equal(catalog.getApp('coincide-cli'), undefined);
  assert.equal(catalog.getApp('coincide-web'), undefined);

  const caprock = catalog.getApp('caprock-desktop');
  assert.equal(caprock.vendor_id, 'cybrix');
  assert.equal(caprock.vendor, 'Cybrix LLC');
  assert.equal(caprock.product_id, 'caprock');
  assert.deepEqual(caprock.interfaces, ['GUI']);
  assert.deepEqual(caprock.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(caprock.icon, 'icons/caprock.svg');
  assert.equal(source['caprock-desktop'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('caprock-desktop').notes, /v0\.170\.1/);
  assert.equal(catalog.getApp('caprock-cli'), undefined);
  assert.equal(catalog.getApp('caprock-web'), undefined);

  const codeops = catalog.getApp('ai-codeops-web');
  assert.equal(codeops.vendor_id, 'techinnohub');
  assert.equal(codeops.product_id, 'ai-codeops');
  assert.deepEqual(codeops.interfaces, ['Web']);
  assert.deepEqual(codeops.web_domains, ['console.aicodeops.dev']);
  assert.equal(codeops.web_domain_status, 'verified');
  assert.equal(codeops.icon, 'icons/ai-codeops.svg');
  assert(codeops.aliases.includes('CodeOps Studio'));
  assert.equal(source['ai-codeops-web'], undefined);
  assert.match(catalog.getEvidence('ai-codeops-web').notes, /TechInnoHub/);
  assert.equal(catalog.getApp('ai-codeops-cli'), undefined);
  assert.equal(catalog.getApp('ai-codeops-desktop'), undefined);

  const mercury = catalog.getApp('mercury-cli');
  assert.equal(mercury.vendor_id, 'mercury-cli');
  assert.equal(mercury.product_id, 'mercury-cli');
  assert.deepEqual(mercury.interfaces, ['CLI']);
  assert.deepEqual(mercury.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(mercury.icon, 'icons/mercury.svg');
  assert.equal(source['mercury-cli'].license, 'Apache-2.0');
  assert.equal(source['mercury-cli'].source_model, 'open-source');
  assert.match(catalog.getEvidence('mercury-cli').notes, /v1\.0\.3/);
  assert.equal(catalog.getApp('mercury-desktop'), undefined);
  assert.equal(catalog.getApp('mercury-ide'), undefined);

  const friday = catalog.getApp('friday-desktop');
  assert.equal(friday.vendor_id, 'arun-dass');
  assert.equal(friday.product_id, 'friday');
  assert.deepEqual(friday.interfaces, ['GUI']);
  assert.deepEqual(friday.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(friday.icon, 'icons/friday.svg');
  assert(friday.aliases.includes('Friday Work'));
  assert.equal(source['friday-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('friday-desktop').notes, /v0\.2\.8/);
  assert.equal(catalog.getApp('friday-cli'), undefined);
  assert.equal(catalog.getApp('friday-web'), undefined);
  assert.equal(catalog.getApp('hera-web'), undefined);
  assert.equal(catalog.getApp('unleashx-web'), undefined);
});

test('2026-11-04 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const wf = catalog.getApp('wavefunction-desktop');
  assert.equal(wf.vendor_id, 'morphologic-ai');
  assert.equal(wf.product_id, 'wavefunction');
  assert.deepEqual(wf.interfaces, ['GUI']);
  assert.deepEqual(wf.platforms, ['macOS']);
  assert.equal(wf.icon, 'icons/wavefunction.svg');
  assert.equal(source['wavefunction-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('wavefunction-desktop').notes, /v0\.2\.0/);
  assert.equal(catalog.getApp('wavefunction-cli'), undefined);
  assert.equal(catalog.getApp('wavefunction-web'), undefined);

  const nana = catalog.getApp('nana-desktop');
  assert.equal(nana.vendor_id, 'areshkew');
  assert.deepEqual(nana.interfaces, ['GUI']);
  assert.deepEqual(nana.platforms, ['Windows']);
  assert.equal(nana.icon, '');
  assert.equal(source['nana-desktop'], undefined);
  assert.match(catalog.getEvidence('nana-desktop').notes, /v0\.1\.0-beta\.6/);
  assert.equal(catalog.getApp('nana-cli'), undefined);

  const teamWeb = catalog.getApp('teamily-web');
  const teamDesk = catalog.getApp('teamily-desktop');
  assert.equal(teamWeb.product_id, teamDesk.product_id);
  assert.equal(teamWeb.vendor, 'Teamily, Inc.');
  assert.deepEqual(teamWeb.interfaces, ['Web']);
  assert.deepEqual(teamWeb.web_domains, ['teamily.ai']);
  assert.equal(teamWeb.web_domain_status, 'verified');
  assert.deepEqual(teamDesk.interfaces, ['GUI']);
  assert.deepEqual(teamDesk.platforms, ['macOS', 'Windows']);
  assert.equal(source['teamily-web'], undefined);
  assert.equal(catalog.getApp('teamily-ios'), undefined);

  const looper = catalog.getApp('looper-web');
  assert.deepEqual(looper.interfaces, ['Web']);
  assert.deepEqual(looper.web_domains, ['app.hirelooper.com']);
  assert.equal(looper.web_domain_status, 'verified');
  assert.equal(source['looper-web'].license, 'MIT');
  assert.match(catalog.getEvidence('looper-web').notes, /不把仓库 package\.json/);

  const prism = catalog.getApp('prism-desktop');
  assert.equal(prism.vendor_id, 'navier-ai');
  assert.deepEqual(prism.interfaces, ['GUI']);
  assert.deepEqual(prism.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(prism.icon, '');
  assert.equal(source['prism-desktop'], undefined);
  assert.match(catalog.getEvidence('prism-desktop').notes, /v0\.6\.0/);
  assert.equal(catalog.getApp('prism-web'), undefined);

  const testifly = catalog.getApp('testifly-web');
  assert.deepEqual(testifly.web_domains, ['app.testifly.dev']);
  assert.equal(testifly.vendor, 'Testifly Ltd.');
  assert.notEqual(testifly.product_id, catalog.getApp('heal-web').product_id);
  assert.equal(source['testifly-web'], undefined);

  const mo = catalog.getApp('momentic-mo-web');
  assert.equal(mo.name, 'Mo');
  assert.equal(mo.vendor_id, 'momentic');
  assert.equal(mo.product_id, 'momentic-mo');
  assert.deepEqual(mo.web_domains, ['app.momentic.ai']);
  assert.equal(source['momentic-mo-web'], undefined);
  assert.equal(catalog.getApp('hiroute-desktop'), undefined);
  assert.equal(catalog.getApp('spaceapp-desktop'), undefined);
  assert.equal(catalog.getApp('spaceapp-web'), undefined);
});

test('2026-11-04 蛙池AI and AiPy Pro additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const digpool = catalog.getApp('digpool-desktop');
  assert.equal(digpool.name, '蛙池AI');
  assert.equal(digpool.vendor_id, 'tophant');
  assert.equal(digpool.product_id, 'digpool');
  assert.equal(digpool.type, 'AI 安全测试');
  assert.deepEqual(digpool.interfaces, ['GUI']);
  assert.deepEqual(digpool.platforms, ['macOS', 'Windows']);
  assert.equal(digpool.icon, 'icons/digpool.png');
  assert.match(digpool.svg_status, /PNG/);
  assert.equal(source['digpool-desktop'], undefined);
  assert.match(catalog.getEvidence('digpool-desktop').notes, /2\.3\.17/);
  assert(digpool.aliases.includes('DigPool'));
  assert.equal(catalog.getApp('digpool-web'), undefined);
  assert.equal(catalog.getApp('wachi-desktop'), undefined);

  const pro = catalog.getApp('aipy-pro-desktop');
  const cli = catalog.getApp('aipyapp-cli');
  assert.equal(pro.product_id, cli.product_id);
  assert.equal(pro.product_id, 'aipy');
  assert.equal(pro.vendor_id, 'knownsec');
  assert.equal(pro.vendor, '北京知道创宇 Knownsec');
  assert.equal(pro.type, '办公智能体');
  assert.deepEqual(pro.interfaces, ['GUI']);
  assert.deepEqual(pro.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(pro.icon, '');
  assert.equal(source['aipy-pro-desktop'], undefined);
  assert.match(catalog.getEvidence('aipy-pro-desktop').notes, /2\.1\.1/);
  assert(pro.aliases.includes('爱派'));
  assert.deepEqual(cli.interfaces, ['CLI']);
  assert.equal(cli.name, 'AiPy');
  assert.equal(source['aipyapp-cli'].source_model, 'source-available');
  assert.equal(source['aipyapp-cli'].license, 'GPL-3.0 WITH additional-restrictions');
  assert.match(catalog.getEvidence('aipyapp-cli').notes, /v0\.5\.0/);
  assert(catalog.collections.chinese_agents.includes('digpool-desktop'));
  assert(catalog.collections.chinese_agents.includes('aipy-pro-desktop'));
  assert(catalog.collections.chinese_agents.includes('aipyapp-cli'));
  assert.equal(catalog.getApp('aipy-pro-cli'), undefined);
  assert.equal(catalog.getApp('aipyapp-desktop'), undefined);
});

test('2026-11-05 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const autocua = catalog.getApp('autocua-desktop');
  assert.equal(autocua.vendor_id, 'ashish-yadav');
  assert.equal(autocua.product_id, 'autocua');
  assert.deepEqual(autocua.interfaces, ['GUI']);
  assert.deepEqual(autocua.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(autocua.icon, '');
  assert.equal(source['autocua-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('autocua-desktop').notes, /0\.1\.9/);
  assert.equal(catalog.getApp('autocua-cli'), undefined);

  const onecode = catalog.getApp('one-code-cli');
  assert.equal(onecode.vendor, 'Isuru Wijesiri');
  assert.deepEqual(onecode.interfaces, ['CLI']);
  assert.equal(source['one-code-cli'].license, 'MIT');
  assert.match(catalog.getEvidence('one-code-cli').notes, /v0\.7\.0/);

  const soia = catalog.getApp('soiawork-web');
  assert.equal(soia.name, '树芽工作');
  assert.equal(soia.vendor_id, 'shizai');
  assert.deepEqual(soia.interfaces, ['Web']);
  assert.deepEqual(soia.web_domains, ['soiawork.cn']);
  assert.equal(soia.web_domain_status, 'verified');
  assert.equal(soia.icon, 'icons/soiawork.svg');
  assert.equal(source['soiawork-web'], undefined);
  assert.equal(commercial['soiawork-web'].offer, 'paid-service');
  assert(catalog.collections.chinese_agents.includes('soiawork-web'));

  const wanaka = catalog.getApp('wanaka-studio-web');
  assert.equal(wanaka.vendor, 'Wanaka Studio Limited');
  assert.equal(wanaka.type, 'AI 游戏创作');
  assert.deepEqual(wanaka.web_domains, ['wanaka.app']);
  assert.equal(wanaka.icon, '');
  assert.equal(source['wanaka-studio-web'], undefined);

  const cx = catalog.getApp('cxagent-cli');
  assert.equal(cx.vendor_id, 'nickprotop');
  assert.deepEqual(cx.interfaces, ['CLI']);
  assert.equal(cx.icon, 'icons/cxagent.svg');
  assert.equal(source['cxagent-cli'].license, 'MIT');
  assert.match(catalog.getEvidence('cxagent-cli').notes, /0\.9\.54/);

  const apus = catalog.getApp('apus-reflex-desktop');
  assert.equal(apus.vendor_id, 'apus-ai');
  assert.deepEqual(apus.interfaces, ['GUI']);
  assert.deepEqual(apus.platforms, ['macOS', 'Windows']);
  assert.equal(apus.icon, '');
  assert.equal(source['apus-reflex-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('apus-reflex-desktop').notes, /v0\.1\.4/);
  assert(catalog.collections.chinese_agents.includes('apus-reflex-desktop'));
  assert.notEqual(apus.product_id, catalog.getApp('deepseek-harness-desktop').product_id);

  const cowboy = catalog.getApp('cowboy-web');
  assert.equal(cowboy.vendor, 'Cowboy Labs, Inc.');
  assert.deepEqual(cowboy.web_domains, ['cowboy.inc', 'cloud.cowboy.inc']);
  assert.equal(cowboy.web_domain_status, 'verified');
  assert.equal(cowboy.icon, '');
  assert.equal(source['cowboy-web'], undefined);
  assert.equal(catalog.getApp('cowboy-cli'), undefined);

  const kino = catalog.getApp('kino-desktop');
  assert.equal(kino.vendor, 'Kino AI, Inc.');
  assert.equal(kino.type, '音视频编辑');
  assert.deepEqual(kino.interfaces, ['GUI']);
  assert.deepEqual(kino.platforms, ['macOS', 'Windows', 'Linux']);
  assert.match(catalog.getEvidence('kino-desktop').notes, /1\.5\.95/);
  assert.equal(source['kino-desktop'], undefined);
  assert.equal(catalog.getApp('kino-web'), undefined);

  const cinnamon = catalog.getApp('cinnamon-web');
  assert.equal(cinnamon.vendor, 'Cobbles Tech LLC');
  assert.deepEqual(cinnamon.web_domains, ['app.getcinnamon.ai']);
  assert.equal(cinnamon.icon, 'icons/cinnamon.svg');
  assert.equal(source['cinnamon-web'], undefined);

  const dessn = catalog.getApp('dessn-web');
  assert.deepEqual(dessn.web_domains, ['create.dessn.ai']);
  assert.equal(dessn.type, '设计创作');
  assert.equal(dessn.icon, 'icons/dessn.svg');
  assert.equal(source['dessn-web'], undefined);

  assert.equal(catalog.getApp('scout-cli'), undefined);
  assert.equal(catalog.getApp('agibot-desktop'), undefined);
  assert.equal(catalog.getApp('jiuwenswarm-web'), undefined);
  assert.equal(catalog.getApp('workswarm-web'), undefined);
});

test('2026-11-06 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));

  const rerun = catalog.getApp('rerun-web');
  assert.equal(rerun.vendor_id, 'rerun-build');
  assert.equal(rerun.product_id, 'rerun');
  assert.deepEqual(rerun.interfaces, ['Web']);
  assert.deepEqual(rerun.web_domains, ['app.rerun.build']);
  assert.equal(rerun.web_domain_status, 'verified');
  assert.equal(rerun.icon, '');
  assert.equal(source['rerun-web'].license, 'AGPL-3.0');
  assert.equal(source['rerun-web'].source_model, 'open-source');
  assert.match(catalog.getEvidence('rerun-web').notes, /v0\.9\.0/);
  assert.match(catalog.getEvidence('rerun-web').notes, /rerun-io\/rerun/);
  assert.equal(catalog.getApp('rerun-desktop'), undefined);

  const everywhere = catalog.getApp('everywhere-desktop');
  assert.equal(everywhere.vendor_id, 'sylinko');
  assert.deepEqual(everywhere.interfaces, ['GUI']);
  assert.deepEqual(everywhere.platforms, ['macOS', 'Windows']);
  assert.equal(source['everywhere-desktop'].source_model, 'source-available');
  assert.equal(source['everywhere-desktop'].license, 'BUSL-1.1');
  assert.match(catalog.getEvidence('everywhere-desktop').notes, /v0\.8\.2/);

  const mooring = catalog.getApp('mooring-desktop');
  assert.equal(mooring.vendor_id, 'stratagems');
  assert.deepEqual(mooring.interfaces, ['GUI']);
  assert.deepEqual(mooring.platforms, ['macOS']);
  assert.equal(source['mooring-desktop'], undefined);
  assert.match(catalog.getEvidence('mooring-desktop').notes, /v1\.0\.0/);

  const vector = catalog.getApp('getvector-desktop');
  assert.equal(vector.name, 'Vector');
  assert.equal(vector.vendor_id, 'ahuth');
  assert.equal(vector.product_id, 'getvector');
  assert.deepEqual(vector.interfaces, ['GUI']);
  assert.equal(source['getvector-desktop'], undefined);
  assert.match(catalog.getEvidence('getvector-desktop').notes, /v0\.1\.11/);
  assert.match(catalog.getEvidence('getvector-desktop').notes, /vectordev\.ai/);

  const nico = catalog.getApp('nico-desktop');
  assert.equal(nico.vendor_id, 'supermind');
  assert.deepEqual(nico.interfaces, ['GUI']);
  assert.deepEqual(nico.platforms, ['macOS']);
  assert.equal(source['nico-desktop'], undefined);
  assert.match(catalog.getEvidence('nico-desktop').notes, /macOS 15\.4/);

  const ztcCli = catalog.getApp('ztc-cli');
  const ztcDesk = catalog.getApp('ztc-desktop');
  assert.equal(ztcCli.product_id, ztcDesk.product_id);
  assert.equal(ztcCli.product_id, 'ztc');
  assert.deepEqual(ztcCli.interfaces, ['CLI']);
  assert.deepEqual(ztcDesk.interfaces, ['GUI']);
  assert.deepEqual(ztcDesk.platforms, ['macOS']);
  assert.equal(source['ztc-cli'], undefined);
  assert.equal(source['ztc-desktop'], undefined);
  assert.match(catalog.getEvidence('ztc-cli').notes, /0\.11\.0-beta\.1/);
  assert.match(catalog.getEvidence('ztc-desktop').notes, /0\.11\.0-beta\.1/);

  const stitch = catalog.getApp('stitch-ai-web');
  assert.equal(stitch.vendor_id, 'stitch-ai');
  assert.deepEqual(stitch.interfaces, ['Web']);
  assert.deepEqual(stitch.web_domains, ['app.stitch.ai']);
  assert.equal(stitch.icon, '');
  assert.match(catalog.getEvidence('stitch-ai-web').notes, /Stitchy/);

  assert.equal(catalog.getApp('kimi-hosted-agents-web'), undefined);
  assert.equal(catalog.getApp('perplexity-teammates-web'), undefined);
});

test('2026-11-09 daily candidates', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const turnstone = catalog.getApp('turnstone-desktop');
  assert.equal(turnstone.vendor, 'Crow Inc.');
  assert.equal(turnstone.product_id, 'turnstone');
  assert.deepEqual(turnstone.interfaces, ['GUI']);
  assert.deepEqual(turnstone.platforms, ['macOS']);
  assert.equal(turnstone.icon, '');
  assert.equal(source['turnstone-desktop'], undefined);
  assert.match(catalog.getEvidence('turnstone-desktop').notes, /0\.8\.7/);
  assert.equal(catalog.getApp('turnstone-web'), undefined);
  assert.equal(catalog.getApp('turnstone-ios'), undefined);

  const wonder = catalog.getApp('wonder-desktop');
  assert.equal(wonder.vendor_id, 'aquila-labs');
  assert(wonder.aliases.includes('Wonder Dev View'));
  assert.deepEqual(wonder.interfaces, ['GUI']);
  assert.deepEqual(wonder.platforms, ['macOS', 'Windows']);
  assert.equal(wonder.icon, 'icons/wonder.svg');
  assert.equal(source['wonder-desktop'], undefined);
  assert.equal(commercial['wonder-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('wonder-desktop').notes, /0\.2\.230/);
  assert.equal(catalog.getApp('wonder-web'), undefined);

  const crystl = catalog.getApp('crystl-desktop');
  assert.equal(crystl.vendor_id, 'chris-bolton');
  assert.deepEqual(crystl.platforms, ['macOS']);
  assert.equal(crystl.icon, 'icons/crystl.svg');
  assert.match(catalog.getEvidence('crystl-desktop').notes, /2\.284\.0/);
  assert.equal(catalog.getApp('crystl-cli'), undefined);

  const clan = catalog.getApp('agent-clan-desktop');
  assert.equal(clan.vendor, 'Tse Cheng');
  assert.deepEqual(clan.platforms, ['macOS', 'Windows']);
  assert.equal(clan.icon, '');
  assert.match(catalog.getEvidence('agent-clan-desktop').notes, /0\.1\.8/);
  assert.equal(catalog.getApp('agent-clan-web'), undefined);

  const letronnaDesk = catalog.getApp('letronna-desktop');
  const letronnaCli = catalog.getApp('letronna-cli');
  assert.equal(letronnaDesk.product_id, letronnaCli.product_id);
  assert.equal(letronnaDesk.vendor, 'Gadlus LLC');
  assert.deepEqual(letronnaDesk.interfaces, ['GUI']);
  assert.deepEqual(letronnaCli.interfaces, ['CLI']);
  assert.equal(source['letronna-desktop'].license, 'MIT');
  assert.equal(source['letronna-cli'].source_model, 'open-source');
  assert.match(catalog.getEvidence('letronna-desktop').notes, /v0\.1\.0-alpha\.5/);
  assert.match(catalog.getEvidence('letronna-desktop').notes, /wallet/);
  assert.equal(catalog.getApp('letronna-web'), undefined);

  const alysisDesk = catalog.getApp('alysis-code-desktop');
  const alysisCli = catalog.getApp('alysis-code-cli');
  assert.equal(alysisDesk.product_id, alysisCli.product_id);
  assert.equal(alysisDesk.vendor_id, 'alysis-ai');
  assert.deepEqual(alysisDesk.platforms, ['macOS', 'Windows']);
  assert.deepEqual(alysisCli.interfaces, ['CLI']);
  assert.equal(source['alysis-code-cli'].license, 'Apache-2.0');
  assert.equal(source['alysis-code-desktop'], undefined);
  assert.match(catalog.getEvidence('alysis-code-desktop').notes, /0\.1\.58/);
  assert.match(catalog.getEvidence('alysis-code-cli').notes, /v0\.16\.2/);

  const termexo = catalog.getApp('termexo-desktop');
  assert.equal(termexo.vendor_id, 'gemron');
  assert.deepEqual(termexo.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(source['termexo-desktop'].classification, 'agent-client-application');
  assert.match(catalog.getEvidence('termexo-desktop').notes, /v0\.12\.1/);
  assert.equal(catalog.getApp('termexo-cli'), undefined);

  const cobaltWeb = catalog.getApp('cobalt-web');
  const cobaltDesk = catalog.getApp('cobalt-desktop');
  assert.equal(cobaltWeb.product_id, cobaltDesk.product_id);
  assert.deepEqual(cobaltWeb.interfaces, ['Web']);
  assert.deepEqual(cobaltWeb.web_domains, ['app.cobaltcode.ai']);
  assert.equal(cobaltWeb.web_domain_status, 'verified');
  assert.deepEqual(cobaltDesk.interfaces, ['GUI']);
  assert.deepEqual(cobaltDesk.platforms, ['macOS']);
  assert.equal(cobaltWeb.icon, 'icons/cobalt.svg');
  assert.equal(source['cobalt-web'], undefined);
  assert.equal(commercial['cobalt-web'].offer, 'paid-service');
  assert.equal(catalog.getApp('cobalt-cli'), undefined);

  const relay = catalog.getApp('relay-desktop');
  assert.equal(relay.vendor_id, 'relaycodehq');
  assert.deepEqual(relay.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(source['relay-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('relay-desktop').notes, /v0\.28\.4/);
  assert.equal(catalog.getApp('relay-web'), undefined);
  assert.equal(catalog.getApp('agent-manager-cli'), undefined);
});

test('2026-11-10 daily additions: Desk, Voyager, ByteAsk, wdx, NekoTrail, Orkas', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const desk = catalog.getApp('desk-desktop');
  assert.equal(desk.name, 'Desk');
  assert.equal(desk.vendor, 'Nishchal Singi');
  assert.equal(desk.vendor_id, 'nishchal-singi');
  assert.equal(desk.product_id, 'desk');
  assert.deepEqual(desk.interfaces, ['GUI']);
  assert.deepEqual(desk.platforms, ['macOS']);
  assert.equal(desk.icon, 'icons/desk.svg');
  assert.equal(source['desk-desktop'].license, 'MIT');
  assert.equal(source['desk-desktop'].classification, 'agent-client-application');
  assert.match(catalog.getEvidence('desk-desktop').notes, /v1\.0\.0/);
  assert.equal(catalog.getApp('desk-cli'), undefined);
  assert.notEqual(desk.product_id, catalog.getApp('aider-desk-desktop').product_id);

  const voyager = catalog.getApp('voyager-desktop');
  assert.equal(voyager.name, 'Voyager');
  assert.equal(voyager.vendor, 'Voyager for Momentum Inc.');
  assert.deepEqual(voyager.interfaces, ['GUI']);
  assert.deepEqual(voyager.platforms, ['macOS']);
  assert.equal(voyager.icon, '');
  assert.equal(source['voyager-desktop'], undefined);
  assert.equal(commercial['voyager-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('voyager-desktop').notes, /v0\.11\.4/);
  assert.equal(catalog.getApp('voyager-web'), undefined);

  const byteask = catalog.getApp('byteask-cli');
  assert.equal(byteask.name, 'ByteAsk');
  assert.equal(byteask.vendor_id, 'byteask');
  assert.deepEqual(byteask.interfaces, ['CLI']);
  assert.deepEqual(byteask.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(byteask.icon, 'icons/byteask.svg');
  assert.equal(source['byteask-cli'], undefined);
  assert.equal(commercial['byteask-cli'].offer, 'paid-service');
  assert.match(catalog.getEvidence('byteask-cli').notes, /v0\.2\.3/);
  assert.equal(catalog.getApp('byteask-ide'), undefined);
  assert.equal(catalog.getApp('byteask-desktop'), undefined);

  const wdx = catalog.getApp('wdx-cli');
  assert.equal(wdx.name, 'wdx');
  assert.equal(wdx.vendor, 'Srajan Pathak');
  assert.deepEqual(wdx.interfaces, ['CLI']);
  assert.deepEqual(wdx.platforms, ['macOS', 'Linux']);
  assert.equal(wdx.icon, 'icons/wdx.svg');
  assert.equal(source['wdx-cli'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('wdx-cli').notes, /v0\.4\.0/);
  assert(wdx.aliases.includes('TIDE'));
  assert.equal(catalog.getApp('wdx-desktop'), undefined);
  assert.equal(catalog.getApp('tide-desktop'), undefined);

  const nekotrail = catalog.getApp('nekotrail-desktop');
  assert.equal(nekotrail.name, 'NekoTrail');
  assert.equal(nekotrail.vendor, 'Harshil Jani');
  assert.deepEqual(nekotrail.interfaces, ['GUI']);
  assert.deepEqual(nekotrail.platforms, ['macOS']);
  assert.equal(nekotrail.icon, 'icons/nekotrail.svg');
  assert.equal(source['nekotrail-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('nekotrail-desktop').notes, /v0\.26\.1/);
  assert.equal(catalog.getApp('nekotrail-cli'), undefined);
  assert(!nekotrail.platforms.includes('Linux'));

  const orkas = catalog.getApp('orkas-desktop');
  assert.equal(orkas.name, 'Orkas');
  assert.equal(orkas.vendor_id, 'orkas-ai');
  assert.equal(orkas.type, '通用任务 Agent');
  assert.deepEqual(orkas.interfaces, ['GUI']);
  assert.deepEqual(orkas.platforms, ['macOS', 'Windows']);
  assert.equal(orkas.icon, '');
  assert.equal(source['orkas-desktop'].license, 'MIT');
  assert.equal(source['orkas-desktop'].classification, 'application');
  assert.equal(commercial['orkas-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('orkas-desktop').notes, /v2026\.11\.4/);
  assert.equal(catalog.getApp('orkas-web'), undefined);
  assert(!orkas.platforms.includes('Linux'));
});

test('2026-11-11 Nod Linger Mimzie Ducter additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const nod = catalog.getApp('nod-desktop');
  assert.equal(nod.name, 'Nod');
  assert.equal(nod.vendor, 'n8n GmbH');
  assert.equal(nod.vendor_id, 'n8n');
  assert.equal(nod.product_id, 'nod');
  assert.notEqual(nod.product_id, catalog.getApp('n8n').product_id);
  assert.equal(nod.vendor_id, catalog.getApp('n8n').vendor_id);
  assert.equal(nod.type, '通用任务 Agent');
  assert.deepEqual(nod.interfaces, ['GUI']);
  assert.deepEqual(nod.platforms, ['macOS', 'Windows']);
  assert.equal(nod.icon, 'icons/nod.svg');
  assert.equal(source['nod-desktop'].source_model, 'open-source');
  assert.equal(source['nod-desktop'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('nod-desktop').notes, /nod-v0\.6\.1/);
  assert.equal(catalog.getApp('nod-cli'), undefined);
  assert.equal(catalog.getApp('nod-web'), undefined);

  const linger = catalog.getApp('linger-desktop');
  assert.equal(linger.vendor_id, 'simplexai-labs');
  assert.deepEqual(linger.interfaces, ['GUI']);
  assert.deepEqual(linger.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(linger.icon, 'icons/linger.svg');
  assert.equal(source['linger-desktop'].source_model, 'source-available');
  assert.equal(source['linger-desktop'].license, 'LicenseRef-Linger');
  assert.match(catalog.getEvidence('linger-desktop').notes, /desktop-v0\.1\.0/);
  assert.equal(catalog.getApp('linger-cli'), undefined);

  const mimzie = catalog.getApp('mimzie-desktop');
  assert.equal(mimzie.vendor, 'Mimzie, Inc.');
  assert.equal(mimzie.type, '办公智能体');
  assert.deepEqual(mimzie.interfaces, ['GUI']);
  assert.deepEqual(mimzie.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(mimzie.icon, '');
  assert.equal(source['mimzie-desktop'], undefined);
  assert.equal(commercial['mimzie-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('mimzie-desktop').notes, /0\.1\.5/);

  const desk = catalog.getApp('ducter-desktop');
  const cli = catalog.getApp('ducter-cli');
  assert.equal(desk.product_id, cli.product_id);
  assert.equal(desk.vendor_id, 'wey-gu');
  assert.deepEqual(desk.interfaces, ['GUI']);
  assert.deepEqual(desk.platforms, ['macOS']);
  assert.deepEqual(cli.interfaces, ['CLI']);
  assert.deepEqual(cli.platforms, ['macOS', 'Linux']);
  assert.equal(desk.icon, 'icons/ducter.png');
  assert.match(desk.svg_status, /PNG/);
  assert.equal(source['ducter-desktop'].license, 'Apache-2.0');
  assert.equal(source['ducter-cli'].license, 'Apache-2.0');
  assert.equal(source['ducter-desktop'].classification, 'agent-client-application');
  assert.match(catalog.getEvidence('ducter-desktop').notes, /v0\.0\.15/);
  assert.equal(catalog.getApp('ducter-ios'), undefined);
  assert.equal(catalog.getApp('ducter-android'), undefined);
});

test('2026-11-12 Buzz and kwant additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const buzz = catalog.getApp('buzz-desktop');
  assert.equal(buzz.name, 'Buzz');
  assert.equal(buzz.vendor, 'Block, Inc.');
  assert.equal(buzz.vendor_id, 'block');
  assert.equal(buzz.product_id, 'buzz');
  assert.equal(buzz.type, '通用任务 Agent');
  assert.deepEqual(buzz.interfaces, ['GUI']);
  assert.deepEqual(buzz.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(buzz.icon, 'icons/buzz.svg');
  assert.equal(source['buzz-desktop'].source_model, 'open-source');
  assert.equal(source['buzz-desktop'].license, 'Apache-2.0');
  assert.equal(source['buzz-desktop'].classification, 'application');
  assert.match(catalog.getEvidence('buzz-desktop').notes, /v1\.0\.0/);
  assert.equal(catalog.getApp('buzz-cli'), undefined);
  assert.equal(catalog.getApp('buzz-web'), undefined);
  assert.equal(commercial['buzz-desktop'], undefined);

  const desk = catalog.getApp('kwant-desktop');
  const web = catalog.getApp('kwant-web');
  assert.equal(desk.name, 'kwant');
  assert.equal(web.name, 'kwant');
  assert.equal(desk.product_id, web.product_id);
  assert.equal(desk.vendor, 'Oleksandr Ivanchenko');
  assert.equal(desk.vendor_id, 'alexsergivan');
  assert.deepEqual(desk.aliases, ['kwnt']);
  assert.equal(desk.type, '通用任务 Agent');
  assert.deepEqual(desk.interfaces, ['GUI']);
  assert.deepEqual(desk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.deepEqual(web.interfaces, ['Web']);
  assert.deepEqual(web.platforms, ['Web']);
  assert.equal(web.web_domain_status, 'self-hosted');
  assert.deepEqual(web.web_domains, []);
  assert.equal(desk.icon, 'icons/kwant.svg');
  assert.equal(web.icon, 'icons/kwant.svg');
  assert.equal(source['kwant-desktop'].license, 'AGPL-3.0');
  assert.equal(source['kwant-web'].license, 'AGPL-3.0');
  assert.equal(source['kwant-desktop'].source_model, 'open-source');
  assert.equal(source['kwant-desktop'].classification, 'application');
  assert.match(catalog.getEvidence('kwant-desktop').notes, /0\.9\.0/);
  assert.match(catalog.getEvidence('kwant-web').notes, /self-hosted|自托管/);
  assert.equal(catalog.getApp('kwant-cli'), undefined);
  assert.equal(catalog.getApp('kwant-ios'), undefined);
  assert.equal(commercial['kwant-desktop'], undefined);
});

test('2026-11-16 daily additions keep distinct products and verified forms', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const rakazoDesk = catalog.getApp('rakazo-desktop');
  const rakazoWeb = catalog.getApp('rakazo-web');
  assert.equal(rakazoDesk.name, 'Rakazo');
  assert.equal(rakazoWeb.name, 'Rakazo');
  assert.equal(rakazoDesk.vendor, 'Inbox Zero Inc.');
  assert.equal(rakazoDesk.vendor_id, 'inbox-zero');
  assert.equal(rakazoDesk.product_id, rakazoWeb.product_id);
  assert.equal(rakazoDesk.product_id, 'rakazo');
  assert.equal(rakazoDesk.type, '通用任务 Agent');
  assert.deepEqual(rakazoDesk.interfaces, ['GUI']);
  assert.deepEqual(rakazoDesk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(rakazoDesk.website, 'https://rakazo.com');
  assert.deepEqual(rakazoWeb.interfaces, ['Web']);
  assert.deepEqual(rakazoWeb.platforms, ['Web']);
  assert.equal(rakazoWeb.web_domain_status, 'verified');
  assert.deepEqual(rakazoWeb.web_domains, ['app.rakazo.com']);
  assert.equal(rakazoDesk.icon, '');
  assert.equal(rakazoWeb.icon, '');
  assert.match(rakazoDesk.svg_status, /缺失/);
  assert.match(rakazoWeb.svg_status, /缺失/);
  assert.equal(source['rakazo-desktop'].license, 'Apache-2.0');
  assert.equal(source['rakazo-web'].license, 'Apache-2.0');
  assert.equal(source['rakazo-desktop'].source_model, 'open-source');
  assert.equal(source['rakazo-desktop'].classification, 'application');
  assert.match(catalog.getEvidence('rakazo-desktop').notes, /v0\.11\.0/);
  assert.match(catalog.getEvidence('rakazo-web').notes, /app\.rakazo\.com/);
  assert.equal(catalog.getApp('rakazo-cli'), undefined);
  assert.equal(catalog.getApp('rakazo-ios'), undefined);
  assert.equal(commercial['rakazo-desktop'].offer, 'paid-service');
  assert.notEqual(rakazoDesk.product_id, catalog.getApp('openclaw-desktop').product_id);

  const caveDesk = catalog.getApp('caveman-code-desktop');
  const caveWeb = catalog.getApp('caveman-code-web');
  assert.equal(caveDesk.name, 'Caveman Code');
  assert.equal(caveWeb.name, 'Caveman Code');
  assert.equal(caveDesk.vendor, 'Caveman Labs, Inc.');
  assert.equal(caveDesk.vendor_id, 'caveman-labs');
  assert.equal(caveDesk.product_id, caveWeb.product_id);
  assert.equal(caveDesk.product_id, 'caveman-code');
  assert.equal(caveDesk.type, 'AI 编程');
  assert.deepEqual(caveDesk.interfaces, ['GUI']);
  assert.deepEqual(caveDesk.platforms, ['macOS']);
  assert.equal(caveDesk.website, 'https://caveman.so');
  assert.deepEqual(caveWeb.interfaces, ['Web']);
  assert.equal(caveWeb.web_domain_status, 'verified');
  assert.deepEqual(caveWeb.web_domains, ['app.caveman.so']);
  assert.equal(caveDesk.icon, '');
  assert.equal(caveWeb.icon, '');
  assert.match(caveDesk.svg_status, /缺失/);
  assert.equal(source['caveman-code-desktop'], undefined);
  assert.equal(source['caveman-code-web'], undefined);
  assert.match(catalog.getEvidence('caveman-code-desktop').notes, /0\.1\.5/);
  assert.match(catalog.getEvidence('caveman-code-web').notes, /app\.caveman\.so/);
  assert.equal(catalog.getApp('caveman-code-cli'), undefined);
  assert.equal(catalog.getApp('caveman-cli'), undefined);
  assert.equal(catalog.getApp('caveman-desktop'), undefined);
  assert.equal(commercial['caveman-code-desktop'].offer, 'paid-service');

  const timonDesk = catalog.getApp('timon-desktop');
  const timonWeb = catalog.getApp('timon-web');
  assert.equal(timonDesk.name, 'Timon');
  assert.equal(timonWeb.name, 'Timon');
  assert.equal(timonDesk.vendor, 'PUBLIKO, SASU');
  assert.equal(timonDesk.vendor_id, 'publiko');
  assert.equal(timonDesk.product_id, timonWeb.product_id);
  assert.equal(timonDesk.product_id, 'timon');
  assert.equal(timonDesk.type, '智能体与工作流');
  assert.deepEqual(timonDesk.interfaces, ['GUI']);
  assert.deepEqual(timonDesk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(timonDesk.website, 'https://timon-ai.com/');
  assert.deepEqual(timonWeb.interfaces, ['Web']);
  assert.equal(timonWeb.web_domain_status, 'self-hosted');
  assert.deepEqual(timonWeb.web_domains, []);
  assert.equal(timonDesk.icon, '');
  assert.equal(timonWeb.icon, '');
  assert.match(timonDesk.svg_status, /缺失/);
  assert.equal(source['timon-desktop'].license, 'AGPL-3.0');
  assert.equal(source['timon-web'].license, 'AGPL-3.0');
  assert.equal(source['timon-desktop'].source_model, 'open-source');
  assert.equal(source['timon-desktop'].classification, 'application');
  assert.match(catalog.getEvidence('timon-desktop').notes, /v0\.1\.8/);
  assert.match(catalog.getEvidence('timon-web').notes, /self-hosted|自托管/);
  assert.equal(catalog.getApp('timon-cli'), undefined);
  assert.equal(catalog.getApp('timon-ios'), undefined);
  assert.equal(commercial['timon-desktop'], undefined);
  assert.notEqual(timonDesk.product_id, catalog.getApp('pilotdeck-desktop').product_id);
  assert.notEqual(timonDesk.product_id, catalog.getApp('agency-orchestrator-desktop').product_id);
  assert.notEqual(rakazoDesk.product_id, catalog.getApp('grok-bot-desktop').product_id);

  assert(catalog.getApp('grok-bot-desktop'));
  assert(catalog.getApp('youart-desktop'));
  assert.equal(catalog.getApp('qorqbot-desktop'), undefined);
});

test('2026-11-17 CopilotKit OpenBot desktop is distinct from Nightly Labs OpenBot', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));
  const app = catalog.getApp('copilotkit-openbot-desktop');
  const nightly = catalog.getApp('openbot-desktop');
  assert.equal(app.name, 'OpenBot');
  assert.equal(app.vendor, 'CopilotKit');
  assert.equal(app.vendor_id, 'copilotkit');
  assert.equal(app.product_id, 'copilotkit-openbot');
  assert.equal(app.type, '通用任务 Agent');
  assert.equal(app.website, 'https://open.bot/');
  assert.deepEqual(app.interfaces, ['GUI']);
  assert.deepEqual(app.platforms, ['macOS', 'Windows']);
  assert.equal(app.icon, '');
  assert.match(app.svg_status, /^缺失/);
  assert(app.aliases.includes('CopilotKit OpenBot'));
  assert.equal(app.vendor_id, catalog.getApp('openmuse-web').vendor_id);
  assert.equal(app.vendor_id, catalog.getApp('openduet-web').vendor_id);
  assert.notEqual(app.product_id, catalog.getApp('openmuse-web').product_id);
  assert.notEqual(app.product_id, catalog.getApp('openduet-web').product_id);
  assert.notEqual(app.id, nightly.id);
  assert.notEqual(app.product_id, nightly.product_id);
  assert.notEqual(app.vendor_id, nightly.vendor_id);
  assert.notEqual(app.website, nightly.website);
  assert.notEqual(app.icon, nightly.icon);
  assert.equal(source['copilotkit-openbot-desktop'].source_model, 'open-source');
  assert.equal(source['copilotkit-openbot-desktop'].license, 'MIT');
  assert.equal(source['copilotkit-openbot-desktop'].classification, 'application');
  assert.equal(source['copilotkit-openbot-desktop'].repository_url, 'https://github.com/CopilotKit/OpenBot');
  assert.notEqual(source['copilotkit-openbot-desktop'].license, source['openbot-desktop'].license);
  assert.match(catalog.getEvidence('copilotkit-openbot-desktop').notes, /v1\.0\.3/);
  assert.match(catalog.getEvidence('copilotkit-openbot-desktop').notes, /v1\.1\.0-rc\.1/);
  assert.match(catalog.getEvidence('copilotkit-openbot-desktop').notes, /Nightly Labs/);
  assert.match(catalog.getEvidence('copilotkit-openbot-desktop').notes, /openbot-3/);
  assert.equal(catalog.getApp('copilotkit-openbot-web'), undefined);
  assert.equal(catalog.getApp('copilotkit-openbot-ios'), undefined);
  assert.equal(catalog.getApp('copilotkit-openbot-android'), undefined);
  assert.equal(commercial['copilotkit-openbot-desktop'].offer, 'paid-service');
});

test('2026-11-18 Kilo Desktop, Lumo and Hako additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const kiloDesk = catalog.getApp('kilo-code-desktop');
  assert.equal(kiloDesk.name, 'Kilo Desktop');
  assert.equal(kiloDesk.vendor, 'Kilo Code');
  assert.equal(kiloDesk.vendor_id, 'kilo-code');
  assert.equal(kiloDesk.product_id, catalog.getApp('kilo-code-cli').product_id);
  assert.equal(kiloDesk.product_id, catalog.getApp('kilo-code-ide').product_id);
  assert.equal(kiloDesk.type, 'AI 编程');
  assert.deepEqual(kiloDesk.interfaces, ['GUI']);
  assert.deepEqual(kiloDesk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(kiloDesk.icon, 'icons/kilo-code.svg');
  assert.equal(source['kilo-code-desktop'].source_model, 'source-available');
  assert.equal(source['kilo-code-desktop'].license, 'OCVSAL-1.0');
  assert.equal(source['kilo-code-desktop'].classification, 'application');
  assert.equal(source['kilo-code-desktop'].repository_url, 'https://github.com/Kilo-Org/kilo-desktop');
  assert.match(catalog.getEvidence('kilo-code-desktop').notes, /v1\.0\.0/);
  assert.match(catalog.getEvidence('kilo-code-desktop').notes, /Apple Silicon/);
  assert.equal(catalog.getApp('kilo-code-cloud'), undefined);
  assert.equal(catalog.getApp('kilo-code-slack'), undefined);
  assert.equal(catalog.getApp('kilo-code-mobile'), undefined);
  assert.equal(catalog.getApp('kilo-code-jetbrains'), undefined);
  assert.equal(commercial['kilo-code-desktop'], undefined);

  const lumoDesk = catalog.getApp('lumo-desktop');
  const lumoWeb = catalog.getApp('lumo-web');
  assert.equal(lumoDesk.name, 'Lumo');
  assert.equal(lumoWeb.name, 'Lumo');
  assert.equal(lumoDesk.product_id, lumoWeb.product_id);
  assert.equal(lumoDesk.vendor, 'Proton AG');
  assert.equal(lumoDesk.vendor_id, 'proton');
  assert.equal(lumoDesk.type, '通用任务 Agent');
  assert.equal(lumoWeb.type, '通用助手');
  assert.deepEqual(lumoDesk.interfaces, ['GUI']);
  assert.deepEqual(lumoDesk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.deepEqual(lumoWeb.interfaces, ['Web']);
  assert.deepEqual(lumoWeb.platforms, ['Web']);
  assert.equal(lumoWeb.web_domain_status, 'verified');
  assert.deepEqual(lumoWeb.web_domains, ['lumo.proton.me']);
  assert.equal(lumoDesk.icon, 'icons/lumo.svg');
  assert.equal(lumoWeb.icon, 'icons/lumo.svg');
  assert.equal(source['lumo-desktop'].license, 'GPL-3.0');
  assert.equal(source['lumo-desktop'].source_model, 'source-available');
  assert.equal(source['lumo-desktop'].classification, 'application');
  assert.equal(source['lumo-web'].license, 'GPL-3.0');
  assert.equal(source['lumo-web'].classification, 'application');
  assert.match(catalog.getEvidence('lumo-desktop').notes, /0\.5\.9/);
  assert.match(catalog.getEvidence('lumo-web').notes, /lumo\.proton\.me/);
  assert.equal(catalog.getApp('lumo-ios'), undefined);
  assert.equal(catalog.getApp('lumo-android'), undefined);
  assert.equal(commercial['lumo-desktop'].offer, 'paid-service');
  assert.equal(commercial['lumo-web'].offer, 'paid-service');

  const hako = catalog.getApp('hako-desktop');
  assert.equal(hako.name, 'Hako');
  assert.equal(hako.vendor, 'Eugeniu Vozoca');
  assert.equal(hako.vendor_id, 'hako');
  assert.equal(hako.product_id, 'hako');
  assert.equal(hako.type, 'AI 编程');
  assert.deepEqual(hako.interfaces, ['GUI']);
  assert.deepEqual(hako.platforms, ['macOS']);
  assert.equal(hako.icon, '');
  assert.match(hako.svg_status, /缺失/);
  assert.equal(source['hako-desktop'], undefined);
  assert.match(catalog.getEvidence('hako-desktop').notes, /不虚构 version|未给出可核验/);
  assert.equal(catalog.getApp('hako-ios'), undefined);
  assert.equal(catalog.getApp('hako-web'), undefined);
  assert.equal(commercial['hako-desktop'], undefined);
});

test('2026-11-19 dusk bot, Toone and S.space additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const dusk = catalog.getApp('dusk-bot-desktop');
  assert.equal(dusk.name, 'dusk bot');
  assert.equal(dusk.vendor, 'dusk bot');
  assert.equal(dusk.vendor_id, 'dusk-bot');
  assert.equal(dusk.product_id, 'dusk-bot');
  assert.equal(dusk.type, '通用任务 Agent');
  assert.deepEqual(dusk.interfaces, ['GUI']);
  assert.deepEqual(dusk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(dusk.icon, 'icons/dusk-bot.svg');
  assert.equal(source['dusk-bot-desktop'].source_model, 'source-available');
  assert.equal(source['dusk-bot-desktop'].license, 'PolyForm-Noncommercial-1.0.0');
  assert.equal(source['dusk-bot-desktop'].classification, 'application');
  assert.match(catalog.getEvidence('dusk-bot-desktop').notes, /v0\.2\.21/);
  assert.match(catalog.getEvidence('dusk-bot-desktop').notes, /不是开源|PolyForm/);
  assert.equal(catalog.getApp('dusk-bot-web'), undefined);
  assert.equal(catalog.getApp('dusk-bot-cli'), undefined);
  assert.equal(commercial['dusk-bot-desktop'], undefined);

  const toone = catalog.getApp('toone-desktop');
  assert.equal(toone.name, 'Toone');
  assert.equal(toone.vendor, 'Matheus Paranhos, trading as Toone');
  assert.equal(toone.vendor_id, 'toone');
  assert.equal(toone.product_id, 'toone');
  assert.equal(toone.type, '通用任务 Agent');
  assert.deepEqual(toone.interfaces, ['GUI']);
  assert.deepEqual(toone.platforms, ['macOS']);
  assert.equal(toone.icon, 'icons/toone.svg');
  assert.equal(source['toone-desktop'], undefined);
  assert.match(catalog.getEvidence('toone-desktop').notes, /1\.0\.81/);
  assert.equal(catalog.getApp('toone-web'), undefined);
  assert.equal(commercial['toone-desktop'], undefined);

  const desk = catalog.getApp('s-space-desktop');
  const web = catalog.getApp('s-space-web');
  assert.equal(desk.name, 'S.space');
  assert.equal(web.name, 'S.space');
  assert.equal(desk.product_id, web.product_id);
  assert.equal(desk.vendor, 'AG2AI, Inc.');
  assert.equal(desk.vendor_id, 'ag2ai');
  assert.equal(desk.type, '通用任务 Agent');
  assert.deepEqual(desk.interfaces, ['GUI']);
  assert.deepEqual(desk.platforms, ['macOS']);
  assert.deepEqual(web.interfaces, ['Web']);
  assert.deepEqual(web.platforms, ['Web']);
  assert.deepEqual(web.web_domains, ['s.space']);
  assert.equal(web.web_domain_status, 'verified');
  assert.equal(web.web_domain_verified_at, '2026-11-19');
  assert.equal(desk.icon, 'icons/s-space.svg');
  assert.equal(web.icon, 'icons/s-space.svg');
  assert.equal(source['s-space-desktop'], undefined);
  assert.equal(source['s-space-web'], undefined);
  assert.equal(catalog.getApp('sutando-desktop'), undefined);
  assert.match(catalog.getEvidence('s-space-desktop').notes, /semver|latest version/);
  assert.match(catalog.getEvidence('s-space-web').notes, /s\.space/);
  assert.equal(commercial['s-space-desktop'], undefined);
});

test('2026-11-20 daily catalog additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const fieldwork = catalog.getApp('fieldwork-code-desktop');
  assert.equal(fieldwork.name, 'Fieldwork Code');
  assert.equal(fieldwork.vendor, 'Fieldwork AI Inc.');
  assert.equal(fieldwork.vendor_id, 'fieldwork-ai');
  assert.equal(fieldwork.product_id, 'fieldwork-code');
  assert.equal(fieldwork.type, 'AI 编程');
  assert.deepEqual(fieldwork.interfaces, ['GUI']);
  assert.deepEqual(fieldwork.platforms, ['macOS', 'Windows']);
  assert.equal(fieldwork.icon, 'icons/fieldwork-code.svg');
  assert.equal(source['fieldwork-code-desktop'], undefined);
  assert.equal(catalog.getApp('fieldwork-code-web'), undefined);
  assert.equal(catalog.getApp('fieldwork-code-cli'), undefined);
  assert.equal(commercial['fieldwork-code-desktop'], undefined);

  const testspriteWeb = catalog.getApp('testsprite-web');
  const testspriteCli = catalog.getApp('testsprite-cli');
  assert.equal(testspriteWeb.name, 'TestSprite');
  assert.equal(testspriteCli.name, 'TestSprite');
  assert.equal(testspriteWeb.product_id, testspriteCli.product_id);
  assert.equal(testspriteWeb.vendor, 'TestSprite, Inc.');
  assert.equal(testspriteWeb.vendor_id, 'testsprite');
  assert.equal(testspriteWeb.type, 'AI 测试');
  assert.deepEqual(testspriteWeb.interfaces, ['Web']);
  assert.deepEqual(testspriteCli.interfaces, ['CLI']);
  assert.deepEqual(testspriteWeb.web_domains, ['www.testsprite.com']);
  assert.equal(testspriteWeb.web_domain_status, 'verified');
  assert.equal(testspriteWeb.icon, 'icons/testsprite.svg');
  assert.equal(testspriteCli.icon, 'icons/testsprite.svg');
  assert.equal(source['testsprite-cli'].source_model, 'open-source');
  assert.equal(source['testsprite-cli'].license, 'Apache-2.0');
  assert.equal(source['testsprite-web'], undefined);
  assert.match(catalog.getEvidence('testsprite-web').notes, /4\.0/);
  assert.match(catalog.getEvidence('testsprite-cli').notes, /v0\.17\.0/);
  assert.equal(catalog.getApp('testsprite-ide'), undefined);
  assert.equal(catalog.getApp('testsprite-ide-plugin'), undefined);

  const geminiDesktop = catalog.getApp('gemini-desktop');
  assert.equal(geminiDesktop.name, 'Gemini');
  assert.equal(geminiDesktop.product_id, catalog.getApp('gemini').product_id);
  assert.equal(geminiDesktop.vendor_id, 'google');
  assert.deepEqual(geminiDesktop.interfaces, ['GUI']);
  assert.deepEqual(geminiDesktop.platforms, ['macOS', 'Windows']);
  assert.equal(geminiDesktop.icon, 'icons/gemini.svg');
  assert.equal(catalog.getAppsByProduct('gemini').length, 2);
  assert.equal(source['gemini-desktop'], undefined);
  assert.notEqual(geminiDesktop.product_id, catalog.getApp('gemini-cli').product_id);

  const vibeDesktop = catalog.getApp('mistral-vibe-desktop');
  assert.equal(vibeDesktop.name, 'Mistral Vibe');
  assert.equal(vibeDesktop.product_id, catalog.getApp('mistral-vibe').product_id);
  assert.equal(vibeDesktop.vendor_id, 'mistral-ai');
  assert.deepEqual(vibeDesktop.interfaces, ['GUI']);
  assert.deepEqual(vibeDesktop.platforms, ['macOS', 'Windows']);
  assert.equal(vibeDesktop.icon, 'icons/mistral-vibe.svg');
  assert.equal(source['mistral-vibe-desktop'], undefined);
  assert.equal(catalog.getAppsByProduct('mistral-vibe').length, 4);

  const tecla = catalog.getApp('tecla-desktop');
  assert.equal(tecla.name, 'Tecla');
  assert.equal(tecla.vendor, 'Pipeless, Inc');
  assert.equal(tecla.vendor_id, 'pipeless');
  assert.equal(tecla.product_id, 'tecla');
  assert.deepEqual(tecla.interfaces, ['GUI']);
  assert.deepEqual(tecla.platforms, ['macOS']);
  assert.equal(tecla.icon, '');
  assert.match(tecla.svg_status, /缺失/);
  assert.equal(source['tecla-desktop'], undefined);
  assert.match(catalog.getEvidence('tecla-desktop').notes, /0\.1\.5/);
  assert.equal(catalog.getApp('tecla-web'), undefined);
});

test('2026-11-23 oovi Omi CLI OpenVorld Tamekoshi additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const oovi = catalog.getApp('oovi-desktop');
  assert.equal(oovi.name, 'oovi');
  assert.equal(oovi.vendor, 'Conuron');
  assert.equal(oovi.vendor_id, 'conuron');
  assert.equal(oovi.product_id, 'oovi');
  assert.equal(oovi.type, '通用任务 Agent');
  assert.deepEqual(oovi.interfaces, ['GUI']);
  assert.deepEqual(oovi.platforms, ['Windows']);
  assert.equal(oovi.icon, '');
  assert.match(oovi.svg_status, /缺失/);
  assert.match(catalog.getEvidence('oovi-desktop').notes, /0\.15\.3/);
  assert.equal(source['oovi-desktop'], undefined);
  assert.equal(commercial['oovi-desktop'].offer, 'paid-service');
  assert.equal(catalog.getApp('oovi-web'), undefined);
  assert.equal(catalog.getApp('oovi-android'), undefined);

  const cli = catalog.getApp('omi-cli');
  const ide = catalog.getApp('omi-ide');
  assert.equal(cli.name, 'Omi CLI');
  assert.equal(ide.name, 'Omi CLI');
  assert.equal(cli.product_id, ide.product_id);
  assert.equal(cli.vendor, 'SahooTek');
  assert.equal(cli.vendor_id, 'sahootek');
  assert.equal(cli.type, 'AI 编程');
  assert.deepEqual(cli.interfaces, ['CLI']);
  assert.deepEqual(ide.interfaces, ['IDE 插件']);
  assert.deepEqual(cli.platforms, ['macOS', 'Linux']);
  assert.deepEqual(ide.platforms, ['macOS', 'Linux']);
  assert.match(catalog.getEvidence('omi-cli').notes, /0\.5\.0/);
  assert.match(catalog.getEvidence('omi-ide').notes, /omi-cli-0\.4\.0\.vsix/);
  assert.equal(source['omi-cli'], undefined);
  assert.equal(source['omi-ide'], undefined);
  assert.equal(commercial['omi-cli'].offer, 'paid-service');
  assert.equal(commercial['omi-ide'].offer, 'paid-service');
  assert.equal(catalog.getApp('omi-web'), undefined);
  assert.notEqual(cli.product_id, 'buzz');

  const openvorld = catalog.getApp('openvorld-desktop');
  assert.equal(openvorld.name, 'OpenVorld');
  assert.equal(openvorld.vendor, 'OpenVorld');
  assert.equal(openvorld.vendor_id, 'openvorld');
  assert.equal(openvorld.product_id, 'openvorld');
  assert.equal(openvorld.type, '通用任务 Agent');
  assert.deepEqual(openvorld.interfaces, ['GUI']);
  assert.deepEqual(openvorld.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(openvorld.icon, 'icons/openvorld.svg');
  assert.equal(source['openvorld-desktop'].license, 'MIT');
  assert.equal(source['openvorld-desktop'].source_model, 'open-source');
  assert.equal(source['openvorld-desktop'].classification, 'application');
  assert.match(catalog.getEvidence('openvorld-desktop').notes, /v0\.19\.5/);
  assert.notEqual(openvorld.product_id, catalog.getApp('buzz-desktop').product_id);
  assert.equal(catalog.getApp('openvorld-web'), undefined);
  assert.equal(commercial['openvorld-desktop'], undefined);

  const tame = catalog.getApp('tamekoshi-desktop');
  assert.equal(tame.name, 'Tamekoshi');
  assert.equal(tame.vendor, 'kumanaya');
  assert.equal(tame.vendor_id, 'kumanaya');
  assert.equal(tame.product_id, 'tamekoshi');
  assert.equal(tame.type, '通用任务 Agent');
  assert.deepEqual(tame.interfaces, ['GUI']);
  assert.deepEqual(tame.platforms, ['Windows', 'Linux']);
  assert.equal(tame.icon, 'icons/tamekoshi.svg');
  assert.match(catalog.getEvidence('tamekoshi-desktop').notes, /0\.1\.2/);
  assert(!tame.platforms.includes('macOS'));
  assert.equal(source['tamekoshi-desktop'], undefined);
  assert.equal(commercial['tamekoshi-desktop'], undefined);
  assert.equal(catalog.getApp('tamekoshi-web'), undefined);
});

test('2026-11-24 Chat with Work, Omi Work, MinGent and Pi Bot additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const cwwWeb = catalog.getApp('chat-with-work-web');
  const cwwDesk = catalog.getApp('chat-with-work-desktop');
  assert.equal(cwwWeb.name, 'Chat with Work');
  assert.equal(cwwDesk.name, 'Chat with Work');
  assert.equal(cwwWeb.product_id, cwwDesk.product_id);
  assert.equal(cwwWeb.vendor_id, 'plentylabs');
  assert.equal(cwwWeb.vendor, 'PlentyLabs UG (haftungsbeschränkt) & Co. KG');
  assert.equal(cwwWeb.type, '通用任务 Agent');
  assert.deepEqual(cwwWeb.interfaces, ['Web']);
  assert.deepEqual(cwwWeb.platforms, ['Web']);
  assert.equal(cwwWeb.web_domain_status, 'verified');
  assert.deepEqual(cwwWeb.web_domains, ['chatwithwork.com']);
  assert.deepEqual(cwwDesk.interfaces, ['GUI']);
  assert.deepEqual(cwwDesk.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(cwwWeb.icon, 'icons/chat-with-work.svg');
  assert.equal(cwwDesk.icon, 'icons/chat-with-work.svg');
  assert.equal(source['chat-with-work-desktop'].source_model, 'source-available');
  assert.equal(source['chat-with-work-desktop'].license, 'GPL-3.0');
  assert.equal(source['chat-with-work-web'], undefined);
  assert.match(catalog.getEvidence('chat-with-work-desktop').notes, /v0\.20\.0/);
  assert.equal(catalog.getApp('chat-with-work-cli'), undefined);
  assert.equal(commercial['chat-with-work-web'].offer, 'paid-service');
  assert.equal(commercial['chat-with-work-desktop'].offer, 'paid-service');

  const omi = catalog.getApp('omi-work-web');
  assert.equal(omi.name, 'Omi Work');
  assert.equal(omi.vendor, 'SahooTek');
  assert.equal(omi.vendor_id, 'sahootek');
  assert.equal(omi.product_id, 'omi-work');
  assert.deepEqual(omi.interfaces, ['Web']);
  assert.deepEqual(omi.web_domains, ['work.builditomi.com']);
  assert.equal(omi.web_domain_status, 'verified');
  assert.equal(omi.icon, '');
  assert.match(omi.svg_status, /缺失/);
  assert(catalog.getApp('omi-cli'));
  assert(catalog.getApp('omi-ide'));
  assert.equal(catalog.getApp('omi-work-chrome'), undefined);
  assert.equal(source['omi-work-web'], undefined);
  assert.equal(commercial['omi-work-web'].offer, 'paid-service');
  assert.match(catalog.getEvidence('omi-work-web').notes, /semver|未公布/);

  const mingent = catalog.getApp('mingent-desktop');
  assert.equal(mingent.name, 'MinGent');
  assert.equal(mingent.vendor, 'MinGent');
  assert.equal(mingent.vendor_id, 'mingent');
  assert.deepEqual(mingent.interfaces, ['GUI']);
  assert.deepEqual(mingent.platforms, ['Windows']);
  assert.equal(mingent.icon, 'icons/mingent.svg');
  assert.equal(source['mingent-desktop'].source_model, 'open-source');
  assert.equal(source['mingent-desktop'].license, 'MIT');
  assert.match(catalog.getEvidence('mingent-desktop').notes, /v1\.7\.0/);
  assert.equal(commercial['mingent-desktop'], undefined);

  const pibot = catalog.getApp('pi-bot-desktop');
  assert.equal(pibot.name, 'Pi Bot');
  assert.equal(pibot.vendor, 'Pi Bot');
  assert.equal(pibot.vendor_id, 'pibot');
  assert.deepEqual(pibot.aliases, ['PiBot']);
  assert.deepEqual(pibot.interfaces, ['GUI']);
  assert.deepEqual(pibot.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(pibot.icon, 'icons/pi-bot.svg');
  assert.equal(source['pi-bot-desktop'].source_model, 'open-source');
  assert.equal(source['pi-bot-desktop'].license, 'Apache-2.0');
  assert.match(catalog.getEvidence('pi-bot-desktop').notes, /v0\.0\.3/);
  assert.equal(catalog.getApp('pi-bot-android'), undefined);
  assert.equal(catalog.getApp('pi-bot-runner'), undefined);
  assert.equal(commercial['pi-bot-desktop'], undefined);
});

test('2026-11-25 Granular and Fleetify desktop additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const granular = catalog.getApp('granular-desktop');
  assert.equal(granular.name, 'Granular');
  assert.equal(granular.vendor, 'Granular');
  assert.equal(granular.vendor_id, 'granular');
  assert.equal(granular.product_id, 'granular');
  assert.equal(granular.type, '通用任务 Agent');
  assert.deepEqual(granular.interfaces, ['GUI']);
  assert.deepEqual(granular.platforms, ['macOS', 'Windows']);
  assert.equal(granular.icon, '');
  assert.equal(granular.svg_status, '缺失：未找到并验证可用的纯矢量 SVG');
  assert.equal(granular.web_domain_status, 'not-applicable');
  assert.equal(source['granular-desktop'], undefined);
  assert.equal(commercial['granular-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('granular-desktop').notes, /v0\.7\.4/);
  assert.match(catalog.getEvidence('granular-desktop').notes, /v0\.7\.1/);
  assert.equal(catalog.getApp('granular-web'), undefined);
  assert.equal(catalog.getApp('granular-cli'), undefined);

  const fleetify = catalog.getApp('fleetify-desktop');
  assert.equal(fleetify.name, 'Fleetify');
  assert.equal(fleetify.vendor, 'Fleetify');
  assert.equal(fleetify.vendor_id, 'fleetify');
  assert.equal(fleetify.product_id, 'fleetify');
  assert.equal(fleetify.type, 'AI 编程');
  assert.deepEqual(fleetify.interfaces, ['GUI']);
  assert.deepEqual(fleetify.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(fleetify.icon, 'icons/fleetify.svg');
  assert.equal(fleetify.svg_status, '已验证 SVG · 官方素材');
  assert.equal(source['fleetify-desktop'].source_model, 'open-source');
  assert.equal(source['fleetify-desktop'].license, 'Apache-2.0');
  assert.equal(source['fleetify-desktop'].classification, 'application');
  assert.equal(commercial['fleetify-desktop'], undefined);
  assert.match(catalog.getEvidence('fleetify-desktop').notes, /v0\.3\.2/);
  assert.equal(catalog.getApp('fleetify-web'), undefined);
  assert.equal(catalog.getApp('fleetify-cli'), undefined);
});

test('2026-11-30 weekly catalog additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));
  const chinese = catalog.getCollection('chinese_agents');

  const pax = catalog.getApp('pax-cli');
  assert.equal(pax.name, 'Pax');
  assert.equal(pax.vendor, 'Pydantic Services Inc.');
  assert.equal(pax.vendor_id, 'pydantic');
  assert.equal(pax.product_id, 'pax');
  assert.equal(pax.type, 'AI 编程');
  assert.deepEqual(pax.interfaces, ['CLI']);
  assert.deepEqual(pax.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(pax.icon, 'icons/pax.svg');
  assert.equal(pax.svg_status, '已验证 SVG · 图标库');
  assert.equal(pax.web_domain_status, 'not-applicable');
  assert.equal(source['pax-cli'].source_model, 'open-source');
  assert.equal(source['pax-cli'].license, 'MIT');
  assert.equal(source['pax-cli'].classification, 'application');
  assert.equal(commercial['pax-cli'], undefined);
  assert.match(catalog.getEvidence('pax-cli').notes, /0\.77\.0/);
  assert.equal(catalog.getApp('pax-web'), undefined);

  const hub = catalog.getApp('hub-web');
  assert.equal(hub.name, 'Hub');
  assert.equal(hub.vendor, 'Icons8 LLC');
  assert.equal(hub.vendor_id, 'icons8');
  assert.equal(hub.product_id, 'hub');
  assert.equal(hub.type, 'AI 编程');
  assert.deepEqual(hub.interfaces, ['Web']);
  assert.deepEqual(hub.platforms, ['Web']);
  assert.equal(hub.icon, 'icons/hub.svg');
  assert.equal(hub.svg_status, '已验证 SVG · 官方素材');
  assert.equal(hub.web_domain_status, 'self-hosted');
  assert.deepEqual(hub.web_domains, []);
  assert.equal(source['hub-web'].license, 'Apache-2.0');
  assert.equal(commercial['hub-web'], undefined);
  assert.match(catalog.getEvidence('hub-web').notes, /v1\.11\.0/);
  assert.equal(catalog.getApp('hub-desktop'), undefined);
  assert.equal(catalog.getApp('hub-cli'), undefined);

  const myclaw = catalog.getApp('myclaw-web');
  assert.equal(myclaw.name, 'MyClaw');
  assert.equal(myclaw.vendor, 'MyClaw');
  assert.equal(myclaw.vendor_id, 'myclaw');
  assert.equal(myclaw.product_id, 'myclaw');
  assert.equal(myclaw.type, '通用任务 Agent');
  assert.deepEqual(myclaw.interfaces, ['Web']);
  assert.deepEqual(myclaw.web_domains, ['myclaw.ai']);
  assert.equal(myclaw.web_domain_status, 'verified');
  assert.equal(myclaw.icon, '');
  assert.equal(source['myclaw-web'], undefined);
  assert.equal(commercial['myclaw-web'].offer, 'paid-service');
  assert.notEqual(myclaw.product_id, catalog.getApp('openclaw-web').product_id);
  assert.match(catalog.getEvidence('myclaw-web').notes, /OpenClaw/);

  const stardust = catalog.getApp('stardust-desktop');
  assert.equal(stardust.name, '星尘 Agent');
  assert.equal(stardust.vendor, '开源小新');
  assert.equal(stardust.vendor_id, 'xiaoxin');
  assert.equal(stardust.product_id, 'stardust');
  assert.equal(stardust.type, 'AI 编程');
  assert.deepEqual(stardust.interfaces, ['GUI']);
  assert.deepEqual(stardust.platforms, ['macOS', 'Windows']);
  assert.equal(stardust.icon, 'icons/stardust.svg');
  assert.equal(source['stardust-desktop'].license, 'MIT');
  assert(chinese.some(app => app.id === 'stardust-desktop'));
  assert.match(catalog.getEvidence('stardust-desktop').notes, /v1\.2\.9/);
  assert.notEqual(stardust.product_id, catalog.getApp('t3-code-desktop').product_id);
  assert.equal(catalog.getApp('stardust-web'), undefined);

  const deskDesktop = catalog.getApp('deskfleet-desktop');
  const deskWeb = catalog.getApp('deskfleet-web');
  assert.equal(deskDesktop.name, 'DeskFleet');
  assert.equal(deskDesktop.vendor, 'Yet Another AI Ltd.');
  assert.equal(deskDesktop.product_id, 'deskfleet');
  assert.equal(deskWeb.product_id, 'deskfleet');
  assert.deepEqual(deskDesktop.interfaces, ['GUI']);
  assert.deepEqual(deskDesktop.platforms, ['macOS', 'Windows', 'Linux']);
  assert.deepEqual(deskWeb.interfaces, ['Web']);
  assert.deepEqual(deskWeb.web_domains, ['deskfleet.yetanother.ai']);
  assert.equal(deskWeb.web_domain_status, 'verified');
  assert.equal(source['deskfleet-desktop'].license, 'Apache-2.0');
  assert.equal(source['deskfleet-web'].license, 'Apache-2.0');
  assert.equal(commercial['deskfleet-desktop'], undefined);
  assert.equal(commercial['deskfleet-web'], undefined);
  assert.match(catalog.getEvidence('deskfleet-desktop').notes, /v0\.25\.0/);
  assert.equal(catalog.getApp('deskfleet-android'), undefined);
  assert.equal(catalog.getApp('deskfleet-ios'), undefined);

  const doodle = catalog.getApp('doodle-desktop');
  assert.equal(doodle.name, 'Doodle');
  assert.equal(doodle.vendor, 'Joshua Barrass');
  assert.equal(doodle.vendor_id, 'joshua-barrass');
  assert.equal(doodle.product_id, 'doodle');
  assert.equal(doodle.type, '通用任务 Agent');
  assert.deepEqual(doodle.interfaces, ['GUI']);
  assert.deepEqual(doodle.platforms, ['Windows']);
  assert.equal(doodle.icon, 'icons/doodle.svg');
  assert.equal(doodle.svg_status, '已验证 SVG · 官方素材');
  assert.equal(source['doodle-desktop'], undefined);
  assert.equal(commercial['doodle-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('doodle-desktop').notes, /build\.25/);
  assert.equal(catalog.getApp('doodle-web'), undefined);
});

test('2026-12-03 Doubao Work independent product', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));
  const chinese = catalog.getCollection('chinese_agents');

  const desktop = catalog.getApp('doubao-work-desktop');
  const web = catalog.getApp('doubao-work-web');
  const chat = catalog.getApp('doubao');
  const chatDesktop = catalog.getApp('doubao-desktop');

  assert.equal(desktop.name, '豆包工作');
  assert.equal(web.name, '豆包工作');
  assert.equal(desktop.vendor, '字节跳动 ByteDance');
  assert.equal(desktop.vendor_id, 'bytedance');
  assert.equal(desktop.product_id, 'doubao-work');
  assert.equal(web.product_id, 'doubao-work');
  assert.notEqual(desktop.product_id, chat.product_id);
  assert.notEqual(desktop.product_id, chatDesktop.product_id);
  assert.equal(desktop.type, '通用任务 Agent');
  assert.deepEqual(desktop.interfaces, ['GUI']);
  assert.deepEqual(desktop.platforms, ['macOS', 'Windows']);
  assert.deepEqual(web.interfaces, ['Web']);
  assert.deepEqual(web.platforms, ['Web']);
  assert.deepEqual(web.web_domains, ['www.doubao.com']);
  assert.equal(web.web_domain_status, 'verified');
  assert.equal(desktop.icon, 'icons/doubao-work.png');
  assert.equal(web.icon, 'icons/doubao-work.png');
  assert.match(desktop.svg_status, /PNG/);
  assert.match(desktop.svg_status, /未收录 SVG/);
  assert(!chatDesktop.aliases.includes('豆包工作'));
  assert(desktop.aliases.includes('Doubao Work'));
  assert(chinese.some(app => app.id === 'doubao-work-desktop'));
  assert(chinese.some(app => app.id === 'doubao-work-web'));
  assert.equal(source['doubao-work-desktop'], undefined);
  assert.equal(source['doubao-work-web'], undefined);
  assert.equal(commercial['doubao-work-desktop'].offer, 'paid-service');
  assert.equal(commercial['doubao-work-web'].offer, 'paid-service');
  assert.match(catalog.getEvidence('doubao-work-desktop').notes, /2\.39\.17/);
  assert.match(catalog.getEvidence('doubao-work-desktop').notes, /2\.38\.25/);
  assert.match(catalog.getEvidence('doubao-work-desktop').notes, /1044603/);
  assert.equal(catalog.getApp('doubao-work-cli'), undefined);
});

test('2026-12-14 weekly: Lumo Code, bubugx Lumo workbench, Phasor and Hermes 1.0 evidence', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const lumoCode = catalog.getApp('lumo-code-cli');
  assert.equal(lumoCode.name, 'Lumo Code');
  assert.equal(lumoCode.vendor, 'Proton AG');
  assert.equal(lumoCode.vendor_id, 'proton');
  assert.equal(lumoCode.product_id, catalog.getApp('lumo-desktop').product_id);
  assert.equal(lumoCode.product_id, catalog.getApp('lumo-web').product_id);
  assert.equal(lumoCode.type, 'AI 编程');
  assert.deepEqual(lumoCode.interfaces, ['CLI']);
  assert.deepEqual(lumoCode.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(lumoCode.icon, 'icons/lumo.svg');
  assert.match(lumoCode.svg_status, /沿用已核验官方品牌 SVG/);
  assert.equal(source['lumo-code-cli'].source_model, 'open-source');
  assert.equal(source['lumo-code-cli'].license, 'GPL-3.0-or-later');
  assert.equal(source['lumo-code-cli'].classification, 'application');
  assert.equal(source['lumo-code-cli'].repository_url, 'https://github.com/ProtonLumo/lumo-code');
  assert.match(catalog.getEvidence('lumo-code-cli').notes, /0\.6\.7/);
  assert.match(catalog.getEvidence('lumo-code-cli').notes, /2026-12-10/);
  assert.equal(catalog.getApp('lumo-code-ide'), undefined);
  assert.equal(commercial['lumo-code-cli'].offer, 'paid-service');

  const workbench = catalog.getApp('lumo-workbench-desktop');
  assert.equal(workbench.name, 'Lumo');
  assert.equal(workbench.vendor, 'bubugx');
  assert.equal(workbench.vendor_id, 'bubugx');
  assert.equal(workbench.product_id, 'lumo-workbench');
  assert.notEqual(workbench.product_id, catalog.getApp('lumo-desktop').product_id);
  assert.equal(workbench.type, 'AI 编程');
  assert.deepEqual(workbench.interfaces, ['GUI']);
  assert.deepEqual(workbench.platforms, ['macOS', 'Windows']);
  assert.equal(workbench.icon, '');
  assert.match(workbench.svg_status, /缺失/);
  assert.equal(source['lumo-workbench-desktop'].source_model, 'open-source');
  assert.equal(source['lumo-workbench-desktop'].license, 'Apache-2.0');
  assert.equal(source['lumo-workbench-desktop'].repository_url, 'https://github.com/bubugx/lumo');
  assert.match(catalog.getEvidence('lumo-workbench-desktop').notes, /v0\.1\.68/);
  assert.match(catalog.getEvidence('lumo-workbench-desktop').notes, /Proton Lumo/);
  assert.equal(catalog.getApp('lumo-workbench-web'), undefined);
  assert.equal(catalog.getApp('lumo-workbench-android'), undefined);
  assert.equal(commercial['lumo-workbench-desktop'], undefined);

  const phasor = catalog.getApp('phasor-desktop');
  assert.equal(phasor.name, 'Phasor');
  assert.equal(phasor.vendor, 'emo-xiaoyu');
  assert.equal(phasor.vendor_id, 'emo-xiaoyu');
  assert.equal(phasor.product_id, 'phasor');
  assert.equal(phasor.type, 'AI 编程');
  assert.deepEqual(phasor.interfaces, ['GUI']);
  assert.deepEqual(phasor.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(phasor.icon, '');
  assert.match(phasor.svg_status, /缺失/);
  assert.equal(source['phasor-desktop'], undefined);
  assert.match(catalog.getEvidence('phasor-desktop').notes, /v0\.2\.0/);
  assert.match(catalog.getEvidence('phasor-desktop').notes, /LICENSE/);
  assert.equal(catalog.getApp('phasor-web'), undefined);
  assert.equal(commercial['phasor-desktop'], undefined);

  assert.equal(catalog.getApp('hermes-agent-cli').website, 'https://hermesagent.com');
  assert.equal(catalog.getApp('hermes-agent-desktop').website, 'https://hermesagent.com');
  assert.match(catalog.getEvidence('hermes-agent-cli').notes, /v1\.0\.3/);
  assert.match(catalog.getEvidence('hermes-agent-desktop').notes, /v1\.0\.3/);
  assert.match(catalog.getEvidence('hermes-agent-cli').notes, /The Olympus Release/);
  assert.equal(catalog.getApp('hermes-agent-web'), undefined);
  assert.equal(catalog.getApp('bond-desktop'), undefined);
});

test('2026-12-07 weekly catalog additions', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));
  const chinese = catalog.getCollection('chinese_agents');

  const freehandCli = catalog.getApp('freehand-cli');
  const freehandWeb = catalog.getApp('freehand-web');
  const freehandDesktop = catalog.getApp('freehand-desktop');
  assert.equal(freehandCli.name, 'Freehand');
  assert.equal(freehandCli.vendor, 'Microsoft');
  assert.equal(freehandCli.vendor_id, 'microsoft');
  assert.equal(freehandCli.product_id, 'freehand');
  assert.equal(freehandWeb.product_id, 'freehand');
  assert.equal(freehandDesktop.product_id, 'freehand');
  assert.deepEqual(freehandCli.interfaces, ['CLI']);
  assert.deepEqual(freehandWeb.interfaces, ['Web']);
  assert.deepEqual(freehandDesktop.interfaces, ['GUI']);
  assert.deepEqual(freehandCli.platforms, ['macOS', 'Linux']);
  assert.deepEqual(freehandDesktop.platforms, ['macOS', 'Linux']);
  assert.equal(freehandWeb.web_domain_status, 'self-hosted');
  assert.deepEqual(freehandWeb.web_domains, []);
  assert.equal(freehandCli.icon, 'icons/freehand.svg');
  assert.equal(source['freehand-cli'].license, 'MIT');
  assert.equal(source['freehand-web'].license, 'MIT');
  assert.equal(source['freehand-desktop'].license, 'MIT');
  assert.equal(commercial['freehand-cli'], undefined);
  assert.match(catalog.getEvidence('freehand-cli').notes, /v0\.1\.3/);
  assert.match(catalog.getEvidence('freehand-desktop').notes, /未签名预览/);
  assert.equal(catalog.getApp('freehand-windows'), undefined);

  const sodu = catalog.getApp('soduwork-desktop');
  assert.equal(sodu.name, 'SoduWork');
  assert.equal(sodu.vendor, 'MDiRi');
  assert.equal(sodu.vendor_id, 'mdiri');
  assert.equal(sodu.product_id, 'soduwork');
  assert.deepEqual(sodu.interfaces, ['GUI']);
  assert.deepEqual(sodu.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(sodu.icon, 'icons/soduwork.png');
  assert.match(sodu.svg_status, /PNG/);
  assert.match(sodu.svg_status, /未收录 SVG/);
  assert.equal(source['soduwork-desktop'].license, 'MIT');
  assert.equal(commercial['soduwork-desktop'], undefined);
  assert(chinese.some(app => app.id === 'soduwork-desktop'));
  assert.match(catalog.getEvidence('soduwork-desktop').notes, /v1\.13\.22/);
  assert.equal(catalog.getApp('soduwork-web'), undefined);

  const miraDesktop = catalog.getApp('mira-desktop');
  const miraCli = catalog.getApp('mira-cli');
  assert.equal(miraDesktop.name, 'Mira');
  assert.equal(miraDesktop.vendor, 'Mirasim, Inc.');
  assert.equal(miraDesktop.vendor_id, 'mirasim');
  assert.equal(miraDesktop.product_id, 'mira');
  assert.equal(miraCli.product_id, 'mira');
  assert.deepEqual(miraDesktop.interfaces, ['GUI']);
  assert.deepEqual(miraCli.interfaces, ['CLI']);
  assert.deepEqual(miraDesktop.platforms, ['macOS', 'Windows', 'Linux']);
  assert.deepEqual(miraCli.platforms, ['macOS', 'Windows', 'Linux']);
  assert.equal(miraDesktop.icon, 'icons/mira.svg');
  assert(miraDesktop.aliases.includes('Mirasim'));
  assert.equal(source['mira-desktop'], undefined);
  assert.equal(source['mira-cli'], undefined);
  assert.equal(commercial['mira-desktop'].offer, 'paid-service');
  assert.equal(commercial['mira-cli'].offer, 'paid-service');
  assert.match(catalog.getEvidence('mira-desktop').notes, /0\.0\.875/);
  assert.equal(catalog.getApp('mira-web'), undefined);
  assert.equal(catalog.getApp('mira-ios'), undefined);

  const youjuWeb = catalog.getApp('youju-web');
  const youjuDesktop = catalog.getApp('youju-desktop');
  const lobster = catalog.getApp('lobsterai-desktop');
  assert.equal(youjuWeb.name, '有道有据');
  assert.equal(youjuDesktop.name, '有道有据');
  assert.equal(youjuWeb.vendor, '网易有道 NetEase Youdao');
  assert.equal(youjuWeb.vendor_id, 'netease-youdao');
  assert.equal(youjuWeb.product_id, 'youju');
  assert.equal(youjuDesktop.product_id, 'youju');
  assert.notEqual(youjuDesktop.product_id, lobster.product_id);
  assert.deepEqual(youjuWeb.interfaces, ['Web']);
  assert.deepEqual(youjuDesktop.interfaces, ['GUI']);
  assert.deepEqual(youjuDesktop.platforms, ['macOS', 'Windows']);
  assert.deepEqual(youjuWeb.web_domains, ['ju.youdao.com']);
  assert.equal(youjuWeb.web_domain_status, 'verified');
  assert.equal(youjuWeb.icon, 'icons/youju.svg');
  assert(youjuDesktop.aliases.includes('Youju'));
  assert(chinese.some(app => app.id === 'youju-web'));
  assert(chinese.some(app => app.id === 'youju-desktop'));
  assert.equal(source['youju-web'], undefined);
  assert.equal(source['youju-desktop'], undefined);
  assert.equal(commercial['youju-web'].offer, 'paid-service');
  assert.equal(commercial['youju-desktop'].offer, 'paid-service');
  assert.match(catalog.getEvidence('youju-desktop').notes, /0\.3\.23/);
  assert.equal(catalog.getApp('youju-android'), undefined);

  const obviousDesktop = catalog.getApp('obvious-desktop');
  const obviousWeb = catalog.getApp('obvious-web');
  assert.equal(obviousDesktop.name, 'Obvious');
  assert.equal(obviousDesktop.vendor, 'Flatfile, Inc.');
  assert.equal(obviousDesktop.vendor_id, 'flatfile');
  assert.equal(obviousDesktop.product_id, 'obvious');
  assert.equal(obviousWeb.product_id, 'obvious');
  assert.deepEqual(obviousDesktop.interfaces, ['GUI']);
  assert.deepEqual(obviousDesktop.platforms, ['macOS']);
  assert.deepEqual(obviousWeb.interfaces, ['Web']);
  assert.deepEqual(obviousWeb.web_domains, ['app.obvious.ai']);
  assert.equal(obviousWeb.web_domain_status, 'verified');
  assert.equal(obviousDesktop.icon, 'icons/obvious.svg');
  assert.equal(source['obvious-desktop'], undefined);
  assert.equal(source['obvious-web'], undefined);
  assert.equal(commercial['obvious-desktop'].offer, 'paid-service');
  assert.equal(commercial['obvious-web'].offer, 'paid-service');
  assert.equal(catalog.getApp('obvious-windows'), undefined);
  assert.equal(catalog.getApp('obvious-cli'), undefined);
});

test('v0.70 长亭百智云 is a sibling Chaitin product, not a MonkeyCode/MonkeyAI rename', async () => {
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));
  const chinese = catalog.getCollection('chinese_agents');
  const app = catalog.getApp('baizhi-cloud-web');
  assert.equal(app.name, '长亭百智云');
  assert.equal(app.vendor, '长亭科技 Chaitin');
  assert.equal(app.vendor_id, 'chaitin');
  assert.equal(app.product_id, 'baizhi-cloud');
  assert.notEqual(app.product_id, catalog.getApp('monkeycode-web').product_id);
  assert.notEqual(app.product_id, catalog.getApp('monkeyai-web').product_id);
  assert.equal(app.type, 'AI 应用构建');
  assert.deepEqual(app.interfaces, ['Web']);
  assert.deepEqual(app.platforms, ['Web']);
  assert.deepEqual(app.web_domains, ['baizhi.cloud']);
  assert.equal(app.web_domain_status, 'verified');
  assert.equal(app.icon, 'icons/baizhi-cloud.png');
  assert.match(app.svg_status, /PNG/);
  assert.match(app.svg_status, /未收录 SVG/);
  assert(app.aliases.includes('百智云'));
  assert.equal(app.aliases.includes('MonkeyCode'), false);
  assert.equal(app.aliases.includes('MonkeyAI'), false);
  assert.deepEqual(catalog.getApp('monkeyai-web').web_domains, ['demo.monkeycode-ai.com']);
  assert.equal(catalog.getApp('monkeyai-web').website, 'https://work.baizhi.cloud/');
  assert(chinese.some(item => item.id === 'baizhi-cloud-web'));
  assert.equal(commercial['baizhi-cloud-web'].offer, 'paid-service');
  assert.match(catalog.getEvidence('baizhi-cloud-web').notes, /baizhi\.cloud/);
  assert(catalog.getEvidence('baizhi-cloud-web').sources.some(s => new URL(s.url).hostname === 'baizhi.cloud'));
  assert(catalog.searchApps('长亭百智云').some(item => item.id === 'baizhi-cloud-web'));
  assert.equal(catalog.getApp('baizhi-cloud-desktop'), undefined);
  assert.equal(catalog.getApp('baizhi-cloud-cli'), undefined);
});

test('2026-12-21 weekly: Sakana Code CLI/desktop and Perplexity CLI; mobile still out of scope', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const commercial = JSON.parse(await readFile(new URL('../data/commercial.json', import.meta.url)));

  const sakanaCli = catalog.getApp('sakana-code-cli');
  const sakanaDesktop = catalog.getApp('sakana-code-desktop');
  assert.equal(sakanaCli.name, 'Sakana Code');
  assert.equal(sakanaDesktop.name, 'Sakana Code');
  assert.equal(sakanaCli.vendor, 'Sakana AI');
  assert.equal(sakanaCli.vendor_id, 'sakana-ai');
  assert.equal(sakanaCli.product_id, 'sakana-code');
  assert.equal(sakanaDesktop.product_id, sakanaCli.product_id);
  assert.equal(sakanaCli.type, 'AI 编程');
  assert.deepEqual(sakanaCli.interfaces, ['CLI']);
  assert.deepEqual(sakanaDesktop.interfaces, ['GUI']);
  assert.deepEqual(sakanaCli.platforms, ['macOS', 'Linux']);
  assert.deepEqual(sakanaDesktop.platforms, ['macOS']);
  assert.equal(sakanaCli.icon, 'icons/sakana.svg');
  assert.equal(sakanaDesktop.icon, 'icons/sakana.svg');
  assert.match(sakanaCli.svg_status, /已验证 SVG · 图标库/);
  assert.equal(source['sakana-code-cli'].source_model, 'open-source');
  assert.equal(source['sakana-code-cli'].license, 'Apache-2.0');
  assert.equal(source['sakana-code-cli'].repository_url, 'https://github.com/SakanaAI/SakanaCode');
  assert.equal(source['sakana-code-desktop'], undefined);
  assert.match(catalog.getEvidence('sakana-code-cli').notes, /0\.2\.1/);
  assert.match(catalog.getEvidence('sakana-code-cli').notes, /pinned_version/);
  assert.match(catalog.getEvidence('sakana-code-desktop').notes, /不写入 open-source/);
  assert.equal(commercial['sakana-code-cli'], undefined);
  assert.equal(catalog.getApp('sakana-code-web'), undefined);

  const pplxCli = catalog.getApp('perplexity-cli');
  assert.equal(pplxCli.name, 'Perplexity CLI');
  assert.equal(pplxCli.vendor, 'Perplexity AI');
  assert.equal(pplxCli.vendor_id, 'perplexity-ai');
  assert.equal(pplxCli.product_id, 'perplexity-cli');
  assert.notEqual(pplxCli.product_id, catalog.getApp('perplexity').product_id);
  assert.notEqual(pplxCli.product_id, catalog.getApp('comet-desktop').product_id);
  assert.equal(pplxCli.type, 'AI 编程');
  assert.deepEqual(pplxCli.interfaces, ['CLI']);
  assert.deepEqual(pplxCli.platforms, ['macOS', 'Linux']);
  assert.equal(pplxCli.icon, 'icons/perplexity.svg');
  assert.match(pplxCli.svg_status, /沿用已核验官方品牌 SVG/);
  assert.equal(source['perplexity-cli'], undefined);
  assert.equal(commercial['perplexity-cli'].offer, 'paid-service');
  assert.match(catalog.getEvidence('perplexity-cli').notes, /2026\.12\.19/);
  assert.match(catalog.getEvidence('perplexity-cli').notes, /pplx/);
  assert.equal(catalog.getApp('perplexity-computer'), undefined);
  assert.equal(catalog.getApp('perplexity-mac'), undefined);

  assert.equal(catalog.getApp('hermes-agent-mobile'), undefined);
  assert.equal(catalog.getApp('bird-mobile'), undefined);
  assert.equal(catalog.getApp('naver-bird'), undefined);
  assert(catalog.apps.every(a => !a.platforms.some(p => ['iOS', 'iPadOS', 'Android', 'Mobile'].includes(p))));
});

test('2026-12-28 weekly: Pi Roam, Ling-Harness, OpenHack, Vibe-Trading; Agensh still out of scope', async () => {
  const source = JSON.parse(await readFile(new URL('../data/open-source.json', import.meta.url)));
  const chinese = new Set(catalog.collections.chinese_agents);

  const roamWeb = catalog.getApp('pi-roam-web');
  const roamDesktop = catalog.getApp('pi-roam-desktop');
  assert.equal(roamWeb.name, 'Pi Roam');
  assert.equal(roamDesktop.name, 'Pi Roam');
  assert.equal(roamWeb.vendor_id, 'earendil-works');
  assert.equal(roamWeb.vendor, catalog.getApp('pi-cli').vendor);
  assert.equal(roamWeb.product_id, 'pi-roam');
  assert.equal(roamDesktop.product_id, roamWeb.product_id);
  assert.notEqual(roamWeb.product_id, catalog.getApp('pi-cli').product_id);
  assert.equal(roamWeb.type, '通用任务 Agent');
  assert.deepEqual(roamWeb.interfaces, ['Web']);
  assert.deepEqual(roamDesktop.interfaces, ['GUI']);
  assert.equal(roamWeb.web_domain_status, 'self-hosted');
  assert.deepEqual(roamWeb.web_domains, []);
  assert.deepEqual(roamDesktop.platforms, ['macOS', 'Windows']);
  assert.equal(roamWeb.icon, 'icons/pi.svg');
  assert.match(roamWeb.svg_status, /沿用已核验官方品牌 SVG/);
  assert.equal(source['pi-roam-web'].source_model, 'open-source');
  assert.equal(source['pi-roam-web'].license, 'MIT');
  assert.match(catalog.getEvidence('pi-roam-web').notes, /v1\.12\.0/);
  assert.equal(catalog.getApp('pi-roam-cli'), undefined);

  const ling = catalog.getApp('ling-harness-cli');
  assert.equal(ling.name, 'Ling-Harness');
  assert.equal(ling.vendor, '蚂蚁集团 inclusionAI');
  assert.equal(ling.vendor_id, 'inclusionai');
  assert.equal(ling.product_id, 'ling-harness');
  assert.notEqual(ling.product_id, catalog.getApp('lingcode-cli').product_id);
  assert.notEqual(ling.vendor_id, catalog.getApp('lingcode-cli').vendor_id);
  assert.equal(ling.type, 'AI 编程');
  assert.deepEqual(ling.interfaces, ['CLI']);
  assert.deepEqual(ling.platforms, ['macOS', 'Linux', 'Windows']);
  assert.equal(ling.icon, '');
  assert.match(ling.svg_status, /^缺失/);
  assert(ling.aliases.includes('lingcode'));
  assert.equal(source['ling-harness-cli'].license, 'MIT');
  assert.equal(source['ling-harness-cli'].repository_url, 'https://github.com/inclusionAI/Ling-Harness');
  assert.match(catalog.getEvidence('ling-harness-cli').notes, /v1\.0\.0/);
  assert(chinese.has('ling-harness-cli'));

  const ohCli = catalog.getApp('openhack-cli');
  const ohWeb = catalog.getApp('openhack-web');
  assert.equal(ohCli.name, 'OpenHack');
  assert.equal(ohWeb.name, 'OpenHack');
  assert.equal(ohCli.vendor, 'OpenHack, Inc.');
  assert.equal(ohCli.product_id, 'openhack');
  assert.equal(ohWeb.product_id, ohCli.product_id);
  assert.equal(ohCli.type, 'AI 安全测试');
  assert.deepEqual(ohCli.interfaces, ['CLI']);
  assert.deepEqual(ohWeb.interfaces, ['Web']);
  assert.deepEqual(ohCli.platforms, ['macOS', 'Linux']);
  assert.equal(ohWeb.web_domain_status, 'self-hosted');
  assert.equal(ohCli.icon, 'icons/openhack.png');
  assert.match(ohCli.svg_status, /PNG/);
  assert.equal(source['openhack-cli'].license, 'AGPL-3.0');
  assert.match(catalog.getEvidence('openhack-cli').notes, /v2\.1\.1/);
  assert.match(catalog.getEvidence('openhack-web').notes, /127\.0\.0\.1:6969/);

  const vtCli = catalog.getApp('vibe-trading-cli');
  const vtWeb = catalog.getApp('vibe-trading-web');
  assert.equal(vtCli.name, 'Vibe-Trading');
  assert.equal(vtCli.vendor, catalog.getApp('nanobot-cli').vendor);
  assert.equal(vtCli.vendor_id, 'hkuds');
  assert.equal(vtCli.vendor_id, catalog.getApp('nanobot-cli').vendor_id);
  assert.equal(vtCli.product_id, 'vibe-trading');
  assert.equal(vtWeb.product_id, vtCli.product_id);
  assert.equal(vtCli.type, '研究助手');
  assert.deepEqual(vtCli.interfaces, ['CLI']);
  assert.deepEqual(vtWeb.interfaces, ['Web']);
  assert.equal(vtWeb.web_domain_status, 'self-hosted');
  assert.equal(vtCli.icon, 'icons/vibe-trading.png');
  assert.equal(source['vibe-trading-cli'].license, 'MIT');
  assert.match(catalog.getEvidence('vibe-trading-cli').notes, /v0\.1\.21/);
  assert(chinese.has('vibe-trading-cli'));
  assert(chinese.has('vibe-trading-web'));
  assert.equal(catalog.getApp('vibe-trading-desktop'), undefined);

  assert.equal(catalog.getApp('agensh-cli'), undefined);
  assert.equal(catalog.getApp('agensh'), undefined);
});

test('Domain-only schema removes Web entry URLs and keeps frozen hostname arrays', () => {
  assert.equal(catalog.catalogMeta.schemaVersion, 8);
  assert(!catalog.schema.items.required.includes('web_url'));
  assert(!Object.hasOwn(catalog.schema.items.properties, 'web_url'));
  assert(!Object.hasOwn(catalog.schema.items.properties, 'web_domain_entries'));
  assert.equal(catalog.schema.items.properties.web_domains.type, 'array');
  assert.equal(catalog.schema.items.properties.web_domains.items.type, 'string');
  for (const app of catalog.apps) {
    assert(!Object.hasOwn(app, 'web_url'), app.id);
    assert(!Object.hasOwn(app, 'web_domain_entries'), app.id);
    assert(Array.isArray(app.web_domains), app.id);
    assert(Object.isFrozen(app.web_domains), app.id);
  }
});
test('Application domains are searchable separately from marketing websites', () => {
  const firefly = catalog.getApp('adobe-firefly');
  assert.deepEqual(firefly.web_domains, ['firefly.adobe.com']);
  assert.notEqual(new URL(firefly.website).hostname, firefly.web_domains[0]);
  assert.deepEqual(catalog.findApps({ webDomain: 'firefly.adobe.com' }), [firefly]);
  assert(catalog.searchApps('app.leonardo.ai').some(a => a.id === 'leonardo-ai'));
  assert.deepEqual(catalog.findApps({ webDomain: 'adobe.com' }), []);
  assert.deepEqual(catalog.findApps({ webDomain: 'www.adobe.com' }), []);
});
test('Shared hosts match multiple applications; self-hosted and unknown domains stay empty', () => {
  const shared = catalog.findApps({ webDomain: 'chatgpt.com' });
  assert(shared.some(a => a.id === 'chatgpt'));
  assert(shared.some(a => a.id === 'codex-web'));
  assert.equal(catalog.getApp('qwen-code-web').web_domain_status, 'self-hosted');
  assert.deepEqual(catalog.getApp('qwen-code-web').web_domains, []);
  assert.equal(catalog.getApp('jetbrains-air-web').web_domain_status, 'unverified');
  assert.deepEqual(catalog.getApp('jetbrains-air-web').web_domains, []);
  assert(catalog.apps.filter(a => a.interfaces[0] !== 'Web').every(a => a.web_domain_status === 'not-applicable' && !a.web_domains.length));
});
test('Chinese Web additions use hostname arrays and retain sourced alternate domains', () => {
  for (const id of ['zhida', 'tongyi-farui', 'shangliang', 'biling', 'tusi']) {
    const app = catalog.getApp(id);
    assert.deepEqual(app.interfaces, ['Web']);
    assert.equal(app.web_domain_status, 'verified');
    for (const host of app.web_domains) {
      assert(catalog.findApps({ webDomain: host }).includes(app));
      assert(catalog.getEvidence(id).sources.some(s => new URL(s.url).hostname === host));
    }
  }
  const kimi = catalog.getApp('kimi');
  assert.deepEqual(kimi.web_domains, ['www.kimi.com', 'kimi.moonshot.cn']);
  assert.deepEqual(catalog.findApps({ webDomain: 'kimi.moonshot.cn' }), [kimi]);
  assert(catalog.searchApps('kimi.moonshot.cn').includes(kimi));
  assert.deepEqual(catalog.getApp('tusi').web_domains, ['tusi.cn', 'tusiart.com']);
  assert.deepEqual(catalog.getApp('trae-work').web_domains, ['work.trae.ai']);
  assert(!catalog.findApps({ webDomain: 'www.trae.ai' }).some(a => a.id === 'trae-work'));
  assert.equal(catalog.getApp('zhida').icon, 'icons/zhida.svg');
  assert.equal(catalog.getApp('tongyi-farui').icon, 'icons/qianwen.svg');
  assert.equal(catalog.getApp('shangliang').icon, '');
  assert.equal(catalog.getApp('biling').icon, 'icons/biling.png');
  assert.equal(catalog.getApp('tusi').icon, 'icons/tusi.png');
  assert.equal(catalog.getApp('iflywrite').icon, 'icons/iflywrite.svg');
});
test('Web audit accounts for every application and new entries have source evidence', async () => {
  const audit = JSON.parse(await readFile(new URL('../docs/research/web-domain-review-2026-10-12.json', import.meta.url)));
  const integration = JSON.parse(await readFile(new URL('../docs/research/chinese-web-domains-integration-2026-10-16.json', import.meta.url)));
  const covered = new Set([...audit.records, ...integration.records].map(a => a.id));
  assert.deepEqual([...covered].sort(), catalog.findApps({ interface: 'Web' }).map(a => a.id).sort());
  for (const record of integration.records) assert.deepEqual(catalog.getApp(record.id).web_domains, record.domains);
  for (const id of ['t3-chat-web','abacus-chatllm-web','dust-web','mem-web','taskade-web']) {
    const app = catalog.getApp(id);
    assert.equal(app.web_domain_status, 'verified');
    assert(catalog.getEvidence(id).sources.some(s => new URL(s.url).hostname === app.web_domains[0]));
  }
});

test('v0.62 grouping and vocabulary cleanup', () => {
  assert.equal(catalog.getApp('deepagents-cli').name, 'Deep Agents CLI');
  assert.equal(catalog.getApp('deep-agents-code-cli').name, 'Deep Agents Code');
  assert.notEqual(catalog.getApp('deepagents-cli').product_id, catalog.getApp('deep-agents-code-cli').product_id);
  assert.equal(catalog.getApp('deepagents-cli').vendor, catalog.getApp('deep-agents-code-cli').vendor);
  assert.equal(catalog.getApp('grok').vendor_id, 'xai');
  assert.equal(catalog.getApp('grok-bot-desktop').vendor_id, 'spacexsi');
  assert.notEqual(catalog.getApp('grok-bot-desktop').vendor_id, catalog.getApp('grok').vendor_id);
  assert.equal(catalog.getApp('nami').vendor_id, 'qihoo-360');
  assert.equal(catalog.getApp('craft-rpgs-web').vendor, 'Craft RPGs');
  assert.equal(catalog.getApp('craft-agents-desktop').vendor, 'Craft (craft.do)');
  assert.notEqual(catalog.getApp('craft-rpgs-web').vendor_id, catalog.getApp('craft-agents-desktop').vendor_id);
  assert(catalog.getApp('openbot-desktop').aliases.includes('Nightly Labs OpenBot'));
  assert.equal(catalog.getApp('lumo-workbench-desktop').name, 'Lumo');
  assert.notEqual(catalog.getApp('lumo-workbench-desktop').product_id, catalog.getApp('lumo-desktop').product_id);
  assert.deepEqual(catalog.getApp('comate-ide-plugin').platforms, []);
  assert.deepEqual(catalog.getApp('firebender-ide').platforms, ['JetBrains']);
  assert.deepEqual(catalog.getApp('trae-cn-vscode').platforms, ['VS Code']);
  const chinese = new Set(catalog.collections.chinese_agents);
  for (const id of ['coze', 'coze-cn', 'lingcode-web', 'codegeex', 'skywork', 'tiangong', 'agent-tars-cli', 'ui-tars-desktop', 'deerflow-web', 'step-code-cli']) {
    assert(chinese.has(id), id);
  }
  assert(!chinese.has('doubao'));
  assert(!chinese.has('kimi'));
  assert(!chinese.has('qianwen'));
  assert.equal(catalog.getApp('manus').type, '通用任务 Agent');
  assert.equal(catalog.getApp('leonardo-ai').svg_status.startsWith('缺失'), true);
  assert.equal(catalog.getApp('chatgpt').svg_status, '已收录 SVG');
});
