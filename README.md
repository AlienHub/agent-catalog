# Agent Atlas

供项目复用的私有 AI 应用目录：一份规范数据源，一个 `@alienhub/agent-atlas` 包，按需使用核心查询、React 图标组件和 SVG/PNG 资源。

- **核心入口**：结构化元数据、筛选、搜索、来源与集合查询；零运行时依赖，不依赖 React
- **`/icons`**：按应用 ID 获取 SVG/PNG Logo、Data URI 和原始资源路径；SVG 专用查询保持兼容
- **`/react`**：React 18 / 19 的 `AppIcon`，自带缺失图标回退
- **原始资源**：JSON 与 SVG/PNG 子路径导出，便于其他工具链复用
- **`website/`**：静态浏览界面源码，构建时读取同一份 `data/` 与 `assets/icons/`

仓库：[AlienHub/agent-catalog](https://github.com/AlienHub/agent-catalog)。私有仓库访问权限不等于第三方品牌素材授权，详见 [第三方声明](./THIRD_PARTY_NOTICES.md)。

## 安装

构建和安装需要 Node.js 20.19 或更高版本。当前通过 Git 安装；调用方需要具有该私有仓库的访问权限，并已配置可用的 GitHub SSH 身份。不要将令牌、密码或其他凭据写入安装地址、代码或锁文件。

```sh
npm install git+ssh://git@github.com/AlienHub/agent-catalog.git
```

建议在应用中锁定经过验证的完整提交 SHA，并提交项目锁文件，避免默认分支的数据更新改变构建结果：

```sh
npm install 'git+ssh://git@github.com/AlienHub/agent-catalog.git#<commit-sha>'
```

只使用核心查询时，无需安装 React。需要 React 组件时，在使用方项目中安装 React 18 或 19：

```sh
npm install react@^19 react-dom@^19
```

## 核心用法

```ts
import {
  apps,
  catalogMeta,
  getApp,
  findApps,
  searchApps,
  getAppsByVendor,
  getAppsByProduct,
  getEvidence,
  getCollection,
} from '@alienhub/agent-atlas';

const chatgpt = getApp('chatgpt');
const sources = getEvidence('chatgpt');
const openaiApps = getAppsByVendor('openai');
const productVariants = getAppsByProduct('chatgpt');
const chineseAgents = getCollection('chinese_agents');

const desktopApps = findApps({
  interface: 'GUI',
  platform: ['macOS', 'Windows'],
  hasSvg: true,
});

const codingTools = searchApps('编程 CLI', { hasSvg: true });
console.log(catalogMeta.recordCount, catalogMeta.productCount, apps.length);
```

`apps`、记录中的数组及其他导出的元数据在运行时递归冻结，并提供只读类型。请复制到自己的对象后再修改；不要直接改变目录数据。查询结果保持源数据顺序，不按模糊相关度排序。

### 导出与查询

| 导出 | 含义 |
| --- | --- |
| `apps` | 全部应用条目 |
| `evidence` | 按应用 `id` 索引的来源与核验记录 |
| `collections` | 集合名称到应用 ID 数组的映射 |
| `schema` | 原始 JSON Schema |
| `catalogMeta` | 从规范数据计算的版本、计数及快照日期信息 |
| `getApp(id)` | 查询单条应用；未知 ID 返回 `undefined` |
| `getEvidence(id)` | 查询单条来源；未知 ID 返回 `undefined` |
| `findApps(filters?)` | 按结构化条件筛选；无条件返回全部条目 |
| `searchApps(query, filters?)` | 文本搜索，可叠加结构化筛选 |
| `getAppsByVendor(vendorId)` | 以供应商 ID 查询，不使用供应商展示名称 |
| `getAppsByProduct(productId)` | 查询同一产品的各形态或版本 |
| `getCollection(name)` | 获取集合中的应用；未知名称返回空数组 |

`catalogMeta` 包含 `schemaVersion`、`dataVersion`、`recordCount`、`productCount`、`vendorCount`、`svgRecordCount`、`svgFileCount`、`missingSvgRecordCount` 与 `verifiedAt`。其中 `verifiedAt` 为快照日期，逐条核验日期请读取相应 evidence 的 `verified_at`。应用条目、独立产品、拥有 SVG 的条目和 SVG 文件数是不同统计口径；多个条目可以共用同一个图标。请读取这些字段，不在业务代码中硬编码快照数量。

### 筛选与搜索语义

`CatalogFilters` 支持：

| 字段 | 匹配内容 |
| --- | --- |
| `vendorId` | `vendor_id` |
| `productId` | `product_id` |
| `interface` | `interfaces` 中的值，例如 `CLI`、`GUI`、`Web` |
| `type` | `type` 原值 |
| `platform` | `platforms` 中的值 |
| `collection` | 集合名称，例如 `chinese_agents` |
| `hasSvg` | 布尔值，是否有随包提供的 SVG |

`collection` 接受单个集合名称，`hasSvg` 接受布尔值，其余筛选字段可传单个字符串或只读字符串数组。同一字段的数组是“或”，不同字段之间是“且”；显式传入空数组会匹配零条记录。结构化筛选使用数据中的准确值。

文本搜索先执行 Unicode NFKC 规范化、去除首尾空白，再按空白分词，采用不区分大小写的子串匹配；所有词都需命中，但可分散命中不同字段。搜索范围包含名称、ID、别名、供应商、供应商 ID、产品 ID、类型、版本、交互形态和系统。它不是拼音、翻译或拼写纠错搜索。空查询只应用结构化筛选。

## 图标

```ts
import {
  getAppIcon,
  getIconSvg,
  getIconDataUri,
  iconPaths,
} from '@alienhub/agent-atlas/icons';

const icon = getAppIcon('chatgpt');
if (icon) {
  // icon = { appId, path, svg, dataUri }
  console.log(icon.path); // 资源相对路径，例如 icons/chatgpt.svg
  const img = document.createElement('img');
  img.src = icon.dataUri;
  img.alt = 'ChatGPT';
  document.body.append(img);
}

const firstPath = iconPaths[0];
if (firstPath) {
  const svgSource = getIconSvg(firstPath);
  const dataUri = getIconDataUri(firstPath);
}
```

未知应用或没有可靠 SVG 的应用，`getAppIcon()` 返回 `undefined`。读取两种格式请使用 `getAppLogo(appId)`，返回 `{ appId, path, format, mimeType, dataUri }`；`format` 明确为 `SVG` 或 `PNG`。不要将元数据中的相对 `icon` 路径直接当作你的站点已部署 URL；可使用 `dataUri`，或通过构建工具将原始 SVG 发布到自己的资源目录。使用 Data URI 时，站点的内容安全策略需要允许相应的 `img-src data:`。

### React

```tsx
import { AppIcon } from '@alienhub/agent-atlas/react';

export function Example() {
  return (
    <>
      <AppIcon appId="chatgpt" size={32} title="ChatGPT" />
      <AppIcon appId="chatgpt" size={24} decorative />
      <AppIcon appId="unknown-app" fallback={<span>暂无图标</span>} />
      <AppIcon appId="unknown-app" fallback={null} />
    </>
  );
}
```

`AppIcon` 接受 `appId`、`size`（默认 `24`）、`alt`、`title`、`decorative`（默认 `false`）及 `fallback`。缺失 SVG 和 PNG Logo 时默认显示文本首字占位，不生成或冒充官方 Logo；可传入自定义 React 节点，或用 `fallback={null}` 隐藏缺失图标。图标仅装饰旁边已有的文字时可使用 `decorative`。

## 原始数据与 SVG/PNG 子路径

公开包入口包含：

```text
@alienhub/agent-atlas
@alienhub/agent-atlas/react
@alienhub/agent-atlas/icons
@alienhub/agent-atlas/dataset.json
@alienhub/agent-atlas/evidence.json
@alienhub/agent-atlas/schema.json
@alienhub/agent-atlas/collections.json
@alienhub/agent-atlas/metadata.json
@alienhub/agent-atlas/providers.json
@alienhub/agent-atlas/providers-schema.json
@alienhub/agent-atlas/provider-evidence.json
@alienhub/agent-atlas/icons/<filename>.svg
@alienhub/agent-atlas/icons/<filename>.png
```

支持 JSON import attributes 的运行时可直接加载 JSON：

```js
import dataset from '@alienhub/agent-atlas/dataset.json' with { type: 'json' };
```

其他环境请按其 JSON/SVG 加载规则配置；原始 SVG 导出不是 React 组件。原始 JSON 是文件资源，不经过核心模块的运行时冻结。如果只需要查询，请优先使用核心入口。

## 数据含义与限制

当前导入快照为 v0.76（2026-12-28），SDK 包版本独立演进。规范文件位于 `data/`，图标位于 `assets/icons/`；`data/metadata.json` 记录快照版本、日期、源提交、核验范围、`provider_count`（供应商条数）与 `provider_site_count`（站点/地址数）。`website/` 中不维护第二份数据。产品归组、`chinese_agents` 口径与 `type`/`svg_status` 词表见 [目录约定](./docs/catalog-conventions.md)。

- `id` 标识应用的具体条目、形态或版本；已有 ID 应保持稳定
- `version` 是本条应用形态已核验的产品版本；空字符串表示尚未核验或不适用。不要把同一 `product_id` 下其他形态的版本自动套用，也不要把它和快照 `dataVersion` 或供应商 `backend.version` 混用
- `product_id` 关联同一产品的不同条目，`vendor_id` 关联供应商，不能用条目数量冒充独立产品数量
- `interfaces` 只允许 GUI、CLI、IDE 插件、Web、浏览器插件、小程序，且每条记录只有一个值；每个形态独立定义为应用并拥有独立 `id`。`product_id` 关联产品，`platforms` 描述该应用支持系统。浏览器插件和小程序各自独立分类；钉钉内嵌 AI 能力归 GUI；IM 是接入渠道，不单独计为应用。
- `evidence.json` 中的 `sources`、`notes` 和 `verified_at` 保留来源、核验日期及例外说明；官网资料核对不代表安装或运行测试
- 缺失可靠 Logo 的记录保留空 `icon`；PNG 保留 `.png` 后缀并在 `svg_status` 标注位图及 SVG 缺失；不能用位图改后缀或猜测的图形补齐
- 这是版本化快照，不是实时服务状态；维护时需复核来源，保留停服、迁移或未确认事项的说明

## 本地开发与网站构建

```sh
npm install
npm test
npm run verify
npm run build:website
```

`npm run build:website` 从 `website/` 读取界面源码，直接复制规范的 JSON、SVG/PNG 和原始许可文本，输出到 `website-dist/`。同时从这些规范源文件生成完整数据 ZIP 与 CSV，保留页面的整包下载功能。它不会从旧站点或旧 ZIP 重新导入数据，也不会自动发布网站。

预览构建结果：

```sh
python3 -m http.server 4173 --directory website-dist
```

然后访问 `http://localhost:4173`。请通过 HTTP 预览，直接打开 HTML 文件可能因浏览器限制无法 `fetch` JSON。

```text
data/                  规范 JSON 数据、来源、集合和原始 Schema
assets/icons/          原始 SVG/PNG 文件
src/                   核心查询、图标入口和 React 组件源码
licenses/              随附原始第三方许可文本
website/               静态站点源码，不含数据副本
scripts/               生成与校验脚本
website-dist/          可重新生成的静态站点输出
```

更新流程与贡献要求见 [CONTRIBUTING.md](./CONTRIBUTING.md)。代码为私有 `UNLICENSED`；第三方素材保留原有声明和权利边界。


### 网站交互依赖与构建

网站使用独立的 `website/package.json` 与锁文件：React 19、Motion，以及自主实现的原生语义动作按钮。它们不进入核心 SDK 的运行时依赖或 npm 包导出；`prepare` 仍只构建 SDK。

```sh
npm ci
npm ci --prefix website
npm run verify
npm run build:website
```

界面按钮由项目自主实现，基于 Motion 提供轻微悬停/按压反馈。React、Motion 等保留各自许可，发布产物包含 `website-notices.txt`。系统“减弱动态效果”会关闭位移与缩放；原生 dialog 保留焦点约束、Escape 和关闭后的焦点恢复。

`tests/website.test.mjs` 执行编译后 React 应用的 JSDOM 交互与计算样式回归，以及动画控制器竞态测试。JSDOM 不等于浏览器视觉验收；真实移动端布局、原生焦点与动画视觉仍需浏览器测试。


### 开源应用与版本级授权元信息

v0.5 补录20个产品、29条CLI/Web/GUI/IDE形态；v0.6 完成 Sentra 缺口补录后，v0.6 为279条记录、185个产品；v0.7 拆分交互形态后为303条应用记录、185个产品。`data/dataset.json` 与当时13字段主schema不变；新增 `data/open-source.json` 以具体记录ID关联仓库、许可证、应用类别、维护状态及来源，`data/open-source-schema.json` 描述该独立结构。

- `open-source`：本轮核验了该发行形态的开源许可；不自动延伸到同品牌云服务或其他客户端
- `source-available`：源码可见但有附加用途/商标等限制，不进入“仅已核验开源”筛选
- 没有元信息：尚未核验，不等于闭源。维护状态unknown也不代表停止维护；仓库push时间不等于代码commit时间或仍受维护的证明
- 桌面/命令行平台是官方资料声明，未做安装、运行或区域可用性测试；缺SVG的新增项保持明确缺失

SDK原函数与 `CatalogApp` 结构不变，新增原始JSON子路径：

```js
import sourceMetadata from '@alienhub/agent-atlas/open-source.json' with { type: 'json' };
```

网站详情呈现仓库、许可证、类别和核验说明。完整ZIP包含两份新JSON及独立 `open-source.csv`；原 `dataset.csv` 的字段不变。当前56条元信息中52条开源、4条源码可见，未宣称穷尽全部开源软件。未将仍需复核的历史停维条目、开发框架、混合云/自托管版直接标为开源。


### Agent Atlas 命名迁移

项目展示名为 Agent Atlas，私有包名为 `@alienhub/agent-atlas`。从旧包名迁移时需更新 import/require 路径；核心API、数据结构与各子路径内容保持兼容。仓库地址仍为 `AlienHub/agent-catalog`，没有重命名仓库或发布npm包。现有private/UNLICENSED设置不变，公开分发与最终代码许可需另行决定。


### 可自托管趋势服务（尚未连接）

趋势服务位于 `services/trends`，使用 Cloudflare Workers + D1，统一网站、API、定时采集的部署说明见 `cloudflare/README.md`。代码与模板不代表已创建资源或已开始采集；当前网站 `website/trends-config.json` 的 `apiBaseUrl` 为 `null`，详情会明确显示“尚未连接采集服务”。没有模拟数据作为生产历史。

Cloudflare 构建使用同源 API，并在所有页面、资源与 API 前校验 owner-only Access 身份；未配置默认拒绝访问。原 Site 构建保持未连接状态。服务器端保存GitHub凭据；网站不包含token或直接调用GitHub认证接口。每日采样与页面访问分离，缺失日期留空；7/30天净变化缺少对应基准时显示“数据积累中”。Star曲线代表从首次采集起的每日实测总数，不把新增star事件累加成伪造的历史总量。提交统计与活动状态单独展示，202表示生成中而非零提交。

仓库仍为私有，npm仍禁止发布。本次没有创建Cloudflare资源、登录账号或启用采集Cron。

完整集成校验（开发环境使用Node 24；核心SDK运行时最低版本不变）：

```sh
npm run verify:all
```

其中趋势模块测试使用Node内置SQLite与模拟HTTP，验证迁移/采样/重试语义，不代表已连接Cloudflare或执行生产采集。

Unified private Cloudflare website + API deployment now lives in [cloudflare/README.md](cloudflare/README.md). Standalone trends deployment is retired; the current Site is unchanged.

### 网站开源与商业标签

“开源”和“商业”分别核验，允许同时成立。开源依据具体版本的代码仓库和许可证；商业依据该记录对应的官方付费套餐、订阅、按量计费或企业服务，而非公司名称、源码可见或非 OSI 许可证。免费层不排除商业服务。

`data/commercial.json` 为独立商业服务元数据，逐条记录核验日期、范围说明和官方来源。商业标签不推断闭源，也不保证某地区或形态一定可购买。不同地区版本分别核验，不按供应商或产品 ID 自动继承。尚无开源或商业分类依据的记录进入“未知”，不意味着它没有商业服务。2026-10-05 已核验 52 个产品的 81 条记录；尚未完成全目录商业服务核验。


### Sentra 缺口补录（v0.6）

2026-10-10 根据 sentra-lib revision `2cdefd26c0f5f1cebec0aeab33d0a9c84ae9558f` 的注册项调查，新增38条形态记录，涉及26个建议新增产品、2个历史产品及QoderWake/TRAE插件两类已有产品的新形态；新增28个product_id，目录总计279条记录、185个产品。38条形态记录来自30个待补录的Sentra注册ID，不代表原先38个缺口已全部解决。

- iFlow CLI与Roo Code按历史项目收录；Tabnine CLI进入维护模式，官方计划2026-12-31后弃用，列表和详情显示对应提示。
- Mux采用现名Xum并保留旧名；Crush当前主分支为FSL-1.1-MIT源码可见，不标为OSI开源。
- Coder、Marvis、WorkBuddy AI、Moxby、Terramind仍待身份核验；Sentra自身、VS Code宿主和MCPJam不作为独立Agent新增。
- 部分产品只补已确认形态，MonkeyCode桌面/CLI等发行包仍待核验。未核实的系统支持清单为空，未取得可靠SVG的记录保留空icon；未做安装、运行或服务可用性测试。

完整调查见[38项调查](docs/research/sentra-agent-gaps-2026-10-10.md)，实际新增ID与Sentra映射见[补录清单](docs/research/sentra-gap-update-2026-10-10.json)。正式主schema和已有稳定ID保持不变。

## v0.7 交互形态迁移（历史规则，边界分类由 v0.8 更正）

每条应用只属于 GUI、CLI、IDE 插件、Web 之一。为保留 JSON 字段路径，`interfaces` 仍是数组，但 Schema 和 TypeScript 将其约束为单元素。现有单形态 ID 保留；原聚合 ID 归属迁移表中的首个应用，其余形态新增 ID。按产品聚合请使用 `getAppsByProduct(product_id)`，不要再把旧聚合 ID 当作完整产品。

同一产品、同一地区可以有多个 GUI 宿主应用（例如原生客户端与浏览器扩展）；桌面和移动系统暂仍通过 `platforms` 表达。浏览器扩展归 GUI 并单独保留应用记录，IM、小程序远程调度等渠道保留在核验说明中。Web 中的可视化界面不额外算 GUI。Dify、FastGPT 保留 Web 记录；Mistral Vibe 的开源许可只关联 CLI，不从 CLI 推断托管 Web 服务开源。

[迁移明细](interaction-form-migration-2026-10-11.json)记录原 ID、原形态和拆分后应用 ID；来源与许可证按应用范围保留。更新数据、SDK、CSV、ZIP 和网站时必须同步生成，不维护第二份页面数据。

## v0.8 交互形态边界更正

按用户明确的定义，浏览器插件从 GUI 移至独立类别（7条应用，ID保持不变），恢复 WorkBuddy CN微信小程序的独立应用记录 `workbuddy-cn-mini-program`。当前304条应用记录、185个产品；每条应用仍只有一种形态。钉钉内嵌AI能力属于钉钉GUI应用，保留核验说明，不创建额外插件形态。IM指即时通讯接入渠道，例如通过聊天工具触发Agent，不单独生成应用记录。

[更正明细](interaction-form-correction-2026-10-11.json)。v0.7迁移文档保留历史说明，当前分类以v0.8数据和Schema为准。

## v0.9 浏览器插件名称与商店身份

浏览器插件使用实际插件名称，不追加形态括号；形态仍由 `interfaces` 表示，已有应用 ID 保持稳定。Schema v3 在全部记录增加 `chrome_extension_id`、`edge_extension_id` 两个字符串字段，分别记录官方 Chrome Web Store 与 Microsoft Edge Add-ons 的32位插件ID。非浏览器插件为空；插件字段为空表示尚未确认官方商店条目，不表示确定未发布。兼容 Edge 安装不等于拥有 Edge 商店ID。

目前核验6个Chrome ID、2个Edge ID，来源保留在 `evidence.json`。千问插件的官方发布与正式名称尚未确认，保留原记录且ID留空；Grammarly的Chrome ID由官方安装链接确认，名称由官方Edge商店确认。SDK与网站支持按商店ID搜索，详情提供商店链接；JSON、CSV、ZIP同步包含新字段。

## v0.10 桌面端与浏览器收录范围

主目录仅关注桌面端与浏览器应用，不收录移动端。移除7条仅移动端应用，并从桌面与移动混合记录中移除 iOS、iPadOS、Android、Mobile 等移动平台信息；产品对应的 Web、CLI、IDE 插件与桌面记录保留。鸿蒙电脑使用 `HarmonyOS PC` 平台标签，小程序按既有要求保留。现有目录为297条应用、185个产品。

[范围调整记录](desktop-scope-migration-2026-10-11.json)保留移除的原记录与平台变更，供历史追溯；主数据、核验来源、集合、商业元信息、SDK与网站导出同步移除移动端应用。空缺平台不代表产品不存在移动版本，只表示不纳入本目录。

## v0.11 名称与 CN 版本规范（历史字段，由 v0.12 移除）

地区版本统一使用 `CN`；名称、别名、核验说明与网站字段说明同步使用 CN。应用名称去掉人为添加的 Web、GUI、IDE 插件及宿主等括号后缀，交互形态通过 `interfaces`、宿主通过 `platforms`、版本通过 `edition` 区分。产品本身的正式名称（例如 ChatGPT search、Qoder Desktop、Qwen Code Web UI）保留。不同形态允许同名，稳定应用 ID 与产品关联不变。

## v0.12 移除地区版本字段

Schema v4 删除 `edition` 字段，SDK 的 `CatalogApp`、`CatalogFilters` 同步删除该属性。网站去掉地区版本筛选、卡片标签、详情字段和字段字典项；JSON、CSV、ZIP中不再导出该字段。数据快照版本 `dataVersion` 仍用于追踪更新。已有名称中的 CN 标识、应用ID、产品ID和297条应用记录均保留。

这是数据结构变更：调用方需要移除 `edition` 属性访问及筛选条件，按稳定应用ID识别对应记录。

## v0.13 吸收 PR #1 数据与资产

对过时 PR #1 增量吸收，保留主分支既有ID及桌面/浏览器范围、单形态、CN命名、无edition字段的规范。新增24条应用记录，当前321条应用、190个产品。吸收7份官方SVG，逐一重新下载并匹配SHA-256；同步保留来源和许可。

修正Pochi IDE的包级许可（保留所有权利），不套用仓库根Apache-2.0；补充DeepSeek Harness、MonkeyCode等具体分发的源码证据。已有QoderWake、AiderDesk、TRAE、Zencoder和Pochi记录复用稳定ID；Reasonix CLI/Web不同版本线不重复建记录。移动端和待审候选不进入主目录。

[完整吸收映射](docs/research/pr-1-absorption-2026-10-11.json)与[原始研究归档](docs/research/pr-1-2026-10-09/README.md)保留候选、历史版本线、暂缓原因及素材来源，归档不参与网站/SDK生成。

## v0.14 编程工具品牌素材

补充 14 个 SVG Logo，包含 Kilo Code、Roo Code、JetBrains AI Assistant、Pi、Pochi、ForgeCode、Deep Agents、Rovo Dev、VS Code 等。来源与原始哈希见 [素材清单](docs/research/coding-logo-assets-2026-10-11.json)，剩余缺失项与原因见 [核验报告](docs/research/coding-logo-audit-2026-10-11.md)。

本版本也支持官方原始 PNG，补充 Plandex、MonkeyCode、AiderDesk、Crush、Neovate 5 个 PNG。卡片、下载与数据明确标注 PNG；`hasSvg`、SVG 计数和 `getAppIcon` 仍只针对 SVG，`getAppLogo` 与 React `AppIcon` 支持 SVG/PNG。PNG 原始文件通过 `@alienhub/agent-atlas/icons/*.png` 导出。Schema 版本为 5，数据字段不变。

## v0.15 浏览器与 Web AI 资产

新增 48 条应用：17 个浏览器插件、6 个浏览器 GUI、25 个 Web 应用。Chrome 与 Edge ID 分别核验，共补充 17 个 Chrome ID、9 个 Edge ID。保留共享产品关联，现有应用 ID 不变。Atlas 按官方已弃用的历史 macOS 应用收录，页面显示生命周期提示。

新增 51 份原始 Logo（12 SVG、39 PNG），并补齐 7 条已有应用的 Logo。PNG 始终明确标为位图，不计入 SVG。未确认商店 ID 或素材的字段留空，候选及暂缓原因见 [浏览器核验报告](docs/research/browser-ai-assets-2026-10-11.md) 和 [Web 核验报告](docs/research/web-ai-assets-2026-10-11.md)。来源及 SHA-256 见对应 JSON 清单。

## v0.16 OpenRouter 应用发现

采集 [OpenRouter Apps](https://openrouter.ai/apps) 的公开页面数据，包括热门、趋势、类别榜及日/周/月榜，去重保存273个候选。该快照不是全量AI应用，也不代表全市场热度；榜单仅包含选择公开追踪用量的项目。候选名称、分类和URL仅作线索，不自动导入目录，也不自动访问其URL。

首批通过官网、发行文档、源码/插件商店核验后新增24条应用、18个产品，目录共393条应用、253个产品。新增15份原始Logo（4 SVG、11 PNG）。本轮未确认的系统列表或Logo留空；Letta品牌资产明确排除于代码许可，未收录；Digen官网favicon缺少可辨认图形，未作为Logo入库。

- [采集快照](docs/research/openrouter-apps-2026-10-11.json)
- [核验记录和素材哈希](docs/research/openrouter-review-2026-10-11.json)
- [收录与暂缓说明](docs/research/openrouter-review-2026-10-11.md)

复用采集器时使用新的输出文件名，避免覆盖旧快照：

```sh
node scripts/collect-openrouter-apps.mjs --fetch /tmp/openrouter-apps-new.json
# 或使用已保存的公开HTML，离线解析，不执行页面脚本
node scripts/collect-openrouter-apps.mjs /tmp/openrouter-apps.html /tmp/openrouter-apps-offline.json
```

采集器在页面数据结构变化时明确失败，保留原快照；新的候选仍需人工核验。


## v0.17 Web 应用实际域名

官网保存在 `website`，实际应用域名保存在字符串数组 `web_domains`。`web_domains` 仅包含已核验的完整主机名；`web_domain_status` 区分 verified、unverified、self-hosted、not-applicable，`web_domain_verified_at` 单独记录核验日期。空数组不是“不存在域名”。自托管／本地 UI 没有统一公共域名；未核验域名不推测、不从官网直接生成。应用域名不等于 API、CDN、SSO 域名清单，也不自动匹配子域名。共享域名如 ChatGPT 与 Codex 可能返回多个应用，不能仅按域名唯一识别产品。

SDK 支持 `findApps({ webDomain: 'firefly.adobe.com' })` 精确查找，搜索与 CSV/JSON/ZIP 导出包含实际域名数组。详情页显示域名、核验状态与日期。全部 Web 条目的审计、明确待核验清单及公开 HTTP 观察见 `docs/research/web-domain-review-2026-10-12.json`、`web-domain-http-audit-2026-10-12.json`；HTTP 403／超时不等于产品已停服。

## v0.18 Dropstone CLI、Muse Code 与 OpenCode 版本核验

新增 2 条 CLI 应用、2 个产品，目录共 400 条应用、260 个产品。主 Schema 与已有稳定 ID 不变。

- Dropstone CLI（Blankline）：官方终端编码 Agent。changelog API 核验日最新为 v1.0.59（2026-10-07）；产品页示意界面仍显示 v1.0.52，不作为当前发行版本。未收录未单独核验的 VS Code 扩展或 Dashboard。无可靠 SVG。
- Muse Code（Meta）：官方终端编码 Agent，2026-08-31 博文宣布退出 beta。changelog 核验日最新为 1.4.6。与已有 Meta AI 助手分产品。无可靠 SVG。
- OpenCode CLI：证据更新为官方 changelog v2.0.27（2026-10-12）。已有桌面与 IDE 记录及稳定 ID 保留。

仅核验公开官方资料，未做安装、运行或区域可用性测试。缺失 Logo 的记录保持空 `icon`。

## v0.19 日更候选、Logo 补录与开源元数据

新增 10 条应用、6 个产品，目录共 410 条应用、266 个产品。主 Schema 与已有稳定 ID 不变。Dropstone CLI、Muse Code、OpenCode 2.0 与 Manus Web 已在 v0.18 / 既有快照中，本轮去重后不再重复新增。

- Hermes Agent Desktop（Nous Research）：官方独立 GUI，macOS / Windows / Linux；Windows Store / MSIX 为同一桌面形态。CLI 证据刷新至 v0.21.7。
- XXL-AI 云版 Web 与 Desk 桌面端（许雪里 / XXL 开源社区）：v1.1.1。GPL-3.0 非 or-later，记 source-available。
- AgentOS Enterprise Web（openJiuwen）：自托管 jiuwenswarm 工作台，Apache-2.0。
- OpenPilot 桌面端：Windows 与 macOS 发行资产来自 GitHub Releases v1.0.5；仓库无 LICENSE 文件，不写入 open-source.json。
- Octo Web 与桌面端（明略科技）：Apache-2.0 自托管人机协作平台。
- 星辰超级智能体 TeleAgent 桌面端（中国电信）：Windows / macOS / 银河麒麟 / 统信 UOS。Android 与维护中的网页版未收录。
- guilds.run Web（CigaleAI）：AGPL-3.0 自托管多 Agent 平台。
- Manus Studio 桌面端：与已有 Manus Web 同产品；沿用已核验官方 SVG。

Logo：OpenClaw / Hermes Agent 使用 Lobe Icons 纯矢量 SVG；Agent Zero / QwenPaw / bolt.diy 使用官方仓库 SVG；扣子 CN 桌面端与智谱清言桌面端沿用已有品牌 SVG。AstrBot 官方 SVG 含 foreignObject，未打包。

开源元数据补录 Warp 客户端 AGPL-3.0、OpenHands、Ollama、LM Studio CLI、Pinokio、GPT4All、Cline CLI/桌面、OpenCode IDE、Qwen Code IDE、Jan CLI、AnythingLLM Web；Tabby 因 ee/ 记 source-available。全部 open-source.json 条目已用 GitHub API 刷新 `checked_at` / `last_push_at` / `github_archived`。

## v0.20 日更候选（2026-10-14）

新增 7 条应用、4 个产品，目录共 417 条应用、270 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.19 / `catalog/daily-20261013`。

- Xiryn Web（Sourav Bera）：MIT 自托管个人 Agent；本机 Web UI `127.0.0.1:6796`。GitHub Releases **v0.4.1**。Telegram 为控制渠道，不单列。
- Kai Web 与 macOS 桌面端（Morgen）：官方行政助理。Web 入口 `web.hirekai.ai`；桌面下载页仅确认 Apple silicon / Intel .dmg，不填写 Windows/Linux。
- Sugabots Web（Nitric）：MIT 自托管人机协作工作区；官方 Quickstart 一键 Docker，访问 `localhost:3000`。GitHub Releases **v0.2.0**。
- Agency Orchestrator CLI / Web / 桌面端（jnMetaCode）：Apache-2.0。CLI 为 npm **0.20.0**；Web 为本地 `ao web` / Docker Studio；桌面端 **desktop-v0.4.12** 实际资产为 macOS 与 Linux，不据旧版填写 Windows。`agency-agents-zh` 仅为提示词库，不收录。

Logo 均为官方原始 SVG：Xiryn 官网 `icon.svg`、Kai 官网 `icon.svg`、Sugabots 仓库 `sugabots-logo.svg`（品牌资产不在 MIT 范围内）、Agency Orchestrator 仓库 `ao-mark.svg`。

仅核验公开官方资料，未做安装、运行或区域可用性测试。

## v0.21 域名字段简化（Schema v7）

删除 `web_url`，统一用 `web_domains: string[]` 表示已核验的实际应用域名。支持一个应用记录多个域名；每个元素仅为完整主机名，不含协议、路径或通配符。官网 `website`、域名核验状态与日期继续保留。SDK 类型、搜索、页面详情及 JSON／CSV／ZIP 导出同步删除该字段；页面不再提供“应用入口”和“打开应用”。旧调用方需改用 `web_domains`；完整来源 URL 可在 `evidence.json` 中追溯。

## v0.22 中文 Web 应用域名补充

在 Schema v7 的 `web_domains: string[]` 模型下吸收 PR #5 的来源与数据，新增知乎直答、通义法睿、商量、笔灵AI、吐司 5 条 Web 应用，并补充 27 条既有应用的域名。共 422 条应用、186 条 Web 应用；其中 102 条域名已核验、62 条待核验、22 条本地或自托管。

同一应用的多个域名直接保存在数组中，旧域名和地区入口的说明保留在证据记录里。TRAE Work 的实际 Web 域名纠正为 `work.trae.ai`，官网介绍页 `www.trae.ai/work` 不作为应用域名。无界AI 当前官网对应桌面助手，缺少该产品 Web 形态的依据，本次暂不收录。新增条目的 Logo 留空，既有图标与主线新增应用均保留。来源、公开页面复核结果和范围说明见 `docs/research/chinese-web-domains-integration-2026-10-16.json`；历史审计保留原始范围，复核未包含登录、安装或地区可用性测试。

## v0.23 应用构建与自动化域名补齐

补齐 Bolt、Lovable、Replit、v0、Framer、Gumloop、HighLevel 7 条既有 Web 应用的实际使用域名，并同步官方入口来源、核验日期与范围说明。域名已核验的 Web 应用由 102 条增至 109 条，待核验由 62 条降至 55 条；总数仍为 422 条应用、186 条 Web 应用，另有 22 条本地或自托管 Web 应用。

Framer 使用 `framer.com` 项目工作区，Gumloop 使用 `www.gumloop.com` 工作区，HighLevel 使用 `app.gohighlevel.com` 标准入口。仅收录已确认的完整主机名，不推测 API、CDN、SSO、用户发布站点或客户白标域名。完整入口 URL 保存在来源与复核记录中，`web_domains` 继续为字符串数组。复核记录见 `docs/research/web-builder-domain-review-2026-10-16.json`；本轮未登录测试内部功能或地域可用性。

## v0.24 设计与图像应用域名补齐

补齐 Canva AI、稿定AI、Midjourney、Napkin AI、Gamma、Beautiful.ai、Slidesgo、Uizard、Krea、fal、Higgsfield 11 条既有 Web 应用的域名、官方来源和核验日期。共 422 条应用、186 条 Web 应用，其中域名已核验 120 条、待核验 44 条、本地或自托管 22 条。稿定AI 官网更新为当前独立创作平台 `https://www.gaoding.art/`，原官网来源保留在证据中。

11 条均已有 Logo 文件：5 个 SVG，6 个 PNG；PNG 为 Gamma、Beautiful.ai、Slidesgo、Uizard、Krea、fal。已检查现有 SVG XML 和 PNG 文件签名，保持格式标识和素材来源。本轮不更换品牌资产，不把 PNG 标记为 SVG。

域名核验依据官方资料和公开入口；Midjourney 创作页自动抓取返回 403，Napkin AI 等界面依赖浏览器加载，均不代表已登录或成功生成内容。来源、入口、限制与 Logo 清单见 `docs/research/design-web-domain-review-2026-10-16.json`。Schema v7 与 `web_domains: string[]` 保持一致，不加入 API、CDN、SSO 或外部编辑工具域名。

## v0.25 日更候选（2026-10-19）

新增 14 条应用、9 个产品，目录共 436 条应用、284 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.24 / `main` @ `c618839`。

- Orca 桌面端（Stably AI / Lovecast Inc.）：MIT 桌面 ADE，隔离 git worktree 编排编码 Agent。GitHub Releases **v1.4.229**，macOS / Windows / Linux。附带 `orca` CLI 随桌面应用发行，不单列。移动端不收录。
- PilotDeck CLI / Web / 桌面端（OpenBMB / THUNLP / 面壁智能）：AGPL-3.0 任务向 Agent OS。GitHub Releases **v2026.10.17**。Web 为本机/Docker 自托管。
- OpenBitFun 桌面端与 CLI（CWing）：MIT。桌面 **v1.0.6** 为 macOS / Windows / Linux；稳定 CLI 资产仅 Linux。
- Craft Agents 桌面端（Craft / craft.do）：Apache-2.0 本地桌面 Agent 界面。GitHub Releases **v0.15.3**，macOS / Windows / Linux。不是已有 Craft RPGs。
- Harness 桌面端与 CLI（Autonomous）：MIT。桌面 **v1.2.90_desktop** 仅 macOS / Linux；CLI **v0.4.19_cli**（`hn` / `harness`）。按范围不收录 Web / 移动端。
- Talorys Web（Roc Yu）：MIT 自托管 Cloudflare 个人 Agent。GitHub Releases **create-talorys@0.1.7**。
- OpenMuse Web（CopilotKit）：MIT 自托管个人 Agent。无 GitHub Release，不填写发行版本。移动端不收录。
- Reason Agent Web 与 macOS 桌面端（Reason Machines / Ara Software, Inc.）：Web 入口 `reasonmachines.com/agents`，官方博客版本 **1.1**。GitHub 仓为文档/基准，不开源收录。
- Viktor Web（Zeta AI, Inc.）：官方 Web 应用 `app.viktor.com`。Slack / Teams 为 IM 渠道，不单列。

Logo：PilotDeck / Craft Agents / Talorys / Reason 使用官方原始 SVG。其余缺失项保持空 `icon`。

未收录：Junie Local（Junie 的 `/local` 模式，不是新形态）、Scout（npm 库而非最终用户应用）、Gemini agent（官方页未给出可核验的访问入口）、Agibot（等待名单，厂商主体未写明）、千问 Go（千问应用内功能，不是独立形态）。

仅核验公开官方资料，未做安装、运行或区域可用性测试。

## v0.26 日更候选（2026-10-20）

新增 7 条应用、5 个产品，目录共 443 条应用、289 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.25 / `main` @ `fef2b4a`。

- Octop Web / CLI / 桌面端（腾讯云 Tencent Cloud）：MIT 自托管多用户多 Agent 助手。GitHub Releases **v1.0.2**。Web 为本机控制台（默认 `127.0.0.1:8088`）。桌面端为官方 macOS / Windows / Linux 安装包。IM 与 ACP 不单列。不是已有明略科技 Octo。
- LobsterAI 桌面端（网易有道 / 有道龙虾）：MIT。GitHub Releases **2026.10.16**，macOS（arm64/x64）与 Windows。IM 远程触发不单列。
- Starkomand 桌面端（Developer Timeline）：闭源 macOS ADE（仅 Apple silicon）。官方首页 **v1.0.7**。
- Fade CLI（Muzaffer Mahi Can）：MIT 终端双 Agent 编码工具。npm **@muzaffermahi/fade@0.5.0**；无 GitHub Release。
- readywhen Web（Oliva Health Ltd）：官方 Web 应用 `app.readywhen.ai`。WhatsApp / Slack 为 IM 渠道，不单列。未找到产品版本号。

Logo：Octop / Starkomand / readywhen 使用官方原始 SVG。LobsterAI 官网为 PNG、Fade 为 WebP，保持空 `icon`。

未收录：XXL-AI Desk 桌面 v1.1.1（已有 `xxl-ai-desktop`）、Notion Agent 基础设施更新（已有 Notion AI）、WisdomAI Owls / Binance AI Pro / Calix Subscriber Agent（垂直企业或金融 Agent）、Beam.win、Kai Resolve、walkai-talkai、buddylist、Lancetta、shim-cli（Agent 周边工具）、Claude Managed Agents Dynamic Workflows（平台功能）、Google Harness²、HKUDS CLI-Anything（框架/插件）。Octop 的 IM 渠道、ACP 与 OctopPet 桌宠不单列。Starkomand / readywhen 无产品源码仓，不写入 open-source.json。

仅核验公开官方资料，未做安装、运行或区域可用性测试。

## v0.27 Logo 补齐（2026-10-20）

为缺 logo 的目录条目补官方或认可图标库素材：59 条记录 / 45 个产品。同一产品的多形态共用一份文件。PNG 标注「未收录 SVG」。厂商品牌仅在产品无独立标识时使用，并写入 `svg_status`。

仍缺 26 条 / 20 个产品：官网仅 ico、反爬、GitHub identicon/JPEG 头像、或仅有过于泛化的集团母品牌（Leonardo、ChatGPT Atlas、Muse Code、DeerFlow、Agent TARS 等）。

## v0.28 日更候选（2026-10-21）

新增 8 条应用、5 个产品，目录共 451 条应用、294 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.27 / `main` @ `02063c9`。

- REA CLI（morluto）：MIT 终端/MCP 逆向工程工具。GitHub Releases **rea-agents v6.7.0**，npm `rea-agents@6.7.0`。MCP / skills 与官网案例页不单列。
- OpenFilm CLI / Studio Web / 桌面端（OpenFilm）：MIT 开源 AI 视频 Agent。GitHub Releases **v0.2.4**，npm `openfilm@0.2.4`。Studio 为本机浏览器编辑器（自托管）。桌面端官方资产仅 macOS / Windows。
- Craig CLI（Sam Hall）：MIT 本地优先 TUI，在 worktree 中并行运行编码 Agent。npm **craig-cli@0.17.5**；无 GitHub Release。
- Halis Code CLI / 桌面端（binhdzs1tg）：MIT 编码 Agent。GitHub Releases 与 npm **v1.0.0**。仓库小，但有发布资产、CI 与文档，按已维护产品收录。
- Emdash 桌面端（General Action, Inc.）：Apache-2.0 开源 ADE。GitHub Releases **v1.2.8**，macOS / Windows / Linux。

Logo：REA / OpenFilm / Craig 使用官方原始 SVG。Halis Code / Emdash 仅有官方 PNG，标注「未收录 SVG」。

未收录：REA MCP/skills 与 rea.tools 演示页（不是独立最终用户形态）；OpenFilm Linux 桌面（Release 无 Linux 安装包）；Craig / Halis / Emdash 未提供的 Web 或未核验形态；workspace-server 不是独立产品。

## v0.29 日更候选（2026-10-22）

新增 7 条应用、5 个产品，目录共 458 条应用、299 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.28 / `main` @ `256e0e5`（#18 已合入）。

- Claude Duet Web（Anthropic）：独立主动式 Agent，研究预览，美国 Pro/Max 候补。官方 Web 入口 `claude.ai`，与已有 Claude Web 共享主机、分产品。无公开版本号。iOS/Android 独立应用不收录。
- PandaCode 桌面端（aicodeking）：PandaCode License（MIT 加 fork 署名，记 source-available）。GitHub Releases **v0.3.16**，macOS（Apple silicon）/ Windows / Linux。附带本机网页聊天与即时通讯 bots 不单列。
- Apache Maka 桌面端与 CLI（Apache Software Foundation）：Apache-2.0。官方 Apache 发行 **0.2.0 incubating**（2026-10-08）为签名源码包。Desktop Nightly 与 `maka-agent@nightly` 为 **0.2.2-dev.92.20261019** 便利/开发快照。TUI 与非交互 CLI 合并为一条 CLI。
- BAND 桌面端（THENVOI AI LTD.）：闭源 BAND for Developers。官方下载页 macOS / Windows / Linux。未找到可引用版本号。附带 CLI / Claude Code 插件不单列。
- Aulos CLI 与桌面端（steve-pixel-cpu）：MIT。GitHub Releases **v5.5.0**。仓库自述为学习项目且 star 很少，但有三平台安装包。本机桌面壳不是托管 Web。

Logo：Claude Duet 沿用已核验 Lobe Icons Claude 厂商品牌。PandaCode / BAND 使用官方原始 SVG。Aulos 使用官方 PNG。Maka 主题 PNG 不是单一品牌 SVG，保持空 `icon`。

未收录：Claude Duet 移动端；PandaCode / BAND / Aulos 的非独立形态；Maka Eval 与托管 Web；getband.app 的另一款仅 macOS Band；Scout（仍为 `@outcrawl/scout` npm 库与 API 基础设施，不是最终用户 CLI/Web/桌面/IDE 应用）。#18 已合入的 REA / OpenFilm / Craig / Halis Code / Emdash 不重复。PR #17 提供商目录不改。

## v0.30 百智办公 MonkeyAI（2026-10-23）

新增 2 条应用、1 个产品，目录共 460 条应用、300 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.29 / `main` @ `24d959a`（#18 / #19 已合入）。

官方资料**不支持**把已有 MonkeyCode 整产品更名为百智办公。`monkeycode-web` / `monkeycode-work-desktop` 名称与 ID 保持不变；证据补充 2026-10-22 复核：MonkeyCode 仍是独立 AI 开发平台，文档将 MonkeyCode 列为相关产品。

- 百智办公 Web / 桌面端（北京长亭科技有限公司 / Chaitin）：官方中文名百智办公，英文/产品代号 MonkeyAI。源码在 `github.com/chaitin/MonkeyCode` 的 `monkeyai/` 目录，根 LICENSE **AGPL-3.0**。Web 应用主机 `demo.monkeycode-ai.com`；官网 `work.baizhi.cloud`。桌面端官方清单 **26.1021.5**（Windows / macOS / Linux x64）。自托管发布清单 **v26102201**。Logo 为官网 256×256 PNG。

未收录：CLI、IDE 插件（未见已发布形态）；浏览器扩展（仅桌面客户端旁路加载，无商店 ID）；Android / iOS / Linux ARM / 鸿蒙桌面（官网「敬请期待」，且目录不含移动端）。不把 MonkeyCode / MonkeyWork 并入本产品。#18 / #19 已合入条目不重复。

## v0.31 日更候选（2026-10-23）

新增 9 条应用、8 个产品，目录共 469 条应用、308 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.30 / `main` @ `a62cbdd`（#18 / #19 / #20 已合入）。

- fx CLI（Vercel Labs）：Apache-2.0，Zig 原生编码 Agent。GitHub Releases **v0.0.14**（2026-10-16），仅 macOS / Linux。libfx、ACP 与 fx.sh/try 不单列。
- Bits Web（harsh071）：本地优先个人 Agent，本机 `pnpm dev` 提供 Web（self-hosted）。README 写 MIT，但仓库无 LICENSE 文件，不写入 open-source.json。无桌面安装包，不单列 GUI。
- CutBay Web（PearlMountain Limited）：对话式 AI 视频 Agent。已核验 `app.cutbay.ai`。无公开版本号。无可靠 SVG。
- Heal Web（MYIA SAS）：运行时 QA / 漏洞猎取 Agent。已核验 `app.heal.dev`。无公开版本号。
- Offrun 桌面端（Founderly, Inc.）：免费 macOS 工作区，并行运行已有编码 CLI。官方下载 **6.5.1**（2026-10-14）。
- 百度搭子 Web / 桌面端（百度 Baidu）：办公智能体。Web 应用主机 `dumate.baidu.com`；桌面端官方 macOS / Windows。企业版为同产品组织层，租户域名为 `{前缀}.dumate.cn`。下载页未打印当前安装包版本。
- Whiteboard 桌面端（dev.fast）：MIT 开源画布，审阅编码 Agent 工作。GitHub Releases **v0.3.4**（2026-10-20），macOS / Windows / Linux。Hosted Web 为 Coming soon。
- breken Web：云端重建应用并做合成用户 / 故障注入。已核验登录在 `breken.ai`。无公开版本号。

Logo：fx / Bits / Heal / Offrun / Whiteboard 使用官方原始 SVG。百度搭子 / breken 使用官方 PNG。CutBay 仅 ico，保持空 `icon`。

未收录：Scout（仍为 `@outcrawl/scout` npm 库与 API，不是最终用户 CLI/Web/GUI）；Agibot（候补名单，未公开可取得）；Bits / fx / Whiteboard / Heal 的未独立发行形态；Claude Duet、BAND、PandaCode、Apache Maka、Aulos、百智办公 MonkeyAI 等已在 main 的条目；以及 SuperCMO Skills、Agent Pets、Needle、Fastlane/Senna、UseIt Studio、DeepCell、Vortex Code、Google Agent Compute Engine 等明确跳过项。PR #17 提供商目录不改。

## v0.32 日更候选（2026-10-26）

新增 5 条应用、4 个产品，目录共 474 条应用、312 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.31 / `main` @ `19b42b6`（#21 已合入）。本分支已 rebase 到最新 main，保留 #21 的 9 条应用。

- ThinkRail CLI 与桌面端（JetBrains）：Apache-2.0。独立于 Junie / Air / pi-cli。官方两种附加形态；CLI 在浏览器打开同一应用，不单列本地 Web。GitHub Releases **v0.3.0-nightly.6**（2026-10-25，prerelease）。桌面端无 Intel Mac 构建。
- Cindy 桌面端（Cindy / makecindy）：Apache-2.0 通用任务 Agent。GitHub Releases **v0.1.115**（2026-10-23），macOS / Windows / Linux。不收录 iOS / Android。
- Junior 桌面端（usejunior-sh）：macOS 本地初级工程师 Agent。GitHub Releases **v1.0.6**（2026-10-24）。Show HN 2026-10-25。官网声称 MIT，但仓库无 LICENSE 文件，不写入 open-source.json。曾用名 Triage。
- ShogunAI 桌面端：闭源 macOS 个人工作 Agent。Product Hunt **2026-10-23** 上线，无公开 semver，7 日试用。Windows 候补，不收录。

Logo：ThinkRail / Cindy / Junior / ShogunAI 使用官网原始 SVG。

未收录：Ovren（2026-04 已上线，周末报道为 Live Preview 功能而非新产品）；Scout / Agibot（既有积压：库 / 候补）；AgentValley、AgentGrid、Corgi、MOVO、Moli、Llama Windows 及配套/基础设施；Qwen Code / Codex 功能更新；PR #17 提供商目录不改。

## v0.33 日更（2026-10-27）

新增 9 条应用、7 个产品，目录共 483 条应用、319 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.32 / `main` @ `0ab6adb`（#21 / #22 已合入）。本分支已 rebase 到最新 main，保留 #21 与 #22 的全部条目。

- VibeiDE 桌面端（Crowie s.r.o.）：并行排队 Claude Code / Codex / OpenCode。官方 changelog **0.8.21**（2026-10-23）。macOS / Windows；Linux 为 beta。官网 SVG。
- ManyAgents 桌面端（AILOGY LLC）：macOS 14+，编排 Claude Code + 可选 Codex。官网 **1.3.5**。官方 PNG。
- AI Bridge 桌面端（CyberNucleus Pty Ltd）：macOS 14+，编排 Claude Code / Codex / Grok / OpenCode。无公开 semver。官网 SVG。
- Paradev 桌面端与 CLI（Paradev / 原 Superset）：agentic IDE。GitHub **desktop-v2.0.0**（2026-10-26）。macOS + 实验性 Linux；Windows 未提供。源码 **ELv2**（source-available）。无可靠官方产品 SVG。
- tabsh CLI 与本机 Web（Blaise Tiong）：守护进程 + localhost 浏览器 UI。GitHub **v1.5.0**（2026-10-25），**MIT**。macOS / Linux。官网 SVG。
- Hob 桌面端（Frigade）：本机开权通用助手。GitHub **v0.2.1**（2026-10-26），**MIT**。macOS（Apple silicon）/ Windows / Linux。官网 SVG。不是 hob.dev。
- Botnow Web（灵快科技）：企业级智能体工作平台 3.0。已核验 `cowork.botnow.cn` 与 `console.botnow.cn`。无可靠官方 SVG。

未收录：Scout（仍为 `@outcrawl/scout` npm 库）；Paradev iOS/SDK/MCP；VibeiDE / ManyAgents 移动端；Botnow 私有化实例。#21 / #22 已合入产品不重复。PR #17 提供商目录不改。

## v0.34 模型供应商 / 中转站目录（2026-10-27 rebase）

本分支 rebase 到最新 `main`（#21 / #22 / #23 已合入，应用目录保持 v0.33 的 483 条应用、319 个产品）。新增并列数据集 `data/providers.json`（`providers-schema.json`、`provider-evidence.json`），收录正在运营的模型 API 站点与中转站，不改动 `dataset.json` / `schema.json`。网站顶部增加「Agent 应用 | 模型供应商/中转站」切换。共享 `dataVersion` 为 0.34。

- 种子来自 2026-10-20 样本：排除导航站 hvoyai.com；神马中转（whatai）标为 closed；不可达主机标为 dead。
- 只记录服务站点 / API 地址。one-api / new-api 等开源项目不是条目，仅作为 `backend` 探测属性。
- 探测范围：HTTPS 首页、`GET /api/status` 指纹、`GET /v1/models` 只看状态码。不注册、不付费、不用 API key。
- **收录不等于背书。** 详见 `website/README.md`。

## v0.35 日更（2026-10-28）

新增 4 条应用、3 个产品，目录共 487 条应用、322 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.34 / `main` @ `25ce0f3`（#17 / #21 / #22 / #23 已合入）。

- OpenDuet Web（CopilotKit）：开源自托管主动式个人/工作 Agent，基于 OpenBot。官方博客 **2026-10-27**。**MIT**。无 GitHub Release；不把仓库 `0.1.0` 当作已发布产品版本。需 CopilotKit Intelligence 密钥。与 OpenMuse、Claude Duet 分产品。不收录移动端与 Slack/Teams 渠道。
- Muse Web 与 macOS 桌面端（Meta）：个人 AI Agent。已核验应用主机 `muse.ai`；官方下载页提供 Mac 应用。无公开 semver。与 Muse Code / OpenMuse 分产品。不收录 iOS / Android。
- Strawberry 桌面端（Dendrite Systems, Inc.）：macOS + Windows agentic 浏览器。官方更新 **1.0**（2026-10-26）。欧盟设立地 Strawberry Browser AB（斯德哥尔摩）。不单列 Web。

Logo：OpenDuet 使用 Lobe Icons CopilotKit 厂商品牌。Muse 使用 Lobe Icons Muse 彩色 SVG。Strawberry 使用官网 `favicon.svg`。

未收录：Scout（仍为 `@outcrawl/scout` npm SDK / Outcrawl 托管 API，不是最终用户 CLI/Web/GUI）；OpenBot（官方 README 写明 “A template, not a product”，OpenDuet 已覆盖该自托管栈的最终用户形态）；PulseDev、Spacesheep、Agent Quest、Overmind、Akamai Agent Sandbox、Sprinklr Marketing Agents、Entire、Pomerado、灵光 2.0、Genie Master、Claude Duet（已在 main）、Agibot（候补）。PR #17 提供商目录不改。

## v0.36 日更（2026-10-29）

新增 6 条应用、4 个产品，目录共 493 条应用、326 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.35 / `main` @ `c519ac8`（#24 已合入）。本分支已 rebase 到最新 main，保留 #24 的全部条目。

- OpenBot 桌面端（Nightly Labs）：本机优先 AI 队友工作区。GitHub **v0.53.2**（2026-10-28）。源码 **PolyForm Noncommercial 1.0.0**（source-available）。不是 CopilotKit/openbot 模板，也不是 #24 的 OpenDuet。不收录仅连接桌面主机的 iOS / Android。
- T3 Code 桌面端与 Web（T3 Tools Inc. / pingdotgg）：开源编码 Agent 控制面，**MIT**。与已有 T3 Chat 分产品。最新非 prerelease **v0.1.3**；最新 nightly **v0.1.4-nightly.20261028.3841**。已核验 `app.t3.codes`。不单列 `t3` 启动器 CLI 与移动端。
- Cusp 桌面端与 CLI（Wex Labs Limited）：按模型适配工具的编码 Agent。官方 **v0.1.0 / 0.1 preview**（2026-10-21）。无公开 GitHub 仓库。Web Coming soon，不收录。
- Switch 桌面端（SandboxAQ）：Switch Console。GitHub **switch-console-v0.40.1**（2026-10-21）。源码 **Apache-2.0 + Commons Clause**（source-available）。IM 渠道不单列。

Logo：OpenBot 使用官方仓库 `build/icon.svg`。Cusp 使用官网 `icon.svg`。T3 Code / Switch 无可靠官方产品 SVG，保持空 `icon`。

未收录：CopilotKit OpenBot 模板（#24 已说明并跳过）；Capri（仓库近空）；Octopus-SI-OS（研究预览框架）；OpenShell、design-agent、Magpie、Copilot Fusion / Agent Skills、Cake Agents、Instinct、Moonfold/Croo、Scout（SDK）、Agibot（候补）；#24 已合入产品（OpenDuet / Muse / Strawberry）不重复。PR #17 提供商目录不改。

## v0.37 日更（2026-10-30）

新增 10 条应用、9 个产品，目录共 503 条应用、335 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.36 / `main` @ `fff1917`（#25 已合入）。

- Herdr 桌面端（herdrdev / herdr-app）：原生编码 Agent 工作区，Agent 运行在 herdr-core 中、关窗不停；界面文件可由 Agent 改写。官方发布清单 **0.1.9**（GitHub 标签 v0.1.9）。源码 **Apache-2.0**。macOS Apple silicon / Linux x86_64+arm64 / Windows x86_64。官方 FAQ 写明与 Herdr TUI 为独立程序、不共享 Agent，故分 `product_id`。herdr-core 运行时不单列。
- Herdr TUI（herdrdev / herdr）：补录此前从未收录的终端多路复用器 / Agent 运行时（约 46.7k stars）。GitHub **v0.9.5**（2026-10-14）。源码 **Apache-2.0**。
- MAO 桌面端（trymao.dev）：GPUI 画布上的多 Agent 编排，Claude Code / Codex / Gemini / Grok / OpenCode / shell 作为真实终端，含 worktree Layers、Portals、远程工作区。官方 changelog **0.12.1**（2026-10-29）。7 天试用后 $20 买断。无公开源码。应用内 `mao` bridge 不单列。
- Yardlet 桌面端（zzunkie）：开源 Swift 原生 Mac 工作台，并排运行已登录的 Codex / Claude Code 等 CLI。GitHub **v0.11.4**（2026-10-29）。**MIT**。macOS 15+ Apple silicon。
- Mudroom 桌面端与 CLI（Kernel-Hunter）：在 Linux 微虚拟机 + APFS 克隆中运行编码 Agent，PR 式审查应用。GitHub **v0.3.0**（2026-10-20）。**MIT**。应用仅 macOS 26 Apple silicon；CLI 另支持 Linux / Windows（Docker / Podman）。星数少但为已发布真实应用。
- Zest 桌面端（Dashovia）：⌥Space 径向命令轮启动 Claude Code / Codex / Gemini / Ghostty / shell，支持 worktree race。官方 appcast **1.1.0**（2026-10-29）。14 天试用后一次性买断。macOS 26+。无公开源码。
- JIMMY 桌面端（Vedansh Danot）：Windows 本机个人 Agent，经 WhatsApp 自聊下达任务，YES / PIN 审批。官方 changelog **0.3.1**（2026-10-25）。订阅或终身买断；安装包需登录获取。WhatsApp 为渠道、浏览器扩展商店 ID 未核验，均不单列。
- Empacer Web（Empacer Ltd.，塞浦路斯）：语音优先中小企业 AI 助手。已核验 `app.empacer.com`。付费订阅。Android 不收录。
- Intrascope Web（Intrascope AI LLC）：团队多模型 AI 工作区，**Intrascope 2.0** 加入 Agentic chat 与 1,650+ 连接器。已核验 `platform.intrascope.app`。Starter $59/月起，7 天试用。

Logo：Herdr 桌面端使用官方仓库 `assets/icons/herdr-ui-icon-clean.svg`，Herdr TUI 使用官方仓库 `assets/logo.svg`，MAO 使用官网 `favicon.svg`，Yardlet 使用官网 `assets/favicon.svg`，Empacer 使用官网 `icon.svg`，Intrascope 使用官网 `favicon.svg`。Mudroom / Zest / JIMMY 仅 icns / ico / png，保持空 `icon`。

未收录：Scout（仍为 `@outcrawl/scout` npm SDK；Outcrawl 为 API 基础设施，`outcrawl` CLI 不是最终用户 Agent）；herdr-core（后台运行时）；MAO `mao` bridge、JIMMY 浏览器扩展（商店 ID 未核验）、Empacer Android、Yardlet / OpenBot 式手机远程端；Intrascope 管理后台与成员应用同一 Web 产品不拆分。Product Hunt 页面本次返回 403，版本与形态均以官网 / GitHub 为准。PR #17 提供商目录不改。

## v0.38 日更（2026-11-02）

新增 16 条应用、11 个产品，目录共 519 条应用、346 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.37 / `main` @ `95170bc`（#26 已合入）。#26 已列产品不重复。

- Mo 桌面端（Apps by Mo）：macOS 15+ 屏幕助手。官网 **1.0.2**（2026-11-01）。无 GitHub。
- Pluto Door 桌面端：macOS SSH 客户端，内建 Ori Agent。不单列 Ori。站点无当前 semver。
- ClawsGO Science Web 与桌面端（BitMiracle Technology Limited）：科研 Agent。Web 主机 `clawsgo.ai`；桌面 **v1.1.4**。
- Fluent 桌面端（Epic Bits）：macOS 14.2+ 通用助手。changelog **2.3.3**。未核验扩展商店 ID，不单列插件。
- agentmash Web 与 CLI：团队编码 Agent 协调。CLI 仓库 **MIT**；npm **0.13.5**。已核验 `agentmash.dev`。
- Termy 桌面端（Yasarcan Kasal）：官网 **apptermy.com**（不是 termyapp.com）。制作者说明 **1.4.5**。
- Aura Autopilot 编辑器插件（Ramen）：Unreal/Unity/Godot。GitHub **v1.0.0-848084e**。**Apache-2.0**。不单列 Aura 桌面。
- Craft Anything 桌面 / CLI / 自托管 Web（ArtCraft）：GitHub **v0.2.0**。双许可记 **Apache-2.0**。不是已有 Craft Agents / Craft RPGs。
- fastbrowse CLI 与托管 Web（Agent Labs）：GitHub **v0.9.1**。CLI **MIT**；已核验 `console.fastbrowse.ai`。
- Vaani Web：语音 Agent 平台。已核验 `platform.vaani.dev`、`app.vaanivoice.ai`。
- Embage Web：无代码客服 Agent。已核验 `app.embage.com`。官方 `favicon.svg`。

Logo：仅 Embage 使用官网纯矢量 SVG。其余未找到可核验纯矢量产品图标（含 PNG-in-SVG、横向字标），保持空 `icon`。

未收录：DeepSeek Super-agent prototype（已有 Harness 的研究包）；Vercel agent-desktop / Scout SDK / Factory Droid / Copilot Fusion / Pane；SpeakON Agent（仅移动端+硬件）；候补名单与纯 SDK；#26 已列产品。PR #17 提供商目录不改。

## v0.39 日更（2026-11-03）

新增 5 条应用、5 个产品，目录共 524 条应用、351 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.38 / `main` @ `95cee0c`（#27 已合入）。#26 / #27 已列产品不重复。

- Coincide 桌面端（Apoorv Darshan）：原生 AppKit macOS 编码 Agent 工作区。GitHub **v0.1.0**（2026-11-01）。**MIT**。是 T3 Code 的原生移植，与已有 T3 Code 分产品。不单列安装器 / 本机控制命令，不收录即将推出的其他平台。
- Caprock 桌面端（Cybrix LLC）：本机 ADE，macOS + Windows + Linux。GitHub **v0.170.1**（2026-11-02）。**Apache-2.0**。不单列守护进程 CLI 与手机配对浏览器。
- AI CodeOps Web（TechInnoHub）：浏览器端编码 Agent 平台，带合并门禁。开放 beta。已核验 `console.aicodeops.dev`。无公开产品源码仓。原名 CodeOps Studio（至 2026-10-06）。
- Mercury CLI（Waleed Al Qusous, trading as Mercury CLI）：终端原生编码 Agent。GitHub **v1.0.3**（2026-11-02）。**Apache-2.0**。不单列编辑器桥与 SDK。
- Friday 桌面端（Arun Dass / Friday Work）：本机多 Agent 编码 harness。官网 changelog 与 GitHub **v0.2.8**（2026-11-02）。**MIT**。不单列 npx 启动器与托管 Friday Team。

Logo：Caprock 使用官方仓库 `ui/public/favicon.svg`。AI CodeOps 使用官方新闻资料 `aicodeops-mark.svg`。Mercury CLI 使用官网 `favicon.svg`。Friday 使用官方仓库 `public/favicon.svg`。Coincide 无可靠官方产品 SVG，保持空 `icon`。

未收录：Hera（创意画布营销站，未见可核验独立 Agent 产品入口）；UnleashX（企业 workforce，本轮不收录）；Hyperresearch / Cedric / MultiCC；Scout（仍为 SDK）；#26 / #27 已覆盖条目不重复。PR #17 提供商目录不改。

## v0.40 日更（2026-11-04）

新增 8 条应用、7 个产品，目录共 532 条应用、358 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.39 / `main` @ `d3b8a5f`（#28 已合入）。未改 `schema.json`。#26 / #27 / #28 已列产品不重复。

- Wavefunction 桌面端（Morphologic AI Inc.）：开源 macOS 编码 Agent。GitHub **v0.2.0**（2026-10-29）。**MIT**。Apple silicon macOS 11+。不单列 CLI / Web。
- nana 桌面端（Areshkew）：Windows 原生 Agent 终端复用器。GitHub **v0.1.0-beta.6**（2026-11-02）。闭源（releases-only）。不单列 CLI（nana-server 管理命令）。
- Teamily AI Web 与桌面端（Teamily, Inc.）：人机 Agent 信使。已核验 `teamily.ai` 登录；桌面为 macOS + Windows。无公开 semver。不收录移动端。
- Looper Web（HireLooper）：按业务指标运行的开源 Agent，看板 + 人工批准。已核验 `app.hirelooper.com`。**MIT**。无 GitHub Release，不把 package.json `0.1.0` 当产品版本。
- Prism 桌面端（Navier AI Corp.）：硬件工程 ADE。官方 changelog **v0.6.0**（2026-11-02）；macOS / Windows / Linux 安装包可下载。不单列托管 CFD Web。
- Testifly Web（Testifly Ltd.）：自主 Web QA Agent。已核验 `app.testifly.dev`。与 Heal 分产品。
- Momentic Mo Web（Momentic Inc.）：托管 QA Agent。已核验 `app.momentic.ai`。与 #27 Apps by Mo 分产品。

Logo：仅 Wavefunction 使用官方仓库 `assets/branding/wavefunction-mark.svg`。其余空 `icon`。

未收录：HiRoute（路由基础设施）；SpaceApp（与 #28 Caprock/Friday 同类多 CLI 工作区，且略早于窗口）；Scout / Agibot / 灵光 / Gemini agent 预览；beacon.sh 等周边工具；#26/#27/#28 已列条目。PR #17 提供商目录不改。

## v0.41 供应商三分类与扩库（2026-11-04）

应用目录保持 v0.40：532 条应用 / 358 个产品。主 Schema 与已有应用稳定 ID 不变。供应商目录从四值 `type` 迁到三类：**`model-vendor`（模型厂商）**、**`third-party`（三方供应商）**、**`relay`（中转站）**。新增必填 `trust_level`（high / medium / low），以及可选 `models_dev_id` / `ccswitch_preset_id`。共享 `dataVersion` **0.41**（#26–#29 日更已合入 v0.37–v0.40）。

存量 57 条迁移：

| 旧 type | 条数 | 新 type |
| --- | --- | --- |
| official | 12 | 4 → `model-vendor`（智谱 / DeepSeek / MiniMax / Moonshot）；8 → `third-party`（百炼、SiliconFlow、Groq、Fireworks、DeepInfra、Novita、Together、PPIO） |
| aggregator | 1 | OpenRouter → `third-party` |
| third-party-proxy | 17 | 多数商业站 → `third-party`；CloseAI Asia / AIProxy / OAIPRO / Openai-HK / OpenAI Proxy → `relay` |
| community-relay | 27 | 全部 → `relay` |

扩库后 **170** 条（+113）。种子：models.dev `api.json`（235 providers）与 CC Switch presets。跳过本地-only（Ollama / LM Studio 等）、纯 SDK、one-api/new-api 仓库条目、以及 Clarifai（探测超时未解析）。**收录不等于推荐**；中转站默认 `trust_level=low`。

| 新 type | 迁移后存量 | 新增 | 合计 |
| --- | --- | --- | --- |
| model-vendor | 4 | 25 | 29 |
| third-party | 21 | 64 | 85 |
| relay | 32 | 24 | 56 |

未改 `data/schema.json` / `dataset.json`。供应商 Logo 本轮未收录（空 `icon`）。探测：HTTPS 首页、`GET /api/status`、`GET /v1/models` 只看状态码；不注册、不付费、不用 API key。

## v0.43 日更（2026-11-05）

新增 10 条应用、10 个产品，目录共 545 条应用、370 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.42 / `main` @ `bec7506`（#31 已合入）。未改 `schema.json` 与供应商分类。

| id | 名称 | 厂商 | 形态 | 版本 | 开源 | Logo |
| --- | --- | --- | --- | --- | --- | --- |
| `autocua-desktop` | AutoCua | Ashish Yadav | GUI | PyPI 0.1.9 | MIT | 无纯矢量 SVG |
| `one-code-cli` | One Code | Isuru Wijesiri | CLI | v0.7.0 | MIT | 无纯矢量 SVG |
| `soiawork-web` | 树芽工作 | 浙江实在智能 | Web | 无公开 semver | 闭源 | 官网 SVG |
| `wanaka-studio-web` | Wanaka Studio | Wanaka Studio Limited | Web | 无公开 semver | 闭源 | 无纯矢量 SVG |
| `cxagent-cli` | CXAgent | Nikolaos Protopapas | CLI | NuGet 0.9.54 | MIT | 文档站 SVG |
| `apus-reflex-desktop` | APUS Reflex | APUS AI | GUI | v0.1.4 | MIT | 无纯矢量 SVG（PNG 内嵌） |
| `cowboy-web` | Cowboy | Cowboy Labs, Inc. | Web | 无公开 semver | 闭源 | 无纯矢量 SVG（PNG 内嵌） |
| `kino-desktop` | Kino | Kino AI, Inc. | GUI | 1.5.95 | 闭源 | 无纯矢量 SVG |
| `cinnamon-web` | Cinnamon | Cobbles Tech LLC | Web | 无公开 semver | 闭源 | 官网 SVG |
| `dessn-web` | Dessn | Dessn | Web | 无公开 semver | 闭源 | 官网 SVG |

未收录：AutoCua / Cowboy 无独立第一形态 CLI；Scout（`@outcrawl/scout` 仍为 SDK）；Agibot（候补名单）；openJiuwen Hyper-Agent / WorkSwarm（已有 `jiuwen-agentos-web`，此次为既有产品架构升级）；帝王蟹 Agent Team（网易平台功能升级，目录无过期独立条目）；Umbra / 灵光 2.0（仅移动端）；OpenMail、Orphex MCP、Render Sandboxes、BrowserForge、AgentKit（基础设施）；Muse4AI、Cinecode（过薄）；Teamily / Testifly / Momentic（#29 已在 main）；beacon.sh（窗口外）；Prelulu / Floot Payments / OpusClip / Gemini agent 私有预览。

## v0.42 蛙池AI 与 AiPy Pro（2026-11-04）

新增 3 条应用、2 个产品，目录共 535 条应用、360 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.41 / `main` @ `8c433d0`（#30 已合入）。未改 `schema.json` 与供应商分类。

- 蛙池AI 桌面端（斗象科技 Tophant / 漏洞盒子）：白帽 / AI 安全测试 Agent。官网 macOS 11.0+ 与 Windows 10+。官方版本接口与社区更新日志 **2.3.17**（2026-10-29）。闭源；仅桌面 GUI。
- AiPy Pro 桌面端（北京知道创宇 Knownsec）：办公智能体，Win / Mac / 信创 Linux。官方 `release.json` **2.1.1**（2026-10-22）。商业桌面闭源。
- aipyapp CLI：同产品开源客户端 `pip install aipyapp` / `aipy`。GitHub / PyPI **v0.5.0**。LICENSE 为 GPL 3.0 加 SaaS/商业集成限制，记 **source-available**。不单列仓库内 `aipyw` GUI 脚本。

Logo：蛙池AI 使用官网 PNG（无纯矢量 SVG）。AiPy 仅 WebP/AVIF/ICO 与 README ASCII 字标 SVG，保持空 `icon`。

未收录：娃池（错误名）；AiPy 未独立发行的 OSS GUI；供应商目录不改。

## v0.44 日更（2026-11-06）

新增 8 条应用、7 个产品，目录共 553 条应用、377 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.43 / `main` @ `17e6825`（#32 已合入）。未改 `schema.json` 与供应商分类。

- Rerun Web（rerun-build / Clément Janssens）：AI Coworkers，云端 app.rerun.build + AGPL-3.0 自托管。GitHub **v0.9.0**。不是 rerun-io/rerun。
- Everywhere 桌面（Sylinko Inc.）：屏幕感知桌面助手，Win/macOS。最新稳定 **v0.8.2**，另有 canary。BUSL-1.1 → Apache-2.0，source-available。
- Mooring 桌面（STRATAGEMS）：Claude Code ADE，Apple silicon / macOS 26+。官方 **v1.0.0**。免费闭源。
- Vector 桌面（Andrew Huth / getvector.sh）：编排本机 Claude Code + Codex CLI 的 macOS ADE。Releases **v0.1.11**。不是 vectordev.ai。
- Nico 桌面（SUPERMIND PTE. LIMITED）：Mac 本机前台+Worker 个人智能体。无公开 semver。闭源。
- Zerg Client CLI / 桌面（Zerg AI）：编码 harness。npm / 桌面 **0.11.0-beta.1**。Source-available，无已核验公开应用源码仓。
- Stitch.ai Web：工作区 + Stitchy。应用主机 app.stitch.ai。

Logo：本批均未找到可核验纯矢量 SVG，icon 留空。

未收录：Kimi Hosted Agents（开放平台 Harness-as-a-Service，不是新的用户侧形态）；Perplexity Teammates（既有 perplexity Web 的 Max 档功能）；Okapi / Polylane（可选、偏 GitHub App / 垂直值班，本轮不收）；#32 已列条目。

## v0.45 日更（2026-11-09）

新增 12 条应用、9 个产品，目录共 565 条应用、386 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.44 / `main` @ `ffbd304`（#33 已合入）。未改 `schema.json` 与供应商分类。

- Turnstone 桌面（Crow Inc.）：macOS 个人多 Agent。changelog **0.8.7**。闭源。不收录即将推出的 iPhone / Web。
- Wonder / Wonder Dev View 桌面（Aquila Labs, Inc.）：Mac + Windows 编码 harness。安装包 **0.2.230**。闭源。本轮不单列 Web / Capture 扩展。
- crystl 桌面（Chris Bolton）：macOS Swift 终端 / Agent 管理器。appcast **2.284.0**。闭源。内置 `crystl` helper 不单列 CLI。
- Agent Clan 桌面（Tse Cheng）：Mac Apple Silicon + Windows 手势/语音 UI。**0.1.8**。闭源。
- Letronna 桌面 + CLI（Gadlus LLC）：MIT。**v0.1.0-alpha.5**。仓库/README 含 crypto wallet 与 CA 地址，仍作为最终用户 Agent 收录并写明。
- Alysis Code 桌面 + CLI（ALYSIS AI P.C.）：桌面 **v0.1.58**，CLI/引擎 **v0.16.2** Apache-2.0。桌面包不写入 open-source.json。
- Termexo 桌面（gemron）：MIT 本机工作台。**v0.12.1**。npm 启动的是桌面应用，不单列 CLI。
- Cobalt Web + Desktop（Cobalt Code Inc.）：云 harness。Web 主机 app.cobaltcode.ai；Desktop 博文 2026-11-05，公开页仅证实 macOS。控制面 CLI 不单列。
- Relay 桌面（relaycodehq）：MIT 编码 Agent 工作区。**v0.28.4**。star 少但有可下载安装包。

跳过：Agent Manager tmux TUI（与 crystl/herdr 同类复用器，discovery 降权）；Scout / Agibot / 灵光 2.0 / Gemini 私有预览 / Tobira / LiveReview / NoMac 等；#32 / #33 已列条目。

Logo：Wonder / crystl / Cobalt 使用官网 SVG；其余缺失纯矢量，空 `icon`。

## v0.46 日更（2026-11-10）

新增 6 条应用、6 个产品，目录共 571 条应用、392 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.45 / `main` @ `e89653e`（#34 已合入）。未改 `schema.json` 与供应商分类。

- Desk 桌面端（Nishchal Singi / s-nish）：macOS 编码 Agent 工作区。GitHub **v1.0.0**（2026-11-08）。**MIT**。Apple silicon、macOS 12+。
- Voyager 桌面端（Voyager for Momentum Inc.）：macOS 智能体文件浏览器，连接 Claude Code / Codex / Hermes（ACP）。官方 changelog **v0.11.4**。闭源；macOS 13+。
- ByteAsk CLI（ByteAsk）：C/C++ 编码 Agent。GitHub / PyPI **v0.2.3**。专有发行仓，不写入 open-source.json。不单列编辑器连接器。
- wdx CLI（Srajan Pathak）：本机 daemon + CLI + TIDE 终端 IDE。GitHub **v0.4.0**。**Apache-2.0**。macOS / Linux。TIDE 不单列 GUI。
- NekoTrail 桌面端（Harshil Jani）：并行 git worktree 编码 Agent GUI。GitHub **v0.26.1**。**MIT**。macOS 13+。Linux .deb 实验性，不写入 platforms。
- Orkas 桌面端（Orkas AI）：本地优先多 Agent 桌面。GitHub **v2026.11.4**（安装包 2.0.0）。**MIT**。macOS 12+ / Windows 10+。Linux 仅源码构建，不写入 platforms。

Logo：Desk / ByteAsk / wdx / NekoTrail 使用官方纯矢量 SVG。Voyager / Orkas 空 `icon`。

未收录：Tributary（DEV 文无官方源码/下载链接）；智合AI Agent 3.5 本地端（法律垂直桌面，目录无同类垂直桌面口径）；Scout / Agibot / 灵光 2.0 / Gemini agent 预览；#32/#33/#34 已列条目。

## v0.47 Nod、Linger、Mimzie 与 Ducter（2026-11-11）

新增 5 条应用、4 个产品，目录共 576 条应用、396 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.46 / `main` @ `4ddfc04`（#35 已合入）。未改 `schema.json` 与供应商分类。

- Nod 桌面端（n8n GmbH / n8n Labs）：本机个人 Agent，独立于已收录的 n8n 工作流。GitHub **nod-v0.6.1**。Apache-2.0。仅 GUI；不单列 Telegram/WhatsApp 或自托管。
- Linger 桌面端（SIMPLEX AI TECHNOLOGIES PTE. LTD.）：本机个人 Agent 工作区。GitHub **desktop-v0.1.0**。修改版 Apache-2.0，记 **source-available**。
- Mimzie 桌面端（Mimzie, Inc.）：知识工作桌面 Agent。稳定下载 **0.1.5**。专有；应用本身免费，可选 Mimzie agent 付费档。
- Ducter 桌面端与 CLI（Wey Gu）：协调 Claude Code / Codex / pi / DeepSeek Harness。GitHub **v0.0.15**。Apache-2.0。不收录 iOS/Android。

Logo：Nod / Linger 使用官方仓库 SVG；Ducter 使用官方 PNG；Mimzie 无纯矢量 SVG，空 `icon`。

## v0.48 Buzz 与 kwant（2026-11-12）

新增 3 条应用、2 个产品，目录共 579 条应用、398 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.47 / `main` @ `a5d1ca2`（#36 已合入）。未改 `schema.json` 与供应商分类。

- Buzz 桌面端（Block, Inc.）：人与本机 Claude / Codex / Goose / Pi Agent 共用频道的桌面工作区。GitHub 非预发布 **v1.0.0**（2026-11-10）。Apache-2.0。仅 GUI；不单列营销站、bundled `buzz` CLI 或旧线 block/buzz。
- kwant 桌面端与自托管 Web（Oleksandr Ivanchenko / alexsergivan）：自托管 AI 机器人团队。GitHub **mac-v0.9.0** / **0.9.0**（2026-11-11）。AGPL-3.0。不单列 `kwnt` 服务命令或手机访问。

Logo：Buzz / kwant 使用官方仓库纯矢量 SVG。

## v0.49 Grok Bot 与 YouArt Desktop（2026-11-13）

新增 2 条应用、2 个产品，目录共 581 条应用、400 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.48 / `main` @ `3976b69`（#37 已合入）。未改 `schema.json` 与供应商分类。

- Grok Bot 桌面端（SpaceXSI / vendor_id `xai`）：团队 AI 队友，与已收录 grok.com 聊天助手 `grok` 分产品。官方下载稳定构建 **1.0.3**（macOS / Windows / Linux）。专有。仅 GUI；不单列 Slack/Teams/会议渠道或手机端。
- YouArt 桌面端（Formative Intelligence Inc.）：创意桌面 Agent，官方下载 **v0.3.20**（macOS / Windows）。专有。仅 GUI；未核验独立 Web 应用形态。

Logo：Grok Bot 使用 Lobe Icons `grokbot.svg`；YouArt 官方 SVG 使用条款限制再分发，空 `icon`。

## v0.50 Rakazo、Caveman Code 与 Timon（2026-11-16）

新增 6 条应用、3 个产品，目录共 587 条应用、403 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.49 / `main` @ `ec92302`（#38 已合入）。未改 `schema.json` 与供应商分类。

- Rakazo 桌面端与托管 Web（Inbox Zero Inc.）：开源 Grok Bot 替代品。GitHub 非预发布 **v0.11.0**（2026-11-12）。Apache-2.0。不单列 IM 渠道或 iOS/Android。
- Caveman Code 桌面端与托管 Web（Caveman Labs, Inc.）：编程 Agent 应用。官方 latest-mac.yml **0.1.5**。专有；不把旧开源 Caveman CLI 当作本产品。仅 macOS 桌面；Windows / 终端应用未发布。
- Timon 桌面端与自托管 Web（PUBLIKO, SASU）：本机编程 Agent 工作站。GitHub 非预发布 **v0.1.8**（2026-11-15）。AGPL-3.0。不单列第三方 CLI、`timon` 诊断命令或移动 PWA。

Logo：三款均无适合再分发的方形官方 SVG，空 `icon`。

## v0.51 CopilotKit OpenBot（2026-11-17）

新增 1 条应用、1 个产品，目录共 588 条应用、404 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.50 / `main` @ `bc24278`（#39 已合入）。未改 `schema.json` 与供应商分类。

- OpenBot 桌面端（CopilotKit）：自托管通用任务 Agent 工作区。GitHub 非预发布 **v1.0.3**（2026-11-14）。MIT。仅 GUI（macOS / Windows）；不单列 Coming soon 的 Web、early access 的 iOS/Android/Slack/Teams/Business。与 Nightly Labs OpenBot（`openbot-desktop`）及 CopilotKit OpenMuse / OpenDuet 分产品。不把预发布 v1.1.0-rc.1 当作产品版本。

Logo：无 CopilotKit OpenBot 专属可再分发 SVG，空 `icon`。

## v0.52 日更（2026-11-18）

新增 4 条应用、2 个产品，目录共 592 条应用、406 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.51 / `main` @ `5d4abb2`（#40 已合入）。未改 `schema.json` 与供应商分类。

- Kilo Desktop（Kilo Code）：已有产品 `kilo-code` 的新 GUI 形态。官方 2026-11-17 GA。GitHub 非预发布 **v1.0.0**（2026-11-17）。独立仓库 Kilo-Org/kilo-desktop，**OCVSAL-1.0** source-available，不把 kilocode MIT 外推到桌面。macOS（仅 Apple Silicon）/ Windows / Linux。不单列 Cloud / Slack / Mobile / JetBrains。
- Lumo 桌面端与 Web（Proton AG）：隐私优先 AI 助手。桌面 GitHub **0.5.9**（2026-11-17，GPL-3.0-only，目录记 source-available）。Web 主机 lumo.proton.me。不收录 iOS/Android。
- Hako 桌面端（Eugeniu Vozoca）：本机 herdr Agent 控制面，仅 macOS 15+。免费、无需账户。未找到官方公开仓库或可核验版本号。不收录 iOS/iPad/Watch，不把官方「very soon」的 Windows/Linux/Android 写入 platforms。

Logo：Kilo Desktop 复用已有 `kilo-code.svg`；Lumo 使用 Proton WebClients 官方 Lumo favicon.svg；Hako 无纯矢量 SVG，空 `icon`。

## v0.53 dusk bot、Toone 与 S.space（2026-11-19）

新增 4 条应用、3 个产品，目录共 596 条应用、409 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.52 / `main` @ `d4f77c4`（#41 已合入）。未改 `schema.json` 与供应商分类。

- dusk bot 桌面端（dusk bot / GitHub DuskBotAI）：本机多 bot 团队，使用用户已有模型订阅。GitHub 非预发布 **v0.2.21**（2026-11-19）。PolyForm Noncommercial 1.0.0，记 **source-available**（官方 FAQ 明确不是开源）。仅 GUI；不单列 dusk cloud、自托管、`duskbot` 命令或 Android。
- Toone 桌面端（Matheus Paranhos, trading as Toone）：原生 macOS agentic workflow 工作区。官方 changelog **1.0.81**（2026-10-12）。专有；仅 macOS。不单列网站账户/Explore。
- S.space 桌面端与 Web（AG2AI, Inc.）：团队 rooms + Mac 内 Sutando。无公开 semver。Web 主机 **s.space**。不把 sonichi/sutando（MIT agent 仓）记为客户端开源。不单列 Sutando 或 iPhone。

Logo：三条产品均使用官方站点纯矢量 SVG（dusk bot kit.svg / Toone toone-mark.svg / S.space sspace-mark.svg）。

## v0.54 Fieldwork Code、TestSprite、Gemini 桌面、Vibe Desktop 与 Tecla（2026-11-20）

新增 6 条应用、3 个产品，目录共 602 条应用、412 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.53 / `main` @ `2f083e6`（#42 已合入）。未改 `schema.json` 与供应商分类。

- Fieldwork Code 桌面端（Fieldwork AI Inc.）：本机 Mac/Windows 编程 Agent。安装包 `Fieldwork-latest.dmg` / `FieldworkSetup-latest.exe`，官网未公布 semver。不把 runner 仓记为桌面开源；不单列 CLI、通用 menu bar worker、移动端或 `app.fieldwork.ai`。
- TestSprite Web 与 CLI（TestSprite, Inc.）：Web Portal 产品营销版本 **4.0**；开源 CLI GitHub **v0.17.0**（Apache-2.0，2026-11-19）。不把 MCP / GitHub Actions 写成 IDE 插件。
- Gemini 桌面端（Google）：在已有 `gemini` Web 产品上新增 GUI。官方 macOS（Apple Silicon，Sequoia 15.0+）与 Windows 10+。Computer use 是 Mac 应用功能，不单列。未公布桌面 semver。不改 `gemini-cli` / `gemini-code-assist` / `gemini-notebook`。
- Mistral Vibe Desktop（Mistral AI）：在已有 `mistral-vibe` 上新增 GUI。官方 2026-11-17 macOS/Windows；不嵌入 CLI。未公布桌面 semver。不改 Web / CLI / IDE 插件记录。
- Tecla 桌面端（Pipeless, Inc）：官方 Mac 安装包 **0.1.5**。无公开 GitHub。无独立 Web 应用主机。

Logo：Fieldwork Code / TestSprite 使用官网纯矢量 SVG；Gemini / Vibe 复用目录已有标；Tecla 无核验 SVG，空 `icon`。

## v0.55 oovi、Omi CLI、OpenVorld 与 Tamekoshi（2026-11-23）

新增 5 条应用、4 个产品，目录共 607 条应用、416 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.54 / `main` @ `615fbf1`（#43 已合入）。未改 `schema.json` 与供应商分类。

- oovi 桌面端（Conuron）：本机通用任务 Agent 团队。官方 changelog / 安装包 **0.15.3**（2026-11-22）。仅已核验 Windows；Mac/Linux 下载核验时 unavailable。专有。
- Omi CLI 与 IDE 插件（SahooTek）：终端编码 Agent。官方 **0.5.0**（2026-11-21）；VSIX `omi-cli-0.4.0.vsix`。macOS/Linux（Windows via WSL 不写入）。专有 All rights reserved。
- OpenVorld 桌面端：local-first Agent harness。GitHub **v0.19.5**（2026-11-20）。MIT。
- Tamekoshi 桌面端（kumanaya）：官方 **0.1.2** beta。Windows 与 Linux；macOS Soon 不写入。尚未开源。

Logo：OpenVorld 使用官方仓库 SVG；Tamekoshi 使用官网 favicon.svg；oovi / Omi CLI 无纯矢量 SVG，空 `icon`。

## v0.56 Chat with Work、Omi Work、MinGent 与 Pi Bot（2026-11-24）

新增 5 条应用、4 个产品，目录共 612 条应用、420 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.55 / `main` @ `c9dd510`（#44 已合入）。未改 `schema.json` 与供应商分类。

- Chat with Work Web 与桌面端（PlentyLabs UG (haftungsbeschränkt) & Co. KG）：欧盟托管工作机器人；桌面 GitHub 非预发布 **v0.20.0**（2026-11-21）。Web 无公布 semver。桌面 GPL-3.0-only，记 source-available。不单列 bundled `cww`、自托管或移动端。
- Omi Work Web（SahooTek / BuildItOmi）：独立于 Omi CLI 的 Web 工作区。无公布 semver。无官方纯矢量 SVG。不单列尚未上架的 Chrome helper，也不复制 #44 的 `omi-cli` / `omi-ide`。
- MinGent 桌面端（无公布法律实体，vendor 用产品名）：Windows 10/11。GitHub **v1.7.0**（2026-11-20）。MIT。
- Pi Bot 桌面端（无公布法律实体，vendor 用产品名）：macOS / Windows / Linux。GitHub **v0.0.3**（2026-11-22）。Apache-2.0。不收录 Android / Runner。

Logo：Chat with Work / MinGent / Pi Bot 使用官方网站纯矢量 SVG；Omi Work 未找到可核验 SVG。

## v0.57 日更（2026-11-25）

新增 2 条应用、2 个产品，目录共 614 条应用、422 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.56 / `main` @ `4b5faad`（#45 已合入）。未改 `schema.json` 与供应商分类。

- Granular 桌面端（Granular）：本机优先 AI 工作区，并行运行 Claude Code / Codex / Gemini 等。官方 changelog **v0.7.4**（2026-11-20）。专有；免费下载，另有付费 Pro / AI Add-on。macOS 正式、Windows 官方 beta。不收录 Linux（planned）、Telegram 电话桥或账户/发布链接 Web。
- Fleetify 桌面端（Fleetify）：开源编码 Agent 命令中心。GitHub 非预发布 **v0.3.2**（2026-11-24）。Apache-2.0。macOS 11+ / Windows 10–11 / Linux x86_64。app.fleetify.dev 为账户/同步仪表盘，不单列 Web。服务目前免费。

Logo：Fleetify 使用官方仓库 `public/logo-mark-dark.svg`；Granular 无纯矢量 SVG，空 `icon`。

## v0.58 周更（2026-11-30）

新增 7 条应用、6 个产品，目录共 621 条应用、428 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.57 / `main` @ `3a5c087`。未改 `schema.json` 与供应商分类。未吸收其他未合入 PR 分支。

- Pax CLI（Pydantic Services Inc.）：官方终端编码 Agent（TUI）。PyPI pydantic-ai-pax **0.77.0**（2026-11-28）。MIT。`pax --web` 为 alpha 实验，不单列 Web。
- Hub Web（Icons8 LLC）：自托管 Agent 会话调度。GitHub 非预发布 **v1.11.0**（2026-11-29）。Apache-2.0。Mac / iPhone 应用尚未发布，不单列。
- MyClaw Web（MyClaw）：托管云端 AI 队友，与已收录 OpenClaw 不是同一产品。官网未发布独立版本号（Product Hunt 称 3.0，不采用）。条款/关于页未确认 Cubo World Inc.。付费 Pro / Max / ULTRA。无公开应用仓。
- 星尘 Agent 桌面端（开源小新）：中文编码 Agent 工作台。GitHub 非预发布 **v1.2.9**（2026-11-28）。MIT。macOS 与 Windows（按已发布安装包；首页仍有仅 Apple Silicon 遗留文案）。与 t3-code-desktop 不是同一产品。
- DeskFleet 桌面端与 Web（Yet Another AI Ltd.）：团队编码 Agent。GitHub 非预发布 **v0.25.0**（2026-11-29；不仅 v0.24.0）。Apache-2.0。桌面 macOS / Windows / Linux；Web 已核验 deskfleet.yetanother.ai。不收录 Android APK / iOS。官网定价页 404，未写入 commercial.json。
- Doodle 桌面端（Joshua Barrass）：Windows 11 个人 Agent 预览。官方下载 **v0.0.1-build.25**（线索 build.9 已过时）。付费套餐见官网 #plans。无公开应用仓。不单列 Web。

未收录：Pax Web（alpha）、Hub 桌面/手机（尚未交付）、DeskFleet / Doodle 移动端、线索 DO NOT ADD 列表中的退役或范围外项目。

Logo：Pax 使用 Lobe Icons `pydanticai-color.svg`；Hub 使用官方 `modules/web/favicon.svg`；星尘 Agent 使用官方 `stardust-icon-animated.svg`；Doodle 使用官网 `/icon.svg`。MyClaw / DeskFleet 无纯矢量 SVG，空 `icon`。

## v0.59 增补（2026-12-03）

新增 2 条应用、1 个产品，目录共 623 条应用、429 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.58 / `main` @ `d7412bb`（#47 已合入）。未改 `schema.json` 与供应商分类。

- 豆包工作桌面端与网页版（字节跳动 ByteDance）：官方独立生产力 Agent 产品及品牌，与已收录豆包聊天（product_id=doubao）分开计数。独立桌面客户端 macOS 12+ / Windows 10 1809+。官方更新配置 **macOS 2.39.17**（`DoubaoWork_*_2.39.17.dmg`）、**Windows 在线安装包 2.38.25**（`DoubaoWork_*_online_installer_2.38.25.exe`），不是豆包聊天桌面端 `Doubao_*` 安装包。网页版主机名 `www.doubao.com`（与豆包聊天共用）。官方定价页有团队/企业付费套餐。专有，无公开应用仓。飞书入口、豆包 App/网页内工作标签、豆包 CLI 不单列。

同时从 `doubao-desktop` 别名移除误加的「豆包工作」。

Logo：使用官网 `doubaowork_logo_390.png` 原样 PNG；未找到可核验纯矢量 SVG，不复用豆包聊天 SVG。

## v0.60 周更（2026-12-07）

新增 10 条应用、5 个产品，目录共 633 条应用、434 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.59 / `main` @ `2a117b8`（#47 / #48 已合入）。未改 `schema.json` 与供应商分类。未吸收其他未合入 PR 分支。

- Freehand CLI / 本地 Web / 桌面端（Microsoft）：开源 Agent harness。GitHub 预发布 **v0.1.3**（2026-12-06；PyPI freehand-ai 同步 0.1.3）。MIT。CLI 与 `freehand web` 为官方推荐入口（macOS / Linux；WSL2；原生 Windows 未发布）。桌面端官方列为已发布 beta，但安装包为 **未签名预览**（macOS ad-hoc signed，非公证），仅 macOS / Linux。
- SoduWork 桌面端（MDiRi）：开源自托管团队 Agent 工作台。GitHub latest **v1.13.22**（2026-12-04；该 tag 正文仍写 internal testing only，但 `/releases/latest` 与完整安装包已公开）。MIT。macOS / Windows / Linux。Hub 为客户端连接的服务，不单列 Web。
- Mira 桌面端与 CLI（Mirasim, Inc.）：Agent 工作区。官方 changelog **0.0.875**（2026-12-06）。专有；Free 可用自备密钥，另有付费 Personal Plus / Space Plus / Enterprise。桌面 macOS / Windows / Linux；官方 CLI `mirasim`。不收录移动端；未核验独立用户向 Web 应用，不单列 Web。
- 有道有据网页版与桌面端（网易有道 NetEase Youdao）：研究/证据 Agent，与已收录有道龙虾（lobsterai）分开计数。规范站 **ju.youdao.com**（未采用 scholar.youdao.com）。桌面官方下载 **0.3.23**（macOS / Windows）。网页工作台无独立 semver。专有；官方定价页有会员/积分。
- Obvious 桌面端与 Web（Flatfile, Inc.）：software factory。官方 macOS 桌面（`Obvious-aarch64.dmg`，changelog/文件名无独立 semver）。Web 已核验 **app.obvious.ai**。专有；官方 Standard / Pro / Enterprise。不收录 Windows / Linux 桌面。

未收录：QBot（已有 Qoder 功能）、Kimi Work 拆条、OpenWorker / CubePlex 回溯、Wiro 平台、Cursor 更名为 Grok Build（见变更说明，不改现有 cursor* ID）、Mira / SoduWork 未核验的独立 Web、各产品移动端。

Logo：Freehand 使用官方项目页 `favicon.svg`；Mira 使用官网 `/icon.svg`；有道有据使用官网内联产品 SVG；Obvious 使用官网 `/icon.svg`。SoduWork 使用官网 PNG，未找到可核验纯矢量 SVG。

## v0.61 周更（2026-12-14）

新增 3 条应用、2 个产品，更新 Hermes Agent 证据，并并入已合入 `main` 的 #49（v0.60）。目录共 636 条应用、436 个产品。主 Schema 与已有稳定 ID 不变。相对 v0.60 / `main` @ `2a1342f`（#49 已合入）。未改 `schema.json` 与供应商分类。

- Lumo Code CLI（Proton AG）：已有产品 `lumo` 的新 CLI 形态。官方 2026-12-10 博文。仓库 ProtonLumo/lumo-code，无 GitHub Releases；官方 latest VERSION / Cargo.toml **0.6.7**。GPL-3.0-or-later，记 **open-source**（与桌面 GPL-3.0-only / source-available 不同）。macOS / Windows / Linux 终端。ACP 接入编辑器是同一二进制，不另建 IDE 插件。
- Lumo 桌面工作台（bubugx）：与 Proton Lumo 无关。GitHub 非预发布 **v0.1.68**（2026-12-13）。Apache-2.0。macOS（Apple Silicon / Intel）与 Windows x64。不收录 Android / 移动网页。供应商仅能核实 GitHub 用户 bubugx。
- Phasor 桌面端（emo-xiaoyu）：本地优先多 Agent 编排工作台。GitHub 非预发布 **v0.2.0**（2026-12-14T01:25:10Z）。无 LICENSE，不写入 open-source.json。Windows / macOS / Linux。供应商仅能核实 GitHub 用户 emo-xiaoyu。
- Hermes Agent CLI 与桌面端（Nous Research）：已有记录的大版本刷新。最新非预发布 **v1.0.3**（2026-12-12）；v1.0.0 为 The Olympus Release。官网 301 至 hermesagent.com。不把 canary 当最新稳定版。不补录 Webapp（1.0 前已存在的重新设计，不是本窗口新形态）。稳定 id 不变。

未收录：Bond（官方定位为会自我更新的 AI 待办清单，FAQ 写明 Claude/ChatGPT 做事、Bond 告诉它们做什么，不作为智能体/助手产品）；Hermes Web；既有跳过项 Scout、Agibot、灵光、Gemini Enterprise agent、千问Go、Buffy、Claude Duet、Kilo Desktop。

Logo：Lumo Code 沿用已核验 `lumo.svg`。bubugx Lumo / Phasor 无纯矢量 SVG，空 `icon`。#49 的 Freehand / Mira / 有道有据 / Obvious SVG 与 SoduWork PNG 一并保留。

## v0.62 归组与词表清理（2026-12-14）

无新增应用记录。在 v0.61 / `main` @ `8fe8536` 上整理归组、集合与受控词表，规则写入 [docs/catalog-conventions.md](./docs/catalog-conventions.md)。目录共 **636 条应用、437 个产品**（QoderWake 独立 `product_id` 后产品 +1）。主 Schema 未改。供应商目录仍为 170。

- **Deep Agents**：`deepagents-cli` 展示名改回「Deep Agents CLI」，与 `deep-agents-code-cli`（Deep Agents Code / dcode）区分。证据记载 dcode 由 CLI fork，不是严格同义，故保留两个 `product_id`。
- **QoderWake**：`qoder-wake-cn-cli` / `qoder-wake-cn-web` 改为 `product_id=qoder-wake`。证据写明与 Qoder IDE / QoderWork 功能不同，共享积分不合并。Qoder CN/国际 CLI 仍共用 `qoder`。
- **chinese_agents**：书面口径为中文厂商或中文维护的编程/办公/任务 Agent，不含消费级聊天、AIGC 与消费级搜索。按同产品补齐形态，并补入符合口径但此前漏收的条目（扣子 Web、LingCode Web、CodeGeeX、天工/Skywork、Agent TARS、UI-TARS、DeerFlow、Step Code）。书面例外：豆包/清言只收桌面、不收 Web 聊天。成员 102 → 114。
- **svg_status**：约 37 种写法收到 6 类主干。历史 `available`（58，均有 SVG）标为「已收录 SVG」，**不**升格为已验证官方素材。空 icon 统一以「缺失」开头。
- **type**：仅合并明确同义（AI 智能体 / 通用智能体 / 通用 AI Agent → 通用任务 Agent；AI 写作 → 写作助手；语音音频 → 语音与音频生成；编程与通用 Agent → AI 编程）。51 → 45 类。
- **vendor**：同一 `vendor_id` 统一显示名；Grok Bot 的 `vendor_id` 改为 `spacexsi`（不再与 xAI Grok 共用 `xai`）；纳米 AI 的 `vendor_id` `360` 改为 `qihoo-360`；Craft RPGs 与 Craft (craft.do) 显示名拆开。
- **platforms**：`comate-ide-plugin` 的 `IDE` 清空；空 IDE 插件在证据已写明宿主时填 VS Code / JetBrains。其余空 platforms 与 IDE 插件上的 OS 值保持原样。
- **同名消歧**：Nightly Labs OpenBot 补别名；Proton Lumo 与 bubugx Lumo 官方显示名都是 Lumo，不编造新名。别名去掉仅大小写不同的重复。

`metadata.sourceCommit` 对齐本次所基于的 main `8fe8536`。未刷新未复核记录的 `verified_at`。未改 `schema.json`；词表由校验脚本锁定。

## v0.63 供应商归组与中转站补录（2026-12-14）

应用目录保持 v0.62：636 条应用 / 437 个产品。未改 `schema.json` 与应用词表。供应商目录按「模型厂商/三方供应商按供应商写地址、中转站按域名写」整理，并补录本轮可达的新运营站。共享 `dataVersion` **0.63**，相对 v0.62 / `main` @ `a54361ff`。

供应商 **170 → 221**（模型厂商 29 不变；三方 85 → 89；中转 56 → 103）。

- **exact operator 地址归组（保留记录）**：`website` 是单值，`related_ids` 必须指向仍存在的 id，现有 schema 无法在一条记录上表达多产品主站且不丢历史 id，故 **不合并删除**。8 组把该供应商已有 API 地址写进各条 `api_base_urls`，把其它产品页写入 `related_sites`，并用 `related_ids` 互指：302.AI（`ai302` / `ai302-api` / `ai302-cn`）、阿里云百炼（`dashscope` / `dashscope-intl`）、硅基流动、阶跃星辰、腾讯云混元与 TokenHub、Cloudflare AI Gateway 与 Workers AI、MiniMax、Moonshot AI（`kimi-coding` / `moonshot-global`）。混元/TokenHub、AI Gateway/Workers AI 保留产品名与旧 id。
- **中转站域名**：`yunwu` 的 `api_base_urls` 去掉 `api.wlai.vip`，与 `wlai` 只保留 `related_sites` / `related_ids`。
- **新中转站**：补录 47 个本轮 HTTP 可达、且未与现有条目撞域名的站点（按运营主域建条）。宣传域跳转（`aiwts.com`→`dmapi.ai`，`right.codes`→`rightapi.io`，`jeniya.cn`→`quanzil.com`）以跳转后运营域为键，两边写入 evidence / related_sites。
- **新三方**：核实后收录 RelayAI、QQQRouter、Featherless AI、Avian。
- **不收录**：DNS/请求失败或仅有站名的候选；已有条目的换域嫌疑（Packy `packyapi.com`、RunAPI `runapi.co`、9527code.com、钱多多 `ifopen.ai`）只在 evidence 记 caveat，不重复建条、不把失败域当成同运营。
- **未删除** dead/unstable/closed 存量。歧义组（月之暗面 vs Moonshot AI、智谱 vs Z.AI、阿里云 vs ModelScope、Google vs Google Cloud、火山方舟 vs BytePlus、V-API 的 `v-api` vs `gpt-ge`）不强并。

未编造 Logo、模型列表或价格。探测：HTTPS 首页（及候选公开页给出的同域 API 提示）；不注册、不付费、不用 API key。收录不等于推荐。

## v0.64 供应商视角（2026-12-15）

应用目录保持 v0.62：636 条应用 / 437 个产品。未改 `data/schema.json`。扩展 `providers-schema.json`：每条记录增加必填 `former_ids` 与 `sites[]`。`providers.json` 从「一条记录一个站点」改为供应商视角。共享 `dataVersion` **0.64**，相对 v0.63 / `main` @ `722462dc`。

这是一次有意的供应商目录迁移，不是兼容层：调用方若按站点 id 直接 `find(p => p.id === 'ai302-api')` 会找不到记录，应按 `id` / `former_ids` / `sites[].id` 解析。`provider_count` 现为供应商条数（209），新增 `provider_site_count`（221）表示地址数。

| 口径 | v0.63 | v0.64 |
| --- | ---: | ---: |
| 供应商记录 | 221（按站点） | **209** |
| 站点 / 地址 | 221 | **221** |
| model-vendor | 29 | 24 |
| third-party | 89 | 82 |
| relay | 103 | 103 |

- **已合并**（一家供应商一条记录，历史 id 进 `former_ids`，产品站进 `sites`）：302.AI（`ai302` + `ai302-api` + `ai302-cn`）、阿里云百炼、硅基流动、阶跃星辰、腾讯云（混元 + TokenHub）、Cloudflare（AI Gateway + Workers AI）、MiniMax、月之暗面（`moonshot` + `kimi-coding` + `moonshot-global`）、智谱 AI（`bigmodel` + `zai`）、火山引擎（`volcengine-ark` + `byteplus-ark`）。各站 API 主机恢复为 v0.62 的站点原值，供应商级 `api_base_urls` 为并集。
- **中转站**：仍按运营域名各一条。`yunwu` / `wlai` 不合并。
- **保持分开**：ModelScope（魔搭社区，与百炼不是同一产品）；Google Gemini（model-vendor）与 Google Cloud Vertex AI（third-party 云 MaaS）；V-API `v-api`（third-party）与 `gpt-ge`（relay，按域名）。月之暗面与 Moonshot AI、智谱与 Z.AI、火山方舟与 BytePlus 按公开品牌关系合并。
- **网站**：供应商页一行一家供应商，行内列出全部地址；详情展示 `sites`、`former_ids`、可跳转的 `related_ids`。搜索历史 id（如 `ai302-api`）命中合并后的供应商。

## v0.65 去掉历史 ID（2026-12-15）

应用目录保持 v0.62：636 条应用 / 437 个产品。未改 `data/schema.json`。从供应商目录去掉 v0.64 新增的 `former_ids`：`providers.json` 与 `providers-schema.json` 不再有该字段；网站不再展示「历史 ID」、不再把它写入搜索占位或 CSV。共享 `dataVersion` **0.65**，相对 v0.64 / `main` @ `7a389a9`。

供应商视角不变：一家供应商一条记录，地址仍在 `sites[]`，各站保留自己的 `id`、名称和网站。中转站仍按运营域名各一条。`provider_count` 仍为 209，`provider_site_count` 仍为 221。按站点 id（如 `ai302-api`）查找时匹配 `sites[].id`，不再另设历史 ID 字段。

## v0.66 智增增改为中转站并记录备用节点（2026-12-15）

应用目录保持 v0.62：636 条应用 / 437 个产品。未改 `data/schema.json`。共享 `dataVersion` **0.66**，相对 v0.65 / `main` @ `a954958`。

- **智增增**（`zhizengzeng`）：`third-party` → `relay`，`trust_level` medium → low，风险说明改为中转站口径。`status` 仍为 `unstable`（三节点 GET `/api/status` 仍 502）。
- 主站改为公开站点 `https://zzz-api.top`；控制台 `https://platform.zhizengzeng.com` 写入 `related_sites`。
- API 地址（供应商级与 `sites[].api_base_urls`）记录文档列出的三个节点：`https://api.zhizengzeng.com`、`https://api.smarttrot.com`、`https://api.zzz-api.top`。不为备用节点另建中转站记录。目录中无 `smarttrot` / `zzz-api` 独立条目。
- 网站列表与详情展示全部 API 主机。`api_base_urls` 本就是数组。

| 口径 | v0.65 | v0.66 |
| --- | ---: | ---: |
| 供应商记录 | 209 | 209 |
| 站点 / 地址 | 221 | 221 |
| model-vendor | 24 | 24 |
| third-party | 82 | **81** |
| relay | 103 | **104** |

## v0.67 补录文档给出的 API 地址（2026-12-15）

应用目录保持 v0.62：636 条应用 / 437 个产品。未改 `data/schema.json`。共享 `dataVersion` **0.67**，相对 v0.66 / `main` @ `eb34673`。

在既有供应商记录上补录官方文档给出的 API 基址：路径级 endpoint、区域节点与备用节点。不为额外 API 节点另建供应商记录；不写入应用目录。保留既有主机（含 `api.minimaxi.com`）。`providers-schema.json` 将 `api_base_urls` 说明从「仅主机」改为允许路径级 HTTPS 基址。网站列表不再把路径折叠成主机名。

- **智谱 AI**（`bigmodel` / `zai`）：GLM Coding Plan、ZCode 套餐路径与 Anthropic/OpenAI 基址
- **OpenAI**：ChatGPT Codex / FedRAMP `backend-api` 与 `api.openai.com/v1`
- **月之暗面**（`kimi-coding`）：Kimi Code 国内/海外 coding 路径，以及库主点名的 `https://agent-gw.kimi.com/coding/v1`
- **MiniMax**：`api.minimax.cn` Anthropic / OpenAI 基址
- **阿里云百炼**：Coding Plan、Token Plan、香港/美东共享域及其 Anthropic 对应路径；跳过 trial 与 WorkspaceId 专属域
- **小米 MiMo**：Token Plan CN/SGP/AMS `/v1` 与 `/anthropic`，以及按量付费 `/v1`
- **腾讯云 TokenHub**：国际节点、`.cn` 备用域、`/plan/v3` 与 `/plan/anthropic`；国际站文档中的 `tokenhub-intl.tencentcloudmaas.com/plan/v3`
- **硅基流动 / 阶跃星辰 / 火山引擎**：官方 `/v1`、`/step_plan`、`/api/coding` 与 `/api/plan` 路径

未收录：WorkBuddy；`https://cloudcode-pa.googleapis.com`；trial 域；WorkspaceId 占位域；当前公开文档未列出的 `api.lkeap.cloud.tencent.com/plan/v3`。

## v0.68 补录 8 个供应商及中转站 API 地址（2026-12-18）

应用目录保持 v0.62：636 条应用 / 437 个产品。未改 `data/schema.json`。未恢复 `former_ids`。共享 `dataVersion` **0.68**，相对 v0.67 / `main` @ `0a4478f`。

在既有供应商上补录用户点名的 API 基址；新增 5 条中转站（按运营域名各一条）。不为备用节点另建记录。跳过 `https://loomyad.xunfei.cn/api/v1`。

- **兔子API**（`tu-zi`）：广州无前端 `https://api.ourzhishi.top`；深圳无前端 `https://apisz.ourzhishi.top`（主站与两节点 `/api/status` 均自称 system_name=兔子API）
- **讯飞星辰 MaaS**（`xfyun-astron`）：Astron Coding Plan 文档中的 `/v2`、`/anthropic`、`/v1/responses`、Codex `/v1`；保留 `https://maas-api.cn-huabei-1.xf-yun.com`
- **阿里云百炼**（`dashscope`）：`https://portal.qwen.ai/v1`（证书属于阿里巴巴 `qwen.ai`）。免费 OAuth 档 2026-04-15 停用（QwenLM/qwen-code#17505），端点仍对鉴权请求返回 401
- **CCTQ**（`cctq`）：公开商业 New API 中转，`https://www.cctq.ai/v1`，system_name=CCTQ
- **暴喵 API**（`baomiao`）：`https://open-ai.baomiao.cn/v1`，`/v1/models` 返回 `one_api_error`
- **Sub2API**（`this52`）：邀请码实例 `https://sub2api.this52.cn` 及其 public settings 线路 `api-cf` / `api-ppf` / `api-zg`
- **ai.ctm.qzz.io**（`ctm-qzz-io`）：免费 `qzz.io` 子域 Codex Proxy RS，基址保留端口 `https://ai.ctm.qzz.io:58317/v1`
- **newapi.trtyr.top**（`trtyr`）：用户点名记录；2026-12-18 DNS ENOTFOUND / 悬空 CNAME，`status=dead`

| 口径 | v0.67 | v0.68 |
| --- | ---: | ---: |
| 供应商记录 | 209 | **214** |
| 站点 / 地址 | 221 | **226** |
| model-vendor | 24 | 24 |
| third-party | 81 | 81 |
| relay | 104 | **109** |

## v0.69 补齐供应商规范名称与图标（2026-12-18）

应用目录保持 v0.62：636 条应用 / 437 个产品。未改 `data/schema.json`。未恢复 `former_ids`。共享 `dataVersion` **0.69**，相对 v0.68 / `main` @ `585b316`。

为全部 214 条供应商记录补齐规范运营方名称（`operator`）、`svg_status`，并在能干净对应应用目录时填写可选 `vendor_id`。网站列表与详情在有核验 SVG 时渲染 `icon`，缺失时用首字回退；`operator` 与 `name` 不同时并排显示。

- **`operator`**：模型厂商 / 三方供应商写核验过的公司或云品牌（如 Google Gemini → Google，Azure OpenAI → Microsoft，阿里云百炼 → 阿里云，讯飞星辰 MaaS → 科大讯飞，火山方舟记录 → 火山引擎）。中转站有公开品牌则写品牌（兔子API）；匿名或仅有域名则写运营域名（`ai.ctm.qzz.io`、`trtyr.top`），不编造公司名
- **`vendor_id`**：29 条与 `dataset.json` 同一法律主体的供应商可链接（如 `openai`、`zhipu`、`alibaba`、`iflytek`）；其余省略
- **图标**：20 条沿用 `assets/icons/` 已核验同品牌 SVG；55 个新文件来自 Lobe Icons（MIT）或 Simple Icons（CC0）。Writer / AI21 官方或图标库仅有 wordmark，保持空 `icon`
- **校验**：`npm run verify` 检查 provider `icon` 文件存在、`svg_status` 词表与 `operator` 格式

| 口径 | 有 SVG | 总数 |
| --- | ---: | ---: |
| model-vendor | **22** | 24 |
| third-party | **53** | 81 |
| relay | 0 | 109 |

## v0.70 长亭百智云（2026-12-18）

新增 1 条应用、1 个产品，目录共 **637** 条应用、**438** 个产品。未改 `data/schema.json`。未恢复 `former_ids`。共享 `dataVersion` **0.70**，相对 v0.69 / `main` @ `68c97da`。

长亭科技名下百智云、MonkeyCode、百智办公在应用目录统一 `vendor: "长亭科技 Chaitin"`、`vendor_id: "chaitin"`，各自保持独立 `product_id`（`baizhi-cloud` / `monkeycode` / `monkeyai`），不是互相更名。

- **长亭百智云 Web**（`baizhi-cloud-web`）：官网与控制台主机 `baizhi.cloud`。类型 **AI 应用构建**。收录官方页头 PNG，未把 Astro 默认 `/favicon.svg` 当作品牌矢量。
- **百智办公 Web 域名不变**：`monkeyai-web` 的 `website` 仍是 `https://work.baizhi.cloud/`，已核验应用主机仍是 `demo.monkeycode-ai.com`，不把 `baizhi.cloud` 写进该条 `web_domains`。
- **供应商一条记录**：`baizhi-cloud`，`operator: "长亭科技"`，`vendor_id: "chaitin"`。`sites[]` 含百智云平台、模型商店、百智办公产品站。已核验 API 仅为模型商店路径级基址 `https://ai-models.app.baizhi.cloud/api/openai/chat/completions`、`/api/openai/responses`、`/api/anthropic/v1/messages`（无密钥 HTTP 401）。未编造模型 ID，未把主机 `/v1` 记为 API 基址。供应商 `icon` 留空（仅官方 PNG，目录供应商侧要求 SVG）。

未收录：百智云桌面/CLI；智能语音 `asrmodel.app.baizhi.cloud`；把 MonkeyCode / 百智办公拆成第二条供应商。

| 口径 | v0.69 | v0.70 |
| --- | ---: | ---: |
| 应用 / 产品 | 636 / 437 | **637 / 438** |
| 供应商记录 | 214 | **215** |
| 站点 / 地址 | 226 | **229** |
| model-vendor | 24 | 24 |
| third-party | 81 | **82** |
| relay | 109 | 109 |

## v0.71 周更：Sakana Code 与 Perplexity CLI（2026-12-21）

新增 3 条应用、2 个产品，目录共 **640** 条应用、**440** 个产品。未改 `data/schema.json`。未恢复 `former_ids`。供应商目录不变。共享 `dataVersion` **0.71**，相对 v0.70 / `main` @ `fa9b72b`。

- **Sakana Code CLI**（`sakana-code-cli`）与 **Sakana Code desktop**（`sakana-code-desktop`）：共用 `product_id=sakana-code`、`vendor_id=sakana-ai`。官方 2026-12-15 博客与产品页。CLI 为 macOS / Linux；桌面仅 macOS。官方稳定安装脚本与 crates.io 最新非 yank 均为 **0.2.1**；GitHub Releases 无 tag。core 与 CLI Apache-2.0，写入 `open-source.json`；桌面二进制不在公开仓，不写入开源元数据。应用本身免费，不把 Sakana API 按量计费记为本条付费套餐。
- **Perplexity CLI**（`perplexity-cli`）：独立产品，不并入已有 Web 搜索 `perplexity` 或 Comet。macOS / Linux。官方安装脚本核验日构件 **2026.12.19**；文档示例 “Perplexity 2026.12.17” 不当作最新版。文档仓非源码。需要 Pro / Max / Enterprise。Logo 沿用 `icons/perplexity.svg`。
- **未收录**：Hermes Mobile、NAVER Bird（当前 `applicationScope` 排除移动端）；Perplexity Computer / Mac 应用、Hermes Web、OpenAI Skydive、Gemini Agent mode、社区 Skydive 克隆。

| 口径 | v0.70 | v0.71 |
| --- | ---: | ---: |
| 应用 / 产品 | 637 / 438 | **640 / 440** |
| 供应商记录 | 215 | 215 |
| 站点 / 地址 | 229 | 229 |

## v0.72 补充模型服务地址和腾讯云产品站（2026-12-22）

供应商从 215 家增至 **221 家**，站点从 229 个增至 **241 个**。应用目录保持 640 条应用、440 个产品。保留已有供应商 ID、站点 ID、分类和接口地址。

- 新增摩尔线程夸娥云、d.run、ZenMux、Kilo Gateway、Ollama Cloud 和 Clarifai，均归入三方供应商。Ollama Cloud 仅收录官方云端接口。
- 在现有供应商下补充优云智算 Coding Plan、DMXAPI 国内站和 CherryIN 的 OpenAI 兼容地址。
- 腾讯云新增 WorkBuddy 和 CodeBuddy 的国内、国际产品站。搜索产品名可找到腾讯云。四个站点的 `api_base_urls` 均为空，官网和账号入口仅供查找产品。识别自定义模型时请使用实际配置的 API 地址。

本次依据公开文档及官方示例核对地址。核验来源和日期见 [供应商证据](./data/provider-evidence.json)。未使用凭据或调用模型，文档页面的 HTTP 状态仅反映页面访问结果。

## v0.73 补齐长亭百智云供应商 Logo（2026-12-23）

长亭百智云供应商（`baizhi-cloud`）与 Web 应用（`baizhi-cloud-web`）共用 `icons/baizhi-cloud.png`。[控制台官方 PNG](https://baizhi.cloud/console/images/platform-logo.png) 与库内文件逐字节一致。读取供应商图标时可用 `getIconDataUri(provider.icon)` 同时支持 PNG 和 SVG。供应商、站点和 API 地址均未变更。

## v0.74 补录中转站（2026-12-24）

供应商从 221 家增至 **305 家**，站点从 241 个增至 **325 个**。其中中转站 109 → **193**。应用目录保持 640 条应用、440 个产品。未改 `data/schema.json`。未恢复 `former_ids`。未收录 `loomyad.xunfei.cn`。共享 `dataVersion` **0.74**，相对 v0.73 / `main` @ `489f369`。

按「中转站一条运营域名、同一服务的备用节点写入 `api_base_urls`」补录公开可核验的国内 / 社区中转站，并把已有记录上文档给出的备用节点合并进去。无可靠矢量 Logo，新增中转 `icon` 留空。未登录、无 API key、未调用模型。

| 口径 | v0.73 | v0.74 |
| --- | ---: | ---: |
| 应用 / 产品 | 640 / 440 | 640 / 440 |
| 供应商记录 | 221 | **305** |
| 站点 / 地址 | 241 | **325** |
| model-vendor | 24 | 24 |
| third-party | 88 | 88 |
| relay | 109 | **193** |

## v0.75 周更：Pi Roam、Ling-Harness、OpenHack、Vibe-Trading（2026-12-28）

新增 7 条应用、4 个产品，目录共 **647** 条应用、**444** 个产品。未改 `data/schema.json`。未恢复 `former_ids`。供应商目录不变。共享 `dataVersion` **0.75**，相对 v0.74 / `main` @ `932e802`。

- **Pi Roam Web**（`pi-roam-web`）与 **Pi Roam desktop**（`pi-roam-desktop`）：Earendil 于 2026-12-21 公告的自托管 agentic OS / 多智能体工作区。独立 `product_id=pi-roam`，不并入已有 Pi CLI（`product_id=pi`）。Web 为本机 Pi 服务器的浏览器工作区，记 self-hosted；桌面为 `Pi Roam.app`（macOS，Apple silicon）与 Windows 原生应用。`pi-roam` 命令是服务器入口，不单列 CLI。不收录手机端。monorepo **v1.12.0**，MIT。Logo 沿用 `icons/pi.svg`。
- **Ling-Harness CLI**（`ling-harness-cli`）：蚂蚁集团 inclusionAI 开源终端 coding agent（命令 `lingcode`）。与 Aurelian Labs LingCode 不是同一产品。GitHub **v1.0.0**（2026-12-24），macOS / Linux / Windows。MIT。无可靠 SVG/PNG，icon 留空。
- **OpenHack CLI**（`openhack-cli`）与 **OpenHack Web**（`openhack-web`）：OpenHack, Inc. 开源本地 AI 安全扫描器。CLI 为 `openhack scan`；Web 为本机仪表盘 `127.0.0.1:6969`，记 self-hosted。GitHub **v2.1.1**（2026-12-18）。macOS / Linux（原生 Windows 推迟）。AGPL-3.0。Logo 收录官网 `apple-touch-icon.png`。不单列 Slack/Linear；不收录托管平台 / OpenHack Pro。
- **Vibe-Trading CLI**（`vibe-trading-cli`）与 **Vibe-Trading Web**（`vibe-trading-web`）：HKUDS 开源金融研究 Agent。与已收录 nanobot 共用 `vendor_id=hkuds`，显示名沿用 **HKUDS / Xubin Ren**。CLI 为 `vibe-trading`；Web 为 Docker / `vibe-trading serve` 的 localhost:8899，记 self-hosted。GitHub **v0.1.21**。MIT。Logo 收录 wiki `icon.png`。官方 Quick Start 未给出独立桌面安装入口，不单列 GUI。
- **未收录**：Microsoft Research Agensh（论文复现 / Docker 实验 harness，不是终端用户 agent 产品）。

| 口径 | v0.74 | v0.75 |
| --- | ---: | ---: |
| 应用 / 产品 | 640 / 440 | **647 / 444** |
| 供应商记录 | 305 | 305 |
| 站点 / 地址 | 325 | 325 |

## v0.76 应用版本字段（2026-12-28）

Schema v8 为每条应用记录增加必填字符串 `version`：本条形态已核验的产品版本，空字符串表示尚未核验或不适用。不是目录快照 `dataVersion`，也不是供应商目录 `backend.version`。SDK 类型、搜索、CSV/ZIP 与网站详情/字段定义同步导出；空值在详情中显示为「未核验」。

覆盖全部 **647** 条应用记录。能从该条 evidence 或官方 GitHub Releases / npm / VS Marketplace / Chrome Web Store / changelog / VERSION / appcast 明确核验的写入 **237** 条；其余 **410** 条留空。不把同一 `product_id` 下某一形态的版本自动复制到其他形态（例如 OpenCode CLI `v2.6.7` 不套到桌面版；Reasonix CLI `v2.61.0`、Studio `studio-v2.61.0`、1.x 桌面 `desktop-v1.39.11` 分记）。平台拆分标签无法统一时留空（如 OpenClaw 桌面、豆包工作 mac/Windows 发行号不一致、Dia Mac/Windows 版本线不同）。修正误把 Proton Authenticator 发行标签写成 Lumo Web、把 Yardlet CEF 构建输入标签写成产品版本的回填。nana-desktop 的公开最新官方版本为 `v0.1.0-beta.6`，与 ztc-cli 的 beta 口径一致，予以填写。未改供应商目录，未恢复 `former_ids`，未收录 loomyad。未删除已有应用。

| 口径 | v0.75 | v0.76 |
| --- | ---: | ---: |
| 应用 / 产品 | 647 / 444 | 647 / 444 |
| 已填 version | — | **237** |
| 空 version | — | **410** |
| schemaVersion | 7 | **8** |
| 供应商记录 | 305 | 305 |
