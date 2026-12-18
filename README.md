# SillyTavern Theme Foundation v2

一个用于 SillyTavern 主题设计的轻量母版。

它不提供固定“审美答案”，也不试图重写酒馆全部布局。它把工作拆成四层：

- **Foundation CSS**：长期固定的功能与视觉基线。
- **CHECKLIST**：Fixed / Mandatory Coverage / Creative Focus / QA 自检。
- **SOP**：从想法、视觉研究、方案发散到代码实现与自检的完整协作流程。
- **Export**：导出干净 CSS 与 SillyTavern 可导入 JSON。

## 使用方式

1. 先阅读 [SOP.md](./SOP.md)。
2. 复制 `美化要求模板.css` 为新主题工作稿。
3. 用户只需要提供一个风格方向、关键词或参考图。
4. AI 先主动查看真实作品，寻找排版灵感、可用照片和字体，再提出方向，暂不写 CSS。参考供设计时取舍，生成图片按需进行（见 [SOP §4.1](./SOP.md#41-主动寻找真实参考)）。
5. 大方向确认后，重点区域逐个给 2~3 个视觉方案。
6. 视觉确认完成后，AI 自行实现代码。
7. 完成后运行 [CHECKLIST.md](./CHECKLIST.md)，自行补漏和修复。
8. 运行轻量工程检查并导出 CSS / JSON。
9. 最终视觉由用户验收。

## Chat / Codex 工作流

默认建议：
- 前半段视觉研究、方向发散、方案选择与深化使用 **Chat**；
- 进入仓库实现、工程自检、Coverage / QA 与导出后使用 **Codex**。

全程使用 Codex 也可以。AI 应根据当前阶段主动建议是否切换，但不把模式切换设成阻塞条件，也不得假装自己已经静默切换到另一个独立视图。跨工作流时应提供简短交接包，避免重复询问用户已经确认过的视觉决策。

## 设计原则

**创新优先；稳定与兼容同样重要。**

SillyTavern 原生 DOM、响应式、脚本和布局通常经过最多实际环境验证，因此默认优先保留。  
但“原生优先”不是“禁止创新”：如果结构性改动能明显提升当前主题，AI 可以先向用户说明收益与兼容成本，得到同意后再改。

需要创意、视觉巧思、字体、图标、材质或实验性视觉机制时，优先使用用户的 **Glowup** Skill，并主动研究真实案例与资源，而不是只靠默认 UI 套路。

## 文件

- `美化要求模板.css`：固定 CSS + 相邻 `@design` 提示。
- `SOP.md`：设计工作流。
- `CHECKLIST.md`：模型自检清单。
- `theme.config.json`：主题名称与可选 SillyTavern 颜色字段。
- `scripts/export-css.mjs`：移除 `@design` 注释并导出 CSS。
- `scripts/export-theme.mjs`：生成 CSS + SillyTavern JSON。

旧版本不放在 main 中展示，保留在 archive 分支。

## 导出

需要 Node.js 18+，无额外依赖。

```sh
# 工程自检
node scripts/export-css.mjs --self-test
node scripts/export-theme.mjs --self-test

# 导出默认母版
node scripts/export-theme.mjs

# 导出具体主题
node scripts/export-theme.mjs "我的主题.css" "我的主题.config.json" "dist/我的主题"

# 仅导出 CSS
node scripts/export-css.mjs "我的主题.css" "dist/我的主题.css"
```

CSS 导出器会自动删除所有包含 `@design` 的设计任务、流程提示和自检注释，不改写 CSS 规则。普通注释只应用于真正需要随主题长期保留的维护说明（例如兼容原因、特殊 selector 原因）；冗长设计指导必须使用 `@design`，避免进入最终成稿。

## JSON 颜色字段

`theme.config.json` 至少需要 `name`。以下字段可按具体主题填写：

- `main_text_color`
- `italics_text_color`
- `underline_text_color`
- `quote_text_color`
- `blur_tint_color`
- `chat_tint_color`
- `user_mes_blur_tint_color`
- `bot_mes_blur_tint_color`
- `shadow_color`
- `border_color`

颜色值使用 `rgba(r, g, b, a)`。

## 测试政策

默认只运行必要轻量工程检查：
- CSS / 导出脚本自检
- JSON 生成与解析
- Fixed / Coverage 清单
- 必要冒烟测试

不强制浏览器逐页巡检、自动截图、多分辨率完整视觉回归或大量组合交互测试。低成本的单页 spot-check 可以做；最终视觉由用户验收。
