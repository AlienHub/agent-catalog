import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveProvider, validateProviders } from '../scripts/validate-providers.mjs';

const providers = JSON.parse(await readFile(new URL('../data/providers.json', import.meta.url)));
const schema = JSON.parse(await readFile(new URL('../data/providers-schema.json', import.meta.url)));
const evidence = JSON.parse(await readFile(new URL('../data/provider-evidence.json', import.meta.url)));
const metadata = JSON.parse(await readFile(new URL('../data/metadata.json', import.meta.url)));
const siteCount = providers.reduce((n, provider) => n + provider.sites.length, 0);

test('provider catalog count, unique IDs and metadata', async () => {
  const validated = await validateProviders();
  assert.equal(validated.providers.length, providers.length);
  assert.equal(metadata.provider_count, providers.length);
  assert.equal(metadata.provider_site_count, siteCount);
  assert.equal(metadata.dataVersion, '0.74');
  assert.equal(new Set(providers.map(p => p.id)).size, providers.length);
  assert.equal(providers.length, 305);
  assert.equal(siteCount, 325);
  assert(providers.length >= 100, 'taxonomy expansion should keep a substantial operating catalog');
});

test('provider URLs, type and status enumerations', () => {
  const types = schema.items.properties.type.enum;
  const statuses = schema.items.properties.status.enum;
  const trust = schema.items.properties.trust_level.enum;
  assert.deepEqual(types, ['model-vendor', 'third-party', 'relay']);
  assert.deepEqual(trust, ['high', 'medium', 'low']);
  assert(!schema.items.required.includes('former_ids'));
  assert(!('former_ids' in schema.items.properties));
  assert(schema.items.required.includes('sites'));
  assert(schema.items.required.includes('svg_status'));
  assert(schema.items.required.includes('icon'));
  assert(schema.items.required.includes('operator'));
  assert(!schema.items.required.includes('vendor_id'));
  assert('vendor_id' in schema.items.properties);
  const counts = { 'model-vendor': 0, 'third-party': 0, relay: 0 };
  for (const provider of providers) {
    assert(types.includes(provider.type), provider.id);
    assert(trust.includes(provider.trust_level), provider.id);
    counts[provider.type]++;
    assert(statuses.includes(provider.status), provider.id);
    assert.equal(new URL(provider.website).protocol, 'https:');
    assert(!('former_ids' in provider), provider.id);
    assert(provider.sites.length >= 1, provider.id);
    for (const url of provider.api_base_urls) assert.equal(new URL(url).protocol, 'https:');
    for (const url of provider.related_sites) assert.equal(new URL(url).protocol, 'https:');
    for (const site of provider.sites) {
      assert.equal(new URL(site.website).protocol, 'https:');
      for (const url of site.api_base_urls) assert.equal(new URL(url).protocol, 'https:');
    }
    assert.equal(new URL(provider.discovery_source.url).protocol, 'https:');
  }
  assert.equal(Object.values(counts).reduce((a, b) => a + b, 0), providers.length);
  assert.equal(counts['model-vendor'], 24);
  assert.equal(counts['third-party'], 88);
  assert.equal(counts.relay, 193);
  assert(!providers.some(p => ['official', 'aggregator', 'third-party-proxy', 'community-relay'].includes(p.type)));
});

test('seed policy: no discovery index, closed whatai, no open-source backends as entries', () => {
  assert(!providers.some(p => /hvoyai\.com/i.test(p.website) || p.related_sites.some(url => /hvoyai\.com/i.test(url)) || p.sites.some(site => /hvoyai\.com/i.test(site.website))));
  const whatai = providers.find(p => p.id === 'whatai');
  assert.equal(whatai.status, 'closed');
  assert(!providers.some(p => /github\.com\/(?:songquanpeng\/one-api|calcium-ion\/new-api)/i.test(p.website)));
  assert(providers.some(p => p.backend.software === 'new-api/one-api'), 'backend fingerprint is an attribute');
});

test('related IDs resolve canonically and evidence keys match', () => {
  const ids = new Set(providers.map(p => p.id));
  for (const provider of providers) {
    for (const id of provider.related_ids) assert(ids.has(id), `${provider.id} -> ${id}`);
    assert(evidence[provider.id], provider.id);
  }
  assert.deepEqual(Object.keys(evidence).sort(), [...ids].sort());
});

test('historical ids remain resolvable after supplier collapse', () => {
  const historical = [
    'ai302', 'ai302-api', 'ai302-cn',
    'dashscope', 'dashscope-intl',
    'siliconflow', 'siliconflow-global',
    'stepfun', 'stepfun-global',
    'tencent-hunyuan', 'tencent-tokenhub',
    'cloudflare-ai-gateway', 'cloudflare-workers-ai',
    'minimax', 'minimax-io',
    'moonshot', 'kimi-coding', 'moonshot-global',
    'bigmodel', 'zai',
    'volcengine-ark', 'byteplus-ark',
  ];
  for (const id of historical) {
    const provider = resolveProvider(providers, id);
    assert(provider, id);
    assert(provider.id === id || provider.sites.some(site => site.id === id), id);
    assert(evidence[provider.id], provider.id);
  }
  assert.equal(resolveProvider(providers, 'ai302-api').id, 'ai302');
  assert.equal(resolveProvider(providers, 'kimi-coding').id, 'moonshot');
  assert.equal(resolveProvider(providers, 'zai').id, 'bigmodel');
  assert.equal(resolveProvider(providers, 'byteplus-ark').id, 'volcengine-ark');
  assert.equal(new Set(providers.flatMap(p => p.sites.map(site => site.id))).size, 325);
});

test('v0.64 writes model vendors and third parties as suppliers with grouped sites', () => {
  const byId = Object.fromEntries(providers.map(p => [p.id, p]));
  assert.equal(byId.ai302.name, '302.AI');
  assert.deepEqual(byId.ai302.sites.map(site => site.id).sort(), ['ai302', 'ai302-api', 'ai302-cn']);
  assert.equal(byId.ai302.sites.length, 3);
  assert(byId.ai302.sites.some(site => site.website === 'https://api.302.ai'));
  assert(byId.ai302.sites.some(site => site.website === 'https://api.302ai.cn'));
  assert(!providers.some(p => p.id === 'ai302-api' || p.id === 'ai302-cn'));
  assert.equal(byId.dashscope.name, '阿里云百炼');
  assert.equal(byId.dashscope.sites.length, 2);
  assert.equal(byId.siliconflow.sites.length, 2);
  assert.equal(byId.stepfun.sites.length, 2);
  assert.equal(byId['tencent-hunyuan'].name, '腾讯云');
  assert(byId['tencent-hunyuan'].sites.some(site => site.id === 'tencent-tokenhub' && site.name === '腾讯 TokenHub'));
  assert.equal(byId['cloudflare-ai-gateway'].name, 'Cloudflare');
  assert(byId['cloudflare-ai-gateway'].sites.some(site => site.id === 'cloudflare-workers-ai' && site.name === 'Cloudflare Workers AI'));
  assert.equal(byId.minimax.sites.length, 2);
  assert.equal(byId.moonshot.name, '月之暗面');
  assert.equal(byId.moonshot.operator, '月之暗面 / Moonshot AI');
  assert(byId.moonshot.sites.some(site => site.id === 'kimi-coding'));
  assert(byId.moonshot.sites.some(site => site.id === 'moonshot-global'));
  assert.equal(byId.bigmodel.name, '智谱 AI');
  assert(byId.bigmodel.sites.some(site => site.id === 'zai'));
  assert.equal(byId['volcengine-ark'].name, '火山引擎');
  assert(byId['volcengine-ark'].sites.some(site => site.id === 'byteplus-ark'));
});

test('ambiguous groups kept separate have documented reasons', () => {
  const byId = Object.fromEntries(providers.map(p => [p.id, p]));
  assert.equal(byId.modelscope.operator, '阿里云 / ModelScope');
  assert.equal(byId.dashscope.operator, '阿里云');
  assert.notEqual(byId.modelscope.id, byId.dashscope.id);
  assert.equal(byId['google-gemini'].operator, 'Google');
  assert.equal(byId['google-gemini'].type, 'model-vendor');
  assert.equal(byId['google-vertex'].operator, 'Google Cloud');
  assert.equal(byId['google-vertex'].type, 'third-party');
  assert.equal(byId['v-api'].type, 'third-party');
  assert.equal(byId['gpt-ge'].type, 'relay');
  assert.deepEqual(byId['v-api'].related_ids, ['gpt-ge']);
  assert.deepEqual(byId['gpt-ge'].related_ids, ['v-api']);
  assert.equal(byId.yunwu.type, 'relay');
  assert.equal(byId.wlai.type, 'relay');
  assert.deepEqual(byId.yunwu.api_base_urls, ['https://yunwu.ai']);
  assert(!byId.yunwu.api_base_urls.some(url => /wlai\.vip/i.test(url)));
  assert(byId.yunwu.related_sites.some(url => /wlai\.vip/i.test(url)));
  assert.equal(byId.wlai.website, 'https://api.wlai.vip');
  assert.equal(byId.yunwu.sites.length, 1);
  assert.equal(byId.wlai.sites.length, 1);
});

test('relays stay one entry per operating domain', () => {
  const relays = providers.filter(p => p.type === 'relay');
  assert.equal(relays.length, 193);
  for (const relay of relays) {
    assert.equal(relay.sites.length, 1, relay.id);
    assert.equal(relay.sites[0].id, relay.id);
    assert.equal(relay.sites[0].website, relay.website);
  }
});

test('documented path-level API bases stay on matching suppliers', () => {
  const byId = Object.fromEntries(providers.map(p => [p.id, p]));
  const has = (record, url) => record.api_base_urls.includes(url);
  const siteHas = (record, siteId, url) => record.sites.find(site => site.id === siteId)?.api_base_urls.includes(url);
  assert(has(byId.bigmodel, 'https://open.bigmodel.cn/api/coding/paas/v4'));
  assert(siteHas(byId.bigmodel, 'zai', 'https://zcode.z.ai/api/v1/zcode-plan/anthropic'));
  assert(has(byId.openai, 'https://chatgpt.com/backend-api/codex'));
  assert(has(byId.openai, 'https://api.openai.com'));
  assert(siteHas(byId.moonshot, 'kimi-coding', 'https://agent-gw.kimi.com/coding/v1'));
  assert(siteHas(byId.moonshot, 'kimi-coding', 'https://api.kimi.com/coding/v1'));
  assert(has(byId.minimax, 'https://api.minimaxi.com'));
  assert(has(byId.minimax, 'https://api.minimax.cn/anthropic'));
  assert(has(byId.dashscope, 'https://coding.dashscope.aliyuncs.com/v1'));
  assert(has(byId.dashscope, 'https://dashscope.aliyuncs.com'));
  assert(has(byId['xiaomi-mimo'], 'https://token-plan-cn.xiaomimimo.com/v1'));
  assert(has(byId['tencent-hunyuan'], 'https://tokenhub.tencentmaas.com/plan/v3'));
  assert(has(byId.siliconflow, 'https://api.siliconflow.cn/v1'));
  assert(has(byId.stepfun, 'https://api.stepfun.com/step_plan/v1'));
  assert(has(byId['volcengine-ark'], 'https://ark.cn-beijing.volces.com/api/coding/v3'));
  assert(!providers.some(p => p.api_base_urls.includes('https://cloudcode-pa.googleapis.com')));
  assert(!providers.some(p => /trial\./i.test(p.api_base_urls.join(' '))));
  assert(schema.items.properties.api_base_urls.description.includes('path-level'));
  assert(schema.items.properties.sites.items.properties.api_base_urls.description.includes('path-level'));
});

test('zhizengzeng is a relay with documented backup API nodes', () => {
  const record = providers.find(p => p.id === 'zhizengzeng');
  assert.equal(record.type, 'relay');
  assert.equal(record.trust_level, 'low');
  assert.equal(record.status, 'unstable');
  assert.equal(record.website, 'https://zzz-api.top');
  assert.equal(record.sites.length, 1);
  assert.deepEqual(record.api_base_urls, [
    'https://api.zhizengzeng.com',
    'https://api.smarttrot.com',
    'https://api.zzz-api.top',
  ]);
  assert.deepEqual(record.sites[0].api_base_urls, record.api_base_urls);
  assert(record.related_sites.includes('https://platform.zhizengzeng.com'));
  assert(!providers.some(p => p.id !== 'zhizengzeng' && (
    /smarttrot/i.test(p.website) || p.api_base_urls.some(url => /smarttrot|zzz-api\.top/i.test(url))
  )));
});

test('v0.63 reachable operating sites remain keyed by domain', () => {
  const byId = Object.fromEntries(providers.map(p => [p.id, p]));
  assert.equal(byId.dmapi.website, 'https://www.dmapi.ai');
  assert(byId.dmapi.related_sites.includes('https://aiwts.com') || byId.dmapi.related_sites.includes('https://www.aiwts.com'));
  assert.equal(byId.rightapi.website, 'https://rightapi.io');
  assert(byId.rightapi.related_sites.includes('https://right.codes'));
  assert.equal(byId.quanzil.website, 'https://quanzil.com');
  assert(byId.quanzil.related_sites.includes('https://jeniya.cn'));
  assert.equal(byId.uuapi.type, 'relay');
  assert.equal(byId.hapiopen.type, 'relay');
  assert.equal(byId.vveai.type, 'relay');
  assert.equal(byId.relayai.type, 'third-party');
  assert.equal(byId.qqqrouter.type, 'third-party');
  assert.equal(byId.featherless.type, 'third-party');
  assert.equal(byId.avian.type, 'third-party');
  assert.equal(byId.avian.operator, 'Avian Data Inc.');
  assert(!providers.some(p => p.id === 'packyapi-com' || (p.website.includes('packyapi.com'))));
  assert(!providers.some(p => p.website.includes('9527code.com')));
});

test('v0.68 user-approved API bases and relays', () => {
  const byId = Object.fromEntries(providers.map(p => [p.id, p]));
  const has = (record, url) => record.api_base_urls.includes(url);
  assert(has(byId['tu-zi'], 'https://api.tu-zi.com'));
  assert(has(byId['tu-zi'], 'https://api.ourzhishi.top'));
  assert(has(byId['tu-zi'], 'https://apisz.ourzhishi.top'));
  assert.equal(byId['tu-zi'].type, 'relay');
  assert.equal(byId['tu-zi'].sites.length, 1);
  assert(has(byId['xfyun-astron'], 'https://maas-api.cn-huabei-1.xf-yun.com'));
  assert(has(byId['xfyun-astron'], 'https://maas-coding-api.cn-huabei-1.xf-yun.com/v2'));
  assert(has(byId['xfyun-astron'], 'https://maas-coding-api.cn-huabei-1.xf-yun.com/anthropic'));
  assert(has(byId['xfyun-astron'], 'https://maas-coding-api.cn-huabei-1.xf-yun.com/v1/responses'));
  assert(has(byId['xfyun-astron'], 'https://maas-coding-api.cn-huabei-1.xf-yun.com/v1'));
  assert(has(byId.dashscope, 'https://portal.qwen.ai/v1'));
  assert(has(byId.dashscope, 'https://dashscope.aliyuncs.com'));
  assert.match(evidence.dashscope.notes, /2026-04-15/);
  assert.equal(byId.cctq.type, 'relay');
  assert.equal(byId.cctq.website, 'https://www.cctq.ai');
  assert.deepEqual(byId.cctq.api_base_urls, ['https://www.cctq.ai/v1']);
  assert.equal(byId.cctq.backend.software, 'new-api/one-api');
  assert(byId.cctq.related_sites.includes('https://doc.cctq.ai'));
  assert.equal(byId.baomiao.type, 'relay');
  assert.deepEqual(byId.baomiao.api_base_urls, ['https://open-ai.baomiao.cn/v1']);
  assert.equal(byId.this52.type, 'relay');
  assert.equal(byId.this52.website, 'https://sub2api.this52.cn');
  assert.deepEqual(byId.this52.api_base_urls, [
    'https://sub2api.this52.cn',
    'https://api-cf.this52.cn',
    'https://api-ppf.this52.cn',
    'https://api-zg.this52.cn',
  ]);
  assert.equal(byId.this52.backend.software, 'sub2api');
  assert.equal(byId['ctm-qzz-io'].type, 'relay');
  assert.equal(byId['ctm-qzz-io'].website, 'https://ai.ctm.qzz.io:58317');
  assert.deepEqual(byId['ctm-qzz-io'].api_base_urls, ['https://ai.ctm.qzz.io:58317/v1']);
  assert.equal(new URL(byId['ctm-qzz-io'].api_base_urls[0]).port, '58317');
  assert.equal(byId.trtyr.type, 'relay');
  assert.equal(byId.trtyr.status, 'dead');
  assert.equal(byId.trtyr.trust_level, 'low');
  assert.deepEqual(byId.trtyr.api_base_urls, ['https://newapi.trtyr.top/v1']);
  assert.match(evidence.trtyr.notes, /ENOTFOUND|NXDOMAIN/);
  assert(!providers.some(p => p.api_base_urls.some(url => /loomyad\.xunfei\.cn/i.test(url))));
  for (const id of ['cctq', 'baomiao', 'this52', 'ctm-qzz-io', 'trtyr']) {
    assert.equal(byId[id].sites.length, 1, id);
    assert.equal(byId[id].sites[0].id, id);
  }
});

test('v0.69 operator, vendor_id, icon and svg_status', async () => {
  const apps = JSON.parse(await readFile(new URL('../data/dataset.json', import.meta.url)));
  const vendorIds = new Set(apps.map(app => app.vendor_id));
  const iconsRoot = fileURLToPath(new URL('../assets/icons/', import.meta.url));
  const byId = Object.fromEntries(providers.map(p => [p.id, p]));
  const counts = { 'model-vendor': { svg: 0, total: 0 }, 'third-party': { svg: 0, total: 0 }, relay: { svg: 0, total: 0 } };
  for (const provider of providers) {
    assert(provider.operator.trim() === provider.operator, provider.id);
    assert(typeof provider.svg_status === 'string' && provider.svg_status.trim(), provider.id);
    if (provider.icon) {
      if (provider.icon.endsWith('.png')) {
        assert(apps.some(app => app.icon === provider.icon && app.svg_status === provider.svg_status), provider.id);
      } else {
        assert(provider.icon.endsWith('.svg'), provider.id);
      }
      assert(existsSync(join(iconsRoot, provider.icon.slice('icons/'.length))), `${provider.id} ${provider.icon}`);
      assert(!provider.svg_status.startsWith('缺失'), provider.id);
    } else {
      assert(provider.svg_status.startsWith('缺失'), provider.id);
    }
    if (provider.vendor_id) assert(vendorIds.has(provider.vendor_id), `${provider.id}/${provider.vendor_id}`);
    counts[provider.type].total++;
    if (provider.icon.endsWith('.svg')) counts[provider.type].svg++;
  }
  assert.equal(byId['google-gemini'].operator, 'Google');
  assert.equal(byId['google-gemini'].vendor_id, 'google');
  assert.equal(byId['google-gemini'].icon, 'icons/gemini.svg');
  assert.equal(byId['azure-openai'].operator, 'Microsoft');
  assert.equal(byId.dashscope.operator, '阿里云');
  assert.equal(byId['tencent-hunyuan'].operator, '腾讯云');
  assert.equal(byId['xfyun-astron'].operator, '科大讯飞');
  assert.equal(byId['baidu-qianfan'].operator, '百度智能云');
  assert.equal(byId['volcengine-ark'].operator, '火山引擎');
  assert.equal(byId.bigmodel.operator, '智谱 AI');
  assert.equal(byId.longcat.operator, '美团');
  assert.equal(byId.poe.operator, 'Quora');
  assert.equal(byId['tu-zi'].operator, '兔子API');
  assert.equal(byId['ctm-qzz-io'].operator, 'ai.ctm.qzz.io');
  assert.equal(byId.trtyr.operator, 'trtyr.top');
  assert.equal(byId.writer.icon, '');
  assert.match(byId.writer.svg_status, /wordmark/);
  assert.equal(byId.ai21.icon, '');
  assert.match(byId.ai21.svg_status, /wordmark/);
  assert.equal(counts['model-vendor'].svg, 22);
  assert(counts['third-party'].svg >= 50, 'major third-party SVG coverage');
  assert.equal(counts.relay.svg, 0);
});

test('v0.70 Chaitin 长亭百智云 is one supplier covering Baizhi Cloud product sites', () => {
  const byId = Object.fromEntries(providers.map(p => [p.id, p]));
  const chaitin = providers.filter(p => p.vendor_id === 'chaitin' || p.operator === '长亭科技' || /baizhi|chaitin|monkeycode|monkeyai|百智/i.test(JSON.stringify(p)));
  assert.equal(chaitin.length, 1);
  const provider = byId['baizhi-cloud'];
  assert.equal(provider.operator, '长亭科技');
  assert.equal(provider.vendor_id, 'chaitin');
  assert.equal(provider.type, 'third-party');
  assert.equal(provider.trust_level, 'high');
  assert.equal(provider.website, 'https://baizhi.cloud');
  assert.deepEqual(provider.sites.map(site => site.id), ['baizhi-cloud', 'baizhi-models', 'baizhi-office']);
  assert.equal(provider.sites.find(site => site.id === 'baizhi-cloud').api_base_urls.length, 0);
  assert.equal(provider.sites.find(site => site.id === 'baizhi-office').website, 'https://work.baizhi.cloud');
  assert.deepEqual(provider.sites.find(site => site.id === 'baizhi-office').api_base_urls, []);
  assert.deepEqual(provider.api_base_urls, [
    'https://ai-models.app.baizhi.cloud/api/openai/chat/completions',
    'https://ai-models.app.baizhi.cloud/api/openai/responses',
    'https://ai-models.app.baizhi.cloud/api/anthropic/v1/messages',
  ]);
  assert(provider.aliases.includes('百智办公'));
  assert(provider.aliases.includes('MonkeyCode'));
  assert(provider.related_sites.includes('https://baizhi.cloud/landing/monkeycode'));
  assert(!('former_ids' in provider));
  assert.equal(provider.icon, 'icons/baizhi-cloud.png');
  assert.equal(provider.svg_status, '未收录 SVG · 已验证 PNG 位图 · 官方素材');
  assert.match(evidence['baizhi-cloud'].notes, /不拆成多个供应商/);
});

test('v0.74 adds verified relays and merges backup nodes of the same service', () => {
  const byId = Object.fromEntries(providers.map(p => [p.id, p]));
  const has = (record, url) => record.api_base_urls.includes(url);
  assert.equal(byId.agentrouter.type, 'relay');
  assert.equal(byId.agentrouter.website, 'https://agentrouter.org');
  assert(has(byId.agentrouter, 'https://agentrouter.org'));
  assert(has(byId.agentrouter, 'https://ps.air-outer.com'));
  assert.equal(byId.agentrouter.sites.length, 1);
  assert(!providers.some(p => p.id !== 'agentrouter' && /air-outer\.com/i.test(JSON.stringify(p.api_base_urls))));
  assert.equal(byId.code88.name, '88code');
  assert.deepEqual(byId.code88.api_base_urls, ['https://www.88code.ai/api']);
  assert(byId.code88.related_sites.includes('https://docs.88code.org'));
  assert.equal(byId.anyrouter.type, 'relay');
  assert.equal(byId.cubence.sites.length, 1);
  assert(has(byId.cubence, 'https://api.cubence.com'));
  assert(has(byId.cubence, 'https://api-cf.cubence.com'));
  assert.equal(byId['token-91'].website, 'https://91token.com');
  assert.equal(byId['api-12zx'].website, 'https://api.12zx.net');
  assert.equal(byId['api-91kun'].website, 'https://api.91kun.top');
  assert.equal(byId.nekocode.website, 'https://nekoapi.ai');
  assert.equal(byId.nekoapi.website, 'https://999555999.com');
  assert.notEqual(byId.nekocode.id, byId.nekoapi.id);
  assert(has(byId.packyapi, 'https://www.packyapi.net'));
  assert(has(byId.packyapi, 'https://slb-v1.api.fan'));
  assert.equal(byId.packyapi.website, 'https://www.packyapi.ai');
  assert(!providers.some(p => p.website.includes('packyapi.com')));
  assert(has(byId.teamorouter, 'https://api.teamorouter.cn'));
  assert(has(byId.teamorouter, 'https://api.teamorouter.com'));
  assert.equal(byId.teamorouter.sites.length, 1);
  assert(has(byId['tu-zi'], 'https://api.sydney-ai.com'));
  assert(has(byId['tu-zi'], 'https://apicdn.tu-zi.com'));
  assert.equal(byId.this52.backend.software, 'sub2api');
  assert.equal(byId.chatflowsai.backend.software, 'sub2api');
  assert.equal(byId.hajimi.type, 'relay');
  assert.deepEqual(byId.hajimi.api_base_urls, ['https://api.hajimi.men']);
  assert.equal(byId.trtyr.status, 'dead');
  assert(!providers.some(p => p.api_base_urls.some(url => /loomyad\.xunfei\.cn/i.test(url))));
  assert(!providers.some(p => 'former_ids' in p));
  for (const id of ['agentrouter', 'code88', 'anyrouter', 'cubence', 'docode', 'lingyaai', 'tokenplus']) {
    assert.equal(byId[id].icon, '', id);
    assert.match(byId[id].svg_status, /^缺失/, id);
    assert.equal(byId[id].trust_level, 'low', id);
    assert(evidence[id], id);
  }
});
