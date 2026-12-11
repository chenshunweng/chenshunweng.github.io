# Changelog

## 2026-12-11 — 中文残留小修复（PR #8 线上验证发现，PR 待合并）

### 改了什么
- 首页首屏「Art prints from €39」中文版仍显示英文：根因是首页走 `gallery-bundle.js`，其内嵌 `CW_LOCALES` 是旧快照（268 键），缺 PR #8 新增的约 90 个键。将 bundle 内嵌词典与 `site-locales.js` 同步（保留 bundle 独有键 Menu / More options），中文显示「艺术微喷 €39 起」、德文「Kunstdrucke ab €39」。
- 授权页费用段中文版保留英文：根因是 PR #8 把页面文案改为中性口径（末句改为「Fees are starting prices…」），但词典键仍是旧文案（末句「Prices exclude VAT where applicable」），整段文本节点匹配不上。将词典键更新为页面现行整段文案，三语同步（费用为起价、最终费用使用前书面确认）。
- 联系页留言框占位符中文版仍为英文：根因是翻译逻辑的忽略名单含 `textarea`，占位符属性被一并跳过（词典键本身存在）。`localizeAttributes` 对 textarea 单独处理：内容不译、占位符照常三语替换（`site-experience.js` 与 bundle 内嵌逻辑同步）。
- 缓存版本递增：`gallery-bundle.js?v=3`、`site-locales.js?v=3`、`site-experience.js?v=5`，引用页同步更新，确保回访访客拿到新词典。

### 为什么改
PR #8 合并后线上真机验证发现三处中文残留，均属词典/机制未同步问题，不涉及布局与功能。

### 怎么改
基于 master 4ba5458 修改 `site-locales.js`、`site-experience.js`、`gallery-bundle.js` 及引用页面的脚本版本号；价格数值与页面文案未动。

### 如何验证
本地 jsdom 三语渲染断言：首页首屏入口、授权页费用段、联系页三个占位符在 zh/de 下均命中词典且无英文残留；JS 语法通过；功能标记（Formspree 端点、GoatCounter、结构化询价字段）不减少。未发真实询价。未验证：合并后线上真机渲染（合并后复查）。

## 2026-12-11 — 尼尔森十原则可用性修复批（已合并 4ba5458）

### 改了什么
- 询价表单（contact）：切语言保留已填内容（sessionStorage 交接）+ 本机草稿保存（localStorage，发送成功后清除，页面注明仅保存在本机浏览器）；多字段同时标错、滚动聚焦首错、就地错误文案与汇总提示；邮箱 blur/input 双触发校验；必填星号与图例；网络/服务错误分开提示；成功文案补下一步预期（通常 2 个工作日内回复确认报价，确认后发送付款信息）。
- 印刷询价结构化：type=print 时显示尺寸（30 × 40 / 40 × 50 / 50 × 70 cm 与更大尺寸询价）、装框（仅印刷品/实木框+有机玻璃）、框色与卡纸选择，实时显示对应价格（€39/79、€49/95、€59/119），选择写入邮件结构化行。
- 装裱预览（preview）：尺寸选项与价目表三档对齐（按作品宽高比在档位内显示实际画面尺寸），显示对应档位价格，框色注明报价时确认；询价链接带 tier 参数（旧 size 参数仍兼容映射）。
- 授权询价结构化：type=licensing 时显示用途/地域/期限/受众字段，写入邮件结构化行。
- 首页首屏增加 Art prints / Image licensing 入口（极简文本链接）。
- 「Shipping & returns」链接补三语词典键与下划线样式；shipping/privacy/copyright/contact/prints/licensing/preview 导航与页脚统一（Work/Prints/Licensing/About/Saved/Contact；页脚含 Copyright/Privacy/Shipping）。
- 统计补齐：inquiry-fail（validation/network/service）、quote-click、license-click 事件（沿用 GoatCounter 隐私克制方式，不带个人信息）。
- prints 与 licensing 页各加 4 条折叠 FAQ（订购流程/配送/破损/尺寸定制；授权流程/费用确定/使用前置/署名）。
- 新增自定义 404.html（站内风格 + 回档案/prints/licensing 入口，三语）。
- VAT 口径中性统一：licensing「Prices exclude VAT where applicable」与 prints 未写口径，统一为「价格为起价，最终价格在付款前/使用前书面确认」（三语），价格数值未改。
- 移动端价格表：尺寸列不换行、表头紧凑；印刷卡片按钮最小高度统一 44px。
- 中文术语与残留修复：补 Shipping & returns（无句点）、White 等词典键，去重新增键；表单照片名按当前语言翻译显示；预览价格行三语模式化翻译。
- contact 页加 Instagram 备用联系入口（@jthan_weng，不公开邮箱）。

### 为什么改
尼尔森十原则代码面评估（约 72/100）+ 真机走查合并清单：高严重度为切语言丢表单、预览尺寸与价目表口径不一致、表单错误反馈弱；其余为转化路径摩擦、统计漏斗缺失、帮助分散与口径不一致。对应原则 1/2/3/4/5/6/7/9/10。

### 怎么改
基于 master 4f5b372 增量修改 contact.html、business.js、business.css、prints.html、licensing.html、preview.html、artwork-features.js、analytics.js、site-experience.js、site-locales.js、index.html、shipping.html、privacy.html、copyright.html，新增 404.html 与本文件。沿用原站细线极简风格与三语词典机制；图片防保存机制未动；法务页未动（Impressum 沿用既定决策，公开获客前补）。

### 如何验证
本地 jsdom 断言 69 项 + 三语渲染 15 项全过：草稿存取/交接/清除、多字段标错聚焦、失焦与输入双触发校验、结构化选择带价与邮件行、预览三档价格与链接、网络/服务错误分支与统计事件、FAQ/404/词典残留与去重、导航页脚统一、功能标记（Formspree 端点、GoatCounter）不减少、JS 语法。未发真实询价（本地拦截）。未验证：420px 真机布局与触控手感、GoatCounter 后台入账、合并后线上渲染（合并后真机复查）。

### 说明
任务单曾把价目三档表述为 A4/A3/A2；站点价目表实际三档为 30 × 40 / 40 × 50 / 50 × 70 cm，本次以站点价目表为准对齐（不改变在售规格与价格）。
