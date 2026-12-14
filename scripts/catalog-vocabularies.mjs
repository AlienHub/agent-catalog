/** Controlled vocabularies for catalog type and svg_status. Keep in sync with docs/catalog-conventions.md. */

export const TYPE_SYNONYMS = {
  'AI 智能体': '通用任务 Agent',
  '通用智能体': '通用任务 Agent',
  '通用 AI Agent': '通用任务 Agent',
  'AI 写作': '写作助手',
  '语音音频': '语音与音频生成',
  '编程与通用 Agent': 'AI 编程',
};

export const ALLOWED_TYPES = Object.freeze([
  'AI IDE',
  'AI 业务自动化',
  'AI 代码审查',
  'AI 安全测试',
  'AI 工作流与自动化',
  'AI 应用构建',
  'AI 搜索',
  'AI 搜索与研究',
  'AI 文档与知识库',
  'AI 浏览器',
  'AI 测试',
  'AI 游戏创作',
  'AI 演示与设计',
  'AI 网站创作',
  'AI 编程',
  '健康信息助手',
  '写作助手',
  '办公助手',
  '办公智能体',
  '内容总结',
  '图示创作',
  '图像与视频生成',
  '图像生成',
  '智能体与工作流',
  '本地模型工具',
  '桌面AI客户端',
  '提示词管理',
  '数字人视频',
  '会议转写',
  '演示文稿',
  '知识与笔记',
  '知识库与工作流',
  '知识管理',
  '研究助手',
  '视频生成',
  '角色对话',
  '设计创作',
  '翻译助手',
  '语音与音频生成',
  '营销创作',
  '通用任务 Agent',
  '通用助手',
  '音乐生成',
  '音视频生成',
  '音视频编辑',
]);

const SVG_PRESENT = /^(?:已验证 SVG · (?:官方素材|图标库)|沿用已核验官方品牌 SVG|已收录 SVG)/;
const LEGACY_SVG_STATUS = new Set(['available', 'unavailable']);

export function assertSvgStatus(app, assert) {
  const { id, icon, svg_status: status } = app;
  assert(!LEGACY_SVG_STATUS.has(status), `Legacy svg_status: ${id}=${status}`);
  if (!icon) {
    assert(status.startsWith('缺失'), `Empty icon needs 缺失 svg_status: ${id}`);
    return;
  }
  if (icon.endsWith('.png')) {
    assert(status.includes('PNG') && status.includes('未收录 SVG'), `PNG format status: ${id}`);
    return;
  }
  if (icon.endsWith('.svg')) {
    assert(SVG_PRESENT.test(status), `SVG svg_status: ${id}=${status}`);
  }
}

export function canonicalType(type) {
  return TYPE_SYNONYMS[type] ?? type;
}
