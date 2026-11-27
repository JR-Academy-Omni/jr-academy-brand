# JR Craft · 匠人设计规范（数值与组件）

JR Craft 是匠人学院**唯一**的视觉系统（owner 2026-10-29：“design system 只保留目前匠人的设计风格，之前的 neo brutalism 风格去掉”）。品牌基础（Logo、牛小匠、语气、子品牌隔离）在 `DESIGN.md`；本文定义所有数值和组件。

适用：jiangren.com.au 全部公开页（首页、内容页、岗位页、产品与营销页、活动页）、“看清自己”主入口、登录后学习空间与 CareerOS 网页端、网页内的 AI 对话、邮件、课件与讲座 deck（`COURSE_DESIGN.md`）、海报与社媒图（`POSTER_DESIGN.md`）、电子书与 campaign 页、视频画面。

不适用：
- CareerOS 桌面版（`jr-ai-learning/DESIGN.md`）
- 子品牌产品（UniMate、考证匠、职聘，各自的设计系统，见 `DESIGN.md` §8）
- 邮件主按钮的形状（暂按 `DESIGN.md` §6.2 的 2026-10-19 规则，见 §11）

Owner 决定（2026-10-27）：
- “很像 Airbotix，只改几处”
- 主按钮用 Airbotix 的浅珊瑚（同日先定深珊瑚，owner 觉得太深，改回浅色）
- “稍微成人科技”
- AI 对话（SSE）和流程图虚线动画是常用组件，需要定义清楚

此前克制版（只留珊瑚、无五色）被评“很丑”，已作废。

## 0. 唯一真相源

| 内容 | 文件 |
| --- | --- |
| 品牌基础（Logo、牛小匠、语气、子品牌） | `jr-academy-brand/DESIGN.md` |
| 规范（本文） | `jr-academy-brand/WEB_DESIGN.md` |
| 课件与课程物料 | `jr-academy-brand/COURSE_DESIGN.md` |
| 海报与渠道图片 | `jr-academy-brand/POSTER_DESIGN.md` |
| 数值 token | `jr-academy-brand/tokens/jr-craft.css`（前缀 `--jc-`，唯一一套 token） |
| 组件参考样式 | `jr-academy-brand/styles/jr-craft.css`（类名前缀 `jc-`） |
| 可视化展示页 | `jr-academy-brand/index.html`（浏览器直接打开；旧链接 `jr-craft.html` 自动跳转到这里） |
| 图片资产库 | `jr-academy-brand/assets.html` |
| 字体文件 | `jr-academy-brand/assets/fonts/jr-craft/`（含 OFL 授权） |
| Logo | `jr-academy-brand/assets/logo/`（按 `DESIGN.md` §7.2 选文件） |
| 产品决定与页面范围 | `docs/prd/CAREEROS_WEB_PRD.md` §0.1.10 与 `docs/prd/careeros-web/*` |

代码只引用 `--jc-` token，不手写 hex。新值先加到 `tokens/jr-craft.css`，再使用。

## 2026-11-27 · 综合 SEO/SEM 3D 展示与转化落地页规范（JR Craft × 3D Showcase）

适用于高价值职业方向、旗舰服务总览及综合 SEO/SEM 获客转化页（现行官网域统一 `https://jracademy.ai`；已落地基准页面：`/fde`、`/ai-engineer`、`/learn/ai-engineer`、`/career-impact-map`、`/ai-new-jobs` 及对应 `/en/*` 双语页）。

核心原则：**主体内容延续 JR Craft（`--jc-canvas` 暖白底、`1440px` 容器、`--jc-primary` 珊瑚胶囊 CTA、`--jc-r-card` 圆角细边），在关键岗位认知、工程架构与信任证据节点嵌入「纯 CSS + 轻量 2D Canvas 的 3D 交互展示舞台」**，不引入 Three.js / WebGL 重型运行时。

### A. 全幅 3D 展示首屏（按页面主题定制，禁止每页千篇一律套 3D 地球）

- **空间结构**：深空背景 `#0d0b1c` + 极光渐变光晕 + 3D 透视滚动网格地面（`rotateX(64deg)`）+ 左侧鼠标微视差内容台（`rotateX/Y ±4–5deg`）+ **右侧按页面主题定制的 3D 视觉原型**。
- **右侧 3D 视觉选型原则（拒绝一页一个星球）**：
  - **跨国市场 / 驻场交付页**（如 `/fde`、`/ai-engineer`）：3D 点阵地球（悉尼主锚点连全球）+ 椭圆轨道环绕真实岗位/Offer 胶囊卡。
  - **职业暴露 / 风险象限评估页**（如 `/career-impact-map`）：3D 等距倾斜四象限雷达板（`rotateX(50deg) rotateZ(-32deg)`）+ 扫描光环 + 按暴露度与增长率升起的 3D 光柱与样本读数条。
  - **新增岗位 / 方向集合页**（如 `/ai-new-jobs`）：3D 扇形堆叠全息岗位卡组（`HoloDeck`，点击或轮播切换轨道把对应卡片推到前景）。
  - **工程路线 / 技术体系页**（如 `/learn/ai-engineer`）：3D 分层技术架构舞台（`L1–L6` 立体栈）。
- **信息层级**：独立成行眉标（`display: flex; width: fit-content;` 防止与下方铭牌同排碰撞）→ 立体挤出铭牌（白底 + 金黄叠层厚边 + 红色立体主词）→ 正式 SEO `H1`（必须为已确认的正式主题/课程名）→ 具体导语 → 主/次/锚点 CTA → 3 项可核验核心事实指标。
- **夜间区块与持续动效例外**：本范式允许单页出现 **2–3 个深空展示段**（典型节奏：3D 展示首屏 + 1 个深色 3D 架构/分层塔 + 结尾深色转化条），但必须与 `--jc-canvas` 浅色阅读区交替出现，禁止整页深黑。
- **降级与性能**：`prefers-reduced-motion: reduce` 时全部静止；`≤1023px` 关闭鼠标视差，移动端改为紧凑上下排布避免遮挡。

### B. 四类可复用 3D 交互模块（必须承载真实信息，不做纯装饰）

1. **3D 倾斜转化与自测卡（`Tilt3DCard`）**：`perspective: 1200px`，桌面指针微倾（`maxTilt: 4–5deg`）叠加角落微光；触摸屏与减少动效自动退化为静止卡片。
2. **3D 透视生产系统架构图（System Design 3D）**：多泳道节点 + SVG 正交连线 + 自动/点击步进高亮；`1221–1560px` 视口按比例缩放（如 `0.76`）防右栏裁切，移动端容器内横向可滚。
3. **3D 分层分工塔（如 L0–L6 七层塔、T1–T4 职业暴露分层塔、01–03 岗位轨道塔）**：轻度透视堆叠（`rotateX(8deg) rotateY(-4deg)`）配合切换按钮与一键联动筛选，焦点层 `translateZ` 抬升。
4. **3D 证据舞台与无文字氛围图**：真实打码 Offer、作品集目录树、实拍导师与课堂视频优先用 DOM 卡片承载；辅助 3D 氛围插画须严格无可读文字、无伪 Logo、无伪 UI。

### C. SEO × SEM 平衡、转化闭环与展示红线

- **SEM `?who=` 零闪烁与 Canonical 锁定**：服务端读取 `searchParams` 直出匹配文案与高亮状态，`<link rel="canonical">` 始终保持干净无参 `https://jracademy.ai` URL。
- **结构化数据与双语纯洁度**：输出与可见内容 1:1 同步的 `WebPage` / `ItemList` / `Person` / `FAQPage` / `BreadcrumbList`，英文页正文与 JSON-LD 强制零中文字符泄漏。
- **诊断直通咨询与手机端避让**：能力自测与诊断摘要可一键带入 `POST /quote` 咨询弹窗；`≤767px` 悬浮快捷条须同时避让底部导航与右下角双 FAB（`bottom: calc(74px + env(safe-area-inset-bottom)); left: 12px; right: 124px; z-index: 45;`）。
- **内容红线**：严格遵守 2026-10-30 全局规则，**禁止在用户可见界面显示“示例”“虚构”“模拟数据”“本地联调”等标签**（取代旧 §4.3 标“示例 · 虚构”的写法）；所有报价、薪酬、岗位与 Offer 均来自已核实数据源，不承诺就业或薪资。

## 2026-10-28 · 红色背景文字规则（Owner 已确认）

红色、珊瑚红、鲑红及红色渐变背景上的全部文字使用白色，包含标题、正文、金额、标签和链接。复用 `--jc-on-primary` 或 `--jc-on-gradient`，不得使用黑色、深墨或深棕色。此规则覆盖组件和局部页面的旧配色。按实际承托文字的背景判断：暖白、奶油或白色内容卡仍用深色正文；嵌在红底区域里的白底卡片沿用白底正文规则；不得为了保留黑字把红底偷偷改成白底。邮件的写法与收件验收见 `DESIGN.md` §6.3。

## 1. 和 Airbotix 的关系

底子照搬 Airbotix（`~/Documents/sites/airbotix-ai/DESIGN.md`、`airbotix/src/index.css`）：
- 暖白底
- 五个饱和色，五色淡底区块轮换
- 135° 渐变卡与同色光晕
- 圆角 24／32／40
- 胶囊按钮、贴纸、波浪线、背景大圆

只改这些：

| 项 | Airbotix | JR Craft |
| --- | --- | --- |
| 按钮 | 48px 胶囊，珊瑚底白字 | 32／40／48px 胶囊（48 只给营销页首屏主按钮）；主按钮 Airbotix 浅珊瑚 `--jc-primary` #FF7A66 配粗体白字 `--jc-on-primary` |
| 首屏字号 | 96px | 64px（手机 40px）；区块标题 40px |
| 渐变卡文字 | 白字 | 白字 `--jc-on-gradient`，阳光黄卡用深墨（同 Airbotix；owner 2026-10-28：“红色背景下黑色的字很不好”） |
| 五色含义 | 课程类别 | 五类差距：技能、证据、经验、表达、定位 |
| 字体 | Plus Jakarta Sans + Caveat | JR Craft（Bricolage Grotesque + DM Sans），等宽 JetBrains Mono，无手写体 |
| 个性元素 | 每屏 ≤2，含儿童角色 | 每屏 ≤1，无儿童角色；产品界面里不用贴纸 |
| 成人科技感 | — | 新增夜间区块 `--jc-night`、点阵网格、等宽技术标签、产品界面卡片圆角 20px 加细边 |
| 区块间距 | 120–160px | 96px（手机 64px） |
| 数字卡 | 学生、学校数字 | 只放可核对的产品事实 |

## 2. 颜色

**匠人品牌珊瑚 = `#FF7A66`**（owner 2026-10-27：匠人的珊瑚换成 Airbotix 浅珊瑚），取代旧的 `#FB6A4A`。它同时是 `--jc-coral`（技能色）和 `--jc-primary`（主按钮）；需要珊瑚色文字时用 `--jc-coral-deep` `#C63D29`。官网代码里写死的 `#FB6A4A` 按页面迁移时换掉。

### 2.1 五色对应五类差距

全站固定，不按页面临时换色。

| 差距 | 填充 | 文字（深版） | 淡底 | 渐变 / 光晕 | 典型内容 |
| --- | --- | --- | --- | --- | --- |
| 技能 | `--jc-coral` | `--jc-coral-deep` | `--jc-wash-coral` | `--jc-grad-coral` / `--jc-shadow-coral` | 课程、Lab、30 days |
| 证据 | `--jc-sky` | `--jc-sky-deep` | `--jc-wash-sky` | `--jc-grad-sky` | 作品档案、证书、CareerOS |
| 经验 | `--jc-mint` | `--jc-mint-deep` | `--jc-wash-mint` | `--jc-grad-mint` | P3、黑客松 |
| 表达 | `--jc-sunshine` | `--jc-sunshine-deep` | `--jc-wash-sunshine` | `--jc-grad-sunshine` | 模拟面试、项目故事 |
| 定位 | `--jc-bubblegum` | `--jc-bubblegum-deep` | `--jc-wash-bubblegum` | `--jc-grad-bubblegum` | 看清自己、选方向、1v1 |

- 五个饱和色只做填充（卡片、色块、图标底、进度），**不做文字色**。文字用对应的 `-deep`，在 `--jc-canvas` 和对应淡底上都 ≥4.5:1。
- 颜色帮助扫读，含义靠文字：每个色块旁边都有“技能／证据……”字样。
- 无法对应差距的内容（公司介绍、FAQ、关于）用中性：`--jc-canvas`、`--jc-surface`、`--jc-ink`。

### 2.2 中性与夜间

- **底色**：页面 `--jc-canvas`，卡片和输入框 `--jc-canvas-pure`，奶油区块 `--jc-surface`，中性标签底 `--jc-surface-soft`。不用纯白做页面底。
- **文字**：标题和正文 `--jc-ink`，长段落和导语 `--jc-ink-soft`，次要文字 `--jc-slate`。`--jc-steel` 只给 18px 以上或可省略的元信息。
- **细线**：`--jc-hairline` 只做装饰和卡片边。输入框边框 2px，聚焦变 `--jc-focus`。
- **夜间（成人科技感）**：
  - 底色 `--jc-night`，文字 `--jc-on-night`，次要文字 `--jc-on-night-muted`，抬高面 `--jc-night-2`，夜间细线 `--jc-night-line`。
  - 只用在 AI、CareerOS、流程图相关区块，以及代码块。每页最多一个夜间区块。
- **主按钮**：`--jc-primary` 底配 `--jc-on-primary`，悬停 `--jc-primary-hover`。
- **焦点环**：3px `--jc-focus` 实线，间隔 3px。
- **状态色**：运行中 `--jc-status-running`、完成 `--jc-status-done`、出错 `--jc-status-error`、等待 `--jc-status-pending`。始终配图标或文字，不单靠颜色。

### 2.3 不要

- 不在正文里用饱和色写字。
- 不用紫蓝渐变、彩虹色。
- 渐变只用五个 `--jc-grad-*`，不自造。
- 一屏不超过三种饱和色同时大面积出现。分类卡网格例外，那里五色同屏是设计本身。

## 3. 字体

### 3.1 字体文件与加载

| 角色 | Token | 字体 | 文件 |
| --- | --- | --- | --- |
| 标题 | `--jc-font-heading` | JR Craft Heading = Bricolage Grotesque 700 | `assets/fonts/jr-craft/jr-craft-heading-700.ttf` |
| 正文 | `--jc-font-body` | JR Craft Body = DM Sans 400／700 | `jr-craft-body-400.ttf`、`jr-craft-body-700.ttf` |
| 等宽 | `--jc-font-mono` | JetBrains Mono（Google Fonts），回退系统等宽 | 无本地文件 |
| 中文 | 上述字体的回退 | Noto Sans SC → 苹方 → 冬青黑体 → 微软雅黑 | 系统或 Google Fonts |

- 网站用 `next/font/local` 加载 JR Craft，现有实现在 `jr-academy-web-zh/src/app/[locale]/events/eventFonts.ts`（变量 `--font-jr-craft-heading`、`--font-jr-craft-body`），要提升到根布局全站共用。
- `display: swap`，标题和正文两种都 preload。
- 中文不单独加载 Web 字体时，依赖系统字体；需要一致性时用 `next/font/google` 的 Noto Sans SC，只加载 400／700。

### 3.2 字号层级

| 角色 | Token | 大小 | 行高 | 字重 | 用法 |
| --- | --- | --- | --- | --- | --- |
| 首屏标题 | `--jc-fs-hero` | 64 → 40px | 1.06 | 700 | 营销页 H1，每页一个；字距 -0.02em |
| 区块标题 | `--jc-fs-section` | 40 → 30px | 1.12 | 700 | H2 |
| 大卡标题 | `--jc-fs-h3` | 28px | 1.15 | 700 | 渐变分类卡、重点卡 |
| 卡片标题 | `--jc-fs-card` | 22px | 1.3 | 700 | 白卡 |
| 导语 | `--jc-fs-lead` | 19 → 17px | 1.6 | 400 | 首屏与区块说明，`--jc-ink-soft` |
| 正文 | `--jc-fs-body` | 17px | 1.7 | 400 | 营销与内容页正文 |
| 产品正文 | `--jc-fs-body-app` | 15px | 1.7 | 400 | 登录后工作区、AI 对话 |
| 小字 | `--jc-fs-small` | 14px | 1.5 | 400／700 | 按钮 md、表格、标签说明 |
| 说明 | `--jc-fs-caption` | 13px | 1.6 | 400 | 来源、依据、元信息，`--jc-slate` |
| 标签 | `--jc-fs-tag` | 12px | 1.4 | 700 | Tag、贴纸 |
| 技术标签 | `.jc-kicker` | 12px | 1.4 | 500 | 等宽、大写拉丁字母，例如 `STEP 02`、`SSE`、`v1.2` |

### 3.3 中英混排规则

- 标题字体只有拉丁字形，中文自动落到回退字体。中文标题不加负字距以外的特殊处理，标题字距统一 -0.01 到 -0.02em。
- 拉丁大写加宽字距（`--jc-tracking-label`）只用于纯英文标签；中文 eyebrow 不加字距、不大写。
- 中文正文行高 1.7，比纯英文更松。正文每行约 36–40 个汉字（约 65 个拉丁字符宽）。
- 中英文之间加半角空格（“用 SQL 复现”）；中文句子用全角标点。
- 数字、版本号、时间、命令用等宽（`.jc-mono`）时才对齐；正文里的数字保持正文字体。
- 等宽字体只排拉丁字符、数字和代码，**不排中文**。等宽字体没有中文字形，会显示成方框或回退错乱。
- 标题用 `text-wrap: balance`，避免末行只剩一个字。

## 4. 文案

### 4.1 语气

- 对用户说“你”。短句。先给具体信息，再解释。
- 像一个有经验的工程师或职业导师在跟你说话：直接、具体、不夸张。
- 成人科技感来自精确：写具体的岗位、技能、命令、时间，而不是形容词。

### 4.2 按钮和链接

- 写会发生什么：“看看我适合什么”“保存我的档案”“申请 CareerOS 试点”“对照我的情况”“继续学”。
- 不写“点击这里”“了解更多”“立即开始你的旅程”。
- 一个视图只有一个主按钮。
- CareerOS 下载按钮文案跟随真实发布状态：现在是“申请 CareerOS 试点”。

### 4.3 依据与数字

- 每个关于用户的判断都标依据，用中性 Tag：“依据：你自己说的”“来自简历”“简历 × 岗位原文”“测出来的”“作品证据”。
- 没有依据时写“做完 X 后可判断”，不写“未知”，不打分。
- 不对外展示 0–100 总分、百分位、“超过 X% 的人”。
- 数字卡只放可核对的产品事实（“6 个职业阶段”“5 类差距”）。不编学员人数、就业率、满意度。
- 示例人物、示例数据一律标“示例 · 虚构”。

### 4.4 禁止

- 不承诺就业、收入、录用、涨薪；不写“副业”。
- 模板句：“在当今快速发展的时代”“让我们一起”“无论你是初学者还是专家”“深入探讨”“全面掌握”。
- emoji 当标题或图标。
- 界面上的中文放进反引号或等宽字体。

### 4.5 AI 输出

AI 回答一律按 Markdown 渲染（标题、列表、表格、代码块、加粗），界面上不得出现 `##`、`**`、`|---|` 等原始标记。只有用户刚输入的原文和真正的代码保留原样。

## 5. 布局与节奏

- 页面容器 `--jc-container`（最大宽度 1440px，owner 2026-10-28 定；营销页、导航、学习中心统一用它），左右 `--jc-gutter`（手机至少 16px）。
- 区块上下 `--jc-section`（96px），手机 `--jc-section-sm`（64px）。
- 区块背景按 canvas → 淡底 → canvas → 淡底 轮换。淡底颜色跟这一段讲的差距类型走（讲经验就用薄荷淡底）。
- 每页至少一个“鲜艳时刻”：渐变分类卡、渐变推广条或淡底区块。
- 每页最多一个夜间区块，一般放在 AI、CareerOS 或流程介绍段。
- 点阵网格 `.jc-dots` 只做背景，用在首屏或夜间区块，不和背景大圆同屏。
- 产品界面（登录后、AI 对话、流程图）更紧凑：卡片 `--jc-r-app`（20px）、细边、无彩色光晕、正文 15px。

## 6. 组件

类名见 `styles/jr-craft.css`，展示见 `index.html`。生产代码（`jr-academy-web-zh`，styled-components）按同样结构和 token 实现，不复制 hex。

### 6.1 Eyebrow `.jc-eyebrow`

标题上方的小标签，13px 粗体，颜色跟区块差距类型（`--jc-eyebrow--sky` 等）。纯英文时加 `.jc-eyebrow--latin`（大写＋字距）。中文不大写、不加字距。

### 6.2 Button `.jc-btn`

**尺寸**：
- `--sm` 32px（卡片内、表格行）
- 默认 40px
- `--lg` 48px（只给营销页首屏主按钮，每页一个）
- 手机上点击区域不小于 44px

**样式**：
- `--primary`：Airbotix 浅珊瑚底配粗体白字，与 Airbotix 一致（owner 2026-10-27 选定白字，认为深墨字难看）；悬停变 `--jc-primary-hover` #FF5C46 并上移 2px。白字对比度 2.6:1（悬停 3.0:1），低于 4.5:1，是 owner 认可的例外：按钮字保持 700 粗体、不小于 13px，不在按钮里放说明性长文案。
- `--secondary`：透明底 2px 深墨边，悬停反白。
- `--on-color`：彩色卡和渐变条上用，暖白底深墨字。
- `--text`：低优先级的下划线文字按钮。

**状态**：
- 禁用：`disabled` 或 `aria-disabled`，透明度 45%。
- 加载：`aria-busy="true"`，左侧出现旋转圈，不能重复提交。
- 焦点：3px `--jc-focus` 外描边。

### 6.3 Tag 与 Chip `.jc-tag` `.jc-chip`

- **Tag**：12px 粗体胶囊。五类差距用 `--skill`、`--evidence`、`--experience`、`--expression`、`--position`。中性 Tag 用于依据和“示例 · 虚构”。
- **Chip**：可点的快捷选项或筛选，36px 高，2px 细边。选中态 `aria-pressed="true"`，深墨底。

### 6.4 Sticker `.jc-sticker`

旋转 −3°（`--alt` 为 2°），4px 硬阴影，阳光黄默认。

- 只用在营销页的“新课”“报名中”“热门”标记，每屏最多一个。
- 产品界面、AI 对话、表单里不用。
- 文字必须真实：没开班不写“报名中”。

### 6.5 Squiggle `.jc-squiggle`

首屏标题里一个关键词下的珊瑚波浪线，每页最多一次。不和贴纸同屏。

### 6.6 Section band `.jc-band`

- 区块容器，背景修饰类：`--surface`、`--coral`、`--sky`、`--mint`、`--sunshine`、`--bubblegum`、`--night`。可叠加 `.jc-dots`。
- 区块头 `.jc-band__head` 依次放 eyebrow、标题、导语。
- 背景大圆 `.jc-blob` 用淡底色，只做装饰，`aria-hidden`。

### 6.7 Category card `.jc-cat`

渐变分类卡，一类差距一张。

- **外观**：圆角 40px，同色光晕，最小高 300px（手机 240px），悬停上浮 8px、底部大圆放大。
- **结构**：
  1. 标签：所属分类，例如“学技能”
  2. 标题：产品名，是真实链接文字
  3. 一句描述
  4. 行动胶囊（`.jc-cat__cta`）
- 字用白色 `--jc-on-gradient`；阳光黄（表达）卡用深墨 `--jc-ink`。行动胶囊白字配 25% 白底。
- 只放在营销页和首页的产品一览，产品界面不用。

### 6.8 Content card `.jc-card`

- **营销页白卡**：圆角 24px、轻阴影、内边距 28px，可点时上浮 4px。可带 48px 图标底板（淡底 + 深色描边图标）。
- **产品界面** `.jc-card--app`：圆角 20px、1px 细边、无阴影、内边距 20px。

### 6.9 Stat tile `.jc-stat`

大数字＋说明，同色光晕。只放可核对事实，数字用标题字体，颜色用对应 `-deep`。

### 6.10 Field `.jc-field` `.jc-input`

- **结构**：可见 `<label>`，加提示 `.jc-field__hint`，报错 `.jc-field__error`（配图标或“出错：”字样）加 `aria-invalid`。
- **输入框**：48px 高、2px 细边、圆角 14px、16px 字（手机不放大）。聚焦时边框变 `--jc-focus`，并加 4px 淡蓝光圈。
- **原则**：一个视图只有一个主表单。不默认收集手机号、签证、薪资。

### 6.11 Notice `.jc-notice`

`--error`、`--info`、`--success`，淡底配深墨字。开头加粗写清是什么，后面写怎么处理，例如“没保存成功：网络断开了，内容还在，可以重试”。

### 6.12 Site header `.jc-header` 与 mega panel `.jc-mega`

- **结构**：白色胶囊顶栏。左 logo（`logo-zh-full.svg`，32px 高），中间五个菜单（看清自己、学技能、证明自己、找工作、社区活动），右侧会员、CareerOS 按钮、登录。
- **mega panel**：圆角 32px，`--jc-shadow-pop`。左栏放问题和主入口，右栏放链接。
- **手机**：顶栏变 24px 圆角，菜单收进按钮。
- **SEO**：所有菜单链接服务端渲染。

### 6.13 Footer `.jc-footer`

奶油底，五列：产品、内容库、院校与地区、企业、关于。移出主导航的页面在这里保持可达。

### 6.14 Bridge card `.jc-bridge`

SEO 内容页通往“看清自己”的入口：

- **外观**：天蓝渐变配白字（`--soft` 为淡底版，配深墨字），圆角 32px，标题 24px。
- **文案**：随上下文，例如“你离 Data Analyst 还差什么？”。
- **按钮**：用 `--on-color`。
- **规则**：放在正文之后或中段，不遮挡内容，每页最多三处。

### 6.15 Stage header `.jc-stages`

登录后顶部：

- **左侧**：Profile（头像＋名字＋目标岗位）。
- **右侧**：六阶段，名称和英文固定：评估 Assess → 规划 Plan → 行动 Act → 证明 Prove → 连接 Connect → 成长 Grow ↺。
- **当前查看的阶段**：`aria-current="step"`，深墨底。
- **桌面版完成的阶段**：`--desktop`，虚线边加“↓”，点开是说明页和 CareerOS 入口。

### 6.16 Gap list `.jc-gaps`

一行一个差距：类型 Tag、差距描述、可选的“→ 补它的入口”、依据（`.jc-gap__src`）。按先做什么排序。

### 6.17 FAQ `.jc-faq`

`<details>` 白卡，加号与减号切换。FAQ 内容同时输出 FAQPage 结构化数据（首页、内容页）。

### 6.18 科技区块 `.jc-band--night` `.jc-dots` `.jc-kicker` `.jc-panel-night`

- 夜间区块：标题和正文用 `--jc-on-night`，eyebrow 用 `--jc-sky`。
- `.jc-kicker`：等宽大写技术标签，例如 `STEP 02 · ASSESS`、`SSE STREAM`、`v6.2`，只用拉丁字母和数字。
- `.jc-panel-night`：夜间区块里的抬高面板，圆角 20px，细边 `--jc-night-line`。

### 6.19 AI 对话 `.jc-chat`（SSE 流式）

**结构**：
- 外框白底，圆角 32px，最大宽 820px。
- 顶部 `.jc-chat__head`：标题和模型／额度信息。
- 中间 `.jc-chat__thread`：消息列表。
- 底部 `.jc-composer`：输入区。

**消息**：
- 用户消息靠右，深墨气泡（圆角 18px，右下角 6px），15px 白字，最宽 78%。
- AI 回答靠左，不加气泡：
  - 左侧 32px 深色方形头像，写等宽缩写，例如 `AI`；有角色时用产品已有形象，不新画。
  - 正文 15px／1.75，按 Markdown 渲染。
  - 代码块 `.jc-code`：夜间底，带“复制”按钮。

**状态（按 SSE 时间顺序）**：

| 状态 | 触发 | 界面 |
| --- | --- | --- |
| 发送中 | 用户提交 | 用户消息立即出现；发送按钮变成停止按钮 `.jc-icon-btn--stop`；输入框清空但保留草稿可撤回 |
| 等待首字 | 已连接，未收到内容 | AI 头像旁显示 `.jc-thinking`：三个跳动点 +“正在思考” |
| 步骤事件 | 收到工具或步骤事件（如检索课程、对照岗位要求） | 回答上方出现 `.jc-steps` 列表，每步有状态图标：完成（绿底勾）、进行中（蓝色转圈）、等待（灰色虚线圈）、出错（红底叉），右侧等宽耗时 |
| 流式输出 | 收到正文增量 | 文字逐段追加并实时按 Markdown 渲染，末尾显示闪烁光标 `.jc-caret`；用户在底部时自动跟随滚动，用户往上翻时停止跟随，并出现“回到最新”按钮 |
| 完成 | 收到结束事件 | 光标消失；显示引用来源 `.jc-sources`（编号 + 标题，可点）；显示操作 `.jc-msg__actions`（复制、重新生成、有用／没用）；可显示建议追问 `.jc-suggest`（Chip） |
| 用户停止 | 点停止 | 立即断开流，保留已收到的内容，下面写 `.jc-msg__stopped`“已停止，以上是部分回答” |
| 出错 | 网络断开、超时、服务报错 | 保留已收到的内容；在回答下方显示 `.jc-notice--error`，写原因和“重试”按钮；重试沿用同一请求标识，不重复扣额度 |
| 额度用完 | 服务返回额度不足 | 显示说明和可选项（等待恢复时间、查看额度），不自动购买、不自动切换到其他付费模型 |

**规则**：
- 截断或未完成的回答不能显示成完整结果；结构化结果（档案、计划）在校验通过前标“AI 建议 · 尚未应用”。
- 预生成的示例回答不能伪装成实时流式：示例直接完整显示，并标“示例”。
- 输入区：
  - 自动增高，最多 200px。
  - 回车发送，Shift+回车换行。中文输入法正在拼字时，回车不发送。
  - 左侧可放附件按钮；没有附件能力时不放。
  - 下方 `.jc-composer__meta` 写用量或额度和一句隐私说明。
- **无障碍**：
  - 状态行（“正在思考”“回答完成”“已停止”“出错”）放在 `aria-live="polite"` 区域。
  - 逐字内容不进 live 区域，避免读屏一字一读。
  - 停止按钮有 `aria-label`。
- **动效**：跳动点、光标、转圈在减少动效设置下全部停止，改为静态文字“正在思考…”。

### 6.20 流程图 `.jc-flow`（虚线流动动画）

**用途**：说明顺序和进度，例如六阶段、学习路径、AI 分析步骤、CareerOS 网页到桌面的交接。

**节点** `.jc-flow__node`：圆角 20px 白卡，结构是：
1. 等宽技术标签（`STEP 01`）
2. 节点名称
3. 状态行 `.jc-flow__status`（圆点 + 文字）

节点状态：
- `--done`：绿边，“已完成”。
- `--active`：蓝边加 4px 淡蓝光圈，“进行中”；同一张图只有一个。
- `--pending`：虚线边、透明底，“等待中”。
- `--desktop`：夜间底，“在 CareerOS 桌面版完成”。

**连线** `.jc-flow__edge`：节点之间的内联 SVG，2px 圆头线。
- `.jc-edge--done`：实线绿。
- `.jc-edge--active`：蓝色虚线（6／6），沿方向流动，1.2s 一个周期；只给“正在进行”的那一段。
- `.jc-edge--pending`：灰色静止虚线。
- `.jc-edge--night`：夜间区块里的流动虚线。

**规则**：
- 动画表达“数据正在往这边走”，不是装饰。一张图最多一段流动线。
- 文字都在 DOM 里，SVG 只画线，`aria-hidden`。整张图前面要有一句文字说明，读屏用户不看图也知道顺序。
- 宽度不够（640px 以下）时改为竖排，连线转 90°。
- 减少动效设置下，流动线变成静止虚线。

### 6.21 学习中心底部导航 `.jc-dock`

学习中心（`/study-center`）桌面和手机都用同一条悬浮胶囊底部导航，五项固定为：首页、探索、学习、实战、我的。不加桌面侧边主导航（用户 2026-09-07 认可，2026-10-28 改为 JR Craft 样式）。

- 白色半透明胶囊，圆角 45px，最大宽 760px，居中悬浮；选中项深墨底白字，`aria-current="page"`，选中状态不只靠颜色。
- 每项点击区不小于 44px（实现为 58px 高）；键盘焦点可见。
- 页面底部留出导航高度（`.jc-dock-spacer`）与 safe area，不遮住最后一个操作。
- 内容决定布局，不把整页做成同一种“图标＋标题＋描述”卡片：
  - 本周课程：班级选择、周切换、当地时区、课时列表，放首页前部。
  - 继续学习：一个清楚的继续入口；没有记录时不虚构上次课时或进度。
  - 学习记录与路径：开放列表；没有进度数据就不画百分比。
  - 我的课程：真实课程封面、名称、班期、资料入口；缺图用明确占位，不伪造封面。
  - 实验室：项目入口与简短说明；示意图不冒充实时产品截图。
- 手机重新编排内容，不等比缩小桌面：单列，本周课表优先可见。
- 验收：正常、加载、无报名、无排课、接口失败分别呈现，失败不能伪装成“没有课程”；390px 手机与桌面截图检查。

## 7. 动效

- 曲线统一 `--jc-ease`。时长：状态变化 `--jc-dur-fast`（150ms），悬停 `--jc-dur`（250ms），大卡、大圆 `--jc-dur-slow`（500ms）。
- **悬停**：按钮上移 2px，白卡 4px，分类卡 8px。
- **入场**：区块渐显上移约 24px，同组卡片间隔 90ms。
- **隐藏的前提**：只有在 JS 给 `<html>` 加了标记 class 后，才能先隐藏再渐显，保证爬虫和关闭 JS 的读者看到完整页面。
- **持续动画只有四种**：流动虚线、流式光标、思考跳动点、背景大圆缓慢漂移（16–22s）。
- `prefers-reduced-motion: reduce` 时全部关闭，内容保持可见。

## 8. 图片、插画、图标、Logo

- **照片**：真实活动、已授权学员、产品截图。圆角 `--jc-r-tile`；营销页可轻微旋转（−2° 到 3°）做拍立得效果，产品界面不旋转。
- **生成插画**：只做无文字、无 logo、无假界面文字的氛围图；产品名和按钮文字一律用 DOM。
- **图标**：内联描边 SVG，线宽 1.5–1.8px，放在 48px 淡底圆角板上，图标色用对应 `-deep`。不用 emoji，不引入 MUI、antd、`@ant-design/icons`。
- **Logo**：只用 `assets/logo/` 官方 v2 文件。浅底 `logo-zh-full.svg`，图标位 `jr-box.svg`，深底 `logo-zh-white.png`。不拉伸、不加阴影、不改色。

## 9. 无障碍底线

- 文字对比度 ≥4.5:1（24px 以上或 19px 粗体 ≥3:1）；控件边界和焦点环 ≥3:1。例外（owner 选定）：主按钮浅珊瑚配白字（2.6:1，见 §6.2）；珊瑚、天蓝、薄荷、泡泡糖粉渐变卡与桥接卡上的白字（约 2.2–3.0:1，见 §6.7）。这些卡片上的正文保持 15px 以上、一两句为限，详细信息放在卡片外。
- 所有交互元素用真实的 `<a>`、`<button>`、`<input>`，键盘可达，焦点可见。
- 点击区域手机上 ≥44px。
- 颜色之外必有文字或图标区分状态和类别。
- 动画全部尊重 `prefers-reduced-motion`。

## 10. 实现要点（jr-academy-web-zh）

1. **token**：把 `tokens/jr-craft.css` 的变量引入根布局（全局 CSS），styled-components 里写 `var(--jc-…)`；`@/styles/variables` 的旧 `jrBrand` 逐步改为引用这些变量，不并存两套数值。
2. **字体**：把 `events/eventFonts.ts` 的两个 `localFont` 提升到根布局，字体变量映射到 `--jc-font-heading`／`--jc-font-body`。
3. **组件**：按 §6 的结构做成共享组件，例如 `Button`、`Tag`、`CategoryCard`、`ChatThread`、`FlowDiagram`，不在每个页面各写一套。学习空间 `StudySpace/tokens.ts` 与旧 `studyCenterTheme.ts` 收敛到 `--jc-` token。
4. **AI 对话**：沿用现有 `useAIChat` 的会话与 SSE 处理，界面换成 §6.19；Markdown 统一用站内唯一的渲染组件。
5. **SSR**：根布局与顶栏不得裸用 `useSearchParams()`（需 `<Suspense>`），`next build` 不得出现 deopted 页面。
6. **按页面迁移**：按页面迁移，不一次性全站切换；每批迁移后做桌面与 390px 手机截图验收。

## 11. 已退役的旧规则

2026-10-29 起 JR Craft 是唯一视觉系统。以下旧规则全部退役，不再用于任何物料：
- 旧“精致软风”（含 `#FB6A4A` 珊瑚主色、AI 标志渐变）、2026-09-04 Soft Craft 三档强度、v4.x 品牌板。
- 旧教学/海报风格：黑色粗边框、直角卡、黑色偏移硬阴影、橙粉暖底、Space Mono、zine 贴纸层，以及对应的旧 token 文件和品牌板。课件、海报、zine、campaign 一律改用 JR Craft。
- 2026-10-19 默认主按钮在**网页与产品**上的规定（改为本规范的浅珊瑚胶囊配白字）。

**仍有效**：
- Logo 件套与红线（`DESIGN.md` §7）、牛小匠形象规范（`DESIGN.md` §3）、课程承诺红线。
- 2026-10-19 主按钮在**邮件**中的规定（`DESIGN.md` §6.2），待 owner 确认是否也改成浅珊瑚胶囊。

**迁移**：已有页面、课件和海报按任务逐个迁到 `--jc-` token，不一次性全站重做；各项目里复制的旧品牌 token 文件在迁移时删除。
