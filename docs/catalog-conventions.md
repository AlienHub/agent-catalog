# 目录归组、集合与词表约定

给周更维护用。本文件记录 **v0.62 清理时从现有成员、证据和仓库文档归纳出的规则**，避免词表和归组再次自由膨胀。不要把尚未核验的 Logo、版本、URL 或供应商写进数据。

校验见 `scripts/catalog-vocabularies.mjs` 与 `scripts/validate-data.mjs`。不要为锁词表去改 `data/schema.json`。

## product_id 归组

`product_id` 关联**同一产品**的不同形态或 CN/国际站，不是同一品牌、同一厂商或同一套餐。

- 同一产品的 GUI / CLI / Web / IDE 插件 / 浏览器插件 / 小程序共用一个 `product_id`。
- CN/国际成对（清言/Z.ai、千问/Qwen Chat、天工/Skywork、Trae/WorkBuddy、Qoder CN CLI 与 Qoder CLI 等）在去掉 `edition` 后继续共用 `product_id`。这是既定做法，不要拆开。
- 官方定位为独立产品时另开 `product_id`，即使同厂、同品牌家族或共享登录/积分。已有先例：QwenWork ≠ 千问聊天；豆包工作 ≠ 豆包；QoderWork ≠ Qoder IDE；QoderWake ≠ Qoder。
- 相关但不是同一产品时保留两条记录，用名称、`product_id` 和 evidence 说明关系，不要合并或删除。
- 同一 `product_id` 下允许同形态多条：CN/国际对、或证据写明的并行产品线（Antigravity 2.0 / IDE、Reasonix 1.x / 2.x、LM Studio / Bionic、Glasp 两个商店扩展）。不要为「一形态一条」去拆已经核验的并行线。

## 显示名冲突

官方显示名相同时不要编造新名称。用已有别名、不同 `product_id` / `vendor_id` 和 evidence 消歧：

| 显示名 | 记录 | 处理 |
| --- | --- | --- |
| Deep Agents Code | `deep-agents-code-cli`（dcode） | 现用名。由 deepagents-cli fork，不是 SDK 改名。 |
| Deep Agents CLI | `deepagents-cli` | 历史 CLI；文档已重定向到 Code。保留独立 `product_id`。 |
| Lumo | Proton `lumo-*` 与 bubugx `lumo-workbench-desktop` | 证据写明官方显示名都是 Lumo。bubugx 已有别名「Lumo 工作台」。 |
| Mo | Apps by Mo / Momentic | 已有别名「Apps by Mo」「Momentic Mo」。 |
| OpenBot | Nightly Labs / CopilotKit | CopilotKit 已有别名；Nightly Labs 补「Nightly Labs OpenBot」。 |
| Craft | craft.do Agents / craftrpgs.com | 供应商显示名拆开，`vendor_id` 本来就不同。 |

周更遇到同名时：先搜现有 `name` / alias（大小写不敏感），再决定是新形态还是新产品。

## chinese_agents

仓库此前没有书面口径。现有 102 个成员（v0.61）实际是：

**收录**中国厂商或中文维护的**编程 / 办公 / 通用任务 Agent / 智能体工作流 / 研究或安全 Agent**，含 CN 与国际形态。周更已把海外注册、但按中文项目收录的条目算进来（如 jnMetaCode、Aurelian Labs LingCode、BitMiracle ClawsGO Science、bubugx、emo-xiaoyu、MDiRi）。

**不收录**消费级聊天助手（豆包 Web、千问、Kimi 聊天、清言 Web、星火、元宝、文心等）、AIGC 图像/视频、以及消费级 AI 搜索（纳米、秘塔、直答）。

同产品已有成员时，**补齐该 `product_id` 下其余形态**，除非属于下面的书面例外：

- `qingyan`：只收桌面客户端，不收 Web 聊天（`qingyan`、`zai-chat`）
- `doubao`：只收桌面 Agent，不收 Web 聊天（`doubao`、`dola`）

不要把消费级聊天 Web 整批加进集合来「凑齐中文产品」。

## svg_status

不要把未核验的 Logo 标成已验证。

| 值 | 何时使用 |
| --- | --- |
| `已验证 SVG · 官方素材` | 本轮或历史核验为官方纯矢量 SVG |
| `已验证 SVG · 图标库` | Lobe Icons 等已核验图标库；厂商品牌套用可加括号说明 |
| `沿用已核验官方品牌 SVG` | 复用目录里已核验的同品牌 SVG，不是新素材 |
| `已收录 SVG` | 有 SVG 文件，但来源未在本轮重新分成「官方 / 图标库」（仅用于消化历史 `available`） |
| `未收录 SVG · 已验证 PNG 位图 · …` | PNG；文案必须同时含 `PNG` 与 `未收录 SVG` |
| `缺失：…` | 空 `icon`。通用句：`缺失：未找到并验证可用的纯矢量 SVG`。法律禁止、仅有 wordmark、政策排除等应写明原因 |

禁止再写 `available` / `unavailable`。有 SVG 时不要用「缺失」；空 icon 时不要写「已验证」。

## type

只合并**明确同义**的标签。下面这些保持分开：办公助手 ≠ 办公智能体；AI 搜索 ≠ AI 搜索与研究；图像生成 / 视频生成 / 图像与视频生成。

已合并：

| 旧值 | 新值 |
| --- | --- |
| AI 智能体、通用智能体、通用 AI Agent | 通用任务 Agent |
| AI 写作 | 写作助手 |
| 语音音频 | 语音与音频生成 |
| 编程与通用 Agent | AI 编程 |

新记录必须使用 `scripts/catalog-vocabularies.mjs` 的 `ALLOWED_TYPES`。新类型先改词表和本文，再写入数据。

## vendor / vendor_id

- 同一 `vendor_id` 只用一个 `vendor` 显示名。后续周更跟已有字符串，不要另写法律全称或简称。
- `vendor_id` 与应用 `id` 一样用 `^[a-z][a-z0-9-]*$`。
- 不同法律主体不要共用 `vendor_id`。Grok 聊天是 xAI（`xai`）；Grok Bot 是 SpaceXSI（`spacexsi`）。
- 同名公司用显示名消歧（Craft vs Craft RPGs），不要合并 `vendor_id`。
- 已有 `vendor_id` 默认稳定。只有 ID 碰撞或非法 slug 才改，并在变更说明里写旧值。

## platforms

空数组表示**尚未核验**，不是「没有平台」。证据仍写「尚未充分核实」时不要填。

按形态：

- GUI / CLI：操作系统（`macOS`、`Windows`、`Linux`、`HarmonyOS PC`）
- Web：通常 `Web`；自托管无统一公共主机时仍可以是 `Web`
- IDE 插件：**宿主产品**（`VS Code`、`JetBrains`、`Zed` 等），不要写 `IDE`，也不要把插件名当成 OS
- 浏览器插件：浏览器名（`Chrome`、`Edge`、`Firefox`）或已核验的 `浏览器`

历史上部分 IDE 插件填了 OS 而不是宿主。没有逐条宿主证据时不要批量改写；只修正明确错误（如 `IDE`）和证据已写明宿主的空列表。

## version

`version` 是**本条应用记录、本形态**已核验的产品版本，不是目录快照 `dataVersion`，也不是供应商目录 `backend.version`。

- 能从该条 evidence 或官方来源明确核验时写入；核验不到就留空字符串，不要写 `latest` / `stable` / `unknown`。
- 不要把同一 `product_id` 下某一形态的版本自动复制到其他形态，除非该条证据写明这些形态共用同一版本。
- CLI 发行标签不能直接当作桌面版或 Web 版版本；并行产品线（如 Reasonix 1.x / 2.x）各记各的。
- 空值表示尚未核验或不适用，不是「没有版本」。

## 别名

同一记录内别名大小写不敏感唯一，且不要再收一条只与 `name` 大小写不同的别名。搜索已经不区分大小写。

## 周更检查清单

1. 是否已有同一产品或形态（搜名称、别名、官网主机、`product_id`）
2. 新形态沿用现有 `product_id`；独立产品才新开
3. CN/国际对共用 `product_id`
4. `type`、`svg_status`、`vendor` 显示名用本文词表
5. 命中 chinese_agents 规则时加入**该产品全部形态**（书面例外除外）
6. 空 `platforms` / 空 `icon` / 空 `version` 保持明确；不要刷新未复核记录的 `verified_at`
7. 同步 `metadata.json`、README changelog 与计数
8. 不要为周更去改 `data/schema.json`；`version` 已在 schemaVersion 8 加入，后续只填值

## 模型供应商 / 中转站

与应用目录独立。规则在 `data/providers-schema.json`：

- 模型厂商与三方供应商按**供应商**写：一家供应商一条记录，全部产品站/API 地址放进 `sites`
- 中转站按**运营域名**写：一条记录一个 `sites` 项，不要把多个中转域压进一家。同一服务的备用 API 节点写进该条 `api_base_urls`，不要为备用节点另建记录。`api_base_urls` 可含路径级 endpoint、区域节点与备用节点；不要为同一供应商的额外 API 节点另建记录
- 各站点保留自己的 `id`、名称和网站；`related_ids` 只指向仍独立的规范 id
- 同一公司但明显不是同一产品/角色时保持分开（例如百炼 vs 魔搭，Gemini API vs Vertex AI，三方供应商 vs 中转站）
- `name` 是产品/站点展示名；`operator` 是规范供应商/公司名。二者不同时都保留（如 Google Gemini / Google，阿里云百炼 / 阿里云）。中转站有核验过的公开品牌就写品牌；匿名或仅有域名时写运营域名，不要编造公司名
- 可选 `vendor_id` 仅在能干净对应 `dataset.json` 同一法律主体时填写，取值必须已存在于应用目录。不要为中转站或不在应用目录中的供应商发明 slug
- `icon` / `svg_status` 沿用本文词表。优先复用 `assets/icons/` 里已核验的同品牌 SVG（`沿用已核验官方品牌 SVG`）。无可靠 SVG 时可复用应用目录已核验的同品牌官方 PNG，并沿用其位图状态。新文件必须是纯矢量；wordmark、位图包进 SVG、未核验素材不得标成已验证。空 `icon` 时 `svg_status` 以 `缺失` 开头
