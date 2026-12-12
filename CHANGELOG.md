# Changelog

## 2026-12-11 — prints 页购买按钮（Stripe Payment Links，待法务决定后合并）

### 改了什么
- prints 页价格表 6 个规格（30 × 40 / 40 × 50 / 50 × 70 × 无框/木框）各加「购买」按钮，分别链到对应的 Stripe 付款链接（新窗口打开）；结账时顾客填写照片标题/编号并收集欧盟收货地址。照片卡片原有「咨询印刷报价」入口保留不变。
- 文案同步直接下单口径：价格段改为可直接购买或先咨询报价；价格表下新增结账提示（填写照片编号、欧盟含运费）；FAQ「如何订购」改为直接结账流程；「Made for your space」限定为定制尺寸/画布版报价确认。
- 三语补齐：按钮 Buy / 购买 / Kaufen 及 6 个 aria-label、整段文案键同步更新 `site-locales.js`。
- 样式：复用原站 `.button`，新增 `.pricing .price`、`.pricing .buy-button`（触控高度 40px、不换行）、`.pricing-note` 小字；移动端内边距收紧。
- 防混版版本递增：`business.css?v=6`（引用页同步）、`site-locales.js?v=5`（全站 434 页 + 生成器脚本统一）。

### 为什么改
Stripe 账户已注册激活并建好 6 个付款链接，摄影站从「有价格表、没法付款」推进到可直接下单。用户决定法务页（Impressum/VAT/Gewerbe）先放着，本 PR 只备好按钮代码，待法务决定后合并上线。

### 怎么改
基于 master b2e6fa4 修改 `prints.html`、`business.css`、`site-locales.js`，并对全站页面与生成器脚本做版本串统一替换。付款链接与规格对应：30 × 40 无框 €39 / 带框 €79、40 × 50 无框 €49 / 带框 €99、50 × 70 无框 €59 / 带框 €119。

### 如何验证
- 链接与价格逐项核对 Stripe 后台 6 个 active 付款链接；按钮新窗口打开、含 rel=noopener。
- 词典校验：新增/改动文案三语齐全，prints 页可见文本与 aria-label 逐条模拟翻译无英文残留；全站 ?v= 版本统一断言通过（等效校验，合并前请再跑 `node tools/check-i18n.mjs` 复核）。
- 移动端 390px 静态检查：表格三列宽度预算内、按钮不换行、触控高度 40px、德语按钮文案 Kaufen 不溢出。
- 未验证：合并后线上真机渲染与真实结账（合并后复查；真实下单前须先完成法务页与 Gewerbe 注册）。

## 2026-12-11 — 首页眉题重叠修复 + 40×50 带框价格调整

### 改了什么
- 首页 hero 眉题与站名重叠修复：德语版桌面截图显示眉题「Fotografisches Archiv · Berlin」穿过站名「Chenshun Weng」。根因是 hero 文案块底部锚定且无顶部约束，矮视口下长文案（德语大标题换行、段落变长）把文案块顶进固定页眉。修复：文案块顶部钉在实测页眉高度（`--site-header-height`）+28px 之下，多余空间留在眉题上方以保持底部锚定的视觉；矮视口（高度 ≤820px）同步缩小大标题并抬高 hero 最小高度；移动端 hero 顶部间距改为按实测页眉高度计算。文案与字体层级不变。
- prints 价格调整（用户 2026-12-11 拍板，统一 9 结尾）：40 × 50 cm 带框改为 €99，其余不变（30 × 40 €39/€79、40 × 50 无框 €49、50 × 70 €59/€119）。同步位置：prints 页价格表、联系页结构化询价实时价格（`business.js`）、装裱预览档位价（`artwork-features.js`）；词典、shipping 页与结构化数据无该价格出现，无需改动。
- 防混版版本递增：`gallery-bundle.css?v=3`、`site-experience.css?v=4`、`business.js?v=6`、`artwork-features.js?v=5`（含生成器 `scripts/build_artwork_features.py` 同步）。

### 为什么改
用户真机截图报告德语首页眉题与站名叠在一起；价格调整为用户同日拍板的价格口径统一。

### 怎么改
基于 master ab1ed1a 修改 `gallery-bundle.css`、`site-experience.css`（德/中首页走后者）、`prints.html`、`business.js`、`artwork-features.js` 及引用页版本号（index、de/zh 首页、prints、contact、preview）。

### 如何验证
三语 × 桌面/移动视口渲染断言：眉题与站名包围盒不相交、眉题完整可见；三语 prints 页价格表显示 €99，询价与预览档位价同步；全站现行价格无旧价残留（历史 CHANGELOG 条目保留当时价格记录）；`tools/check-i18n.mjs` 全绿。未验证：合并后线上真机渲染（合并后复查）。

## 2026-12-11 — 本地化防回归源头修复（词典单一来源 + 校验脚本）

### 改了什么
- 消除双份词典漂移：`gallery-bundle.js` 不再内嵌 `CW_LOCALES` / `CW_PHOTO_LOCALES` 快照，也不再复制一份翻译引擎（1314 → 405 行，只保留档案数据、画廊逻辑、可用性增强与移动端菜单）。词典单一来源为 `site-locales.js` / `photo-locales.js`，引擎单一来源为 `site-experience.js`；首页与 14 个专题页改为先加载两份词典与引擎、再加载 bundle。bundle 独有键 Menu / More options 已并入 `site-locales.js`。
- 移动端菜单选择器容忍引擎改写后的链接（`a[href$="#work"]`）：引擎先运行会把 `/#work` 改写为 `/?lang=zh#work`，旧选择器会找不到 Work 链接导致菜单不生成。
- 新增校验脚本 `tools/check-i18n.mjs`（零依赖，`node tools/check-i18n.mjs`，失败退出码非零）：①词典每行 en|zh|de 三全、去重、未译检测；②单一来源断言（bundle 不得再定义词典/引擎）；③加载契约与版本一致（全部 434 页 + 生成器脚本的 `?v=` 必须统一，词典/引擎须在 bundle 前加载）；④覆盖扫描——全部 HTML 可见文本与 placeholder/aria-label/title/alt、作品与专题数据、JS 界面文案，逐条模拟引擎翻译并扫描 zh/de 英文残留；⑤prints 与 licensing 段落命名回归用例。**以后改任何页面文案，先跑此脚本再推送。**
- 修复脚本报出的真实缺口：prints 页价格段词典键补齐第四句（「Prices are starting prices…」与页面现行文案对齐，zh/de 同步；此前整段匹配失败、中文版整段英文）；新增词条 Page not found、View photography collections、Frequently asked questions、Print prices、Selected artwork、预览场景 alt（明亮客厅）、Qatar、Menu、More options；删除重复词条 contact form。逐段核查 prints/licensing/shipping/contact/首页/privacy/copyright 共 36 个长段落，仅 prints 段需修复，其余词典键均与现行文案对齐。
- 版本统一：`site-mode.js?v=3`、`site-locales.js?v=4`、`site-experience.js?v=5`、`gallery-bundle.js?v=4` 全站一致（此前 406 个作品页与 zh/de 页仍引用 locales v1 / experience v2，访客可能拿到旧缓存词典）；生成器 `scripts/install_site_experience.py` 同步新版本并补齐画廊页词典标签注入。

### 为什么改
同一类问题一晚出现三次（bundle 词典快照过期、授权页词典键未跟上文案、占位符漏译），PR #9 后又发现 prints 段同类残留。逐处补丁无法防回归，需从源头消除双份词典并加自动校验。

### 怎么改
基于 master 74c8a12 修改 `gallery-bundle.js`、`site-locales.js`、全部引用页脚本标签（434 页）、`scripts/install_site_experience.py`，新增 `tools/check-i18n.mjs`；页面文案内容与价格数值未动，只补翻译与机制。

### 如何验证
`node tools/check-i18n.mjs` 全绿（773 个词典键、434 页、2753 条页面字符串 zh/de 全覆盖）；负向测试：回退 prints 词典键、给 bundle 加回内嵌词典、改乱一页版本号，脚本均正确报错。jsdom 三语渲染断言 25/25（首页/prints/licensing/contact/专题页/作品页，含移动端菜单「菜单」、prints 段 zh「按需」/de「Bestellung」）；JS 语法通过；功能标记（CW_TRANSLATE、lightbox、收藏、询价表单）不减少。未验证：合并后线上真机渲染（合并后复查）。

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
