#!/usr/bin/env node
/**
 * One-shot v0.69 helper: download verified Lobe/Simple Icons SVGs and
 * stamp operator / vendor_id / icon / svg_status onto providers.json.
 * Not part of npm scripts; keep for provenance of this snapshot.
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('..', import.meta.url));
const LOBE = 'https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons';
const SIMPLE = 'https://cdn.jsdelivr.net/npm/simple-icons@15.22.0/icons';
const REUSE = '沿用已核验官方品牌 SVG';
const LOBE_STATUS = '已验证 SVG · 图标库';
const SIMPLE_STATUS = '已验证 SVG · 图标库';
const MISSING = '缺失：未找到并验证可用的纯矢量 SVG';

/** Existing catalog SVGs reused as the same brand mark. */
const reuse = {
  openai: 'icons/chatgpt.svg',
  anthropic: 'icons/claude.svg',
  deepseek: 'icons/deepseek.svg',
  'google-gemini': 'icons/gemini.svg',
  'meta-llama': 'icons/meta-ai.svg',
  minimax: 'icons/minimax.svg',
  mistral: 'icons/mistral-vibe.svg',
  moonshot: 'icons/kimi.svg',
  perplexity: 'icons/perplexity.svg',
  stepfun: 'icons/stepfun.svg',
  xai: 'icons/grok.svg',
  bigmodel: 'icons/qingyan.svg',
  'baidu-qianfan': 'icons/wenxin.svg',
  dashscope: 'icons/qianwen.svg',
  'github-copilot': 'icons/github-copilot.svg',
  clinepass: 'icons/cline.svg',
  'opencode-zen': 'icons/opencode.svg',
  poe: 'icons/poe.svg',
  'snowflake-cortex': 'icons/snowflake-cortex-code.svg',
  'xfyun-astron': 'icons/spark.svg',
};

/** New files from Lobe Icons (MIT, already licensed in licenses/lobehub.txt). */
const lobeNew = {
  baichuan: 'baichuan-color.svg',
  bailing: 'antgroup-color.svg',
  cohere: 'cohere-color.svg',
  inception: 'inception.svg',
  longcat: 'longcat-color.svg',
  poolside: 'poolside-color.svg',
  sensenova: 'sensenova-color.svg',
  upstage: 'upstage-color.svg',
  yi: 'yi-color.svg',
  ai302: 'ai302-color.svg',
  aihubmix: 'aihubmix-color.svg',
  'amazon-bedrock': 'bedrock-color.svg',
  atlascloud: 'atlascloud.svg',
  'azure-openai': 'azureai-color.svg',
  baseten: 'baseten.svg',
  cerebras: 'cerebras-color.svg',
  chutes: 'chutes.svg',
  'cloudflare-ai-gateway': 'cloudflare-color.svg',
  crusoe: 'crusoe-color.svg',
  deepinfra: 'deepinfra-color.svg',
  'digitalocean-inference': 'digitalocean.svg',
  featherless: 'featherless-color.svg',
  fireworks: 'fireworks-color.svg',
  friendli: 'friendli.svg',
  gmicloud: 'gmicloud.svg',
  'google-vertex': 'vertexai-color.svg',
  groq: 'groq.svg',
  huggingface: 'huggingface-color.svg',
  hyperbolic: 'hyperbolic-color.svg',
  'ibm-watsonx': 'ibm.svg',
  'io-net': 'ionet.svg',
  'lambda-ai': 'lambda.svg',
  llmgateway: 'llmgateway.svg',
  modelscope: 'modelscope-color.svg',
  nebius: 'nebius.svg',
  novita: 'novita-color.svg',
  'nvidia-nim': 'nvidia-color.svg',
  openrouter: 'openrouter-color.svg',
  ppinfra: 'ppio-color.svg',
  'qiniu-ai': 'qiniu-color.svg',
  replicate: 'replicate.svg',
  sambanova: 'sambanova-color.svg',
  siliconflow: 'siliconcloud-color.svg',
  streamlake: 'streamlake-color.svg',
  'tencent-hunyuan': 'tencentcloud-color.svg',
  'together-ai': 'together-color.svg',
  venice: 'venice-color.svg',
  'vercel-ai-gateway': 'vercel.svg',
  'volcengine-ark': 'volcengine-color.svg',
};

/** Simple Icons (CC0) for remaining major clouds. */
const simpleNew = {
  databricks: 'databricks.svg',
  modal: 'modal.svg',
  'ovhcloud-ai': 'ovh.svg',
  scaleway: 'scaleway.svg',
  'vultr-inference': 'vultr.svg',
  'xiaomi-mimo': 'xiaomi.svg',
};

const operatorOverrides = {
  longcat: '美团',
  'volcengine-ark': '火山引擎',
  poe: 'Quora',
  'tu-zi': '兔子API',
};

const vendorIdByProvider = {
  ai21: 'ai21',
  anthropic: 'anthropic',
  baichuan: 'baichuan',
  bigmodel: 'zhipu',
  deepseek: 'deepseek',
  'google-gemini': 'google',
  'meta-llama': 'meta',
  minimax: 'minimax',
  mistral: 'mistral-ai',
  moonshot: 'moonshot',
  openai: 'openai',
  perplexity: 'perplexity-ai',
  sensenova: 'sensetime',
  stepfun: 'stepfun',
  xai: 'xai',
  'amazon-bedrock': 'amazon',
  'azure-openai': 'microsoft',
  'baidu-qianfan': 'baidu',
  clinepass: 'cline',
  dashscope: 'alibaba',
  'google-vertex': 'google',
  'ibm-watsonx': 'ibm',
  modelscope: 'alibaba',
  poe: 'quora',
  'snowflake-cortex': 'snowflake',
  'tencent-hunyuan': 'tencent-cloud',
  'vercel-ai-gateway': 'vercel',
  'volcengine-ark': 'bytedance',
  'xfyun-astron': 'iflytek',
};

function assertSvg(svg, label) {
  assert(/<svg\b/i.test(svg) && /<\/svg\s*>/i.test(svg), `Not an SVG: ${label}`);
  assert(!/<(?:script|foreignObject|image|iframe|object|embed)\b|\bon[a-z]+\s*=|<!ENTITY/i.test(svg), `Active or raster content: ${label}`);
  for (const match of svg.matchAll(/\b(?:href|xlink:href)\s*=\s*["']([^"']*)["']/gi)) {
    assert(match[1].startsWith('#'), `External resource: ${label}`);
  }
  for (const match of svg.matchAll(/\burl\(([^)]*)\)/gi)) {
    assert(/^(?:#|data:font\/truetype;charset=utf-8;base64,)/.test(match[1].trim().replace(/^["']|["']$/g, '')), `External CSS resource: ${label}`);
  }
}

async function fetchText(url) {
  const res = await fetch(url, { redirect: 'follow' });
  assert(res.ok, `${res.status} ${url}`);
  return res.text();
}

async function download(url, destName) {
  const svg = await fetchText(url);
  assertSvg(svg, destName);
  const path = resolve(root, 'assets/icons', destName);
  await writeFile(path, svg);
  const sha = createHash('sha256').update(svg).digest('hex');
  return { destName, url, bytes: Buffer.byteLength(svg), sha };
}

const sources = [];
await mkdir(resolve(root, 'assets/icons'), { recursive: true });

for (const [id, lobeName] of Object.entries(lobeNew)) {
  const dest = `${id}.svg`;
  sources.push(await download(`${LOBE}/${lobeName}`, dest));
  process.stdout.write(`lobe ${id} <- ${lobeName}\n`);
}
for (const [id, simpleName] of Object.entries(simpleNew)) {
  const dest = `${id}.svg`;
  sources.push(await download(`${SIMPLE}/${simpleName}`, dest));
  process.stdout.write(`simple ${id} <- ${simpleName}\n`);
}

const providers = JSON.parse(await readFile(resolve(root, 'data/providers.json'), 'utf8'));
const apps = JSON.parse(await readFile(resolve(root, 'data/dataset.json'), 'utf8'));
const vendorIds = new Set(apps.map(app => app.vendor_id));
const appIcons = new Set(apps.map(app => app.icon).filter(Boolean));

function insertAfter(obj, afterKey, entries) {
  const out = {};
  for (const [key, value] of Object.entries(obj)) {
    out[key] = value;
    if (key === afterKey) {
      for (const [k, v] of entries) {
        if (v !== undefined) out[k] = v;
      }
    }
  }
  return out;
}

const next = providers.map(provider => {
  let record = { ...provider };
  if (operatorOverrides[provider.id]) record.operator = operatorOverrides[provider.id];
  const vendorId = vendorIdByProvider[provider.id];
  if (vendorId) {
    assert(vendorIds.has(vendorId), `Unknown dataset vendor_id ${vendorId} for ${provider.id}`);
    record = insertAfter(record, 'operator', [['vendor_id', vendorId]]);
  }
  let icon = '';
  let svgStatus = MISSING;
  if (reuse[provider.id]) {
    icon = reuse[provider.id];
    svgStatus = REUSE;
    assert(appIcons.has(icon), `Reuse missing from dataset: ${icon}`);
  } else if (lobeNew[provider.id] || simpleNew[provider.id]) {
    icon = `icons/${provider.id}.svg`;
    svgStatus = lobeNew[provider.id] ? LOBE_STATUS : SIMPLE_STATUS;
  }
  record = insertAfter(record, 'icon', [['svg_status', svgStatus]]);
  record.icon = icon;
  return record;
});

await writeFile(resolve(root, 'data/providers.json'), JSON.stringify(next, null, 2) + '\n');
await writeFile(resolve(root, 'docs/research/provider-icons-v069.json'), JSON.stringify({
  checked_at: '2026-12-18',
  lobe_base: LOBE,
  simple_icons: SIMPLE,
  reuse,
  lobeNew,
  simpleNew,
  sources,
}, null, 2) + '\n');

const counts = { 'model-vendor': { svg: 0, total: 0 }, 'third-party': { svg: 0, total: 0 }, relay: { svg: 0, total: 0 } };
for (const p of next) {
  counts[p.type].total++;
  if (p.icon.endsWith('.svg')) counts[p.type].svg++;
}
console.log(JSON.stringify({ records: next.length, newSvgs: sources.length, coverage: counts }, null, 2));
