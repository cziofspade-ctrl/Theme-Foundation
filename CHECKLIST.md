# Theme Foundation · Fixed / Coverage / QA Checklist

本文件是模型的设计与自检清单。  
用途：开发完成后逐项检查，发现遗漏就自行回去补设计或修代码。

## A. FIXED · 固定功能与固定基线

这些内容跨主题长期保留。能可靠写成 CSS 的已放进 `美化要求模板.css`。

### A1 世界书条目名称输入框
- [ ] 仅具体世界书条目名称输入框保留稳定可读宽度，约 `8em`。
- [ ] 不扩散到关键词、正文、下拉和其他输入框。
- [ ] 世界书正文内容区不得被 Foundation 压成半宽。
- 关键目标：`#WorldInfo .world_entry .WIEntryTitleAndStatus textarea[name="comment"]`

### A2 AI 助手消息操作区
- [ ] AI 消息编辑 / 复制 / 删除 / 更多等操作区位于消息底部。
- [ ] 原生显隐与功能正常。
- [ ] 底部区域内具体位置、造型、颜色和排列可以随主题重新设计。
- 关键目标：AI 消息内 `.mes_buttons` / `.mes_edit_buttons`

### A3 思维链
- [ ] 折叠前形态有设计。
- [ ] 展开后形态有艺术化设计。
- [ ] 展开 / 收起有动画。
- [ ] 展开内容内部可滚动，滚动条主题化。
- [ ] 最大高度基线：`min(56vh, 530px)`。
- [ ] 编辑按钮保留并放在合理位置。
- [ ] 可按主题设计 thinking / done / hidden 等状态，但不得破坏原生状态语义。
- 关键目标：`.mes_reasoning_details`、`.mes_reasoning`、`.reasoning_edit_textarea`、`.mes_reasoning_actions`

### A4 QR 助手
唯一跨主题硬要求：
- [ ] QR 展开 / 收起不得带动聊天正文上下跳。
- [ ] 不因为 QR 修复而锁死输入区最高高度。
- [ ] 输入区仍可因主题设计调整高度。
- [ ] 不强制 QR 透明、固定宽高、固定材质或固定按钮排列。
- [ ] 除正文稳定外，尽量保留 QR 插件原生行为。
- 识别：`#qrq-auto-shrink-style-tag`、`#qr--bar`、`#send_form`

### A5 预设条目
- [ ] 按钮间距默认使用 SillyTavern 原生。
- [ ] 条目间距默认使用原生；具体主题可为视觉需要修改。
- [ ] 长名称不得把操作按钮挤飞，名称需在自身可用区域合理截断。
- [ ] 条目背景框必须重新设计，不保留默认灰 / 黑底。
- [ ] 不为了清底板而擅自重写整套预设布局。
- [ ] 名称旁状态 / 类型图标纳入主题配色，不残留不合适的默认白色。
- 关键目标：`#completion_prompt_manager_list`、`.completion_prompt_manager_prompt`、`.completion_prompt_manager_prompt_name`、`.prompt_manager_prompt_controls`、`.prompt_manager_prompt_tokens`

### A6 UI 操作图标
- [ ] 顶部和内部 UI 图标都进入小尺寸体系。
- [ ] 约 14px 为主要视觉基准，次级可更小，发送等少数重点可略大。
- [ ] 视觉图标无多余原生边框；颜色由主题统一设计。
- [ ] 点击区不能因为图标变小而难点，尤其移动端。
- [ ] 不影响头像、图片、Emoji、正文媒体和用户内容。

### A7 原生 UI 光影
- [ ] 清除已确认 UI 控件的原生 `drop-shadow` / `text-shadow`。
- [ ] 不用粗暴全局 `filter:none` 误伤内容。
- [ ] 主题若需要光影，可以重新主动设计。

### A8 顶栏阴影
- [ ] 清除酒馆顶部导航默认下阴影；主题需要时再自行添加。

### A9 滚动条
- [ ] 横向 / 纵向都保持细线结构。
- [ ] Chromium / WebKit 约 5px。
- [ ] Firefox `thin`。
- [ ] 颜色、hover / active 由主题设计。

### A10 普通数值滑杆
- [ ] `input[type="range"]` 与 `.neo-range-slider` 普通轨道约 2px。
- [ ] 滑块、填充、颜色和动效由主题设计。
- [ ] 不破坏键盘、拖动和真实数值。
- [ ] jQuery UI / Zen / 双向 Range 等脚本几何组件不粗暴套普通规则。

---

## B. COVERAGE · 每套主题必须覆盖的原生视觉

这些不是第一创意优先级，但**不能漏**。具体视觉答案开放。

### B1 原生灰 / 黑灰标题
必须覆盖：
- [ ] `.standoutHeader`
- [ ] `.inline-drawer-header`
- [ ] `#extensions_settings .inline-drawer-toggle.inline-drawer-header`
- [ ] `#extensions_settings2 .inline-drawer-toggle.inline-drawer-header`
- [ ] `#user-settings-block h4`

检查默认灰黑渐变、默认边框和默认阴影是否仍残留。清理不等于最终必须透明。

### B2 Settings Form Controls · 设置表单控件
这里**不是**聊天底部 `#send_textarea`。

重点覆盖：
- [ ] `.text_pole`
- [ ] `select.text_pole`
- [ ] `.neo-range-input`
- [ ] 设置区 `input[type="number"]`
- [ ] 设置区 textarea / 配置字段
- [ ] hover / focus / disabled / readonly

不得大量保留酒馆原生 `var(--black30a)` 灰黑底面。

### B3 下拉菜单收起状态
- [ ] 原生 select 输入面
- [ ] 箭头
- [ ] 边框 / 字体
- [ ] hover / focus / disabled
不得保留明显原生灰框。

### B4 下拉菜单展开状态
- [ ] `option` / `optgroup` 可控部分
- [ ] Select2 弹层
- [ ] autocomplete / menu / popup 类可控展开层
- [ ] hover / selected / disabled
- [ ] 搜索框 / 多选标签
- [ ] 内部滚动条
不得保留可控的原生黑底。系统/浏览器原生不可控弹层除外。

### B5 Checkbox
- [ ] `input[type="checkbox"]`
- [ ] `input[type="checkbox"]::before`
- [ ] `input[type="checkbox"]:checked::before`
- [ ] hover / focus / disabled
必须改掉原生黑框 + 默认勾视觉，并主题化勾选反馈。

### B6 Toggle / 开关
- [ ] 酒馆 toggle / toggleable 控件与状态需要主题化。
- [ ] checked/on/off/disabled 视觉统一。

> Radio 不是当前核心强制项；插件中遇到 `input[type="radio"]` 时按同一表单语言兼容即可。

### B7 预设条目底板
- [ ] 默认灰 / 黑背景必须被主题设计替代。
- [ ] 清理底板不得顺带破坏原生布局。

### B8 Markdown 原生黑底 / 黑框
- [ ] `blockquote`
- [ ] `pre`
- [ ] `code`
清理后必须由主题重新设计，不把透明清理当成成品。

### B9 系统提示 / 报错
- [ ] error / caution / warning / validation 类系统提示框主题化。
- [ ] 与主题的文字、边界、底面和危险状态语言统一。
- [ ] 不与 Toast 混淆。

### B10 欢迎页快捷入口
必须覆盖：
- [ ] API 连接
- [ ] 角色管理
- [ ] 扩展程序
- [ ] 同区域其他快捷跳转入口
保持动作与 `data-target` 不变。

### B11 系统弹窗与 Toast
- [ ] popup / modal / overlay
- [ ] 关闭、确认、取消、危险操作
- [ ] Toast 成功 / 信息 / 警告 / 错误 / 进度
- [ ] 长内容滚动与状态反馈

---

## C. FOCUS · 第一优先级创意设计

这些不是“覆盖原生就算完成”，需要真正做方案和视觉选择。

### C1 整体艺术方向
- [ ] 已主动查看真实作品和字体样张，能指出哪些观察影响了排版与图文关系。
- [ ] 已区分灵感参考与可用素材，实际采用的照片、插画和字体已核对来源及使用条件。
- [ ] 有统一视觉语言。
- [ ] 不只是换色 + 圆角。
- [ ] 允许简单，但不能单调。

### C2 聊天主页面
- [ ] 整体背景与阅读空间
- [ ] 消息之间的关系
- [ ] 主页面构图

### C3 用户消息
- [ ] 单独设计，不直接继承原生。

### C4 AI 消息
- [ ] 单独设计，与用户消息可不同但同属一个设计世界。

### C5 AI 头像 / 名字 / 身份排版
- [ ] 头像、名字与信息层级主动设计。
- [ ] 可改变头像形状、名字位置和排版结构。

### C6 思维链
- [ ] 折叠前后都具有完整视觉。
- [ ] 展开框、内部滚动、编辑入口和动效属于设计的一部分。

### C7 输入工作区
重点只要求：
- [ ] 聊天输入框视觉
- [ ] 输入区按钮视觉
- [ ] 输入区按钮微交互
- [ ] 发送按钮动画
- [ ] `#send_textarea::placeholder` 视觉

输入辅助菜单主要保证兼容；默认快捷按钮、停止按钮、QR 外观不作为重点创意任务。

### C8 Markdown blockquote
- [ ] 属于第一梯队。
- [ ] 不能只换边框颜色。
- [ ] 可通过构图、材质、排版、文字元素、标签等形成辨识度。

---

## D. UNITY · 同类统一

- [ ] 系统控制类面板内部保持统一的背景 / 边界 / 材质语言。
- [ ] 页面 / 内容管理类面板内部保持统一。
- [ ] 两大类可以不同，但同类不能像来自不同主题。
- [ ] 顶栏、图标、设置控件、菜单、下拉形成可辨认的系统语言。

---

## E. QA · 完成度自检

### Level 1：统一与基础覆盖
- [ ] Fixed 全部保留。
- [ ] Mandatory Coverage 无遗漏。
- [ ] 同类型面板统一。
- [ ] 原生灰黑视觉没有明显漏网。
- [ ] 配色、字体、图标语言协调。
- [ ] 层级没有依赖大量不同颜色堆叠。

### Level 2：动画与微交互
展示区可更积极：
- [ ] 聊天 / 用户消息 / AI 消息 / 输入区 / 思维链有适当动画与巧思。
- [ ] 发送按钮动画存在。
- [ ] 思维链开合流畅。

后台区保持安静：
- [ ] 设置 / 世界书 / 预设 / 插件 / 下拉只使用必要的小反馈。
- [ ] checkbox / toggle / hover / focus 细腻即可。

流畅性：
- [ ] 无明显卡顿或“一卡一卡”。
- [ ] 无高度抖动 / 布局跳动。
- [ ] 无流式生成反复入场。
- [ ] transition / animation 不互相打架。
- [ ] 支持 reduced motion。

### Level 3：设计巧思
优先调用 Glowup 研究：
- [ ] 是否存在适合的艺术字 / 装饰文字 / 版本号设计？
- [ ] 是否存在适合的字体 / Variable Font？
- [ ] 是否有适合的图标、SVG、pattern、grain、材质？
- [ ] 是否有值得移植的 Creative Coding / Codrops / CodePen 机制？
- [ ] 巧思是否真的适合当前主题，而非为了炫技？

原则：少量、精确、可记忆。
