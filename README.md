# JR Academy / 匠人学院 — Design System · JR Craft

> **学 AI 来匠人 · STUDY AI AT JR ACADEMY**
> 一起成为 AI 时代的匠人 · Be an AI Craftsman.

匠人学院只有一套视觉系统：**JR Craft**（owner 2026-10-27 选定，2026-10-29 定为唯一风格）。网站、CareerOS 网页端、邮件、课件与讲座 deck、海报、社媒图、电子书、campaign 页和课程物料都用它。

在线展示页：<https://jr-academy-omni.github.io/jr-academy-brand/>（本地双击 `index.html` 也能看）。

## AI / Codex / Claude 必读顺序

1. `APPLICATIONS.md` — 确定交付物该读哪份规范。
2. `DESIGN.md` — 品牌基础与 Owner 决策（Logo、牛小匠、语气、邮件、视频）。
3. `WEB_DESIGN.md` — 所有数值与组件。
4. 做课件或课程页再读 `COURSE_DESIGN.md`；做海报或渠道图片再读 `POSTER_DESIGN.md`。

## JR Craft 速览

- 暖白底 `#FFFEF7`；五个饱和色对应五类差距：技能 珊瑚、证据 天蓝、经验 薄荷、表达 阳光黄、定位 泡泡糖粉。饱和色只做填充，文字用 `-deep`。
- 主按钮：浅珊瑚 `#FF7A66` 胶囊配粗体白字；32／40／48px，48 只给首屏主按钮；一个视图一个。
- 135° 渐变分类卡配同色光晕，卡上白字（阳光黄卡深墨字）；圆角 24／32／40。
- 夜间区块 `#17142A` 加点阵和等宽大写标签，负责“成人科技感”。
- 字体：Bricolage Grotesque（标题）+ DM Sans（正文）+ JetBrains Mono（技术标签，不排中文）。
- 红色或珊瑚底上的文字一律白色。
- 不用黑色粗边框、直角硬卡和黑色偏移硬阴影。

## 目录

```
jr-academy-brand/
├── index.html            ← JR Craft 展示页（颜色、字体、组件、AI 对话、流程图、课件与海报、Logo、token）
├── jr-craft.html         ← 旧链接，自动跳转到 index.html
├── assets.html           ← 图片资产库（Logo、牛小匠、插画、装饰）
├── DESIGN.md             ← 品牌总纲与 Owner 决策
├── WEB_DESIGN.md         ← JR Craft 数值与组件规范
├── APPLICATIONS.md       ← 场景路由与覆盖优先级
├── COURSE_DESIGN.md      ← 课程页、Lesson UI、课件与讲座 deck
├── POSTER_DESIGN.md      ← 海报、cover、社媒卡、打印
├── templates/            ← 局部 DESIGN.md 与海报规格模板
├── tokens/jr-craft.css   ← 唯一一套 token（--jc-）
├── styles/jr-craft.css   ← 组件参考样式（jc- 类名）
└── assets/
    ├── logo/             ← 官方 v2 Logo 件套
    ├── fonts/jr-craft/   ← Bricolage Grotesque、DM Sans（OFL）
    ├── mascot/           ← 牛小匠官方图、表情、Chibi、子品牌形象
    ├── illustrations/    ← Career Impact、生成氛围图、VI 设计板
    ├── decorations/      ← 手绘星星、箭头、划线
    ├── products/         ← 产品图
    ├── virtual-presenter/← 虚拟讲师素材
    └── video/            ← 视频制作的脚本与清单（成品走 S3）
```

## 在项目里用

```css
@import url('path/to/jr-academy-brand/tokens/jr-craft.css');

.cta {
  height: var(--jc-btn-md);
  padding: 0 20px;
  border-radius: var(--jc-r-pill);
  background: var(--jc-primary);
  color: var(--jc-on-primary);
  font: 700 var(--jc-fs-small)/1 var(--jc-font-body);
}

.card {
  background: var(--jc-canvas-pure);
  border-radius: var(--jc-r-card);
  box-shadow: var(--jc-shadow-card);
}
```

独立构建的项目可以复制 `tokens/jr-craft.css`，但复制件必须逐字一致，改值先改这里。`--jc-` 前缀和子品牌的 `--um-` / `--cm-` / `--jh-` 互不冲突。

## 子品牌

```
JR Academy (匠人学院 · 母品牌)   ← 本仓库
├── CareerOS                    — 网页端用 JR Craft；桌面版用 jr-ai-learning/DESIGN.md
├── UniMate AI / 牛小匠课代表   — 独立设计系统
├── Cert Master / 考证匠        — 独立设计系统
└── Job Hunter / 求职匠         — 独立设计系统
```

隔离规则见 `DESIGN.md` §8。

## 红线（看到就打回）

- 写死 hex 而不用 `--jc-` token；自造渐变或紫蓝渐变；饱和色写正文。
- 黑色粗边框、直角硬卡、黑色偏移硬阴影。
- 红色或珊瑚底上用黑色、深墨或棕色文字。
- 生成图里出现文字、伪 Logo、伪按钮文案。
- 使用 `assets/logo/` 以外的 Logo，或拉伸、改色、加阴影。
- 牛小匠去掉红 JR 连帽衫、墨镜或胸标；一屏两套牛小匠。
- 承诺就业收入、编造学员数据；“您 / 智能化 / 宝子”。

## 部署

推送到 `main` 会通过 `.github/workflows/deploy.yml` 发布到 GitHub Pages。

## 维护

改数值先改 `tokens/jr-craft.css`，再同步 `WEB_DESIGN.md` 和 `index.html`。不新增并行的风格文件、第二套 token 或“新版”展示页。
