# 海报设计规格：{title}

```yaml
status: draft
surface: listing-cover | promotional-poster | course-poster | partner-poster | social-cover | social-card
brand: jr-academy
system: jr-craft
gap_color: skill | evidence | experience | expression | position | neutral
ground: bright | night
extends:
  - jr-academy-brand/DESIGN.md
  - jr-academy-brand/WEB_DESIGN.md
  - jr-academy-brand/APPLICATIONS.md
  - jr-academy-brand/POSTER_DESIGN.md
facts: path/to/current/SoT.md
channel: website | eventbrite | luma | wechat-moments | xiaohongshu | wechat-article | print
width: 1242
height: 1660
```

## 1. 这张图只完成什么

- 目标用户：
- 一个主任务：
- 一个主卖点 / topic：
- 一个 CTA：

## 2. 精确文字和事实

| 字段 | 对外文字 | 事实来源 | 发布前复核 |
|---|---|---|---|

## 3. 信息层级

1. 品牌 / 系列：
2. 主标题：
3. 主卖点：
4. 主视觉证据：
5. 决策信息：
6. CTA：
7. 必要细则：

## 4. 资产和图层

- JR 官方资产：
- Partner / 官方 / 商品 / 人像资产与权利：
- 图片模型只负责：
- 确定性叠加必须负责：

## 5. 验收

- [ ] 像素与画幅正确
- [ ] 颜色、圆角、字号来自 `--jc-` token；正文不小于 24px；红色或珊瑚底上的字为白色
- [ ] 中心/渠道安全区正确
- [ ] 原尺寸与最小预览都可读
- [ ] 中文逐字核对
- [ ] 事实与 SoT 一致
- [ ] Logo / 人像 / 商品 / partner 权利与比例正确
- [ ] 无拉伸、静默 crop、伪 UI、伪 Logo、水印
- [ ] QR 在最终 PNG 上解码成功，且有文字备用入口
- [ ] 交付包含最终图、可重现源、事实表、prompt/模型记录和 QA
