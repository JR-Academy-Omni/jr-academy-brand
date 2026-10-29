# JR Academy 设计任务入口 · 场景路由与治理

> 所有 JR Academy 设计任务从这里开始：确定交付物类型和该读的规范，再动手。
> 只有一套视觉系统：**JR Craft**。路由决定的是“读哪份规范、用哪些组件”，不是选风格。

## 1. 单一真相源

| 层级 | 真相源 | 管什么 |
|---|---|---|
| 品牌基础 | `DESIGN.md` | 定位、Owner 决策、Logo、牛小匠、语气、邮件、子品牌隔离、图片与视频规则 |
| 数值与组件 | `WEB_DESIGN.md` + `tokens/jr-craft.css` + `styles/jr-craft.css` | 颜色、字体、间距、圆角、阴影、动效、全部组件 |
| 场景路由 | `APPLICATIONS.md`（本文） | 交付物该读哪份规范，谁可以覆盖谁 |
| 课程应用 | `COURSE_DESIGN.md` | 课程页、Lesson UI、学习中心、课件与讲座 deck、课程营销 |
| 海报应用 | `POSTER_DESIGN.md` | 活动、课程、联名海报，平台 cover，社媒卡，打印 |
| 可视参考 | `index.html` / `assets.html` | JR Craft 展示页、图片资产库 |
| 局部决策 | 交付物所在目录的 `DESIGN.md` | 当次活动、城市、课程或 campaign 的有界差异 |

## 2. 冲突与覆盖优先级

从高到低：

1. **当期事实 SoT**：`EVENT_PLAN.md`、课程 outline、已确认的合作方、嘉宾、日期。视觉规范不得覆盖事实。
2. **子品牌设计系统**：交付物完全属于 UniMate、考证匠、求职匠时用子品牌系统；JR 只作授权背书。
3. **局部 `DESIGN.md`**：可以指定主差距色、城市视觉、构图母题和渠道；必须写 `extends` 与 `overrides`。
4. **场景规范**：`COURSE_DESIGN.md` / `POSTER_DESIGN.md`。
5. **JR Craft**：`WEB_DESIGN.md` + token + 真实资产。
6. **参考作品**：只参考构图和质感，不能反过来覆盖以上规范。

局部规范永远不得覆盖：红色或珊瑚底上的白字规则（`DESIGN.md` §6.3）、官方 Logo 原图、品牌隔离、牛小匠识别特征、事实准确性、授权与版权、无障碍底线和不虚假承诺。

## 3. 场景路由表

| 交付物 | 必读 | 备注 |
|---|---|---|
| 官网、营销 landing、活动页、内容页 | `WEB_DESIGN.md` | 真实 DOM 文字和产品截图 |
| 学习中心、CareerOS 网页端、AI 对话 | `WEB_DESIGN.md` §6.15–§6.21 | 产品卡、15px 正文、无贴纸 |
| 课程页 / 招生 landing / Lesson UI | `COURSE_DESIGN.md` §2 | 课程局部 `DESIGN.md` 只提供定位和母题 |
| 课堂、workshop、讲座 deck | `COURSE_DESIGN.md` §3 + Talk Deck Skill | 16:9 JR Craft；HTML 在线版，不做 `.pptx` |
| 活动、课程、联名海报，平台 cover | `POSTER_DESIGN.md` + 当期 `EVENT_PLAN.md` | 每个渠道单独构图 |
| 小红书首图、内容卡 | `POSTER_DESIGN.md` + 账号 Profile | JR 官号直接用 JR Craft；其他账号以账号品牌为准 |
| 邮件、EDM | `DESIGN.md` §6 | inline style；主按钮暂按 2026-10-19 规则 |
| 电子书、campaign 页、招生季专题 | `WEB_DESIGN.md` §5–§6 | 个性元素每屏一个，不另立 zine 风格 |
| 真实新闻、采访、发布会中文重剪 | `DESIGN.md` §10.2 + `hybrid-news-video-design` Skill | 9:16 与 16:9 分别构图；发布另走 `new-media-manager` |
| 技术图解短视频 | `DESIGN.md` §10.1 | 连续机制，不是 deck 竖屏化 |
| CareerOS 桌面版 | `jr-ai-learning/DESIGN.md` | 不用 JR Craft |

JR 工作日真实新闻栏目的视频布局、动态节奏、字幕、证据页、比例与 Logo 安全区由项目 Skill `.claude/skills/hybrid-news-video-design/SKILL.md` 独立定义，不依赖课程 Talk Deck、课件范例或 SlideEngine；`DESIGN.md` §10.2 的真实动态、原声、证据、官方 Logo 和平台安全区硬门继续有效。

## 4. 设计记录

每份设计 brief、局部 `DESIGN.md` 或 manifest 记录：

```yaml
surface: event-promotional-poster
brand: jr-academy
system: jr-craft
gap_color: experience        # skill / evidence / experience / expression / position / neutral
ground: bright               # bright（暖白底）或 night（夜间底）
reason: 真实活动现场照片是主视觉，讲团队实战经验
extends:
  - jr-academy-brand/DESIGN.md
  - jr-academy-brand/POSTER_DESIGN.md
facts: marketing-campaign/events/<slug>/EVENT_PLAN.md
overrides: []
```

`system` 只能是 `jr-craft` 或已登记的子品牌系统；不写“现代感”“高级感”这类无法验收的风格名。

## 5. 局部 `DESIGN.md` 合同

新建活动、课程或 campaign 规范用 `templates/LOCAL_DESIGN_SPEC.md`，写清：延伸哪些中央规范；交付物类型、主差距色和底色；只覆盖哪些局部决策；事实 SoT 和资产来源；渠道、尺寸、安全区和验收方式；过期条件。

不复制整份色板或字体表到局部文件，只引用 token 名、只记真正的局部差异。

## 6. 最终验收

一份交付物同时通过下列各项才算“设计完成”：

1. 事实与当期 SoT 一致；
2. 已记录 surface、brand、system、局部覆盖；
3. 只用正确品牌的官方 Logo、字体和资产；数值全部来自 `--jc-` token；
4. 目标渠道真实尺寸与最小预览通过；
5. 生成内容无字、无伪 Logo、无伪界面；
6. 原尺寸目视、压缩后预览、二维码与链接、无障碍检查完成；
7. 修改记录和真实输出文件已保存，首次预览不当成品。
