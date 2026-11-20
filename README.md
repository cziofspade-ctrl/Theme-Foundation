# SillyTavern 美化母版

直接复制 `美化要求模板.css` 开发新主题。母版提供固定设计、必要功能和相邻的 `@design` 创作任务，不提供已经完成的主题视觉，也不指定统一圆角、字体、灰底、材质或按钮造型。

## 固定与开放的边界

- **固定设计**：预设条目保持“名称｜操作｜Token”紧凑三分区，名称只在自己的列内省略；操作列为图示四个小按钮预留空间，原生三按钮也适用，不凭空添加复制功能。按钮不套全局大点击方块，可微调行高/列距。世界书名称保留 `min-width: min(8em, 100%)`，其他按钮自由排列。已核实的 UI 图标以约 14px 为基准，点击区独立；横纵滚动条约 5px，Firefox 为 `thin`。
- **固定清理**：定向移除原生操作图标投影与顶栏阴影，不全局清除图片、头像、正文或插件滤镜。新主题可以主动设计光影。标题、预设、代码/引用的透明底面仅用于清理；每个面板和容器的背景、材质、透明度与层次都必须重新决定。
- **固定功能**：QR 自动折叠时脱离布局流，聊天不随开合移动；保留输入、点击、横向滚动和关闭自动折叠后的原生行为。思维链保留标题、耗时、状态、开合、编辑与内部滚动。消息操作沿用底部操作带和正文避让，允许重新设计构图，但操作/编辑/更多/翻页与原生显隐关系不能丢失。拖动、排序、开关、键盘与滑杆行为继续由酒馆负责。
- **自由设计**：其余视觉必须认真设计，不能以沿用母版或原生样式代替完成。精致、协调不等于极简或少装饰；允许复合风格、特殊排版、字体组合、插画、纹理与复杂而协调的装饰。

## 创建新主题

1. 复制母版为 `我的主题.css`，复制颜色配置并设置主题名称。
2. 先确定整体艺术方向：概念、色彩、字体、材质、图标、组件、空间密度与动画语言。
3. 完成第一梯队：聊天主页面、用户消息、AI 消息、AI 头像/姓名/身份信息、思维链、输入工作区、Markdown 引用框。不能仅换色、字体、圆角或边框。
4. 完成第二梯队：导航/面板/设置、全部菜单与下拉、角色/Persona、预设/世界书、欢迎页、代码/表格/媒体、弹窗/Toast/加载与空状态。原生 select、Select2、自动完成分别设计收起面、弹出面、选项、搜索、多选标签与各状态。
5. 完成第三梯队：表单、滑杆、标签、按钮及微交互。展开/收起/弹出/折叠要有主题化动态反馈，并支持减少动态效果；不能将所有时长设为零就算完工。

在对应模块直接修改，不在文件末尾堆叠覆盖。母版没有指定视觉答案的区域，应由设计 AI 主动提出和实现创意。无需为了系统原生下拉弹层的 CSS 限制重写酒馆组件，如实说明即可。

可直接交给 AI：

> 以 `我的主题.css` 为工作底稿，主题方向是〔填写〕。先建立艺术方向，再按三梯队完成相邻 `@design`。保持固定的小图标、细滚动条、预设三分区、世界书名称保护与功能关系；其余视觉主动重新构思，不将透明清理或原生外观当成成品。允许清单之外的创意。更新主题颜色配置，运行必要轻量工程检查，导出 CSS 与 JSON。除非我明确要求，不启动浏览器、截图或大量交互验收；视觉效果由我实机验收。

欢迎页有两组入口：1.19.0 的 API/角色管理/扩展按钮在 `welcome.html` 的 `drawer-opener` 中；`.welcomePanel .welcomeShortcuts` 则包含文档、社区与临时聊天。两组都须设计，不修改动作和 `data-target`。

## 导出 CSS 与 JSON

需要 Node.js 18+，无须安装依赖。在项目目录执行：

```sh
# 默认读取母版和 theme.config.json，生成 dist/theme.css 与 dist/theme.json
node scripts/export-theme.mjs

# 完成设计的副本与配色配置
node scripts/export-theme.mjs "我的主题.css" "我的主题.config.json" "dist/我的主题"

# 仅导出 CSS
node scripts/export-css.mjs "我的主题.css" "dist/我的主题.css"

# 快速工程自检
node scripts/export-css.mjs --self-test
node scripts/export-theme.mjs --self-test
```

CSS 导出器只移除 `@design` 多行任务注释，保留普通技术注释及所有有效规则，并验证去注释前后规则的词法等价。JSON 构建器复用同一导出结果，验证 JSON 可解析且内嵌 `custom_css` 与正式 CSS 相同。任务只留在开发母版，正式文件无须手工清理。

`theme.config.json` 仅预填名称，不预制灰色主题。颜色字段可选；省略时由 SillyTavern 1.19.0 的导入合并逻辑保留当前主题对应颜色。完成的新主题应显式填写所需配色，发布可独立复现的完整配色时填写全部十项。字段值使用 `rgba(r, g, b, a)`，不要填写 CSS 变量、hex 或 `null`。

| JSON 字段 | 原生颜色变量 / 用途 |
| --- | --- |
| `main_text_color` | `--SmartThemeBodyColor`，正文 |
| `italics_text_color` | `--SmartThemeEmColor`，斜体 |
| `underline_text_color` | `--SmartThemeUnderlineColor`，下划线 |
| `quote_text_color` | `--SmartThemeQuoteColor`，引用 |
| `blur_tint_color` | `--SmartThemeBlurTintColor`，面板 |
| `chat_tint_color` | `--SmartThemeChatTintColor`，聊天 |
| `user_mes_blur_tint_color` | `--SmartThemeUserMesBlurTintColor`，用户消息 |
| `bot_mes_blur_tint_color` | `--SmartThemeBotMesBlurTintColor`，AI 消息 |
| `shadow_color` | `--SmartThemeShadowColor`，阴影 |
| `border_color` | `--SmartThemeBorderColor`，边框 |

例如配置可写为 `{"name":"我的主题","main_text_color":"rgba(25, 30, 35, 1)","quote_text_color":"rgba(85, 105, 120, 1)"}`，其余颜色继续由设计者补齐。复杂材质可以使用独立 CSS 色值，不强制所有颜色绑到同一变量。普通双引号中的文本没有独立 DOM 时，纯 CSS 不能自动识别；可用 `q`、专用标记或另行渲染扩展。

在 SillyTavern 用户设置的 UI 主题区域导入生成的 JSON，再选中该主题。也可将正式 CSS 粘贴到 Custom CSS，替换旧主题；仅粘贴 CSS 不会应用 JSON 配色。母版加载在原生样式之后，无参考 CSS、远程字体或图片依赖。不要与旧主题叠加。

## 版本与轻量检查

源码接口基于 [SillyTavern 1.19.0](https://github.com/SillyTavern/SillyTavern/tree/7e8663cd9c184a550b37238218bdd32c6efc68e9)。QR 自动折叠接口基于 [QR 助手 6.1.3](https://github.com/uhhhh15/QR/tree/5dfa81f421b8dce6e5d597e5bc11895ccad50665)：存在 `#qrq-auto-shrink-style-tag` 且无 `body.qra-disabled` 时接管布局；未安装助手也能使用其他部分。开启后 QR 展开会覆盖输入栏上方的一小段聊天区域，不改变聊天位置。

2026-11-21 已通过：CSS 基础词法/括号与固定规则检查、CSS 导出器 14 项 self-test、JSON 构建器 12 项 self-test；22 组设计任务注释全部移除，普通技术说明保留。名称配置、部分配色、完整配色三种 JSON 生成/解析及原生导入合并逻辑检查通过，内嵌 CSS 与正式文件相等。此处不代表完整 CSS 语义或视觉验收。

日常只运行必要轻量工程检查。不要求浏览器逐页检查、截图对比、多分辨率或完整视觉回归，也不因缺少视觉检查阻塞提交。

**视觉效果待用户实机验收。** 重写后的完整酒馆/QR 交互、不同平台和其他版本未实测；旧版隔离测试记录不能视为新版的视觉验收结果。原生系统选择弹层、iframe/Shadow DOM 和媒体控件存在平台限制。

## 旧版恢复

重写前提交：[`77391b3`](https://github.com/cziofspade-ctrl/Theme-Foundation/commit/77391b35f1e77ec240aec08c31abee7deecce6d6)。完整备份保存在分支 [`archive/pre-rewrite-2026-11-21`](https://github.com/cziofspade-ctrl/Theme-Foundation/tree/archive/pre-rewrite-2026-11-21)，包含旧 CSS、README、两个导出器和配色配置。

`theme-foundation-legacy-v1` 标签尚待补建，目标为上述提交；经用户确认先使用备份分支完成重写。可切换该分支取回完整旧版本，新 main 不保留 `old.css` 或备份目录。
