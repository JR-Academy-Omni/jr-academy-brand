# JR Academy 课程设计规范（JR Craft）

> 课程页、招生 landing、Lesson UI、学习中心、课堂与讲座 deck、课程海报和课程营销物料的设计依据。
> 全部使用 JR Craft（`WEB_DESIGN.md` + `tokens/jr-craft.css`），没有第二种风格。课程事实属于 `curriculum/{slug}/`，本文只管不随某一门课改变的视觉与交付规则。

## 1. 课程真相和设计真相分开

| 内容 | 真相源 |
|---|---|
| 课程名、定位、目标人群、结构、学习成果 | `curriculum/{slug}/` 的 outline、`PERSONAS.md`、当期 cohort 记录 |
| 招生阶段、定价、日期、卖点 | `PROMOTION_PLAN.md`、`FUNNEL_PLAN.md`、当期已核验记录 |
| 品牌基础、Logo、牛小匠 | `DESIGN.md` |
| 颜色、字体、组件、token | `WEB_DESIGN.md`、`tokens/jr-craft.css` |
| 课程海报与社媒图 | `POSTER_DESIGN.md` |
| 课程专属母题、范例截图 | 课程目录的局部 `DESIGN.md`（`templates/LOCAL_DESIGN_SPEC.md`） |

课程本地 `DESIGN.md` 不重新定义 Logo、主色、字体或组件，只写这门课真正特有的东西。

## 2. 课程页、招生 landing、Lesson UI、学习中心

- 课程页与招生 landing 是营销页：按 `WEB_DESIGN.md` §5 做区块轮换，课程属于“技能”差距，主色调用珊瑚淡底与珊瑚渐变卡；讲作品集、P3、模拟面试的段落用对应差距色。
- 用真实课程产品画面、学习任务、作品或已授权讲师素材证明课程，不用纯色卡加图标充数。
- 主标题直接写课程和可完成的具体任务；价格、日期、课时、项目数只来自当期真实数据。
- 筛选、tab、分页与 URL 参数同步；按钮必须有真实动作。
- Lesson UI 和学习中心是产品界面：产品卡（`--jc-r-app` 20px、细边、无彩色光晕）、15px 正文、底部导航（`WEB_DESIGN.md` §6.21）、AI 对话（§6.19）。不用贴纸。
- 验收：桌面与 390px 手机截图；URL 状态、前进后退、键盘焦点、对比度、减少动效；资源无 404；课程名、价格、日期与真实数据一致。

## 3. 课件与讲座 deck

所有课件、讲座、公开课按根 `CLAUDE.md` 用 Talk Deck 做 HTML 在线版（不做 `.pptx`）；视觉用 JR Craft。

**画布与网格**
- 16:9，设计尺寸 1920×1080；四周安全边距 96px。
- 普通页底色 `--jc-canvas`；章节页可用对应差距色的淡底或渐变；技术、架构、代码、AI 流程页可用夜间底 `--jc-night` 加点阵（每份 deck 夜间页不超过三分之一）。
- 右上或左上放完整中文 Logo（浅底 `logo-zh-full.svg`，夜间底 `logo-zh-white.png`），高约 48px；页码与课次用等宽标签 `.jc-kicker`（只写拉丁字母和数字，例如 `LESSON 03 · RAG`）。

**字号（1920×1080 原尺寸）**

| 角色 | Token | 大小 |
|---|---|---|
| 页面标题 | `--jc-fs-slide-title` | 72px（信息密集页不低于 56px） |
| 正文、要点、卡片文字 | `--jc-fs-slide-body` | 不低于 28px |
| 来源、注释 | `--jc-fs-slide-caption` | 不低于 22px |
| 封面标题 | — | 96–120px |
| 代码 | `--jc-font-mono` | 不低于 24px，夜间底代码块 |

**组件**
- 要点卡：白卡（圆角 24、`--jc-shadow-card`）或渐变卡（圆角 32–40，白字，阳光黄卡深墨字）。一页最多 3–4 张同级卡。
- 差距色固定：技能 珊瑚、证据 天蓝、经验 薄荷、表达 阳光黄、定位 泡泡糖粉；卡片标签写出类型，不只靠颜色。
- 流程、架构、步骤用 `WEB_DESIGN.md` §6.20 流程图：节点白卡，一段流动虚线表示当前步骤。
- 对比页用左右两列白卡；“对／错”配图标和文字，不只靠红绿。
- 强调用珊瑚波浪线（一页一次）或深色字加粗；不用大段饱和色文字。
- 不使用黑色粗边框、直角硬卡、黑色偏移硬阴影。

**内容**
- 一页一个教学任务：标题 + 主视觉或示例 + 必要解释；不把文章段落塞进幻灯片。
- 代码、图表、架构和官方截图做成真实教具，不用装饰图代替证据。
- 精确文字和 Logo 用 DOM 或确定性图层，不让图片模型渲染。
- 新增或明显修改的 deck 登记到 `curriculum/lessons.html`，未部署标 Local／待部署。

**验收**
- 每页 1920×1080 截图无溢出、无小字墙；按 1280×720 投影预览仍可读。
- 代码、图表、截图可读且与讲解对应。
- PDF 只从验收过的同一份 HTML 打印。

## 4. 课程海报与社媒卡

按 `POSTER_DESIGN.md`。每张图只打一个 persona、一个当期漏斗目标、一个主卖点；课程结构、成果、价格、开班日和行动都来自当期课程 SoT。不把课程计划成果写成学员已实现的成果，不把市场薪资写成课程结果。

## 5. 课程局部 `DESIGN.md`

用 `templates/LOCAL_DESIGN_SPEC.md`，至少写：

```yaml
surface_family: course
course_slug: <slug>
extends:
  - jr-academy-brand/DESIGN.md
  - jr-academy-brand/WEB_DESIGN.md
  - jr-academy-brand/COURSE_DESIGN.md
gap_color: skill            # 这门课的主差距色：skill / evidence / experience / expression / position
facts:
  - curriculum/<slug>/public/outline.json
  - curriculum/<slug>/PROMOTION_PLAN.md
overrides: []
```

可以写：课程专属概念母题、讲师和作品图、主差距色、课程专用示例。
不可以写：第二套 Logo、新的品牌色、替代字体、自创按钮或卡片 token、与子品牌混用的 mascot。

## 6. 课程资产优先级

1. 真实产品界面、Lab、deck、学习任务截图；
2. 已授权的讲师、学员、作品和活动照；
3. `assets/` 里语义匹配的官方资产；
4. 无字、无 Logo、无假界面的生成氛围图；
5. 纯装饰。

只有第 5 类时，页面或海报的证据不足，不上线。
