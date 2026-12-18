import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate, useReducedMotion } from 'motion/react';
import { ActionButton as Button } from './action-button.jsx';
import { createDialogController } from './dialog-controller.js';

const emptyFilters = { search: '', type: '', compat: '', status: '', backend: '' };
const typeLabels = { 'model-vendor': '模型厂商', 'third-party': '三方供应商', relay: '中转站' };
const statusLabels = { active: '运营中', unstable: '不稳定', dead: '不可达', closed: '已关闭' };
const trustLabels = { high: '高', medium: '中', low: '低' };
const compatLabels = { openai: 'OpenAI', anthropic: 'Anthropic', gemini: 'Gemini' };
const fieldDefs = {
  id: ['唯一 ID', '供应商目录内稳定的供应商标识；各产品站另有 sites[].id'],
  name: ['名称', '供应商对外展示名称'],
  aliases: ['别名', '确认使用过的别名；未知时为空数组'],
  operator: ['运营方', '规范供应商/公司名；与产品展示名不同时单独显示。中转站匿名时写运营域名，不编造公司'],
  vendor_id: ['应用目录供应商 ID', '可选；仅在与 dataset.json 同一法律主体时填写'],
  type: ['类型', '模型厂商 / 三方供应商 / 中转站。中转站按运营域名各一条'],
  trust_level: ['信任度', 'high 高 / medium 中 / low 低；中转站默认低。收录不等于推荐'],
  website: ['主站', '该供应商的规范公开站点，等于 id 与本条相同的那个 site.website'],
  sites: ['地址', '该供应商名下的产品站与运营地址；中转站有且仅有一个运营域'],
  api_base_urls: ['API 地址', '各站点 API 基址的并集，可含路径级 endpoint、区域节点与备用节点；不代表已鉴权可用'],
  api_compat: ['兼容协议', 'openai / anthropic / gemini；空数组表示尚未核验'],
  models: ['模型', '未登录列举，未知时为空数组'],
  region: ['地区', '根据公开站点信息标注；unverified 表示未核验'],
  status: ['状态', 'active 运营中 / unstable 不稳定 / dead 不可达 / closed 已关闭'],
  related_ids: ['关联供应商', '仍独立的相关供应商规范 id，可跳转到对应记录'],
  icon: ['图标', '已核验矢量 SVG 的相对路径；空表示无可靠 Logo'],
  svg_status: ['SVG 状态', '与应用目录相同词表；空 icon 为缺失'],
  backend: ['后端软件', '由 GET /api/status 探测到的属性，不是独立目录条目'],
  risk_notes: ['风险说明', '收录不等于背书'],
};
function hostOf(url) {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url; }
}
function extraApiUrls(site) {
  const siteHost = hostOf(site.website);
  return site.api_base_urls.filter(url => {
    try {
      const parsed = new URL(url);
      const host = parsed.hostname.replace(/^www\./, '');
      const hasPath = parsed.pathname && parsed.pathname !== '/';
      return host !== siteHost || hasPath;
    } catch {
      return true;
    }
  });
}
function External({ href, children, ...props }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}
function download(data, type, name) {
  const url = URL.createObjectURL(new Blob([data], { type }));
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function Modal({ id, open, onRequestClose, titleId, children }) {
  const ref = useRef(null), controller = useRef(null), reduce = useReducedMotion(), reduceRef = useRef(reduce);
  reduceRef.current = reduce;
  useLayoutEffect(() => { controller.current = createDialogController(ref.current, animate, () => reduceRef.current); return () => controller.current.destroy(); }, []);
  useLayoutEffect(() => { controller.current?.setOpen(open); }, [open]);
  return <dialog ref={ref} id={id} aria-labelledby={titleId} onCancel={e => { e.preventDefault(); onRequestClose(); }} onClick={e => { if (e.target !== e.currentTarget) return; const r = e.currentTarget.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onRequestClose(); }}>{children}</dialog>;
}
function resolveProvider(providers, id) {
  return providers.find(provider => provider.id === id || provider.sites.some(site => site.id === id));
}
function searchBlob(provider) {
  return [
    provider.name, provider.id, provider.operator, provider.vendor_id, provider.website,
    ...provider.aliases, ...provider.related_ids,
    ...provider.api_base_urls, ...provider.related_sites,
    ...provider.sites.flatMap(site => [site.id, site.name, site.website, ...(site.aliases || []), ...site.api_base_urls]),
  ].filter(Boolean).join('\n').toLowerCase();
}
function ProviderIcon({ provider }) {
  const [broken, setBroken] = useState(false);
  return provider.icon && !broken
    ? <img className="appicon" src={provider.icon} alt={`${provider.name} 图标`} loading="lazy" onError={() => setBroken(true)} />
    : <span className="appicon iconfallback" aria-label="缺少 Logo">{provider.name.slice(0, 1)}</span>;
}
function ProviderDetail({ provider, evidence, providers, onOpen }) {
  if (!provider) return null;
  const ev = evidence[provider.id];
  const backend = [provider.backend.software, provider.backend.version].filter(Boolean).join(' ') || '未探测到 new-api/one-api 指纹';
  return <>
    <div className="detailhead"><ProviderIcon key={provider.id} provider={provider} /><div><h2 id="providerDetailTitle">{provider.name}</h2><div className="app-id">{provider.id}{provider.operator !== provider.name ? ` · ${provider.operator}` : ''}</div></div></div>
    <p className="lifecycle">{provider.risk_notes}</p>
    <div className="detailactions"><External href={provider.website}>访问主站</External></div>
    <dl>
      {provider.operator !== provider.name ? <div><dt>运营方</dt><dd>{provider.operator}</dd></div> : null}
      <div><dt>类型</dt><dd>{typeLabels[provider.type]}</dd></div>
      <div><dt>信任度</dt><dd>{trustLabels[provider.trust_level] || provider.trust_level}</dd></div>
      <div><dt>状态</dt><dd>{statusLabels[provider.status]}</dd></div>
      <div><dt>兼容协议</dt><dd>{provider.api_compat.length ? provider.api_compat.map(value => compatLabels[value]).join('、') : '未核验'}</dd></div>
      <div><dt>地址</dt><dd>{provider.sites.map(site => <div key={site.id} className="provider-site-block">
        <div><strong>{site.name}</strong> · <code>{site.id}</code></div>
        <div><External href={site.website}>{site.website}</External></div>
        {site.api_base_urls.map(url => <div key={url}><External href={url}>{url}</External></div>)}
        <div className="muted">{statusLabels[site.status]} · {site.region}</div>
      </div>)}</dd></div>
      <div><dt>API 地址</dt><dd>{provider.api_base_urls.length ? provider.api_base_urls.map(url => <div key={url}><External href={url}>{url}</External></div>) : '未单独记录'}</dd></div>
      <div><dt>关联供应商</dt><dd>{provider.related_ids.length ? provider.related_ids.map(id => {
        const target = resolveProvider(providers, id);
        return target
          ? <button type="button" key={id} className="related-id" onClick={() => onOpen(target)}>{target.name}（{id}）</button>
          : <div key={id}>{id}</div>;
      }) : '无'}</dd></div>
      <div><dt>后端</dt><dd>{backend}{provider.backend.detected_by ? <span className="muted"> · {provider.backend.detected_by}</span> : null}</dd></div>
      <div><dt>地区</dt><dd>{provider.region}</dd></div>
      <div><dt>计价</dt><dd>{provider.pricing.ratio_note || provider.pricing.unit || '未核价'}</dd></div>
      <div><dt>支付</dt><dd>{provider.payment_methods.join('、') || '未核验'}</dd></div>
      <div><dt>别名</dt><dd>{provider.aliases.join('、') || '暂无已确认别名'}</dd></div>
      <div><dt>关联站点</dt><dd>{provider.related_sites.length ? provider.related_sites.map(url => <div key={url}><External href={url}>{url}</External></div>) : '无'}</dd></div>
      <div><dt>发现渠道</dt><dd>{provider.discovery_source.channel} · <External href={provider.discovery_source.url}>{provider.discovery_source.url}</External></dd></div>
      <div><dt>首次记录</dt><dd>{provider.first_seen}</dd></div>
      <div><dt>最近探测</dt><dd>{provider.last_checked}</dd></div>
    </dl>
    {ev && <div className="evidence"><h3>来源与探测</h3><p>{ev.notes}</p>{(ev.sources || []).map((src, i) => <External key={i} href={src.url}>{src.title || src.url}</External>)}<p className="muted">探测日期：{ev.checked_at} · 无登录、无付费、无 API key；收录不等于背书</p></div>}
  </>;
}

export function ProvidersView() {
  const [data, setData] = useState(null), [error, setError] = useState(false), [filters, setFilters] = useState(emptyFilters), [selected, setSelected] = useState(null), [detailOpen, setDetailOpen] = useState(false), [schemaOpen, setSchemaOpen] = useState(false);
  useEffect(() => {
    let alive = true;
    Promise.all(['providers.json', 'provider-evidence.json'].map(name => fetch(name).then(r => { if (!r.ok) throw Error(name); return r.json(); })))
      .then(([providers, evidence]) => { if (alive) setData({ providers, evidence }); })
      .catch(() => { if (alive) setError(true); });
    return () => { alive = false; };
  }, []);
  const providers = data?.providers || [];
  const list = useMemo(() => {
    const q = filters.search.toLowerCase().trim();
    return providers.filter(p =>
      (!q || searchBlob(p).includes(q))
      && (!filters.type || p.type === filters.type)
      && (!filters.compat || p.api_compat.includes(filters.compat))
      && (!filters.status || p.status === filters.status || p.sites.some(site => site.status === filters.status))
      && (!filters.backend || (filters.backend === 'undetected' ? !p.backend.software : p.backend.software === filters.backend))
    );
  }, [providers, filters]);
  const backends = useMemo(() => [...new Set(providers.map(p => p.backend.software).filter(Boolean))].sort(), [providers]);
  const update = useCallback((key, value) => setFilters(f => ({ ...f, [key]: value })), []);
  const active = Object.entries(filters).some(([k, v]) => v !== emptyFilters[k]);
  const openDetail = useCallback(provider => { setSelected(provider); setDetailOpen(true); }, []);
  const csv = () => {
    const keys = ['id', 'name', 'operator', 'type', 'website', 'sites', 'status', 'region', 'api_compat', 'backend'];
    const quote = v => '"' + (Array.isArray(v) ? v.join(' | ') : String(v)).replaceAll('"', '""') + '"';
    const row = p => [p.id, p.name, p.operator, p.type, p.website, p.sites.map(site => site.website).join(' | '), p.status, p.region, p.api_compat.join(' | '), [p.backend.software, p.backend.version].filter(Boolean).join(' ')].map(quote).join(',');
    download('\uFEFF' + [keys.map(quote).join(','), ...list.map(row)].join('\r\n'), 'text/csv;charset=utf-8', 'agent-atlas-providers.csv');
  };
  const counts = useMemo(() => ({
    total: providers.length,
    sites: providers.reduce((n, p) => n + p.sites.length, 0),
    active: providers.filter(p => p.status === 'active').length,
    modelVendor: providers.filter(p => p.type === 'model-vendor').length,
    thirdParty: providers.filter(p => p.type === 'third-party').length,
    relay: providers.filter(p => p.type === 'relay').length,
  }), [providers]);
  const meta = document.documentElement.dataset;
  return <>
    <main>
      <section className="intro"><div><h1>模型供应商 / 中转站</h1><p>按供应商归组的公开模型 API 目录。模型厂商与三方供应商一条记录对应一家供应商及其全部地址；中转站按运营域名各一条。</p></div>
        <div className="exports"><a className="primary" href={`agent-atlas-v${meta.version}.zip`} download>↓ 完整数据包</a>
          <Button id="providerJsonExport" disabled={!data} aria-label="导出当前筛选结果 JSON" onClick={() => download(JSON.stringify(list, null, 2), 'application/json', 'agent-atlas-providers.json')}>JSON</Button>
          <Button id="providerCsvExport" disabled={!data} aria-label="导出当前筛选结果 CSV" onClick={csv}>CSV</Button>
        </div></section>
      <p id="providerDisclaimer" className="disclaimer">收录公开可访问的服务站点与 API 地址，<strong>不等于推荐、合作、担保或法律意见</strong>。分类为模型厂商、三方供应商（商业聚合 / 云 MaaS / 推理托管，不是中转站）与中转站。开源后端（one-api / new-api 等）只作为探测属性，不作为目录条目。中转站信任度低，可能与上游服务条款或当地法规冲突；状态变化很快，请以各站当前公示为准。</p>
      <div className="summary" aria-label="供应商目录概况"><span><strong id="providerTotal">{data ? counts.total : '—'}</strong> 供应商</span><span><strong id="providerSiteCount">{data ? counts.sites : '—'}</strong> 站点</span><span><strong id="providerActiveCount">{data ? counts.active : '—'}</strong> 运营中</span><span><strong id="providerModelVendorCount">{data ? counts.modelVendor : '—'}</strong> 模型厂商</span><span><strong id="providerThirdPartyCount">{data ? counts.thirdParty : '—'}</strong> 三方供应商</span><span><strong id="providerRelayCount">{data ? counts.relay : '—'}</strong> 中转站</span><span className="version"><strong>v{meta.version}</strong> · {meta.snapshot}</span></div>
      <section className="workspace">
        <div className="tools provider-tools">
          <label className="search"><span aria-hidden="true">⌕</span><input id="providerSearch" type="search" value={filters.search} onChange={e => update('search', e.target.value)} placeholder="搜索名称、运营方、域名或 ID…" aria-label="搜索供应商"/></label>
          <select id="providerType" aria-label="按类型筛选" value={filters.type} onChange={e => update('type', e.target.value)}><option value="">全部类型</option>{Object.entries(typeLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
          <select id="providerCompat" aria-label="按兼容协议筛选" value={filters.compat} onChange={e => update('compat', e.target.value)}><option value="">全部协议</option>{Object.entries(compatLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
          <select id="providerStatus" aria-label="按状态筛选" value={filters.status} onChange={e => update('status', e.target.value)}><option value="">全部状态</option>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select>
          <select id="providerBackend" aria-label="按后端软件筛选" value={filters.backend} onChange={e => update('backend', e.target.value)}><option value="">全部后端</option><option value="undetected">未探测到指纹</option>{backends.map(value => <option key={value} value={value}>{value}</option>)}</select>
        </div>
        <div className="listmeta"><span id="providerResultCount" role="status">{error ? '读取失败' : data ? `${list.length} / ${providers.length} 家供应商 · ${list.reduce((n, p) => n + p.sites.length, 0)} 个站点` : '正在读取供应商目录…'}</span>
          <div><Button id="providerReset" className="textbutton" hidden={!active} onClick={() => setFilters(emptyFilters)}>清除筛选</Button><Button id="providerSchemaButton" className="textbutton" onClick={() => setSchemaOpen(true)}>字段定义 ↗</Button></div></div>
        <div className="provider-table-wrap" id="providerRows" aria-label="供应商列表">
          <table className="provider-table"><thead><tr><th>供应商</th><th>类型</th><th>状态</th><th>协议</th><th>后端</th><th>地区</th></tr></thead>
            <tbody>{list.map(provider => <tr key={provider.id} className="provider-row" data-provider-id={provider.id} onClick={() => openDetail(provider)}>
              <td><div className="provider-identity"><ProviderIcon provider={provider} /><div>
                <button type="button" className="appname" aria-label={`查看 ${provider.name} 详情`} onClick={e => { e.stopPropagation(); openDetail(provider); }}>{provider.name}</button>
                {provider.operator !== provider.name ? <div className="provider-operator">{provider.operator}</div> : null}
                <div className="provider-sites">{provider.sites.map(site => {
                  const siteHost = hostOf(site.website);
                  return <div key={site.id}>
                    <div className="provider-host">{siteHost}{site.name !== provider.name ? ` · ${site.name}` : ''}{provider.sites.length > 1 ? ` · ${site.id}` : ''}</div>
                    {extraApiUrls(site).map(url => <div key={url} className="provider-host">{url}</div>)}
                  </div>;
                })}</div>
              </div></div></td>
              <td><span className="pill">{typeLabels[provider.type]}</span></td>
              <td><span className={`pill status-pill status-${provider.status}`}>{statusLabels[provider.status]}</span></td>
              <td>{provider.api_compat.length ? provider.api_compat.map(value => <span key={value} className="pill">{compatLabels[value]}</span>) : <span className="muted">未核验</span>}</td>
              <td className="provider-backend">{provider.backend.software ? [provider.backend.software, provider.backend.version].filter(Boolean).join(' ') : '—'}</td>
              <td>{provider.region}</td>
            </tr>)}</tbody></table>
        </div>
        <div id="providerEmpty" hidden={!data || list.length > 0}><strong>没有匹配的供应商</strong><p>试试其他名称，或清除筛选重新浏览。</p><Button id="providerEmptyReset" onClick={() => setFilters(emptyFilters)}>清除全部筛选</Button></div>
        <div id="providerError" hidden={!error} role="alert">供应商目录读取失败，请刷新后重试。</div>
      </section>
      <footer><div><span className="tinyicon">▦</span>供应商数据独立于应用目录 · JSON 为主数据</div>
        <a href={`agent-atlas-v${meta.version}.zip`} download>完整数据包 ZIP</a>
        <a href="providers.json" download>供应商 JSON</a>
        <a href="providers.csv" download>供应商 CSV</a>
        <a href="providers-schema.json" download>供应商 Schema</a>
        <a href="provider-evidence.json" download>探测来源</a>
        <a href="website-notices.txt">界面许可</a>
        <span className="footnote">收录不等于背书。品牌标识归各权利人所有。</span></footer>
    </main>
    <Modal id="providerDetails" open={detailOpen} onRequestClose={() => setDetailOpen(false)} titleId="providerDetailTitle">
      <div className="dialogtop"><span className="eyebrow">SUPPLIER RECORD</span><Button id="closeProviderDetails" aria-label="关闭详情" onClick={() => setDetailOpen(false)}>✕</Button></div>
      <div id="providerDetailContent"><ProviderDetail provider={selected} evidence={data?.evidence || {}} providers={providers} onOpen={openDetail} /></div>
    </Modal>
    <Modal id="providerSchema" open={schemaOpen} onRequestClose={() => setSchemaOpen(false)} titleId="providerSchemaTitle">
      <div className="dialogtop"><span className="eyebrow">PROVIDER DICTIONARY</span><Button id="closeProviderSchema" aria-label="关闭字段定义" onClick={() => setSchemaOpen(false)}>✕</Button></div>
      <h2 id="providerSchemaTitle">模型供应商与中转站</h2>
      <p className="muted">按供应商写地址。模型厂商 / 三方供应商一条记录对应一家供应商；中转站按运营域名各一条。one-api、new-api 等开源项目不是条目。</p>
      <dl id="providerFields">{Object.entries(fieldDefs).map(([key, [label, desc]]) => <div key={key}><dt>{key}</dt><dd>{label} · {desc}</dd></div>)}</dl>
      <p className="muted small">探测不代表签约、充值或调用测试。收录不等于背书。</p>
    </Modal>
  </>;
}
