# 第三方素材与权利声明

本仓库含应用元数据、核验记录，以及来自官方站点或注明来源的第三方项目的 SVG 与 PNG 品牌标识。各条记录的具体来源、核验日期与限制说明见 [`data/evidence.json`](./data/evidence.json)；构建后的静态站点使用同内容的 `evidence.json`。

## 本仓库的授权边界

`@alienhub/agent-atlas` 是私有软件包，仓库代码标记为 `UNLICENSED`。此标记不改变第三方材料本身适用的授权条款，也不表示本仓库拥有或向使用者授予第三方商标、品牌、Logo 或其他权利。

Logo、产品名称和商标归各自权利人所有。公开可下载、保存在本仓库或出现在图标库中，均不等于获得品牌使用、背书、再授权或商标许可。使用者应结合具体素材的来源及品牌使用规则评估其用途。记录只用于识别相应产品，不暗示与供应商存在合作或获得其认可。

## 随附原始声明

以下文件保留导入数据集随附的完整许可文本，不以本页的概述替代：

| 来源 | 原始文本 | 随附声明 |
| --- | --- | --- |
| LobeHub Icons | [`licenses/lobehub.txt`](./licenses/lobehub.txt) | MIT License；Copyright (c) 2023 LobeHub |
| LobeHub Icons，中国厂商相关素材批次 | [`licenses/lobehub-china.txt`](./licenses/lobehub-china.txt) | MIT License；Copyright (c) 2023 LobeHub |
| SVGL | [`licenses/svgl.txt`](./licenses/svgl.txt) | MIT License；Copyright (c) 2022 Pablo Hdez |
| Simple Icons | [`licenses/simple-icons.txt`](./licenses/simple-icons.txt) | CC0 1.0 Universal |

`lobehub.txt` 与 `lobehub-china.txt` 来自原始素材的不同收集批次，均予保留。上述授权文本只适用于各自覆盖的材料，不是整个仓库或全部图标的统一许可证。Simple Icons 随附的 CC0 文本也明确不授予商标或专利权。

官方来源的 SVG 仍以其来源与权利人的适用规则为准；不能因为本仓库同时包含 MIT 或 CC0 文本，就将这些条款推定应用于官方素材。

## 数据与核验限制

- 应用 `id` 标识具体条目或版本；`product_id` 用于关联同一产品，`vendor_id` 用于关联供应商
- `evidence.json` 记录官网及来源资料的核对，不代表安装、运行、性能或安全测试
- `verified_at` 是相应记录的资料核对日期，不是未来持续有效或实时状态保证；保留每条记录的 `notes` 与 `sources`
- 未找到可靠 Logo 的条目保留空 `icon`；PNG 标注位图格式及 SVG 缺失状态；界面显示的首字或自定义占位元素不是官方 Logo
- 元数据、服务状态及品牌素材可能变化；请结合每条记录的原始来源核对当前情况

维护数据时应同步维护来源，分发随附素材时应保留适用的原始声明。网站构建会将以上 `licenses/*.txt` 与本文件一并复制到输出目录。

## PR #1 吸收的官方品牌素材


`assets/icons/coder.svg` 原样取自 [Coder 官方品牌页](https://coder.com/brand) 的 [Primary logo SVG](https://coder.com/brand/images/logo/sections/0/content/1/value/images/0/image.svg)，于2026-10-09取得并检查为独立矢量 SVG。该官方品牌资产不因 Coder 社区源码采用 AGPL-3.0 而被推定为 AGPL；品牌和商标权仍归权利人，不表示背书或获得额外商标使用授权。

### 第二批官方 SVG

所有新增 SVG 均原样保存，具体来源和 SHA-256 见 [素材来源清单](https://github.com/AlienHub/agent-catalog/blob/main/docs/research/pr-1-2026-10-09/2026-10-09-svg-sources.json)。品牌权利仍归各自权利人，公开可下载或仓库软件许可证不自动授予商标/背书授权。

- `assets/icons/deepseek-harness.svg`：[官方素材](https://www.deepseek.com/harness/favicon.svg)
- `assets/icons/loomy.svg`：[官方素材](https://loomy.xunfei.cn/assets/images/bottom_loomy.svg)
- `assets/icons/command-code.svg`：[官方素材](https://raw.githubusercontent.com/CommandCodeAI/command-code/refs/heads/main/.github/commandcode/symbols/symbol.svg)
- `assets/icons/ona.svg`：[官方素材](https://ona.com/ona-light-favicon.svg)
- `assets/icons/reasonix.svg`：[官方素材](https://raw.githubusercontent.com/esengine/DeepSeek-Reasonix/studio/docs/favicon.svg)
- `assets/icons/zencoder.svg`：[官方素材](https://zencoder.ai/hubfs/Logo-dark-1.svg)

Reasonix 仓库素材随附原始 [MIT 文本](./licenses/reasonix-mit.txt)。Pochi 官方 SVG 在 PR #1 吸收批次未打包，当时两个条目的图标字段均留空；官方来源 URL 仍在研究和证据中。Pochi IDE 包的原始 [包级版权声明](./licenses/pochi-vscode.txt)作为许可核验参考随附；未将仓库根 Apache-2.0 推定覆盖该包。其余官网品牌资产不据代码许可推定授权；识别用途不表示获得产品背书或商标许可。

## v0.14 编程工具 Logo 补充

来源、原始 SHA-256 与对应应用见 [素材清单](docs/research/coding-logo-assets-2026-10-11.json)。VS Code 图标来自 SVGL，适用随附 MIT 文本。其他素材来自相应官方站点或官方仓库，用于识别产品，商标和品牌权利归各自权利人；仓库代码许可证不自动赋予品牌许可。JetBrains AI Assistant 品牌标识归 JetBrains s.r.o.，品牌规则见 https://www.jetbrains.com/company/brand/ 。Pochi 本次补充官方 Logo，仍保留包级版权声明，不将仓库根 Apache-2.0 推定覆盖该资产。Rovo Dev 保留官网内嵌 SVG 的路径与属性，未重新绘制。

官方 PNG 原样保存为位图，格式、尺寸与哈希在同一素材清单中。Plandex、MonkeyCode、AiderDesk、Crush、Neovate 的品牌权利归各自权利人；未因源码许可证推定额外品牌授权。

## Web AI 资产补录（2026-10-11）

本批原始官方 SVG/PNG 的来源页、下载地址、格式、尺寸、SHA-256 和对应应用见 [素材核验清单](docs/research/web-ai-assets-2026-10-11.json)。官网使用的第三方托管 CDN 以来源页链接核实，不仅凭域名归属。素材未经重绘或位图矢量化。Dola、Dreamina 使用各自官网品牌，未直接套用豆包或即梦。DeepL Write 与 Zapier Agents 使用对应官方产品页的共用厂商品牌标识，未声称专属产品 Logo。n8n 素材来自 [官方品牌规则](https://n8n.io/brandguidelines/)，品牌使用规则继续适用。

这些素材用于识别产品，商标、版权和其他品牌权利归各自权利人。公开下载不等于再授权，不从源码许可或商业套餐推定品牌授权。本批没有添加未经确认的统一素材许可证。

## 浏览器 AI 资产补充（2026-10-11）

原始素材URL、SHA-256、格式、PNG尺寸与应用关联见 [素材清单](docs/research/browser-ai-assets-2026-10-11.json)。官方 Chrome 商店发布者图标、官网原始 SVG/PNG 均用于对应产品识别，商标、品牌与素材权利归各自权利人；公开可下载不意味着额外品牌或背书授权。Edge SVG 来自 SVGL 固定提交，沿用随附 [MIT 文本](licenses/svgl.txt)，不改变 Microsoft 商标权利。PNG 未转换成 SVG；Dia 官网内嵌位图的 favicon.svg 未作为独立矢量收录。

## OpenRouter 发现来源及品牌素材（2026-10-11）

OpenRouter Apps 的公开榜单仅作独立应用发现线索；名称、类别及URL来源保存于 `docs/research/openrouter-apps-2026-10-11.json`，没有下载或复用其第三方favicon代理缓存，也没有把选择公开追踪的用量当全市场统计。

15份新增品牌素材均原样来自核验官网明确引用的SVG/PNG URL，原始URL、字节数、格式、SHA-256和应用关联见 `docs/research/openrouter-review-2026-10-11.json`。所有商标和品牌权利归权利人，不从代码许可推定品牌授权。GDevelop名称和Logo归Florian Rival；Letta代码许可排除的品牌素材未收录。

## v0.19 Logo 补录（2026-10-13）

本批 SVG 均原样保存，未重绘。Lobe Icons 素材继续适用随附 [MIT 文本](./licenses/lobehub.txt)；官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。AstrBot 官方 `icon-no-shadow.svg` 含 `foreignObject`，未收录。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/openclaw.svg` | [Lobe Icons `openclaw.svg`](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/openclaw.svg) | `1f0b18833ccb1c7c21ae998d237856975fc90eb8eafc14f8db05198628e8da4d` |
| `assets/icons/hermes-agent.svg` | [Lobe Icons `hermesagent.svg`](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/hermesagent.svg) | `02d43c0a91fc2ee41f2684fc39613ff6687de29a4b079665bace5303671dd63b` |
| `assets/icons/agent-zero.svg` | [agent0ai/agent-zero `webui/public/icon.svg`](https://raw.githubusercontent.com/agent0ai/agent-zero/main/webui/public/icon.svg) | `c1938a2903529c6fe7d86fc768bd953f9864ea14d7b0fe95a714669f64c896fc` |
| `assets/icons/qwenpaw.svg` | [agentscope-ai/QwenPaw `scripts/pack/assets/icon.svg`](https://raw.githubusercontent.com/agentscope-ai/QwenPaw/main/scripts/pack/assets/icon.svg) | `7fe3254bb6a25534937893688259602c12823e9c62fab0339af4259380492cf1` |
| `assets/icons/bolt-diy.svg` | [stackblitz-labs/bolt.diy `icons/logo.svg`](https://raw.githubusercontent.com/stackblitz-labs/bolt.diy/main/icons/logo.svg) | `244dc2cebe251a2b839ee09107308bbdfeeac4e2831f6f7c6ddffd96929eacbe` |

扣子 CN 桌面端沿用 `icons/coze-cn.svg`，智谱清言桌面端沿用 `icons/qingyan.svg`，Manus Studio 桌面端沿用已核验的 `icons/web-manus.svg`。Pochi 本批按既有决定不改动。

## v0.20 Logo 收录（2026-10-14）

本批 SVG 均原样保存，未重绘。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Sugabots 官方声明品牌 Logo 不在其 MIT 软件许可范围内，本仓库仅作产品识别收录。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/xiryn.svg` | [Xiryn 官网 `icon.svg`](https://xiryn.com/icon.svg) | `e2df098b8f0c31b86858540bb6bfa4ec3141458d643aad6300e466e28bd098d8` |
| `assets/icons/kai.svg` | [Kai 官网 `icon.svg`](https://hirekai.ai/icon.svg) | `2456f43a74656eaf69966411e8c0e07fa2bbe3b8600438b057fc7c9786721c25` |
| `assets/icons/sugabots.svg` | [nitrictech/sugabots `packages/avatars/assets/sugabots-logo.svg`](https://raw.githubusercontent.com/nitrictech/sugabots/main/packages/avatars/assets/sugabots-logo.svg) | `6206c3b176dd1577eb43a19d3c9ca7850a88f4e2c061d0c9266ce01562f574b2` |
| `assets/icons/agency-orchestrator.svg` | [jnMetaCode/agency-orchestrator `website/public/logo/ao-mark.svg`](https://raw.githubusercontent.com/jnMetaCode/agency-orchestrator/main/website/public/logo/ao-mark.svg) | `70c6adc54590a004cb4aa278aec64149bd8eabccf057c5b60c43c4710627ae4d` |

## v0.25 Logo 收录（2026-10-19）

本批 SVG 均原样保存，未重绘。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/pilotdeck.svg` | [OpenBMB/PilotDeck `ui/public/favicon.svg`](https://raw.githubusercontent.com/OpenBMB/PilotDeck/main/ui/public/favicon.svg) | `faf9bf99a84f4c71aa871787d8a943068fc63f2e9e18174de015382d7c4510b8` |
| `assets/icons/craft-agents.svg` | [Craft Agents 官网 `favicon.svg`](https://agents.craft.do/favicon.svg) | `8034ba25c97ad91dab975f742be4638321e24488cba6733927ccd9f817efa655` |
| `assets/icons/talorys.svg` | [Talorys 官网 `favicon.svg`](https://rociiu.github.io/talorys/favicon.svg) | `724567dcf4d2a34ed36eb83dc83858c87d7b26ce7ec07e6308cda80732ca4ee0` |
| `assets/icons/reason-agent.svg` | [Reason 官网 `favicon.svg`](https://reasonmachines.com/favicon.svg) | `342a4a7f2f4ba9264d7359befd3cb1bc505bd979cc795f895dac085a6db06c1f` |

## v0.26 Logo 收录（2026-10-20）

本批 SVG 均原样保存，未重绘。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/octop.svg` | [Octop 官方文档 `favicon.svg`](https://docs.octop.cloud/favicon.svg) | `c2a9114966e16370b4d33fab2f7519c9029942142f69102cf9f298d588a82895` |
| `assets/icons/starkomand.svg` | [Starkomand 官网 `favicon.svg`](https://starkomand.com/favicon.svg) | `9bde3499b872fd86912d3602d16391b07e4b4f26766c440391a5a401684e99a7` |
| `assets/icons/readywhen.svg` | [readywhen 官方品牌页 `readywhen-app-icon-on-light.svg`](https://readywhen.ai/public/images/logos/readywhen-app-icon-on-light.svg) | `c9d71ca429a76870ee8deb8fdd5fafe76caddf98c701a10a97c765a1343c5617` |

## v0.27 Logo 补齐（2026-10-20）

本批新增 SVG 均原样保存，未重绘。Lobe Icons 继续适用随附 [MIT 文本](./licenses/lobehub.txt)；Simple Icons 适用随附 [CC0 文本](./licenses/simple-icons.txt)。官方站点、官方仓库与官方 GitHub 组织头像以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。PNG 原样保存为位图，未转换成 SVG。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/aionui.svg` | [AionUi 官网 `favicon.svg`](https://www.aionui.com/favicon.svg) | `5c2b76de3a10d48acc11f34675a4159d371f5981d4044b3696b6741ef1ca7a01` |
| `assets/icons/scispace.svg` | [SciSpace 官网 favicon（实为 SVG）](https://scispace.com/favicon.ico) | `fee02038267cb67732982e47550c42bf0aaebfde568c1254c0224ca21e4c3578` |
| `assets/icons/ibm-bob.svg` | [IBM Bob 官网 `icon.svg`](https://bob.ibm.com/icon.svg?v=1) | `2d0239059a21146a37f2b1c365ae83724b564e078b78e1f57990537712ca01a6` |
| `assets/icons/tinycloud.svg` | [TinyCloud 官网 `icon.svg`](https://www.tinycloud.sh/icon.svg) | `ba5f83cd1633e40d72dbf99b409067160fa68742cb73b838526857e8c54a1486` |
| `assets/icons/letta.svg` | [Letta 文档站 `favicon.svg`](https://docs.letta.com/favicon.svg) | `5439e5ee0c214bca60f46451682caf4a274f56c9367bd87efa4435e5fcadac80` |
| `assets/icons/moxby.svg` | [Moxby 官网 `favicon.svg`](https://moxby.com/favicon.svg) | `e6d2e59b7b5bbb0342e0fb496dfc262decbfe4426bbb7b047aec8d467d1dc6f7` |
| `assets/icons/guilds.svg` | [guilds.run 官网 `icon.svg`](https://www.guilds.run/icon.svg) | `d391c70feaecbb79a46229e4df9750050978bf2225f9af35866c47b37333adab` |
| `assets/icons/openwork.svg` | [OpenWork 官网 `openwork-mark.svg`](https://openworklabs.com/openwork-mark.svg) | `c963967234ea1a9f90a4aa172309e12315ab7aa70de11e677eb90f4ee266479e` |
| `assets/icons/jazz.svg` | [lvndry/jazz `.github/assets/jazz-icon.svg`](https://raw.githubusercontent.com/lvndry/jazz/main/.github/assets/jazz-icon.svg) | `a111a33924ca630dd6dc8534d536a8dd7e52010aeb21533362aa2c1e31f2481e` |
| `assets/icons/astrbot.svg` | [AstrBot 仓库 `dashboard/public/favicon.svg`](https://raw.githubusercontent.com/AstrBotDevs/AstrBot/master/dashboard/public/favicon.svg) | `5f17f2a86bbee1f6e0751c138f4b4bf7eed65ecef93a4bfecdf14982224e26cb` |
| `assets/icons/snowflake-cortex-code.svg` | [Snowflake 文档 favicon（厂商品牌）](https://docs.snowflake.com/images/favicon/favicon.svg) | `239c3c8a8b300f19589dfcb8754603d8b8a4451c06e009529a76c1f8dc4b2fec` |
| `assets/icons/openmuse.svg` | [Lobe Icons `copilotkit-color.svg`（CopilotKit 厂商品牌）](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/copilotkit-color.svg) | `2fd67f304ee2f4659be9a5304870b5bf6c0c3989f0d0420875595216a15fc17b` |
| `assets/icons/codearts-agent.svg` | [Lobe Icons `huaweicloud-color.svg`（华为云厂商品牌）](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/huaweicloud-color.svg) | `8a5e4cb6452046ecaf3a500e3a89955efdf54bfd0bed46a9c364fbd5f13290e4` |
| `assets/icons/zhida.svg` | [Simple Icons `zhihu.svg`（知乎母品牌）](https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/zhihu.svg) | `3c8d91d4f30d220a8655f17aa4e119f5be8c0d66f5fcf939aecaed8699c628ce` |

## v0.28 Logo 收录（2026-10-21）

本批 SVG/PNG 均原样保存，未重绘或位图矢量化。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。OpenFilm [TRADEMARK.md](https://github.com/openfilm/openfilm/blob/main/TRADEMARK.md) 明确名称与 Logo 不在 MIT 软件许可范围内，本仓库仅作产品识别收录。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/rea.svg` | [REA 官网 `favicon.svg`](https://rea.tools/assets/favicon.svg) | `08a51733fcb21788e8a2c554e694760c385f3aa89a62a1407108839428b724ae` |
| `assets/icons/openfilm.svg` | [OpenFilm 官网 `favicon.svg`](https://openfilm.dev/favicon.svg) | `d00791289a21116fa6930f3901902fcf1122016bb37135177499e0618ff164ac` |
| `assets/icons/craig.svg` | [Craig 官网 `favicon.svg`](https://craig-cli.com/favicon.svg) | `5582889afda3afd32aae209494f6b40ef9e4b2804f830a3e98d5fbb8da3a73d5` |
| `assets/icons/halis-code.png` | [binhdzs1tg/halis-code `apps/desktop/resources/icon.png`](https://raw.githubusercontent.com/binhdzs1tg/halis-code/main/apps/desktop/resources/icon.png) | `037c8b4c3c6133a412ce46c4f95118674d438b1f925cc2a3dab0d8b589c795f3` |
| `assets/icons/emdash.png` | [generalaction/emdash `apps/emdash-desktop/src/assets/images/emdash/icon-light.png`](https://raw.githubusercontent.com/generalaction/emdash/main/apps/emdash-desktop/src/assets/images/emdash/icon-light.png) | `8985ef02c5bb7ee17447c16fbc63c1fe5eb4a98e2cce9bb1b4ec252935ca73c2` |

## v0.29 Logo 收录（2026-10-22）

本批 SVG 均原样保存，未重绘。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。PNG 原样保存为位图，未转换成 SVG。Claude Duet 沿用已核验的 `icons/claude.svg`（Lobe Icons Claude 厂商品牌）。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/pandacode.svg` | [aicodeking/pandacode `website/public/favicon.svg`](https://raw.githubusercontent.com/aicodeking/pandacode/main/website/public/favicon.svg) | `5bc10316aaa64079a9eecbc3adf41d32b30efc7283b2f6e936c1cf90b593a68d` |
| `assets/icons/band.svg` | [BAND 官网 `favicon.svg`](https://www.band.ai/favicon.svg) | `f2210d2032d181763f72b20ce55bc7d27307a6060ff8615415b32bb4eac215ce` |
| `assets/icons/aulos.png` | [Steve-pixel-cpu/aulos `static/icon-default.png`](https://raw.githubusercontent.com/Steve-pixel-cpu/aulos/main/static/icon-default.png) | `7a5264eacc56f55ac25632424a8e4042f5cadd860857b9d0330c23950c7106a0` |

## v0.30 百智办公 MonkeyAI Logo（2026-10-23）

未找到可核验官方 SVG。下列 PNG 原样保存为位图，未转换成 SVG。商标与品牌权利归北京长亭科技有限公司；仓库 AGPL-3.0 源码许可不自动授予品牌授权。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/monkeyai.png` | [百智办公官网 `monkeyai-logo.png`](https://work.baizhi.cloud/monkeyai-logo.png) | `fd0812ed97ec7e4f057ae37978a85884bcbf65388f40907377af06139de1fdec` |

## v0.31 Logo 收录（2026-10-23）
本批 SVG/PNG 均原样保存，未重绘或位图矢量化。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/fx.svg` | [fx 官网 `icon.svg`](https://fx.sh/icon.svg) | `689d7edf25cae50654704708810779be44e91b4ebd3cef78bc5ffaa5e749dcb5` |
| `assets/icons/bits.svg` | [Bits 官网演示 `favicon.svg`](https://bits.interfacesforhuman.com/demo/favicon.svg) | `c1720a3e84efb9df614d896df8f6bb6c557c66a72724cbcb2d7534ae82b8bd11` |
| `assets/icons/heal.svg` | [heal 官网 `icon.svg`](https://www.heal.dev/icon.svg) | `8dafd6fff28cdc86a13c0c46cd29540ee4bb8a16f4cebf08fc37e6a6f558c30c` |
| `assets/icons/offrun.svg` | [Offrun 官网 `favicon.svg`](https://offrun.dev/favicon.svg) | `0416f484f7b89e4d20ee83e8096fece8acaca3fbed0f00a0d8a4c60af41b4773` |
| `assets/icons/whiteboard.svg` | [dev.fast 官网 `favicon.svg`](https://dev.fast/favicon.svg) | `296a1ccd394025e7c854440f692b1dbe1d5010312f032df9e9940350d8ae492d` |
| `assets/icons/dumate.png` | [百度搭子下载站 `favicon.png`](https://now.bdstatic.com/store/v2/d33e0f5/qianfan-desktop-h5/e14364f/favicon.png) | `02e8924440fddc11aff3574eeb6f74aec55a6a21d154b86d6fd81eb21a1dd3a2` |
| `assets/icons/breken.png` | [breken 官网 `favicon-64.png`](https://breken.ai/assets/favicon-64.png) | `ba2d7f43911909528158da14914596efe2fdf3f658254fb59dd0532f8ba15c2b` |

## v0.32 Logo 收录（2026-10-26）

本批 SVG 均原样保存，未重绘。官方站点素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。ThinkRail 品牌标识归 JetBrains s.r.o.。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/thinkrail.svg` | [ThinkRail 官网 `favicon.svg`](https://thinkrail.ai/favicon.svg) | `9627e654ad4fdcaa47915c8358b6cacde20f44bf6becf451cc282180faf34604` |
| `assets/icons/cindy.svg` | [Cindy 官网 `icon.svg`](https://cindy.app/icon.svg) | `d7a7566c13f2ccc5a0d0d256262599c262d947e4ef9feadfb515ed21626d2a40` |
| `assets/icons/junior.svg` | [Junior 官网 `icon.svg`](https://usejunior.sh/icon.svg) | `9ebb6e9316b2a3d3d614539e3b6b3e5e604cec86d35534c4bff402bc1c40799d` |
| `assets/icons/shogunai.svg` | [ShogunAI 官网 `shogun-logo.svg`](https://shogunai.si/shogun-logo.svg) | `f9ca41d1e1e18d256c756a725cb0ec33c10cdd9f46c4cf0fec93a01485131127` |

## v0.33 Logo 收录（2026-10-27）

本批 SVG/PNG 均原样保存，未重绘或位图矢量化。官方站点素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Paradev 与 Botnow 未找到可核验官方产品 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/vibeide.svg` | [VibeiDE 官网 `marketing/logo.svg`](https://vibeide.dev/marketing/logo.svg) | `1bf9e2a5637548776d11b61945feff311daee7abba69bf68cedee570fc59d7aa` |
| `assets/icons/manyagents.png` | [ManyAgents 官网 `icon-512.png`](https://manyagents.app/icon-512.png) | `7016a5cc1de5b74eea0d9eacdac13019143ecd001d9b483b61ba37beacc8cf48` |
| `assets/icons/aibridge.svg` | [AI Bridge 官网 `favicon.svg`](https://aibridge.sh/favicon.svg) | `da59b00b2f22fda682d3605c8b1cba3c5681d7e1587d12c1af671df47c83a2eb` |
| `assets/icons/tabsh.svg` | [tabsh 官网 `favicon.svg`](https://tabsh.cc/favicon.svg) | `1edbbb6a04b7ddaf66130114151b186558b4a4b1c58867655cdab7a7816d1719` |
| `assets/icons/hob.svg` | [Hob 官网 `hob-favicon.svg`](https://hob.chat/marketing/assets/hob-favicon.svg) | `26e97f7372e5cc49a67c46861b5285bb7358854767c2922d8ffd2b1a62dcc139` |

## v0.35 Logo 收录（2026-10-28）

本批 SVG 均原样保存，未重绘。官方站点或 Lobe Icons 素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Lobe Icons 为 MIT，商标仍归权利人。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/openduet.svg` | [Lobe Icons `copilotkit-color.svg`（CopilotKit 厂商品牌）](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/copilotkit-color.svg) | `2fd67f304ee2f4659be9a5304870b5bf6c0c3989f0d0420875595216a15fc17b` |
| `assets/icons/meta-muse.svg` | [Lobe Icons `muse-color.svg`](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/muse-color.svg) | `c39c74b14ec4c5be771f75a45bf9d34c2e5fd99fe7aefedcb0fd409c3e6ac621` |
| `assets/icons/strawberry.svg` | [Strawberry 官网 `favicon.svg`](https://strawberrybrowser.com/favicon.svg) | `d094899755c44f1ffde95091537cd342c08a7a093caa114961f0ac918316dbb0` |

## v0.36 Logo 收录（2026-10-29）

本批 SVG 均原样保存，未重绘。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。T3 Code 与 Switch 未找到可核验官方产品 SVG（仅 ico/png 或横向 wordmark），保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/openbot.svg` | [nightly-labs/openbot `build/icon.svg`](https://raw.githubusercontent.com/nightly-labs/openbot/main/build/icon.svg) | `b1ebeacfa21feda7c148e0c3f7e99dcfa9f0d42e646ecc402d730b316862a7c7` |
| `assets/icons/cusp.svg` | [Cusp 官网 `icon.svg`](https://cusp.run/icon.svg) | `b5d172d27d8b137a4e4ae7e41a63d4bb29321f0dce9ca0f5bf6ecbd645779c1d` |

## v0.37 Logo 收录（2026-10-30）

本批 SVG 均原样保存，未重绘。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Mudroom、Zest 与 JIMMY 未找到可核验官方产品 SVG（仅 icns / ico / png），保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/herdr-app.svg` | [herdrdev/herdr-app `assets/icons/herdr-ui-icon-clean.svg`](https://raw.githubusercontent.com/herdrdev/herdr-app/master/assets/icons/herdr-ui-icon-clean.svg) | `8408cbea998f7f4260052f7605869aaa9de2997824ae67773d2069a26aa672f7` |
| `assets/icons/herdr.svg` | [herdrdev/herdr `assets/logo.svg`](https://raw.githubusercontent.com/herdrdev/herdr/master/assets/logo.svg) | `f4a8400d515fcf50112a952a5b48f5fa6e6b02b4dcb0b483ca92be39f7d7f7a1` |
| `assets/icons/mao.svg` | [MAO 官网 `favicon.svg`](https://trymao.dev/favicon.svg) | `b9049fe7e03682f191a1d531d9060d36a1e7d9cb752768ba3e215e8e93536782` |
| `assets/icons/yardlet.svg` | [Yardlet 官网 `assets/favicon.svg`](https://yardlet.app/assets/favicon.svg) | `354635b97c282efa8367f9bd62bd0dd6656458b29e7d6054ed7ad7197d6969ea` |
| `assets/icons/empacer.svg` | [Empacer 官网 `icon.svg`](https://www.empacer.com/icon.svg) | `804f3d883264763445c650f1d0bddd946d08f6d1938c4c596d4ad8d3926aa27d` |
| `assets/icons/intrascope.svg` | [Intrascope 官网 `favicon.svg`](https://intrascope.app/favicon.svg) | `61bc9a161de58248288e6905425d7180f0624c2865007b97d763fdac12043a66` |

## v0.38 Logo 收录（2026-11-02）

本批 SVG 均原样保存，未重绘。官方站点素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Mo、Pluto Door、ClawsGO Science、Fluent、agentmash、Termy、Aura Autopilot、Craft Anything、fastbrowse、Vaani 未找到可核验官方纯矢量产品图标，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/embage.svg` | [Embage 官网 `favicon.svg`](https://embage.com/favicon.svg) | `1686726c7f224f9807089d298aaf13a29ef6429da2049238a589d1238254236a` |

## v0.39 Logo 收录（2026-11-03）

本批 SVG 均原样保存，未重绘。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Coincide 未找到可核验官方产品 SVG（仅 PNG），保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/caprock.svg` | [dspv/caprock `ui/public/favicon.svg`](https://raw.githubusercontent.com/dspv/caprock/master/ui/public/favicon.svg) | `a0471a01f758ca935428aea6407462393dcf678b058a390964075e335be6b244` |
| `assets/icons/ai-codeops.svg` | [AI CodeOps 新闻资料 `aicodeops-mark.svg`](https://aicodeops.dev/press/logo/aicodeops-mark.svg) | `8ddb2f35e722186f3bd0b54984f11e5b0dc6b8fbeb215d3e43b0afc2c8bc86b1` |
| `assets/icons/mercury.svg` | [Mercury CLI 官网 `favicon.svg`](https://mercury-cli.ai/favicon.svg) | `1af81b5aadaf06acfe8dd3b792c7e9ce7edc2dc089ca6fb05a2e94ba038e19c1` |
| `assets/icons/friday.svg` | [splashxmoon/friday `public/favicon.svg`](https://raw.githubusercontent.com/splashxmoon/friday/main/public/favicon.svg) | `fdbeefb36fb0eb05ebdd61f4d5abcee1e53b44208b414be6083b4ed4c09b7c1a` |

## v0.40 Logo 收录（2026-11-04）

本批 SVG 均原样保存，未重绘。官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。nana / Teamily / Looper / Prism / Testifly / Momentic Mo 未找到可核验官方产品纯矢量 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/wavefunction.svg` | [stoyan-stoyanov/wavefunction `assets/branding/wavefunction-mark.svg`](https://raw.githubusercontent.com/stoyan-stoyanov/wavefunction/main/assets/branding/wavefunction-mark.svg) | `6a53bcfb7c7cb71522d2a2f5606158fb274edb99ae4e14f8e3721f07560d723c` |

## v0.43 Logo 收录（2026-11-05）

本批 SVG 均原样保存，未重绘。官方站点或官方文档站素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。AutoCua / One Code / Wanaka Studio / APUS Reflex / Cowboy / Kino 未找到可核验官方产品纯矢量 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/soiawork.svg` | [树芽工作官网 `favicon.svg`](https://soiawork.cn/favicon.svg) | `28e4643fdb810b27e99356eebe6ba5cfc4bab1f6bef8a48bba947188b908f3ce` |
| `assets/icons/cxagent.svg` | [CXAgent 文档站 `favicon.svg`](https://nickprotop.github.io/cxagent/favicon.svg) | `77e0d411a1855b6d8bd1ae5e131fd8e696ee1f35483b2d5e9069458f1f8f6d9e` |
| `assets/icons/cinnamon.svg` | [Cinnamon 官网 `favicon.svg`](https://getcinnamon.ai/favicon.svg) | `3360bccc16b0b9f235de5ba72bab153f79f325f62f8f6364e4dee03e82a8ef13` |
| `assets/icons/dessn.svg` | [Dessn 官网 `favicon.svg`](https://www.dessn.com/favicon.svg) | `93984164fea6280893eee8a626327060adbc26415c587849a34cae63dfdf172c` |

## v0.42 Logo 收录（2026-11-04）

PNG 原样保存，未改后缀、未矢量化。官方站点素材以其来源与权利人规则为准，公开可下载不授予商标或背书授权。AiPy Pro / aipyapp 未找到可核验官方产品纯矢量 SVG 或 PNG（仅 WebP/AVIF/ICO 与 README ASCII 字标），保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/digpool.png` | [蛙池AI 官网 Logo PNG](https://www.digpool.cn/_nuxt/logo.4b-ytXBW.png) | `4e754fa12d7f64a88d8f24589c7f3ddc8023246c71101e624b069206fb98fe61` |

## v0.45 Logo 收录（2026-11-09）

本批 SVG 均原样保存，未重绘。官方站点素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Turnstone / Agent Clan / Letronna / Alysis Code / Termexo / Relay 未找到可核验官方产品纯矢量 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/wonder.svg` | [Wonder 官网 `favicon.svg`](https://wonder.design/favicon.svg) | `fc8a50a47a88e253930a63d9a93db8b682d711811103b38a89ab05bfe5fe8c35` |
| `assets/icons/crystl.svg` | [crystl 官网 `favicon.svg`](https://crystl.dev/favicon.svg) | `f3bd4702e5fa0de2e842635d775260c6f63a4ff8401be1ed57518f20e6cfdfab` |
| `assets/icons/cobalt.svg` | [Cobalt 官网 `favicon.svg`](https://cobaltcode.ai/favicon.svg) | `90714c30a8e8ddc02d14fb794d9a1e1442931a23ab5f99d0482c52f3e365cfe1` |

## v0.46 Logo 收录（2026-11-10）

本批 SVG 均原样保存，未重绘。官方站点或官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Voyager 仅 favicon.ico；Orkas 仓库与官网未见可核验纯矢量产品 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/desk.svg` | [s-nish/desk `app-icon.svg`](https://raw.githubusercontent.com/s-nish/desk/main/app-icon.svg) | `9fef329576c0e69b067d329b65713ff212a85d9242b3d7660aa843e18ed3ac73` |
| `assets/icons/byteask.svg` | [ByteAsk 官网 `favicon.svg`](https://byteask.ai/favicon.svg) | `7f54351ad79ca4bb91f25214bd1fc529c58f99c58c2f5ca6708ff129e0e5dd74` |
| `assets/icons/wdx.svg` | [srjn45/wdx `assets/brand/favicon.svg`](https://raw.githubusercontent.com/srjn45/wdx/main/assets/brand/favicon.svg) | `3a8da4088182d2a1999ef1443caf207728a34fdf8760011f0f1daa5219972c56` |
| `assets/icons/nekotrail.svg` | [Harshil-Jani/nekotrail `brand/mark/nekotrail-mark.svg`](https://raw.githubusercontent.com/Harshil-Jani/nekotrail/main/brand/mark/nekotrail-mark.svg) | `f3f8d4f2d2a343e40f0efdcca1f5be4a237f2057eda0066ae049b52ec153ca42` |

## v0.47 Logo 收录（2026-11-11）

本批 SVG / PNG 均原样保存，未重绘、未改后缀。官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Mimzie 未找到可核验官方产品纯矢量 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/nod.svg` | [n8n-io/nod `public/favicon.svg`](https://raw.githubusercontent.com/n8n-io/nod/main/public/favicon.svg) | `e6729f1f7421bb3485096d2c664a2ab81a5e8d4494fd6a78fcd1c8c1217d8b73` |
| `assets/icons/linger.svg` | [simplexai-labs/linger `apps/assets/logo/logo-mark.svg`](https://raw.githubusercontent.com/simplexai-labs/linger/main/apps/assets/logo/logo-mark.svg) | `91042f408465f3e93b6f6e79833e80246fa55f690afdd1b18754345455c43ec0` |
| `assets/icons/ducter.png` | [wey-gu/ducter `apps/site/public/icon.png`](https://raw.githubusercontent.com/wey-gu/ducter/main/apps/site/public/icon.png) | `ee6be833843ccf43619798084efee0f00424e1e62ffee7835eb5dbe82705899f` |

## v0.48 Logo 收录（2026-11-12）

本批 SVG 均原样保存，未重绘、未改后缀。官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/buzz.svg` | [block/buzz-app `public/buzz-mark.svg`](https://raw.githubusercontent.com/block/buzz-app/main/public/buzz-mark.svg) | `663f093dd8d31e5297ee536baa92f506c028b62e95a2933eb2d64bc16acba11c` |
| `assets/icons/kwant.svg` | [alexsergivan/kwant `frontend/public/icon.svg`](https://raw.githubusercontent.com/alexsergivan/kwant/main/frontend/public/icon.svg) | `0abbeedab43928910c7f3685eca8d715819aa8685f05b377ca82f89bc019a6fc` |

## v0.49 Logo 收录（2026-11-13）

本批 SVG 均原样保存，未重绘、未改后缀。Lobe Icons 继续适用随附 [MIT 文本](./licenses/lobehub.txt)；商标仍归权利人。YouArt 官方品牌指南 SVG 的 Usage rights 限制再分发，未收录。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/grok-bot.svg` | [Lobe Icons `grokbot.svg`](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/grokbot.svg) | `f9a0eb8ce13421e9b5e372b6e60401600c05484a35aaadc65a539ec7b9f891e6` |

## v0.52 Logo 收录（2026-11-18）

本批 SVG 均原样保存，未重绘、未改后缀。官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Hako 未找到可核验官方产品纯矢量 SVG，保持空 `icon`。Kilo Desktop 复用已有 `kilo-code.svg`，不另增文件。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/lumo.svg` | [ProtonMail/WebClients `applications/lumo/src/favicon.svg`](https://raw.githubusercontent.com/ProtonMail/WebClients/634a0a2ad2cc749e8ecf76d8c98442ae5b61f3d2/applications/lumo/src/favicon.svg) | `62799ac667ee7a6d41181b0c4276ee777861b3cdee2823f3ce345abe617b35a2` |

## v0.53 Logo 收录（2026-11-19）

本批 SVG 均原样保存，未重绘、未改后缀。官方站点素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/dusk-bot.svg` | [dusk bot 品牌页 `kit.svg`](https://dusk.bot/brand/bots/kit.svg) | `6cbd2c65d0c83ac34de8f5a7402d4d5680adb84e2011f29012097fbb89299c77` |
| `assets/icons/toone.svg` | [Toone 官网 `toone-mark.svg`](https://trytoone.com/assets/brand/toone-mark.svg) | `db75dc6686a4f2882aea99d1ff5fe05933354121d1e591942f8dbb471fae2001` |
| `assets/icons/s-space.svg` | [S.space 官网 `sspace-mark.svg`](https://s.space/public/landing/assets/brand/sspace-mark.svg) | `f68291de6b056e3ffa26d03b329589771edcbb26a29156011296410667d93d17` |

## v0.54 Logo 收录（2026-11-20）

本批 SVG 均原样保存，未重绘、未改后缀。官方站点素材以其来源与权利人规则为准，公开可下载不自动授予商标或背书授权。Gemini / Mistral Vibe 复用目录已有 Lobe Icons 标。Tecla 未找到可核验官方产品纯矢量 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/fieldwork-code.svg` | [Fieldwork 官网 `f-dark.svg`](https://fieldwork.ai/f-dark.svg) | `bf81646567205738894e165f88d18092e7b95495fac6c15bccfe14f5e52e54f6` |
| `assets/icons/testsprite.svg` | [TestSprite 官网 `favicon.svg`](https://www.testsprite.com/favicon.svg) | `afcc9e606444622175ca11a82d04a566f09b65c3f2514f6198d804d08520525d` |

## v0.55 Logo 收录（2026-11-23）

本批 SVG 均原样保存，未重绘、未改后缀。官方仓库 / 官网素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。oovi 与 Omi CLI 未找到可核验官方/Lobe/Simple Icons/svgl 纯矢量 SVG，保持空 `icon`。OpenVorld 随附原始 [MIT 文本](./licenses/openvorld-mit.txt)。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/openvorld.svg` | [DigitalDreams-Lab/OpenVorld `desktop/assets/icon.svg`](https://raw.githubusercontent.com/DigitalDreams-Lab/OpenVorld/main/desktop/assets/icon.svg) | `e0973fead06906b186dfab80a57b1ef84a7d4f7b299499ad1f8fccea4c1d557e` |
| `assets/icons/tamekoshi.svg` | [Tamekoshi 官网 `favicon.svg`](https://www.tamekoshi.com/favicon.svg) | `63fe4163011123ae14371e731cf10df4d69d27b96bea6705220225d3ea943eab` |

## v0.56 Logo 收录（2026-11-24）

本批 SVG 均原样保存，未重绘、未改后缀。官方网站/仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Omi Work 官网图标为 PNG/WebP，未找到可核验官方纯矢量 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/chat-with-work.svg` | [Chat with Work 官网 `logo.svg`](https://chatwithwork.com/logo.svg) | `63cc29d8bc93b53b07e8456f01690f1aed1f031d0ea9205f8b2efdbb2d1317cd` |
| `assets/icons/mingent.svg` | [MinGent 官网 `img/mingent.svg`](https://mingent.org/img/mingent.svg) | `12a6d3ce86238064530b057c0a0cac207bdfa935e45fc3cb71e42ca9636ac52e` |
| `assets/icons/pi-bot.svg` | [Pi Bot 官网 `assets/logo.svg`](https://pibot.space/assets/logo.svg) | `5ae679362cab352f79d803063b4d5e8c5d020271cd5451dabac142c376363fbf` |

## v0.57 Logo 收录（2026-11-25）

本批 SVG 均原样保存，未重绘、未改后缀。官方仓库素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。Fleetify `TRADEMARKS.md` 写明名称与 logo 不在 Apache-2.0 范围内。Granular 官网 favicon 为 PNG，未找到可核验官方纯矢量 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/fleetify.svg` | [fleetifydev/fleetify `public/logo-mark-dark.svg`](https://raw.githubusercontent.com/fleetifydev/fleetify/main/public/logo-mark-dark.svg) | `7e30321c521d2f49d0986cb3811a2628c215f7794bb2fd8789a00d31cee0f8a4` |

## v0.58 Logo 收录（2026-11-30）

本批 SVG 均原样保存，未重绘、未改后缀。Lobe Icons 素材继续适用随附 [MIT 文本](./licenses/lobehub.txt)，不授予 Pydantic 商标或背书。官方仓库/网站素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。MyClaw 官网品牌为 PNG；DeskFleet 仓库品牌为 PNG，未找到可核验官方纯矢量 SVG，保持空 `icon`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/pax.svg` | [Lobe Icons `pydanticai-color.svg`](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/pydanticai-color.svg) | `c01456b3818dffe22efc16362575f3ff61ff0b29f2ffb583c6f37dad2a3eca9e` |
| `assets/icons/hub.svg` | [icons8/hub `modules/web/favicon.svg`](https://raw.githubusercontent.com/icons8/hub/main/modules/web/favicon.svg) | `d99e62ad3b2ac1674eb98c3a219f1eff4c5d100cdf71d5291462249928e692d9` |
| `assets/icons/stardust.svg` | [zds-xiaoxin/stardust `assets/brand/stardust-icon-animated.svg`](https://raw.githubusercontent.com/zds-xiaoxin/stardust/main/assets/brand/stardust-icon-animated.svg) | `7052994165add1cd1b2c5d5cfbfb9f093c6d2c7d57177de2e131cd7f48df5bbc` |
| `assets/icons/doodle.svg` | [Doodle 官网 `/icon.svg`](https://www.getdoodle.app/icon.svg) | `b677cd39188c0f059c86da623771deec2f1e0dc9d4749a4d042729821289f5b3` |

## v0.59 Logo 收录（2026-12-03）

本批 PNG 原样保存，未改后缀、未矢量化。官方网站素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。未找到豆包工作可核验纯矢量 SVG，不复用豆包聊天 `icons/doubao.svg`。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/doubao-work.png` | [官网 `doubaowork_logo_390.png`](https://lf-flow-web-cdn.doubao.com/obj/flow-doubao/doubao/doubaowork_logo_390.png) | `499830ce9a68783f7be891b9db09c550ca8baf140999c272a7e1fdbf69cb2849` |

## v0.60 Logo 收录（2026-12-07）

本批 SVG / PNG 均原样保存，未重绘、未改后缀、未矢量化。官方网站/项目页素材以其来源与权利人规则为准，仓库软件许可证不自动授予商标或背书授权。SoduWork 官网品牌为 PNG，未找到可核验官方纯矢量 SVG。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/freehand.svg` | [Freehand 官方项目页 `favicon.svg`](https://microsoft.github.io/FreeHand/favicon.svg) | `d1dc05d0a29946bf085045cfd2bbff9a8d1a21503de9ae9b83263462e5611077` |
| `assets/icons/mira.svg` | [Mira 官网 `/icon.svg`](https://mira.pro/icon.svg) | `9641444d75b11df7ff9b97d8954d1badb77b8c3544b895337930b57ab4526efd` |
| `assets/icons/obvious.svg` | [Obvious 官网 `/icon.svg`](https://www.obvious.ai/icon.svg) | `1d306480626e4a406a4b5adf53b4bfa5a2a08d4524acb0b45e19738b9a0d5a6b` |
| `assets/icons/youju.svg` | [有道有据官网页面内联产品 SVG](https://ju.youdao.com/) | `65729429a4ecb1e3dad5c13a8369d59803966bac56caa88ac007c146f9957833` |
| `assets/icons/soduwork.png` | [SoduWork 官网 `logo-soduwork.png`](https://www.soduwork.ai/assets/logo-soduwork.png) | `1320ea3127c40cb16d11f0c2611053a1fb47d6be548911c244c8520cf83b6ca2` |

## v0.69 供应商目录 Logo（2026-12-18）

本批为模型 API 供应商目录补齐矢量 Logo。未重绘、未把位图改后缀。Lobe Icons 素材继续适用随附 [MIT 文本](./licenses/lobehub.txt)；Simple Icons 适用随附 [CC0 文本](./licenses/simple-icons.txt)。官方品牌与商标权仍归权利人，公开下载或图标库许可不授予商标/背书授权。Writer 官方新闻室与 AI21 图标库条目仅有 wordmark，未收录为图标。

20 条供应商沿用应用目录已核验同品牌 SVG（`沿用已核验官方品牌 SVG`），例如 OpenAI → `icons/chatgpt.svg`、Anthropic → `icons/claude.svg`、阿里云百炼 → `icons/qianwen.svg`。55 个新增文件的 Lobe / Simple Icons 源路径、字节与 SHA-256 见 [素材清单](docs/research/provider-icons-v069.json)。

## v0.70 长亭百智云 Logo（2026-12-18）

未找到可核验官方品牌 SVG（站点 `/favicon.svg` 为 Astro 默认框架标，HTML 未引用）。下列 PNG 原样保存为位图，未转换成 SVG。商标与品牌权利归北京长亭科技有限公司；公开可下载不授予商标或背书授权。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/baizhi-cloud.png` | [长亭百智云页头 `platform-logo.png`](https://baizhi.cloud/images/platform-logo.png) | `094ee91434bd595ffd1624fad17c5e1707b9c78ef9ff5850ed7dbd3b2323e3ea` |

## v0.71 Logo 收录（2026-12-21）

本批 SVG 原样保存，未重绘。Lobe Icons 素材继续适用随附 [MIT 文本](./licenses/lobehub.txt)。官方品牌与商标权仍归权利人，公开下载或图标库许可不授予商标/背书授权。Perplexity CLI 沿用已核验 `assets/icons/perplexity.svg`，不另增文件。仓库 `SakanaAI/SakanaCode` 品牌为 PNG，未当作 SVG。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/sakana.svg` | [Lobe Icons `sakana-color.svg`](https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-svg/icons/sakana-color.svg) | `a635d8f584502c97d16b7682664c2420331c770445ae181f1c2673d6d97d0f38` |

## v0.75 Logo 收录（2026-12-28）

本批 PNG 原样保存为位图，未转换成 SVG。Pi Roam 沿用已核验 `assets/icons/pi.svg`，不另增文件。Ling-Harness 未找到可核验纯矢量 SVG 或官方产品 PNG，保持空 `icon`。官方品牌与商标权仍归权利人，公开下载不授予商标或背书授权。

| 文件 | 来源 | SHA-256 |
| --- | --- | --- |
| `assets/icons/openhack.png` | [OpenHack 官网 `apple-touch-icon.png`](https://openhack.com/apple-touch-icon.png) | `05f9efae54484db236495bf530ff08cb900d9f18453b693809f1f9e782b8dd06` |
| `assets/icons/vibe-trading.png` | [Vibe-Trading wiki `icon.png`](https://vibetrading.wiki/assets/icon.png) | `bdfc907626f4c988a149f879d7adccff352ecf2d6e4d09affd6b368b2259fd1e` |

## v0.61 Logo 收录（2026-12-14）

本批未新增 SVG 或 PNG 文件。Lumo Code 沿用已核验官方 Lumo 产品标 `assets/icons/lumo.svg`，不另增文件。bubugx/lumo 与 emo-xiaoyu/Phasor 仓库图标为 PNG/ICNS/ICO，未找到可核验纯矢量 SVG，保持空 `icon`。官方品牌资产归权利人，未推定商标许可。
