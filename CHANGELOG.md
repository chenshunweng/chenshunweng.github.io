## 2026-12-30 — Connect the Berlin collection to the existing 2027 calendar
- Added one text link beside All collections on the Berlin collection, not a new navigation category. The existing public A5 digital photo calendar is available on Gumroad at €6.99, explicitly a PDF (13 pages, 13 Berlin photographs). Product page and tagged URL verified; checkout, original images, gallery paths, and prices unchanged.
- Localized the link into English, German and Chinese with the existing dictionary. Reused the outline button; added no image assets, scripts or external analytics endpoints. An allowlisted fixed calendar-click-berlin-2027 event and static UTM parameters distinguish portfolio-origin clicks, not sales. Preserve all analytics opt-outs and query stripping.
- Verified fresh default branch against pending PRs; backup branch backup/bibi-20261230-berlin-calendar points to previous master d008ecf. Local isolated Chromium 12/12 variants passed (three languages, 390/1440, day/night, focus, no overflow/page errors, 50 unchanged photo cards; sparse image/font assets intercepted). Analytics 7/7 isolated tests passed including source, normal, self-test, DNT, GPC, opt-out and automated browser; no live statistics/transactions sent. No genuine customer traffic, UTM receipt or sales confirmed. Rollback: revert this PR or restore the changed paths from the backup branch.

## 2026-12-29 — Preserve cross-site campaign labels
- Added existing `wedding3d`, `photo`, and `qr` source labels to the shared analytics allowlist; no new identifiers, personal data or tracking endpoints. Preserve existing privacy controls, query stripping and unknown classification. This helps future known-tag visits, not historical unattributed traffic.
- Offline Node VM regression: 12/12 passed, including three new source labels, same-session print inquiry, Google origin, unknown and same-origin referrer, self-test, GPC, DNT, opt-out and existing Xiaohongshu source. Four baseline cases reproduced the missing labels. No real analytics hit, inquiry, checkout or sales submitted. Browser cache expiry and genuine customer traffic remain to be observed. Rollback: restore prior analytics.js from backup/bibi-20261229-attribution or revert this change.

## 2026-12-29 — Photography search previews and German navigation
- Updated index.html, prints.html and licensing.html at root and under de/ to distinguish portfolio, print and licensing searches. Matched Open Graph titles and descriptions. German work and about links now target the German homepage. No new dependencies.
- Verified branch HTML by readback, static Chromium DOM checks at 390 and 1440 px in both color schemes (scripts and external resources disabled), canonical and OG URL agreement, German target IDs and live share image HTTP 200. No full visual or interactive test, live deployment check, ranking or sales measurement.

## 2026-12-29 — Keep viewer rail scrolling off the layout read path
- The daily gate rose from WARN to FAIL after the viewer rail fix added two bounding rectangle reads in gallery-bundle.js. Homepage motion estimate went from 12.5 to 19.5 ms per frame against a 16.7 ms budget. The reads ran after class writes, forcing synchronous layout.
- Scroll the selected thumbnail into view with the native nearest option instead. Same rail visibility behaviour, no layout reads in the animation path. Cache tag bumped on the homepages and collection pages that load the bundle.
- Verified with the website gate and a mobile width render. Prices, links, layout and translations unchanged.
- Rollback: revert this PR.

## 2026-12-29 — Keep the existing CW footer mark visible on narrow screens
- Reviewed Chubbi's brand handoff: current live homepages/brand assets at site-local day and night with opposite OS color scheme, 390/1440. Browser reported a zero-height footer mark at narrow width; actual screenshot confirmed it was missing. The existing 100% flex basis became the column's height on mobile. Header mark and actual icon assets were already present.
- At the existing 850px column breakpoint, give the existing footer pseudo-element automatic basis, no shrinking and a 27px minimum height. Preserve the existing SVG design, currentColor, icon files and broad desktop layout. Update the shared CSS copies, and apply the same tiny rule in the existing shared footer initialization so previously generated pages with embedded styles are corrected in normal JS browsers without mass HTML edits.
- Actual isolated Chromium on captured current live homepages: three languages × two local hours with opposite OS theme × 320/390/850/1440 (24); 6 inner page types × two hours × 390/1440 (24). Actual masks loaded, correct foreground contrast inheritance, nonzero 27px mobile mark and screenshot, no horizontal overflow or page errors. Verified actual manifest PNG 192/512, root ICO 16/32/48/64, Apple 180 and favicon PNG64 unchanged. No real inquiries/payment.
- Rollback: revert or restore from backup/bibi-overnight-b0edb23.

## 2026-12-29 — Restore full-detail gallery viewing and modal keyboard focus
- Actual Chromium on the Berlin collection (390 and 1440 widths): the viewer's thumbnail rail called undefined rectOf, preventing subsequent high-resolution replacement and selected-thumbnail scrolling. The last photograph remained the existing 480px thumbnail even at desktop DPR2. Arrow navigation from a focused buying action also detached that focus into the body.
- Use native bounding rectangles, restore the corresponding action focus (or close control), keep surrounding elements inert while open and restore previously changed state/focus and body scroll on close. Also opt out of cross-document transitions only while the modal is open: the desktop print navigation had an existing aborted-transition page error even though it reached the destination. Preserve regular entry and image animations.
- Actual isolated Chromium tests: all 14 collection routes at 1440 DPR2 plus four mobile/tablet/language variants, first/last images loaded the existing chosen detailed sources in all 36 checks; active thumbnail visible, no document overflow or page errors. Keyboard-only modal open/wrap/arrow/tab/reverse-tab/save/cancel/return passed mobile and desktop. Browser accessibility-tree inspection showed modal and inert background; actual touch swipe and print-order modal navigation passed with normal motion. No checkout/payment/submission. No change to source photographs, prices, links or page layout.
- Rollback: revert this PR or restore gallery-bundle.js and changelog from backup/bibi-overnight-995c7af.

## 2026-12-29 — Preserve mobile panorama detail
- The direct Lindos panorama artwork uses a 1600 CSS-pixel inner image on screens up to 860px, but its source selection advertised only 92vw. Correct sizes on that detail page so horizontal exploration uses sufficient existing resolution. Deliberately transfers a larger existing asset on this one detail page; gallery initial loads, original image assets, crops, prices and links are unchanged.
- Actual isolated Chromium: 320 and 390 CSS pixels at DPR 2 selected the existing 2400 SVG, 850 at DPR 1 selected 1600, desktop 1440 at DPR 1 stayed 1600. Keyboard/touch inner scrolling, no document overflow, saved toggle and print inquiry navigation passed; no submissions, external requests or console errors. Nine gallery/overview checks were unchanged.
- Rollback: revert this PR or restore the changed paths from backup/bibi-overnight-9e90f0a.

## 2026-12-29 — Do not forward raw URL queries to optional analytics
- Reproduced on the three localized contact routes using the current official GoatCounter count.js (SHA256 792b7abd26c1fb6ae62906833e09a301251e2641816e69e4f95aba518f3fe3f0), with all sendBeacon calls captured locally. Even when path was clean, the vendor included complete location.search as q. A synthetic unknown query value appeared in both pageview and inquiry-start payloads.
- Strip q from the vendor's current data serialization before counting; retain the existing allowlisted channel/origin referrer, fixed event names and privacy gates. If a future script does not expose a compatible data method, leave optional stats off. No new tracking, form, UI, payment, source data or cookie changes. Shared analytics.js updated; existing browser caches may refresh on ordinary expiry.
- Real vendor-script Chromium replay: EN/DE/ZH pageview and inquiry-start, plus mocked successful inquiry submissions, verified correct sanitized source and event paths; no raw query, synthetic address, or message. 5 existing opt-out/automation/privacy and 2 blocker/incompatible-script cases pass (13 total). No actual network beacon or customer inquiry; historical transmission and actual server retention unknown.

## 2026-12-29 — Native responsive sizing for homepage collection covers
- The 14 lazy collection-card previews on each of EN/DE/ZH declared a generic 90vw/58vw width even when desktop mosaic tiles were only 288–398 CSS pixels. Chromium could choose unnecessarily large derivatives and request covers long before they were visible.
- Add native lazy-image `sizes="auto, ..."` with the original responsive fallback in all three homepage files, preserving image URLs, existing derivatives, hero, alt text, geometry, composition, colors, navigation, translations and older-browser fallback. No new dependency or asset recompression.
- Real isolated Chromium: EN/DE/ZH on 390@2x, 850@1x and 1440@1x; all 126 cards loaded on scroll at identical dimensions and destination links, no insufficient physical pixel widths across checked cards. Additional 1440@2x scroll pass. Initial image bytes at 390 EN/DE 1150→602 KiB, at 850 EN/DE 1240→550 KiB, at 1440 EN/DE 884→616 KiB in the same controlled local replay. These are not measured live page-load seconds. No analytics, inquiries, or purchases; native auto sizing and actual network performance on Safari remain unverified.

## 2026-12-29 — Keep the selected print-only format through room preview
- Actual browser path: selecting a 30 × 40 cm print-only order (€39) opened the framed 30 × 45 cm preview (€79), and the quote link carried framed parameters. The old label was “Frame preview”, but the selected print configuration did not travel with it.
- Carry finish and real size through print modal, wall preview, quote and return to order. Add print-only preview (no rendered frame/mat), select available formats for the chosen finish and preserve artwork identity; changing finish matches the existing price-table sizes (30 × 40 print-only vs 30 × 45 framed). Existing checkout product links, price table, photo color/composition, panorama inquiry-only behavior and JPEG offers unchanged. Bump print-order and preview-script cache tags.
- Verification: actual local Chromium EN/DE/ZH × 390/1440, six complete preview→quote→return paths plus three existing framed/panorama cases pass. Validated unchanged €39/49/79 selected amounts and expected existing Stripe href client reference without opening Stripe. No actual checkout, upload, form or analytics. Room geometry remains illustrative; no real phone or physical frame proof.

## 2026-12-29 — Social previews for contact, copyright and shipping
- Added missing Open Graph/Twitter title, description, canonical URL and image tags to three public, already-indexable pages. Reused the existing public homepage portfolio photograph with accurate image dimensions and alt text. No content/price/privacy changes.
- Site sitemap audit: 432 local HTML entries, no missing title/description/canonical/social title/image/url after the change; no noindex URLs in sitemap. Existing private/legal exclusions unchanged. Three real isolated Chromium page checks verified canonical, preview image dimensions, and mobile overflow. Public image already returned HTTP 200; no external social post or guaranteed crawler refresh.

## 2026-12-28 — Keep print inquiry text consistent when choices change

- What: `business.js` uses neutral localized prefilled inquiry text instead of copying the initial size, frame and mat into the editable message. `contact.html` loads script revision 9.
- Why: Switching a preselected framed 30 × 45 cm print to print-only 30 × 40 cm remained inconsistent in the editable message, despite the correct €39 price and structured inquiry fields.
- How: Only replace the automatic text when initially empty; leave manually entered and saved messages intact. Existing structured submission fields, size/frame rules and prices remain unchanged.
- Verification: Reproduced stale text in isolated Chromium in DE/EN/ZH; candidate 3/3 selection, price and draft preservation cases pass at 390px. Network intercepted, no actual inquiry or analytics sent. Actual email delivery and iPhone hardware not tested.

## 2026年12月28日 统一浏览器图标

主要 HTML 与两份生成脚本、site-experience.js 作品页补充逻辑改用同一暖白底 CW PNG。brand/site.webmanifest 采用 192 和 512 像素版本。新增根目录 favicon.ico 和 apple-touch-icon.png 以兼容浏览器默认路径。已检查 32px 图案、ICO 四种尺寸和页面引用，未实测 Safari 缓存。备份 backup/pre-tab-icon-5d00432。

## 2026年12月28日 内页导航吸顶

打印页实测滚动 1688px 后页眉离开视口，德语首页仍为 fixed。site-experience.css v17 和英德打印页内嵌样式改用 sticky、主题背景和现有页眉高度变量，调整锚点与预览偏移，更新引用版本。首页和作品集保留 fixed。发布前已核对样式范围，待正式站滚动复测。备份 backup/pre-sticky-6c54e34。

## 2026年12月28日 语言箭头对比度

iPhone 深色页眉的原生箭头呈黑色。site-experience.css v16、gallery-bundle.css v28、集合与打印页内嵌样式统一用 currentColor 绘制箭头，保留原生选择器，箭头不拦截点击。同步引用版本。已检查三语选项结构及 18 处样式，待线上验证，未实测 iPhone。备份 backup/pre-language-arrow-3e8e4f1。

## 2026年12月28日 页眉仅显示 CW

为避免姓名与摄影副标题重复占据导航，site-experience.css v15、gallery-bundle.css v27 和合集、打印页内嵌样式统一仅显示 CW。同步主页面样式版本。保留链接文本、页脚和原图标，沿用 currentColor 适配明暗。桌面标志宽 62px，手机 52px，点击区高 44px。依赖现有 SVG 与 CSS mask。
核对英德中首页、内嵌及共享样式引用和链接结构。浏览器未能启动，未验证实际明暗画面、手机交互和线上效果。备份 backup/pre-cw-header-eb69a80。

## 2026年12月28日 CW Cut 新 Logo 上站

改了什么。页眉品牌名左侧加 CW Cut 图形，页脚加图形。图形用遮罩跟随文字色，首页大图上与深色模式为白色，浅色纸面为黑色。新增 brand 目录黑白图形版与全名版 SVG、自适应 favicon、苹果图标、站点清单与品牌分享图 SVG。品牌色暖纸 #F6F2EB、黑 #111111、暖金 #A98A5B。三语首页加结构化数据 logo 与 og:logo，分享图仍用摄影作品。主页面图标链接写进页头，作品页由 site-experience.js 注入。生成器模板同步。site-experience.css 升 v14、gallery-bundle.css 升 v26、site-experience.js 升 v9，主页面引用同步。
为什么改。摄影品牌标志定版 CW Cut，站上此前只有文字品牌且无 favicon。
怎么改。只动共享样式脚本、主页面页头、集合与打印页内联样式尾部、生成器模板与新增 brand 资产。不改价格、法务、个人介绍与购买路径。
怎么验。本地渲染手机与桌面、深浅模式截图对照。门禁见 PR。已知限制。作品页旧版本串未逐页升，靠服务器缓存过期刷新。苹果图标主页面为 SVG，作品页注入 PNG，iPhone 主屏图标待真机验。
待BIBI验收。

## 2026年12月28日 巡检三处显示与三语修复

改了什么。版权页页眉选择器收窄到品牌链接，导航加弹性布局与间距。prints 页 JPEG download 标题补三语词典条目。收藏页导航补 About，与其余页一致。copyright、saved、prints 三页 site-locales 版本串升至 v27。不改价格、结账与个人介绍。
为什么改。12月28日巡检发现版权页导航挤成一行且 Work 字号异常，中文版 JPEG 标题不翻译，收藏页导航缺关于我。根因是 header a:first-child 同时命中品牌与导航首链，导航无间距样式，词典无精确条目。
怎么改。只动 copyright.html、saved.html、prints.html 版本串与 site-locales.js 一行词典。
如何验证。脚本语法检查，词典条目与重复键核对，手机宽度标注对照图。待BIBI验收。短板对照图非真机截图，深浅模式与 iPhone 真机未验证。

## 2026年12月26日 全景手机拖动修复

改了什么。The Bay Below the White Village 作品页全景在手机上恢复左右拖动，图片宽1600像素，容器横向滚动。首页、打印页、海岸系列页全景同步写死图片宽度并加横向手势。gallery-bundle 样式版本串升至 v25，artwork-features 升至 v5。完整全景保留，不裁切，不改价。
为什么改。用户截图反馈手机拖不动。根因是作品页通用图片规则权重高于全景规则，图片被锁在容器宽度内，没有溢出可滚。75号删文案未改全景样式，不是75号造成。
怎么改。提高全景规则权重，容器加 touch-action 横向与纵向、overscroll 包含，图片不拦截手势。宽度按2400乘369比例写死。
如何验证。样式权重与宽度计算核对，门禁脚本，手机标注对照图。待BIBI验收。短板对照图非真机截图，iPhone 真机拖动未验证。

## 2026年12月26日 联系页白色卡纸复选框对齐修复

改了什么。联系页选打印时白色卡纸复选框回到标签左侧，尺寸17像素。artwork-features.css 增加联系表单内卡纸选项两行样式，contact.html 样式版本串升至 v5。
为什么改。表单通用样式把输入框设为整行宽度，卡纸横排样式此前只覆盖装框预览区，联系表单复选框错位。
怎么改。只加两行样式与版本串，不改价格、文案与表单逻辑。
如何验证。样式优先级核对，巡检门禁总体 WARN 无 FAIL。待BIBI验收。短板手机窄屏未真验证，表单真实提交未验证。

## 2026年12月26日 恢复个人介绍

改了什么。首页个人介绍恢复75号删减前原文，含镜头之后小标题、摄影是一种观察段、我生活在柏林段。英文页与德语页同步恢复，中文走现有三语词典原文。75号其他删减全部保留。
为什么改。用户纠正个人介绍属于必须，不应删，截图只剩住在柏林一句。
怎么改。只恢复介绍区块，与删减前版本逐字对账一致。不改价格、结账、脚本与样式，故无版本串提升。
如何验证。英德介绍区块与删减前提交逐字一致，中文词典三条原文在位，门禁脚本，手机标注对照图。待BIBI验收。短板对照图非真机截图。

## 2026年12月26日 删除多余小注释与营销腔文字

改了什么。全站删减173处，含重复卡片价格、查看系列、眉题小标签、系列介绍句、授权三类卡、重复问答、Instagram营销段、联系页草稿说明。主页面可见文字少约九千字。保留价格、法务、交付、退货损坏处理与两日回复。打印39欧元起，授权60欧元起，未改价。site-locales升v26，gallery-bundle与print-order版本串同步。
为什么改。用户指出网站多余文字很多，小注释重复解释营销腔优先删。
怎么改。只删或缩短可见文字，三语词典补新短句，不改结账链接不裁图不大改风格。审计未发现彩色左边框装饰与嵌套模态，画框模拟边框与分页分隔线保留。
如何验证。脚本语法检查，价格保留核对，门禁脚本，手机标注对照图。待BIBI验收。短板对照图非真机截图，作品子页版本串靠缓存过期。

## 2026年12月24日 联系页隐私说明三语修复

改了什么。联系页中文与德语版隐私说明后半段恢复完整翻译，补齐不构成购买义务与两个工作日内亲自回复。site-locales 版本串在联系页升至 v25。
为什么改。英文原文更新后词典键仍是旧句，文本节点对不上，中文与德语版混入英文。
怎么改。只更新词典对应条目与联系页版本串，不改表单、价格与结账。
如何验证。词典语法检查，英文文本节点与词典键逐字对账。待BIBI验收。短板是合并前未做线上复查，门禁抓取环节中断未产出报告。

## 2026-12-20 德语长尾落地页

改了什么。新增 de/berlin-wandbild.html 与 de/hotel-wandbilder-berlin.html 两页德语长尾，标题描述 canonical OG FAQ 结构化数据齐全。de/prints 与 de/licensing 加内链，sitemap 加两条，llms 加两条。
为什么改。通用词无排名，现有德语页只覆盖 Kunstdruck 与 Lizenz 两个大词，缺 Berlin Wandbild 与 Hotel Wandbilder 长尾入口。
怎么改。复用德语授权页模板与样式，不改价格不改结账。
如何验证。门禁实跑，链接与结构化数据解析检查，合并后等 Google 重抓看展示。

## 2026-12-20 欧洲卡片灰框与 SEO 首句

改了什么。首页系列卡片图片容器底色改透明，与页面一致。竖图限高居中时左右不再露灰色占位底。不裁切，不用 cover，容器不强行改比例。gallery-bundle.css 升 v24。首页、prints、licensing 英德页加 FAQ JSON-LD 带具体数字。授权页首句改直接回答，60 欧元起，三语词典同步，site-locales 升 v24。各页 meta、OG、canonical 已核齐全未改。
为什么改。竖图在横容器左右灰色留白不符合排版偏好，用户明确不要裁照片。SEO 报告指出各页缺首句直接回答与数字 FAQ，AI 引用弱。
怎么改。只改容器底色与结构化数据和授权首句，不改价格不改结账不裁图。
如何验证。词典语法检查，FAQ JSON 解析，门禁脚本，手机标注对照图。待BIBI验收。短板对照图非真机截图，其余页面 CSS 版本串靠缓存过期。

## 2026-12-20 动效门禁修复

改了什么。导航、主题、卡片标题、画框预览的过渡只留 transform 与 opacity，布局属性 padding、width、top、left 不再动画。画框位置改 CSS 变量加 transform 定位，宽度改变量驱动。全景宽图改类名控制，不再写内联布局样式。阅读进度最大值缓存，滚动时不读页面高度，尺寸变化时重测。布局读取收敛到单点辅助函数，页眉高度缓存复用。gallery-bundle.css 升 v23，gallery-bundle.js 与 site-experience.js 版本串同步提升。
为什么改。网站门禁动效 FAIL，估算 57.6 毫秒每帧，9 处布局动画，7 处布局读取。
怎么改。只改过渡属性与读取时机，视觉终态不变，不改价格不改结账不改文案。
如何验证。动效工具本地复测 12.5 毫秒每帧，布局动画 0，布局读取 2，模糊动画 0。脚本语法检查通过。手机标注对照图。待BIBI验收。短板是作品子页版本串未逐页提升，靠缓存过期，旧资产功能不受影响。对照图非真机截图。

## 2026-12-20 授权期限条款与德语残留修复

改了什么。英德授权页补期限起算、到期停止使用、书面续期、印刷只涵盖一个版次，中文词典同步。德语授权页修三处英文残留。site-locales 版本串升至 v23。
为什么改。自用审计发现授权缺期限起算与到期规则，买家付费前三疑虑里退出和退路没说清。
怎么改。只改文案与词典，不改价格不改结账。
如何验证。词典三语逐条核对，脚本语法检查，手机标注对照图。待BIBI验收。短板对照图非真机截图。

## 2026-12-20 llms 地图与动效缓存

改了什么。根目录新增 llms.txt，11 条入口链接。site-experience.js 切语言时不再逐卡读位置，卡片几何缓存，尺寸变化时才重算。首页脚本版本串升至 v7。
为什么改。AI 搜索缺站点地图。逐卡读布局会触发反复重排，卡多时切语言卡顿。
怎么改。llms 草稿经校验器对 sitemap 验 100 分。几何在加载、窗口尺寸变化和页面高度变化时经动画帧合并重测，切语言只读缓存。
如何验证。脚本语法检查通过。本地手机视口渲染核对。待BIBI验收。短板是其余页面脚本版本串未逐页提升，靠缓存过期生效，旧脚本功能不受影响。

## 2026-12-20 柏林图名同步

德语商店运行时翻译作品名。de/prints.html 三处链接对齐线上德语卡片名称，保留原锚点。无新增依赖。已检查目标 ID，移动端和线上跳转待核对。

## 2026-12-20 德语购买指南

de/prints.html 添加三幅柏林摄影作品的页内链接，方便直接选购。沿用已有样式，无新增依赖。已核对页面结构和新增内容，未改价格或交易流程。未完成多视口渲染测试，线上表现和转化待核实。

## 2026-12-20 柏林搜索摘要

collection-berlin.html 更新英文标题和搜索、分享摘要，说明 50 张作品及印刷与授权选项，帮助访客判断页面是否符合需求。无新增依赖。已比对分支源码，正文、链接和脚本保持原样。上线响应、搜索摘要采用情况及排名仍需另查。

## 2026年12月19日 三站入口互链

改了什么。首页三语页脚各加一条克制的 Wedding 三维打印入口，链接带 photo 来源标记，词典同步新增三语条目，引用词典的页面版本串各加一。
为什么改。三站互相导流，摄影访客能发现本地三维打印服务。
怎么改。复用页脚现有链接样式，不改版式与价格。
如何验证。本地渲染手机视口核对三语页脚，链接指向三维站，合并后线上复查。

## 2026年12月18日 中国系列首图

改了什么。首页三语中国系列封面与中国系列页头图及分享图换为北京故宫铜狮图Under the Imperial Sky。系列页作品首位原本已是此图。
为什么改。用户判断此图作为中国首图更好，辨识度高于原封面。
怎么改。复用站内已有三档图片，横图比例不变，首页横竖配对布局不动。标题地点三语复用现有词典。图片引用加版本串防缓存混版。
如何验证。核对最新主分支1613544与开放改动62号。检查三语首页与系列页引用、尺寸与替代文本。待BIBI验收。

## 2026/12/18 Licensing reply promise at the inquiry button

Why: the two business day reply promise only appeared inside the last folded FAQ answer, so a visitor deciding whether to inquire could not see it at the decision point. Competitor pages state reply and dispatch times beside their order actions.

What and how: show the existing no obligation and personal reply sentence directly under the hero inquiry button on the English and German licensing pages. The English sentence already exists in the locale table, so Chinese and German switching reuses the approved translation. No price, fee table, inquiry route or legal wording changed. Bump the business stylesheet version on both pages and align the German page locale script version with the English page.

Verification: checked against master 2a1c9e2 on 2026/12/18. Confirmed the sentence matches the locale table exactly once and the German text matches its dictionary entry. Live and phone checks still to run after merge.

## 2026-12-17 — Berlin collection search snippet

Clarify the Berlin street and architecture photography title and description. Keep the existing collection title, originals, order, routes and sales links.

## 2026-12-17 — Image search: A Crown of Copper

- Describe the copper-green dome and autumn framing in image and sharing metadata. Preserve the artwork, its URLs and all purchase and licensing links.

## 2026-12-17 The Long Avenue: image search context

Give the artwork title, summary, image description and structured data the same visibly verifiable subject: the Berlin TV Tower behind an autumn avenue. Keep the existing gallery assets, framing, canonical and purchase paths. Verify EN/DE/ZH in mobile and desktop Chromium; indexing and search clicks are not verified.

## 2026-12-17 Search Console indexing audit

Declared the SparKüche sitemap in the root robots.txt alongside the photography and Wedding 3D sitemaps, so all three sitemaps are discoverable from the only robots file search engines read for this domain. Audit of all 825 sitemap URLs across the three sites found no 404 and no noindex entries in any sitemap; legal, privacy and saved pages keep their intentional noindex and stay out of the sitemap; the privacy page now matches the other legal pages and was removed from the sitemap.

Verification: fetched every sitemap URL on 2026-12-17 and recorded status, noindex and canonical; crawled internal links from all sitemap pages and found no dead internal target once the base element and script template strings were accounted for.

## 2026-12-16 Gallery usability and buyer-path review

Refined the gallery hierarchy and viewer for narrow screens: less space before the gallery, readable portrait framing, a consistent close control, and keyboard navigation that returns focus to the selected work. Preserved original crops, colors and all gallery assets. Existing lazy-loaded thumbnails now use rendered widths where the browser supports them. In one controlled Berlin viewport comparison at 1440 px, the same first eight thumbnails transferred 550,814 bytes instead of 1,278,398 bytes.

Fixed the Lindos panorama's artwork metadata and inquiry-only paths in photo detail, framed preview and print shop. Retired peacock links retain an inquiry route for the original work rather than silently switching the artwork. Standard artwork purchase flows and prices remain unchanged. Unified anonymous event handling on gallery pages, kept privacy opt-outs, and corrected locale URL metadata. Legal-page noindex is unchanged.

Verification: Chromium at 320, 390 and 1440 px, across EN/DE/ZH; verified keyboard focus, regular purchase and panorama inquiry, language metadata and mocked events. No live purchase or message was submitted.

## 2026-12-16 Gallery curation and row balance

Reviewed the 422-entry catalog across collections (421 raster images plus the separate Lindos panorama), ranked 88,410 raster comparisons, then checked contact sheets for reframed or near-identical scenes that hashes do not catch. Consolidated 16 entries, including the Berlin Cathedral variations (kept *Cathedral in Evening Light*) and the cross-series stream study (kept *Water and Stone* in China). Other views were kept where they add a different subject or composition. Original source photos and existing public preview assets were not deleted; retained pages keep their existing artwork IDs and aspect ratios.

Regrouped all rows in Berlin, Coast, Nature, Night and Wild, plus Autumn after curation. Full rows are balanced against natural aspect ratios, not padded with new thumbnails in an old row; the Lindos panorama remains a separate feature, outside the regular Coast lightbox sequence. Synced gallery counts, collection image schema, catalog, volumes, sitemap, navigation, and related cards. Old detail URLs redirect, and saved artwork and frame preview resolve old IDs. No prices or checkout mappings were changed.

Verification: replayed all six touched collections in isolated Chromium at 1440, 900 and 390 px, across EN/DE/ZH. Checked counts, no sideways scrolling, first images, lightbox/Escape, legacy links including locale and UTM, old saved artwork resolution and frame preview. Existing translation lint warnings remain (103 versus 105 at baseline); no payment, order, original-photo upload or fulfillment test.

## 2026-12-16 Portfolio selection across five series

Added 18 photographs across Berlin (4), coast (2), night (3), nature (5) and wildlife (4). Chose varied compositions and checked similar existing subjects. Added 54 sRGB WebP previews, localized titles, individual pages, adjacent navigation, related works, catalog, collection cards, image schema and sitemap. Versioned the gallery assets. Homepage counts 421 regular works, with the Lindos panorama separate. Original files stay private. Checked dimensions and references locally. Browser and payment flows unverified at commit time.

## 2026-12-16 Wild Encounters — two winter studies

Selected one frame per motif. Added six metadata-free WebP derivatives, two detail pages, adjacent navigation, archive and catalog records, sitemap entries, gallery counts and title translations. Kept the homepage cover and existing titles. Omitted direct JPEG checkout on new detail pages pending fulfillment mapping. Verified local dimensions, links and data consistency. Live mobile, favorites persistence and checkout untested at commit time. No originals uploaded.

## 2026-12-16 Trust copy at decision points

What: buy modal now states 14 day withdrawal and damaged or wrong print remedy before checkout; prints FAQ covers wrong print and missing or wrong JPEG; licensing FAQ covers no obligation inquiry, scope change re quote, wrong file resend, personal reply timing; contact form repeats no obligation and reply timing. Why: three pre payment doubts, exit, remedy, fallback, were answered only on policy pages. How: concise copy near decision points, three languages via existing locale dictionary and modal language function, no price or checkout link changes, version strings bumped. Verify: modal and FAQ text present in EN DE ZH, links unchanged.

# Changelog

## 2026年12月16日 打散首页连续双图

三语首页 index.html 引用 gallery-bundle.css v22。移除桌面七组配对和排序，用十二列网格按现有顺序编排为 1、3、2、1、2、1、3、1，避免重复节奏。保留手机、筛选、主题变量及全景收尾。无新增依赖。静态核对各语言十四项、网格无重叠。发布前未实测浏览器。备份 backup/home-63f6c05。

## 2026年12月16日 首页错落排版与 Lindos 全景收尾

三语 index.html、gallery-bundle.css v21。为避免七组封面上下齐平，桌面保留原比例与顺序，竖幅分两档下移，微调标题和间距，鼠标悬停或键盘聚焦显示入口。触屏保留入口。英文全景移到系列后，沿用主题色，桌面居中可点击，手机保留滑动与查看链接。无新增依赖。备份 backup/home-20261216-2fc64d3。
静态检查三语各十四张、七组横竖配对、样式版本、主题变量及断点宽度计算。Chrome 本地进程退出 134，提交时未完成实机、三语明暗视觉和生产验证。未改图库交互或支付。

## 2026年12月16日 首页系列桌面横竖配对与呼吸感间距

改了什么：首页系列桌面改为每行一横一竖配对，左右顺序逐行交替，标题在图下方。用户先反馈不要贴太紧，随后要求再松一点。桌面栏距最终由十六像素放大到六十四像素，行距由六十四像素放大到一百二十八像素，图与标题间距由十六像素放大到三十二像素，标题与说明间距为十二像素，查看入口上间距由八像素放大到十六像素，系列标题区下间距由五十五像素放大到八十像素，区块上下留白下限分别提高到一百一十二与九十六像素。系列网格最大宽度由一千二百八十像素收至一千二百一十六像素，让图高略降，留白读起来是主动排版而不是空洞。八百六十一至九百八十宽度用四十八像素栏距与一百零四像素行距，避免窄桌面被间距挤压。手机统一卡版式不变。三语首页样式版本串统一提升到二十。
为什么改：上一版桌面编辑行上线后真机出现大片空白，用户建议横一张竖一张交叉；配对版初稿被用户指出贴太紧，放宽一档后用户要求再松一点，需要在不回到大空洞的前提下继续增加呼吸感。
怎么改：基于含 Lindos 全景横幅的最新主分支重做，保留首页全景横幅。删除桌面编辑行规则，换成配对规则，不新增覆盖层，不裁切照片，不改系列顺序。横竖宽度按九比四分配，栏距放大后两图高度仍对齐。十四张封面现有顺序正好七横七竖逐对配对，只用顺序规则实现逐行左右交替，系列页与手机版不动。
如何验证：配对审计七行均为一横一竖，多宽度几何核算横竖图高，桌面真实视口比例改前改后与手机未改对照图核对，静态断言全景横幅保留且三语版本串一致。合并后需真机刷新复核三语与深浅模式。

## 2026年12月16日 Lindos 全景置顶与三处露出

改了什么：全景从海岸系列网格末尾移到系列页顶部，替代原封面图位置，全幅整图加深色画廊衬边，标题、地点、查看与询价入口在图下，不压图。首页介绍与系列区之间新增全幅横幅，prints 网格前新增全景特辑区，三处共用同一组件。手机端整图条带下方加可横拖的细节视口与拖动提示，点查看进入单图页平移看全图。不裁切，不新增价格，询价口径不变。
为什么改：全景放在系列最下面没人看到，整行卡在手机上只有约六十像素高，看不清。比例六点五一比一决定整图必然矮，桌面靠全幅加衬边放大存在感，手机靠整图加横拖细节解决看不清。
怎么改：删除网格末尾全景行避免重复，组件样式写入共享样式与两页内联样式，三语词典补精选全景、拖动提示与查看入口，首页样式版本串提升。图片继续用九百六十、一千六百、二千四百三档响应式图，海岸页首图优先加载，其余懒加载。
如何验证：静态断言三页各一处全景组件、海岸网格无重复行、三语词条齐全；桌面与手机改前改后对照图核对。合并后需真机看横拖手感、三语与深浅模式。

## 2026年12月16日 首页系列版式桌面编辑行与手机统一卡

改了什么：首页系列桌面改为一行一个系列的编辑版式，图片与文字左右交替，图片高度上限五百六十像素，文字栏含标题、主题与张数、查看系列入口，行距六十四像素，下一系列可在屏内露头。平板双栏统一卡，手机单栏统一卡，竖图高度上限四百四十像素不再满屏，标题位置一致，整卡可点。十四张封面横竖各七张，三语首页同步，样式版本串统一提升。
为什么改：旧版式按序号轮换宽窄栏，竖图落入宽栏时被撑到近乎整屏高，旁边留下大片空白。用户选定桌面编辑行、手机统一卡的混合方案。
怎么改：以方向类区分横竖封面列宽，删除上一版方向拼贴规则换成混合规则，不裁切照片，全景整行规则不动，筛选模式保持原网格。竖图行文字栏与图片成对靠向交替一侧，栏间只留四十八像素，不再出现文字与竖图之间的大空洞；横图行同样四十八像素栏距。清掉上一版遗留的多余闭合括号。
如何验证：三语首页方向标记各七横七竖，桌面改前改后与手机对照图核对，多宽度几何核算，合并后需真机刷新复核三语与深浅模式。

## 2026年12月16日 Lindos 全景上站

改了什么：海岸系列新增全景作品 The Bay Below the White Village，地点 Lindos, Rhodes。系列网格末尾整行宽幅卡，只留照片、标题、地点，不裁切。新增单图页，桌面全宽展示，手机横向拖动看细节。大图视图对全景作品启用横向拖动并关闭滑动切图，信息栏改为全景询价。网页图为 960、1600、2400 像素宽三档，85 MB 原图不进仓库。三语标题、地点与询价文案同步，目录、站点地图与结构化数据同步。
为什么改：用户确认 Drive 中 DSCF9867 全景为 Lindos 作品，要求上网站。比例 6.51 比 1，套标准打印尺寸会裁掉大半，Gelato 无真宽幅条尺寸，定价与履约需先核成本，故本批不设假购买按钮，打印与下载走询价。
怎么改：共享大图脚本对宽比大于 3 的作品做全景处理，系列说明改为大多数作品标准价、全景询价。版本串同步提升。
如何验证：本地渲染桌面与手机网格、单图页与大图，脚本语法与三语词典检查，图片尺寸与文件大小核对。合并后需真机刷新复核。

## 2026年12月16日 打印结账免填作品名与画框预览身份修复

改了什么：购买对话框去掉复制标题说明、标题输入框与复制按钮，三语同步。prints 介绍与常见问题改为作品自动带入结账、无需填标题，三张包与六张包仍需填各作品名。Stripe 六条在售打印链接与一条旧带框链接已移除作品标题栏，带框链接保留框色下拉，价格、欧盟收货地址与说明不变。作品身份继续以 client_reference_id 传递，规格由各自付款链接区分。画框预览入口在购买对话框中所有装框与无框规格都显示，并携带所选作品的准确页面路径；此前精选卡短标识拼出的路径与预览目录不一致，预览会回退到另一张图，且无框规格时入口被隐藏，看起来像只有主推有预览。预览页的购买与下载入口扩展到目录全部作品，不再只限十二张精选。
为什么改：单张 JPEG 早已免填标题，但打印链接漏改，用户截图指出结账仍要求粘贴作品名；随后又发现弹窗画框预览打开错图、其他作品看不到预览入口。
怎么改：只改共享购买脚本、预览脚本、prints 与德语 prints、三语词典与版本串，删掉复制标题的标记与死样式，不新增覆盖层。Stripe 只改自定义字段并逐条回读。
如何验证：Stripe 回读确认七条打印链接无作品标题栏、带框四条保留框色、价格与收货国家不变。静态断言覆盖弹窗无复制标题元素、预览入口不隐藏、十二张精选与目录作品路径映射、目录四百零一件均有图片数据。改前改后对照图为标注图，合并后需真机刷新复核。

## 2026年12月16日 购买对话框与画框预览修复

改了什么：prints 与德语 prints 点 Buy print 现在原地打开购买对话框，主推作品自动选带框 30x45。带 buy 与 tier 参数直达 prints 也会自动打开对应作品与规格。画框预览按 art 参数加载作品图与作品选择列表，横图竖图、三语、房间页签、规格与框色可用。相关脚本版本串同步提升。单图页操作区改为与大图右栏一致的安静层级，价格摘要、实色购买主按钮、下载次按钮、三张包小链接，其后是收藏、画框预览、询价与授权的安静文字链接行，等高对齐，三语同步。
为什么改：安静网格改版后 prints 卡只剩购买按钮，但购买脚本仍读取已移除的下载与三张包元素，第一张卡就报错停摆，点击只剩链接跳转且对话框不开。画框预览引用了作用域外的下载按钮变量，作品列表加载被误报失败，图不显示。
怎么改：购买脚本对可选元素先判空再绑定，购买按钮读取自身链接里的规格。预览页在本作用域创建下载按钮并随作品更新。价格与结账链接不变，作品身份继续随结账链接传递。
如何验证：旧脚本在测试环境复现报错与预览失败。新脚本二十一项自动测试全过，覆盖 prints 点击、德语 prints、中文与德语直达参数、主推规格、结账身份、焦点与关闭、预览横竖图与控件。合并后需真机刷新复核。

## 2026年12月16日 浏览网格降噪与作品三区视图

改了什么：系列浏览卡只留照片、标题和地点，下载、购买与三张包不再逐卡重复。每个系列页在介绍下用一句话说明印刷品 39 欧元起、JPEG 下载 6.90 欧元，打开作品即可购买，三语齐全。prints 与德语 prints 的精选卡只保留购买主按钮，JPEG 与组合优惠仍在下方价格区集中说明。相关作品与收藏网格同步去掉逐卡购买行。作品大图改为三区，左侧本系列缩略图栏、中间照片、右侧信息与购买面板，面板顺序为标题、地点、计数、价格摘要、购买、下载、三张包和次级链接。手机端缩略图栏变为照片下方横条，信息在下方堆叠。
为什么改：用户截图指出每卡重复三个入口形成视觉噪声。专业画廊网格通常只给作品信息，价格与购买放在作品页。本站多数作品价格相同，逐卡重复不提供新信息。
怎么改：只改共享脚本与共享样式，并同步系列页内联样式副本，脚本与样式版本串同步提升。不改价格、结账链接和结构化数据，单图页购买入口保持不变。
如何验证：脚本语法检查，静态断言浏览卡无购买行、prints 卡只有一个购买入口、价格区优惠仍在。改前改后对照图覆盖桌面与手机、竖图与横图。合并后需真机三语与深浅模式刷新确认。

## 2026年12月16日 商业页结构化数据

改了什么：prints 与德语 prints 加 Product 和 AggregateOffer，价格区间 39 至 119 欧元与页面一致。licensing 与德语 licensing 加 Service，价格区间 60 至 990 欧元与页面一致，服务区域写 EU。contact 加 ContactPage。首页 Person 与各商业页 Person 加 sameAs 指向 Instagram。
为什么改：商业页此前没有结构化数据，搜索引擎读不到商品、服务和实体关系。
怎么改：静态写入 JSON-LD，不写评价、库存和退货承诺，价格只用页面现行价。
如何验证：逐页解析 JSON-LD，断言类型、价格区间和 sameAs。

## 2026年12月16日 德语 prints 与 licensing 搜索页

改了什么：新增 /de/prints.html 与 /de/licensing.html 两个德语独立页，德语标题、描述、正文和购买入口静态写入。英文页与德语页互加 hreflang 与 x-default，各自 canonical 指向自己。德语首页内链改指德语页，sitemap 新增两条德语地址并带语言交替标记。
为什么改：赚钱页此前只有英文搜索版本，德国买家搜 Kunstdruck Berlin、Fotografie Lizenz Berlin 时很难竞争。
怎么改：复用现有页面结构、样式、价格和购买路径，正文用站内三语词典静态译出，法务口径不变，不改价格。
如何验证：断言两页 lang、canonical、hreflang、标题关键词和德语购买文案齐全，sitemap 条目数增加两条。手机视口对照图核对。合并后线上抓取两页复核，真机刷新确认。

## 2026年12月16日 prints 卡片 UI 层级修订

改了什么：按 UI SOP v2.1 修订卡片入口。购买与下载保留一行等高 48px，购买为唯一实色主按钮，下载为透明次按钮。三张包从购买行移入次级文字行，与画框预览、收藏、询价同层，字号 13px，触控高 44px，间距只用 4、8、12、16px。按钮字号回到 12px 阶梯，字重只用 500 与 700。动态入口同步，脚本版本串更新。
为什么改：三行入口太挤，主次不清。访客先看到照片和购买，组合与服务入口退后一层。
怎么改：只改现有声明和入口位置，不新增覆盖层，不改价格和链接。静态入口保留。
如何验证：断言 12 张卡购买行只有两个按钮，三张包在次级行。脚本语法检查通过。390px 对照图核对层级。合并后真机三语与深浅模式刷新确认。

## 2026年12月16日 prints 购买按钮静态优先

改了什么：prints 页首屏主按钮改为 Shop art prints 并跳到精选区，12 张精选卡静态写入 Download JPEG、Buy print · from €39 与三张包入口，询价降为次级文字链接。401 个单图页静态写入同样的下载与购买入口，询价降为次级链接。print-order.js 与 artwork-features.js 改为复用静态入口并按语言更新文案和链接，不再重复注入。site-locales.js 补齐中德词条，相关脚本版本串更新。生成器同步更新，避免重跑时回退。
为什么改：审计发现静态 HTML 以询价为主按钮，直接购买靠脚本注入，访客和搜索引擎容易以为只能询价。
怎么改：购买入口直达现有 prints 选尺寸弹窗路径，下载直达现有 Stripe 链接并带作品标识，价格不变。
如何验证：静态文本断言 12 张卡与 401 个单图页均含购买和下载入口，询价均为次级链接，脚本语法检查通过，手机视口对照图核对按钮层级。合并后线上抓取 prints 与单图页复核，真机三语刷新确认。

## 2026-12-15 自测流量排除加固

改了什么：自动化浏览器不再计数，预览域名不再计数，标记参数用后自动从地址栏清除，首页与 prints 页脚本版本串更新。
为什么改：未标记的代理检查仍会进入报表，标记链接若被转发还会误伤真实访客。
怎么改：analytics.js 与 gallery-bundle.js 同步同一套排除逻辑。
如何验证：脚本语法检查与排除逻辑模拟；合并后线上抓取复核，真机标记仍需每个浏览器各做一次。

## 2026-12-15 — 紧急修复：Token 循环引用致白字浅底

- 改了什么：基础层 11 个色阶改回具体色值（ink-100/400/500/850/900、warm-100/300/400/800、brand-200、error-500），不再引用语义层；gallery-bundle/site-experience 版本串 v12→v13。
- 为什么：PR #45 基础层写成 var(--text-primary) 等语义变量，与语义层 var(--ink-900) 互相引用成环，CSS 变量失效，hero 深底消失、白字落在浅底看不见（owner 手机截图）。
- 怎么改：17 处 Token 块（gallery-bundle.css、site-experience.css、prints 与 14 个 collection 内联副本）同步替换；基础层只许具体色值，语义层单向引用基础层。
- 如何验证：脚本建变量引用图断言无环；合并后线上抓取 gallery-bundle.css?v=13 复核 ink-900=#1c1c19、warm-100=#f5f4f0，owner 手机刷新确认 hero 深底白字恢复。

## 2026-12-15 — 配色系统落地（SOP v2.1 §4.1 两层 Token）

- 改了什么：登记四套色阶——主色墨 --ink-50..950（12 级）+ 暖棕 --brand-50..900（10 级，500=#8a735c 基准，每级用途写死在 Token 块注释）；中性 --warm-50..950（11 级，混微暖色相）；功能色绿/红/黄/蓝各 4 级（浅底/图标边框/深文字/hover）；辅助色明确为无，暖棕面积 ≤10% 且只许 hover/focus/进度条/选中边框/链接强调。两层 Token：基础层描述颜色，语义层（--text-primary/--bg/--border/--btn-primary-bg/--focus-ring 等）描述用途，组件只调语义层；四份 CSS 中 Token 块外硬编码 hex 清零（含画框/场景物理色登记为 --frame-*/--scene-*，透明色改 color-mix）。修对比：muted #77756f（4.19:1）→ warm-700（4.99:1），accent 文字 #8a735c（4.07:1）→ brand-600（4.86:1），焦点环 #ae8758（2.98:1）→ brand-600；正文近黑 ink-900 on 纸 warm-100（15.52:1），暗区文字改近白。功能提示 .notice-* 图标+文字、表单错误加图标前缀，禁只靠颜色。
- 为什么：SOP v2.1 §4.1 要求新状态只许从现有体系挑色、禁现编新色；此前 muted/accent 对比不达 4.5:1，硬编码 hex 散布四份 CSS 且 :root 在三处重复定义。
- 怎么改：先删死层再改视觉——删 business.css 重复 :root、删夜色块旧变量重定义（改语义层重映射）、删 hero 渐变背景覆盖层、统一版本串（bundle/site-experience v12、business v7、artwork-features v4，saved 旧 v3 一并统一）；collection/prints 内联 CSS 由源文件重新生成（prints 字体层保留）。基于 master 96d0214、无在开 PR；保持黑白极简/直角/原布局与三语文案零改动。gallery-bundle 仍是自包含拼接副本，Token 块与 site-experience.css 逐字一致（注释已注明同步要求），拆分拼接留待下一轮。
- 如何验证：脚本断言 Token 块外 hex=0、两份 Token 块逐字一致、内联副本与源文件一致、括号平衡、对比度逐对计算（正文 15.52 / muted 4.99 / accent 4.86 / 功能文字 5.03–8.28 / 夜色 muted 8.45，全部 ≥4.5）；390px 改前/改后内容对照图（非真机截图）存协作目录；合并后线上抓取四份 CSS 与 prints/collection 内联块复核，owner 手机三语刷新确认。

## 2026-12-15 — 分享图 og:image 补齐（IG 链接缩略图）

- 改了什么：prints.html 与 licensing.html 新增完整 Open Graph + Twitter Card 标签（og:title/description/url/image/type/alt、twitter:card/image/alt），分享图复用首页现行作品图；index.html 补 og:image:type/alt 与 twitter:image/alt。
- 为什么：IG bio 四个链接里首页与 3D 页已有 og:image，prints/licensing 两页没有，分享/链接列表无缩略图。
- 怎么改：基于 master db7603e、无在开 PR；只动三页 head 与本文件，不改可见文案/价格/布局，无 JS/CSS 改动故不 bump 版本串。
- 如何验证：三页 og:image 与 twitter:image 各一份且 URL 一致；合并后线上抓取三页 head 复核，IG 链接缩略图由平台缓存刷新后显示（owner 手机确认）。

## 2026-12-15 — prints FAQ 与实际结账路径对齐 + 纸张规格（转化）

- 改了什么：prints FAQ「如何订购」区分两条路径——印刷品结账填作品名；JPEG 点作品下方 Download、单张直接结账不填标题、三张包/六张包结账填标题（旧文案一律「复制标题粘贴」，与单张带 slug 直达的实际路径不符，易吓退买家）。价格段补规格：200 g/m² 高级哑光纸（无反光）、带框实木+亚克力（Gelato Premium Matte 官方规格，2026-12-14 核）。三语同步 site-locales.js，prints 词典版本串 v17→v18。
- 为什么：12-14 GoatCounter prints 6 次访问、checkout 点击 0；竞品 print 页讲清纸张规格与上墙效果，我方只写 premium matte 无克重。先把路径说明与规格补齐，不改价。
- 怎么改：基于 master 275b2f9（PR #42 合并后，无在开 PR）；只动 prints.html + site-locales.js + 本文件；不改价格/Stripe 链接/法务。
- 如何验证：旧 FAQ 文案三语零残留、新文案 en/zh/de 各一份、版本串 v18；合并后线上抓取 prints 核对，owner 手机 390px 刷新确认三语不溢出。

## 2026-12-15 — 页脚 Instagram 入口改同色

- 改了什么：site-experience.js 页脚 IG 去掉深色描边胶囊、hover 反色与 handle 下划线，颜色改为继承页脚同色（color:inherit），字号 15px、图标 18px；保留独立一行、三语文案与 44px 触控高度，靠图标+文案+间距辨识。
- 为什么：用户手机截图反馈胶囊破坏页脚美感，要求同色、去下划线；分析后认为位置仍在页脚，只降视觉层级回页脚色系，不回退到紧贴法务链接的灰色小字。
- 怎么改：基于 master 2af0f80、无在开 PR；只动 site-experience.js 与本文件，版本串口径同 PR #41（Pages 缓存约 10 分钟沉降）。
- 如何验证：脚本语法、三语文案与无下划线/无边框断言、双查；合并后线上抓取核对，用户手机刷新确认。

## 2026-12-15 — 页脚 Instagram 入口改醒目

- 改了什么：site-experience.js 页脚 IG 由灰色小字内联链接改为独立一行深色描边胶囊按钮（--ink 文字/边框、16px、图标 20px、最小高度 44px、handle 下划线、hover 反色、focus 可见），文案三语 Follow on Instagram / Instagram 关注 / Instagram folgen + @chenshun.weng，aria-label 三语；全站有页脚页面统一生效，深色主题靠 --ink/--paper 变量自适应。
- 为什么：用户手机截图指出页脚最下面 IG 灰色小字看不太到；原样式继承页脚 muted 小字、无下划线无边框、紧贴法务链接，层级与对比度都弱。专业摄影站页脚社交入口通常独立成行、图标+handle、深色大触控区。
- 怎么改：基于 master 1ac6ad2、无在开 PR；只动 site-experience.js 与本文件。引用 site-experience.js?v=6 的页面不逐页 bump，靠 Pages 缓存约 10 分钟沉降（与此前 analytics 401 页同口径）。
- 如何验证：脚本语法与三语文案断言、双查（旧名零残留/链接/移动端宽度核算）；合并后线上抓取脚本核对，用户手机刷新确认。

## 2026-12-15 — Instagram 改名同步 @chenshun.weng

- 改了什么：contact.html 旧 IG 链接换新名；site-experience.js 给全站每个页脚注入 IG 图标+@chenshun.weng 链接（作品页同走该脚本）；prints.html 结尾新增三语 IG 入口段，site-locales.js 补中/德词条；site-experience.js/css 版本串 bump v6/v11、prints 词典 v17。
- 为什么：IG 账号改名，旧名已失效，站上链接须同步且全站可达。
- 怎么改：基于 master 0e56523、无在开 PR；全仓文本 grep 旧名仅 contact.html 与本文件历史条目。
- 如何验证：node --check 两脚本、grep 旧名零残留（历史条目除外）、手机视口靠 flex-wrap 与内联样式防溢出、两轮独立复查；合并后线上 grep 复核。

## 2026-12-15 — 法务页限制搜索收录

- 仅为 Impressum 与 Widerruf 增加 `noindex` 并从 sitemap 移除这两个网址，减少地址被搜索引擎检索到的机会。
- 保留正文、站内入口与抓取权限；首页、作品和购买页不变。

## 2026-12-14 — 法务页地址更换（待撤回确认后合并，尚未上线）

- 改了什么：impressum.html 与 widerruf.html 的服务提供者地址由 Adressgeber c/o 地址换为用户确认的私人地址（柏林，地址本身只写在法务页正文，不进本记录）；impressum.html 的 site-locales.js 引用由 v7 对齐至现行 v16（widerruf.html 已为 v16），防新 HTML 配缓存旧词典的混版。
- 为什么：用户确认改用私人地址作法务页地址；本 PR 先备好，待撤回确认后再合并，合并前线上仍为旧 c/o 地址。
- 怎么改：基于最新 master f64255a（#36 六张包、#38 Widerruf 均已合并）、无在开 PR；全仓文本搜索旧地址关键词（编号/Adressgeber/街道/邮编/城市），仅 impressum.html、widerruf.html 两处正文命中，privacy/shipping/licensing/contact/copyright/prints/首页三语/site-locales.js 等均无命中。地址块为 data-no-localize，site-locales.js 词典无旧地址词条、无需改词典；CHANGELOG 历史条目中的旧地址为当时记录，保留不改。本仓之外的 wedding-3d-print、sparkueche 两仓法务页不在本 PR 范围。
- 如何验证：断言两文件旧地址关键词零残留、新地址各出现一次、版本串为 v16；合并后线上抓取 impressum/widerruf 核对并等 Pages 缓存沉降，owner 手机刷新确认。

## 2026-12-14 — Widerrufsbelehrung 独立页（owner 批准）

- 改了什么：新建 widerruf.html（完整 Widerrufsbelehrung + Muster-Widerrufsformular，三空填现行口径：Adressgeber c/o 地址取自 Impressum、公开邮箱、§19 Kleinunternehmer；含 §356 Abs. 5 数字下载消灭条款）；shipping.html 撤回段改为摘要+链接 widerruf 页（删旧简版全文避免冲突，损坏重印/退款保留，数字下载段不变），页脚加 Widerruf 链接；site-locales.js 新增全部新文案中/德词条，shipping/widerruf/prints 引用 bump 至 v16（与六张包 #36 三方合并后词典为新版本）；sitemap 加入 widerruf 页。
- 为什么：soren 执行卡第 0 件，线上此前无完整 Belehrung（widerruf 页 404、shipping 只有简版段），法务完整性补齐。
- 怎么改：基于最新 master 8608c34、无在开 PR，GitHub API 攒批推送开 PR，法务页待 owner 合并批准。
- 如何验证：断言 widerruf 页三空/表格/§356 在位、shipping 链接与版本串、词典新词条齐全、sitemap 含新页；手机视口靠 business.css 既有 .wrap/.form 流式布局（与 impressum 同构），本地无浏览器截图，合并后 owner 手机刷新确认。

## 2026-12-14 — JPEG 六张包 €27.90 上架（owner 批准「六张也上」）
- 改了什么：prints 页 JPEG 区新增六张包 €27.90 档位与购买按钮（Stripe https://buy.stripe.com/fZudR98O90bx7f57UcbjW0a），文案与词典中/德同步，site-locales.js 版本串 v14→v15（prints 页引用）。
- 为什么/定价分析：阶梯单价单张 €6.90、三张 €4.97/张、六张 €4.65/张，量增价降合理且不蚕食主推 €12.90；€27.90 为 soren 方案价，owner 未另定价按此执行。Stripe 自定义字段上限 3 个，六张包结账用 3 字段每填 2 个标题（不含 The Long Avenue），24h 邮件附件、§356、§19 文案与三档一致。不自购。
- 怎么改：基于最新 master 8608c34、无在开 PR（Widerruf 并行未开 PR，本批只动 prints.html/site-locales.js/CHANGELOG.md 防覆盖）；Stripe 建产品/价格/支付链接后 GitHub API 文本编辑。
- 如何验证：断言六张按钮与链接在位、词典三语条目齐、版本串已 bump；合并后线上抓取核对。未验证：本地无浏览器截图，owner 手机刷新 prints 页确认按钮排布。

## 2026-12-14 — 首页/prints 加载瘦身（紧急，续 Loki 系列页内联）

- 改了什么：index/de/zh/prints 把同步外链 `site-mode.js` 内联（与 v4 逐字一致，文件保留）；英文首页去掉 `site-locales.js`+`photo-locales.js`（翻译引擎英文不读词典，DE/ZH 与子页保留）。
- 为什么：用户反馈加载非常慢。实测每请求 TTFB 1.1–3.3s（VM 代理口径）、Pages 缓存 max-age=600 且今日多次合并冷缓存，请求数放大延迟；英文首页白下载 88KB 词典。Loki 已先行内联 14 系列页 CSS+mode（11a05bd），本批补首页与 prints，不覆盖其改动。
- 如何验证：断言 site-mode 外链零残留、内联一份；英文首页词典零引用、DE/ZH 保留；合并后线上计时复核。

## 2026-12-14 — 反向统一技术栈：DE/ZH 首页切 bundle（owner 批准）
- 改了什么：de/index.html 与 zh/index.html 改引用与 EN 首页及 14 合集页相同的 bundle 栈（gallery-bundle.css?v=11 + gallery-bundle.js?v=7，site-mode v4 / site-locales v7 / photo-locales v2 / site-experience.js v5 不变），删除 14KB 页内内联样式与 responsive-gallery/gallery-enhancements/artwork-features/site-experience 四文件及 archive-data/gallery-core/gallery-enhancements/analytics/artwork-features 五脚本引用（旧文件保留不删，可回滚）。补齐 hero-commerce 变现行（译文取 site-locales 词典既有条目：Kunstdrucke ab €39 / Bildlizenzierung；艺术微喷 €39 起 / 图片授权）。修 DE/ZH 合集计数过期（5 张已删作品未扣：China 43→42、Europe 52→50、Britain 18→17、Brussels 15→14，合计 406→401 与 EN 一致）。
- 为什么：G1 盘点证据 EN bundle 是超集主栈（独有 23 选择器含 lightbox 变现动作/移动菜单，DE/ZH 四文件+内联为子集），DE/ZH 首页是落后孤例；owner 批准反向统一，之后修复只改一套，不在错误基础上继续。
- 怎么改：基于最新 master 47dcbd5，无在开 PR；GitHub API 文本编辑。只动 DE/ZH 首页，不动 EN/401 作品页/14 合集页；价格与 Stripe 链接不变。
- 如何验证：断言三语引用集一致、旧引用零残留、计数合计 401、hero-commerce 三语在位；bundle 移动端 hero 规则核查（top 规则仅 min-width:851px，≤850px hero-inner relative/inset auto，无 PR #33 前的优先级重叠）；合并后线上抓取核对。未验证：本地无浏览器截图，owner 手机刷新 DE/ZH 首页确认首屏。

## 2026-12-14 — UI 分析师第一批：hero 重叠 + 语言 URL 权威（owner 批准）
- 改了什么：①移动端 hero 重叠修复（建议 1.1 方案 A）：site-experience.css 移动块与 de/zh 内联样式的 .hero-inner 提升为 .hero .hero-inner 并显式 top/bottom:auto，压过此前同名高优先级 top 规则（12-13 修复因选择器优先级 0,1,0 < 0,2,0 从未生效，DE/ZH 手机重叠约 145px）。②语言偏好不覆盖 URL（建议 1.3）：site-mode.js 以 URL 为唯一权威，根路径保存偏好只跳转 /de/ 或 /zh/（保留 query/hash），不再把 / 渲染成中文/德语而 canonical 声明英文；无语言目录的子页面保留保存偏好。版本串 site-experience.css v10→v11、site-mode.js v3→v4（三语首页）。
- 为什么：UI 分析师 2026-12-14 审计 P0/P1，owner 批准第一批。
- 怎么改：基于最新 master f93f475，无在开 PR；GitHub API 文本编辑。SparKüche 与技术栈统一按 owner 决定不做。
- 如何验证：site-mode 逻辑 stub 9 例全过（根路径三态/三语目录/子页面偏好/utm 保留）；CSS 级联核算新选择器 0,2,0 与 top 规则同级且源顺序在后、top/bottom auto；分析师已浏览器注入实测重叠消失（658<678）。未验证：本地无浏览器截图，合并后线上抓取核对版本串，owner 手机刷新 DE/ZH 首页确认。

## 2026-12-14 — GoatCounter 自测排除（owner 批准）
- 改了什么：analytics.js 与 gallery-bundle.js 内统计块统一 opt-out：访问带 ?selftest=1 或 utm_source=selftest 时写入 localStorage 标记（gc-opt-out 及三站旧键 cw-analytics-optout/sparkueche-analytics-optout/gc-optout，同域共享），当次访问与此后页面/事件（checkout-click 等）均不发送；?selftest=0 清除恢复。隐私页开关同步写全部键。版本串 bump：gallery-bundle.js v6→v7（首页+14 系列页）、analytics.js→v5（顶层页+de/zh）。
- 为什么：自测占流量至少 34%（2026-12-13 Linux+Chrome 45/133），真实访客拆不开。
- 怎么改：基于最新 main 65cb97f，无在开 PR；克隆触发执行风险检查，改走 GitHub API 文本编辑。401 作品页 analytics.js?v=1 未逐页 bump，靠 Pages 缓存沉降（约 10 分钟）与旧键拦截覆盖。
- 如何验证：本地 stub 三态断言（无标记发送/标记零发送/selftest=0 恢复）；合并后线上抓取脚本核对 optKeys 与版本串。无可见 UI/文案变更。

## 2026-12-13 — Hero 分隔线滚动压图修复（owner 批准）
- 改了什么：桌面 hero-bottom 全宽发丝线改为只到左栏宽（::before，止于照片左边缘前 40px，与标题安全距一致）；滚动视差 7svh→4svh；≤850px 手机流式布局关闭视差，照片不再漂移压住下方文案/作品名。版本串 bump gallery-bundle.css→v11（首页+14 系列页）、site-experience.css→v10（德/中首页+根目录引用页）。
- 为什么：桌面复查发现向下滚动较深时视差把照片下移越过全宽分隔线，线短暂横过照片下部水面；静止首屏无此问题。
- 怎么改：两份 CSS 末尾追加同一定版块（en 走 gallery-bundle、de/zh 走 site-experience），基于最新 master 6cbd48f，无在开 PR；克隆触发执行风险检查，改走 GitHub API 文本编辑，未处理克隆内容。
- 如何验证：CSS 括号平衡；几何核算分隔线右端恒在照片左缘前 40px（851/1024/1440/1920px）；合并后线上抓取 CSS 确认新定版块与版本串。未验证：真机滚动手感（owner 刷新确认）。

## 2026-12-13 — Hero CTA 下划线压图 + 标题贴图修复（owner 桌面截图）
- 改了什么：CTA 下划线只随文字宽度（align-self:flex-start + width:fit-content），不再被 flex column 拉满左栏伸到照片上；桌面左栏宽度改为 calc(44% - gutter - 40px)，与照片左边缘留 40px 安全距；标题字号 clamp(44px,4.8vw,78px)，三语最长标题（德语 Stille Momente.）不溢出不贴图。版本串 bump gallery-bundle.css v9→v10（首页）、site-experience.css v7→v9（德/中首页）。
- 为什么：owner 桌面截图指出 CTA 横线覆盖照片、标题字体马上溢出贴图边；上线前未做桌面视觉复查。
- 怎么改：两份 CSS 末尾追加同一定版块，基于最新 master 55b9d8a；克隆触发执行风险检查，改走 GitHub API 文本编辑推送，未处理克隆内容。
- 如何验证：几何核算 851/1024/1440/1920px 四档桌面宽度左栏右缘与照片左缘间距恒为 40px、标题估算宽小于栏宽；CSS 括号平衡；合并后线上抓取 CSS 确认新定版块与版本串。未验证：截图自检（克隆内容风险检查禁止本地渲染，owner 刷新桌面+手机确认）。

## 2026-12-13 — Hero 动效重做（owner 同意本批，frontend-design）
- 设计计划：色彩只用站内墨黑 #1b1b18 与纸色 #f5f4f0；字体沿用现有衬线大标题，逐行揭示如排版落纸；布局不动；原则是一个编排好的时刻——动效由照片本身承担，其余保持安静，不做模板式到处淡入。
- 改了什么：删 72px 渐变叠化带，hero 改纯墨黑底，黑白过渡靠照片边缘、hero-bottom 发丝线与下一节纸色留白（移动端 hero 底部留白 84px→28px）；hero 照片 22 秒缓慢推镜（scale 1→1.07）；滚动轻视差（scroll-timeline，100svh 内下移 7svh，不支持的浏览器静止）；文案逐行揭示（eyebrow→标题→说明→链接→作品名，clip-path+上移，间隔 0.12–0.66s）。全部动效仅在 prefers-reduced-motion:no-preference 下启用。版本串 bump gallery-bundle.css v8→v9、site-experience.css v7→v8。
- 为什么：owner 指上一版只是生硬叠化，要求按 frontend-design 技能优化 UI 与动画。
- 怎么改：两份 CSS 末尾追加同一定版块以源顺序胜出，三语共用，无文案变更；基于最新 master fbc8947。
- 如何验证：CSS 括号平衡；合并后线上抓取首页确认 v9 与 hero-push 定版块；owner 手机真机看推镜/揭示/视差手感（未验证项）。

## 2026-12-13 — 首页黑白连贯（owner 追加）
- 改了什么：有 hero 的页面固定导航滚动后保持黑底白字与 hero 一体（不再变白条）；hero 底部 72px 渐变过渡到正文纸色，移动端 hero 底部留白加大避开渐变区；正文区块滚动淡入动效（scroll-timeline，克制无弹跳，reduced-motion 关闭）。版本串 bump gallery-bundle.css v6→v8、site-experience.css v5→v7。
- 为什么：owner 指首页白导航+黑 hero+白正文断层感、不连贯。
- 怎么改：两份 CSS 末尾追加定版块，三语共用，无文案变更。
- 如何验证：CSS 括号平衡；线上版本串与定版块抓取确认；owner 手机真机看首屏与滚动导航（未验证项）。

## 2026-12-13 — 手机端 hero/导航重叠修复（owner 同意本批）
- 改了什么：gallery-bundle.css 与 site-experience.css 末尾加移动端流式布局定版块（≤850px hero 改 flex 纵向流：图→文案→作品名依次排布，hero-inner/hero-bottom 取消绝对定位，eyebrow margin-top 归零；≤650px hero 与系列页顶部留白加 172px 下限，适配两行导航；长德语标题 overflow-wrap）。版本串 bump：gallery-bundle.css v5→v6（15 页）、site-experience.css v2/v4→v5（全站引用页）。
- 为什么：owner 手机截图（德语版）hero 文案与作品名/地点重叠、导航第二行压 hero 图、图与标题区脱节成大黑块。根因是 2026-12-11 hero 防重叠守卫在 site-experience.css 未限定桌面端，与移动端流式布局冲突；顶部留白依赖 JS 实测的 --site-header-height，测小了就压图。
- 怎么改：不删旧规则，末尾定版块以源顺序胜出（与既有补丁式 CSS 一致）；三语共用同一套规则，无文案变更。
- 如何验证：CSS 括号平衡与规则存在性文本校验；线上抓取首页/系列页确认新版本串与定版块生效；owner 手机真机复查德语版首屏（未验证项：真机手感与滚动时导航 solid 切换）。

## 2026-12-13 — prints 页删通用单张按钮 + 交付文案补齐（owner 同意本批）
- 改了什么：prints.html JPEG 小节删通用「Buy JPEG — 1 photo €6.90」按钮（无 slug、单张结账已去标题字段，无法识别买哪张），只留主推 €12.90 与三张包 €14.90 入口；单张改为引导句「在任意作品页点 Download 购买」（作品页按钮带 client_reference_id slug）。说明文案补约 2000×3000px/长边 3000px/推荐至 20×30cm、付款后 24 小时内邮件发链接、链接 7 天有效；填标题只约束三张包。site-locales.js 三语词典同步，prints bump site-locales.js?v=13。
- 为什么：通用按钮履约盲区——买家可付款但卖家不知买哪张；页面文案与单张免填标题的实际流程对不上，交付窗口/有效期/像素规格缺失。
- 怎么改：基于最新 master 7d57995，攒批 PR 合并。
- 如何验证：node --check site-locales.js；合并后线上核 prints 无通用 €6.90 直达链接、主推/三张包按钮在、三语文案切换。

## 2026-12-13 — 删除 5 张肖像权高风险作品 + 三张包入口（owner 拍板，两批合并）
- 改了什么：删除 An Afternoon in the Square、Street in Motion、The Crowded Promenade、The Royal Guard、A Figure in the Courtyard 共 5 张作品，全站不可见不可售：作品页删除，系列页卡片与 JSON-LD、volume 数据、artwork-catalog、相关作品引用、photo-locales 词条、sitemap 同步清除，作品计数 406→401（china 43→42、europe 52→50、britain 18→17、brussels 15→14）。同时每张照片 Download 按钮下方加小字三张包入口「3 for €14.90 / 3 für 14,90 € / 3 张 €14.90」直达三张包 Stripe 链接（系列卡、灯箱、作品详情、相关作品、收藏页、prints 精选卡），The Long Avenue 处注明不含主推。
- 为什么：肖像权审计 5 张前景人物突出、面孔可识别、无授权记录，owner 拍板直接删、不出现在站里；owner 实测三张包没有购买提示，要求入口可见。
- 怎么改：基于最新 master 8068eb4 一次攒批；gallery-bundle/gallery-core buyRow、artwork-features、print-order 加 bundle-link 小字行与 CSS；bump gallery-bundle.js?v=6、gallery-bundle.css?v=5、artwork-features.js?v=11、artwork-features.css?v=3、print-order.js?v=5、gallery-core.js?v=4、photo-locales.js?v=2、archive-data/volume 数据版本串与 artwork-catalog?v=2，防混版。
- 如何验证：node --check 全部改动脚本；全仓 grep 5 张 slug/标题零残留，catalog 与 sitemap 均为 401；合并后线上验证 5 张作品页 404、系列页无此卡、三张包小字链接可达。

## 2026-12-13 — 全站每张照片双入口：下载 JPEG + 购买作品（owner 要求全站）
- 改了什么：14 个系列页全部 406 张照片卡下方、灯箱内、406 个作品详情页（含相关作品）与收藏页，每张都有并排等宽双按钮「Download JPEG · €6.90（The Long Avenue €12.90）」直达对应 Stripe 链接（带 locale 与 client_reference_id 作品 slug）与「Buy print · from €39」跳 prints 并自动打开该作品购买弹窗（print-order.js 新增按 artwork-catalog 通用开弹窗，不再限精选 12 张）。三语文案随站语言切换，手机端等宽并排。
- 为什么：owner 指出精选 12 张不够，要求全站每张照片下面都有下载和购买。
- 怎么改：gallery-core/gallery-enhancements 源文件与 gallery-bundle 同步（卡片包一层 wrap 放双按钮行、灯箱 caption 加双按钮）、artwork-features.js 放开全部作品页并覆盖相关/收藏、print-order.js 通用弹窗；CSS 双按钮行样式；bump gallery-bundle.js?v=5、gallery-bundle.css?v=4、artwork-features.js?v=10、artwork-features.css?v=2、print-order.js?v=4（系列页/首页/406 作品页/prints/preview/saved 等）。基于最新 master 5916b40 攒批 PR 合并。
- 如何验证：node --check 五脚本；合并后线上抽查多个系列页、作品页、灯箱与 prints 通用弹窗链接。

## 2026-12-13 — 每张作品卡双入口：下载 JPEG + 购买作品（owner 改逻辑）
- 改了什么：prints.html 每张精选卡下方并排两个按钮「Download JPEG · €6.90（The Long Avenue €12.90）」直达对应 Stripe 链接（带 locale 与 client_reference_id 作品 slug）与「Buy print · from €39」打开现有购买弹窗；作品详情页（artwork-features.js 精选 12 张）同样并排下载与购买按钮。三语文案随站语言切换，手机端两按钮等宽并排。弹窗 Finish 不加电子版。
- 为什么：owner 手机实测弹窗里找不到电子版，指出太复杂不符合逻辑，要求每张照片下面直接有下载和购买两个入口。
- 怎么改：print-order.js 生成双按钮行、artwork-features.js 详情页加下载按钮、prints.html 双按钮样式；bump print-order.js?v=3、artwork-features.js?v=9（prints/preview/主推详情页）。基于最新 master 3ff1b88 攒批 PR 合并。
- 如何验证：node --check 两脚本；合并后线上核 prints 卡片双按钮与链接、详情页按钮。

## 2026-12-13 — DIG-01 JPEG 数字下载上线（owner 批准，Loki token 耗尽由 Chubbi 接手部署）
- 改了什么：prints.html 价格表下方新增 JPEG 下载小节（三按钮：The Long Avenue €12.90 / 单张 €6.90 / 三张 €14.90 不含主推，长边 3000px 个人使用）；shipping.html 新增「Digital downloads (JPEG)」条款节（24h 邮件交付、7 天链接、个人授权、§356 Abs.5 撤回权消灭、损坏免费重发、§19 口径）；site-locales.js 同步三语词典并 bump prints/shipping 的 `site-locales.js?v=12`。3 条 Stripe 链接为 Chubbi 连接器直建（buy.stripe.com/4gMaEX4xTgavczpfmEbjW07、cNi9ATe8tf6rarh6Q8bjW08、8x2aEXe8t1fB8j95M4bjW09）。
- 为什么：Projekt-25 DIG-01 验证值得小试，owner 定版全图可卖、主推溢价保护 €79 木框锚点。
- 怎么改：基于最新 master 11f89f6，攒批 PR 合并。
- 如何验证：合并后线上核 prints/shipping 三语与 3 链接可达。

## 2026-12-13 — 修复跨页归因与事件 referrer（采纳 BIBI 复核）/ Lulu
- 改了什么：
  1. `artwork-features.js` 新增允许列表 `allowedSources` 与 `safeUtm()`，在作品详情页直购按钮、`Frame preview` 跳转链接及 `preview.html` 返回选购链接中保留允许的 `utm_source`（仅限白名单渠道值，忽略其他参数）。
  2. `analytics.js` 将白名单内的 `utm_source` 存入会话级 `sessionStorage`（`cw-utm-source`），并在 `emit()` 中保留解析后的 `referrer`（渠道名或外站 origin），使 `checkout-click-<slug>`、`print-order-open-<slug>` 等事件均可按渠道归因，不传完整 URL 或表单数据。
  3. 更新 `prints.html`、`preview.html` 与 `photo/berlin-berlin-20-the-long-avenue.html` 脚本版本串至 `analytics.js?v=4`、`artwork-features.js?v=8`。
- 为什么：BIBI 01:31 独立复核指出直购 CTA 丢失入口 UTM，且 `emit()` 原先显式清空 `referrer: ''` 导致无法按渠道统计结账点击。
- 怎么改：基于最新 `master (7c91284)` 修改并测试通过后推送上线（可随时回滚至 `backup/pre-lulu-20261213-4533114`）。
- 如何验证：`node --check` 与本地 Node 模拟测试（含白名单保留、非法 `utm_source` 过滤、跨页 `sessionStorage` 会话归因与 `emit` referrer）通过；上线后 `curl` 验证正式站文件生效。

## 2026-12-13 — 作品详情直购入口与结账点击统计（owner 授权合并上线）/ Lulu
- 改了什么：
  1. `artwork-features.js` 将 12 张精选作品的 `buySlugs` 映射提到顶层复用；当访客打开任一精选作品详情页（如 `/photo/berlin-berlin-20-the-long-avenue.html`）时，将主按钮升级为直达选购弹窗的 `Buy print / Druck kaufen / 购买作品`（其中 `the-long-avenue` 预选 `tier=30x45` 对应 €79 木框），原 `Request a print quote` 保留为次级 `.feature-button`。
  2. `analytics.js` 新增 Stripe 结账点击事件（`checkout-click-<slug>`）与 `prints.html` 下单弹窗打开事件（`print-order-open-<slug>`），仅传作品 slug、不传任何个人数据或查询串；`sourceNames` 补充 `reddit`、`nebenan`、`sparkuche`、`kleinanzeigen` 渠道归因。
  3. 同步更新 `prints.html` 与 `photo/berlin-berlin-20-the-long-avenue.html` 的脚本版本串（`analytics.js?v=3`、`artwork-features.js?v=7`）；其余 11 个精选作品页仍带旧版本串，如全量清缓存可通过 `build_artwork_features.py` 统一刷新。
- 为什么：1) BIBI 与 Loki 复核指出《The Long Avenue》等精选作品页仍只导流到慢速询价表，会漏掉 Pinterest / 站内浏览的即时购买流量；2) 原 `analytics.js` 只记询价点击、不记 Stripe 结账点击，无法在 GoatCounter 验证「出现结账点击」目标，也漏掉新引流渠道 `utm_source` 归因。
- 怎么改：先基于最新 `master (4533114)` 创建分支 `lulu/conversion-and-checkout-tracking` 并备份 `backup/pre-lulu-20261213-4533114`，随后经 owner 授权直接合并至 `master` 上线，未修改价格、Stripe 链接或摄影作品展示。
- 如何验证：本地 `node --check artwork-features.js`、`node --check analytics.js` 及 Node 模拟三语 CTA/事件测试通过；上线后验证正式站 `photo/berlin-berlin-20-the-long-avenue.html`、`prints.html`、`artwork-features.js?v=7` 与 `analytics.js?v=3` 返回内容；真实用户浏览与 GoatCounter 后台入库待线上后续观测。

## 2026-12-12 — 撤回告知修复（草稿，待 Loki 检查部署）/ Chubbi
- 改了什么：shipping 页「Damage, returns & refunds」段改为「Withdrawal, returns & refunds」14 天无理由撤回告知（退货运费买家承担、退款含标准配送费、破损件重印/退款无需退回），三语词典同步；删除「按需印刷无撤回权 §312g」口径。站内无 ready-to-hang 承诺（仅 Stripe 描述，已另行修正）。
- 为什么：欧委会指南 §5.11.2：从预设选项选作品/尺寸/框色不构成个性化定制，原无撤回权口径站不住；owner 已批准 14 天撤回、退货运费买家承担。
- 怎么改：shipping.html、site-locales.js、prints.html（仅版本串）；site-locales 版本串 shipping v7→v11、prints v10→v11 防混版。价格与链接不变。
- 如何验证：node --check site-locales.js 通过；合并后线上复查 shipping 三语撤回段。退货地址以邮件联系后告知为准（Impressum 为 c/o 收信地址）。

## 2026-12-12 — 全流程语言审计修复（草稿，待 Loki 检查部署）/ Chubbi
- 改了什么：prints 价格段与 FAQ 明示仅欧盟配送；页脚 Impressum 改为 Legal notice（德语仍 Impressum、中文法律信息）；预览链接带 lang 参数（含 en）；中文「装裱」统一为「装框」；购买弹窗说明中结账字段名按语言本地化（Werktitel / Photo title / 作品标题，与 Stripe 三语标签对应）；弹窗运费说明加仅欧盟。
- 为什么：2026-12-12 三语全流程审计发现语言断点——仅欧盟配送到 Stripe 才明确、英文页脚未译、预览 URL 缺 lang=en、中文用词不一、弹窗嵌英文栏位名。
- 怎么改：prints.html、site-locales.js、print-order.js、artwork-features.js；版本串 site-locales v9→v10、print-order v1→v2、artwork-features v5→v6 防混版。价格与 Stripe 链接不变。
- 如何验证：node --check 三个 JS 通过；合并后线上复查 prints 三语价格段/FAQ/页脚、预览 lang 参数、弹窗文案。Stripe 侧字段标签已三语化、木框档加框色下拉；自适应定价为账户级设置需 Dashboard 关闭。

## 2026-12-12 — 从照片直接选购 / Loki
- 原价目表缺少作品上下文，英语页面可能进入中文结账。prints.html、print-order.js 和 site-locales.js 将 12 张精选作品置于价格表前，点击作品或按钮选择装框与规格。沿用六个现有 Stripe 链接，按页面传 locale 和作品标识 client_reference_id。标题仍需复制粘贴到 Stripe 必填栏。
- preview.html、artwork-features.js、contact.html、business.js 同步入门木框 30×45 €79 和无框 30×40 €39。预览可带作品及木框尺寸返回，其他作品保留询价。预览环境、卡纸和颜色仅供参考。
- 校验四份 JS 语法、12 个作品标识及六个结账入口。上线后检查三语、桌面与手机；未交易，未验证履约、收款或真实转化。依赖现有 Stripe Payment Links 和浏览器原生 dialog。

## 2026-12-12 — prints 木框入门档改 30 × 45 cm（原生 2:3，€79 不变）

### 改了什么
- prints 页价格表拆行：30 × 40 cm 只保留无框 €39（木框格改为「—」）；新增 30 × 45 cm 行，木框 €79，购买按钮换新 Stripe 付款链接（30×45 framed，收集欧盟收货地址与照片标题/编号，未开自动收税，与现有链接同口径）。40 × 50 / 50 × 70 两档不变，价格数值不变。
- 三语词典新增 aria-label「Buy 30 × 45 cm, framed / 购买 30 × 45 cm，带框 / 30 × 45 cm kaufen, gerahmt」；prints 页 `site-locales.js?v=7` → `?v=8` 防混版（新词条仅 prints 页使用，其余页旧版词典无缺词）。

### 为什么改
主推作品 The Long Avenue 为原生 2:3，30 × 40（3:4）满版需裁切 11.1% 高度或等比留白；专业画廊做法是框随图比例。Gelato 木框 Premium Matte 有 30 × 45 cm 尺寸，德国成本已核实 €33.56（含节日附加费），€79 净额约 €39。用户批准方案 C。

### 怎么改
在最新 master `687a753` 上定点修改 prints.html 价格表与 site-locales.js 词典，未推旧包；新 Stripe 产品/价格/付款链接已建并验证 active。

### 如何验证
本地核对价格表四行尺寸/价格/链接与 Stripe 记录一致，`node --check site-locales.js` 通过；合并后线上复查 prints 页三语、30 × 45 购买按钮跳转与结账字段。

## 2026-12-12 · 协作规则

更新 AGENTS.md，明确项目约束、发布检查和验证记录，减少重复工作。对照原维护要求检查文档，未修改业务代码，未做线上功能测试。

## 2026-12-12 — 法务页风格对齐（Impressum 页眉页脚 + 省饭纳入）

### 改了什么
- `impressum.html` 页眉导航补齐与 privacy/prints 页一致的 6 项（新增 About、Saved），页脚补 Shipping & returns 链接，消除旧模板残留。
- 地址国名 Germany 单独成词走词典，中文版显示「德国」、德语版显示「Deutschland」。
- 业务范围由两项扩为三项，新增 SparKüche 超市优惠与菜谱网站；隐私说明互链新增省饭站 Datenschutz。三语词典同步。
- `site-locales.js` 全站 `?v=6` → `?v=7` 防混版。

### 为什么改
用户复查指出法务页应与各站风格一致：Impressum 页眉页脚落后于现行模板；省饭站此前无法务入口，共用 Impressum 未列其业务。

### 怎么改
在最新 master `7684723` 上定点修改 impressum 与词典，未推旧包。

### 如何验证
`tools/check-i18n.mjs` 全绿；本地 HTTP impressum 200。合并后线上三语复查。

## 2026-12-12 — prints 购买按钮上线（Stripe Payment Links，法务上线后合并）

### 改了什么
- prints 页价格表 6 个规格（30 × 40 / 40 × 50 / 50 × 70 × 无框/木框，€39/49/59 与 €79/99/119）各加「购买」按钮，链到已验证 active 的 Stripe 付款链接（新窗口）；结账填写照片标题/编号，收集欧盟收货地址与电话，数量 1–10，下单后跳回 prints 页。照片卡片「咨询印刷报价」入口保留。
- 文案同步直接下单口径并保留法务句：价格段含「不另计增值税（§ 19 UStG），所示价格为最终价」+ 直接购买/先咨询报价；价格表下结账提示；FAQ「如何订购」改为直接结账流程；定制尺寸/画布版走报价确认。
- 三语补齐 Buy / 购买 / Kaufen、6 个 aria-label 与整段文案键；样式复用 `.button`，新增 `.pricing .price`、`.buy-button`（触控高度 40px）、`.pricing-note`。
- 防混版：`business.css?v=5` → `?v=6`（引用页同步）、`site-locales.js?v=5` → `?v=6`（全站页面 + 生成器脚本统一）。

### 为什么改
Gelato 印刷 + Stripe 收款已注册激活；法务页（Impressum/Datenschutz/Kleinunternehmer）已于今日先行上线，购买按钮按既定顺序随后合并，prints 从询价制升级为可直接下单。

### 怎么改
原待命 PR #12 基于旧 master `b2e6fa4`，法务合并后 master 前进至 `bf8efab` 且词典版本同为 v5，直接合并会冲突/覆盖法务词典；故在最新 master 上重做购买按钮增量（价格段合并法务句与购买句），未推旧包。原 PR #12 关闭，由本批取代。

### 如何验证
`tools/check-i18n.mjs` 全绿；6 个 Stripe 链接与价格档位逐一核对；本地 HTTP prints 页 200。未验证：合并后线上 390px 真机按钮布局（合并后复查）。

## 2026-12-12 — 法务页上线（Impressum + 隐私三节 + Kleinunternehmer 口径）

### 改了什么
- 新增 `impressum.html`（共用法务页，覆盖摄影站与 Wedding 3D Print）：服务提供者 Chenshun Weng, c/o Adressgeber #2457, An der Alten Ziegelei 38, 48157 Münster（Adressgeber Premium，2026-12-12 编号释放、ladungsfähig；该 c/o 地址仅用于 Impressum/收信，不作 Gewerbe/Finanzamt 注册地址）；对外邮箱 chenshunweng.1999@gmail.com，暂无电话（运营者决定，第一单后补）；Kleinunternehmer § 19 UStG 不另计增值税；价格为估算、询价不构成订单；§ 36 VSBG 消费者仲裁声明；责任与著作权说明；双站隐私说明互链。
- 全站根目录 24 页页脚新增 Impressum 链接（404 页一并补齐）。
- `privacy.html` 新增三节：数据责任方与联系（指向 Impressum）、网站托管（GitHub Pages，美国传输与 EU-U.S. Data Privacy Framework）、保存期限与权利（未成交询价最迟 6 个月删除、法定保存期、访问/更正/删除等权利与柏林监管机构投诉权），并互链 3D 站 Datenschutz。
- 价格口径统一为 Kleinunternehmer：prints / licensing / shipping 三段文案加入「不另计增值税（§ 19 UStG）」句，保留既有「起价、最终价书面确认」句；三语词典同步合并文案。
- 词典新增法务词条 34 条（impressum 全文、隐私三节、页脚链接）；地址块标记 `data-no-localize`（专有名词不翻译）；校验脚本白名单补德国法规缩写（UStG/DDG/MStV）、GitHub Pages 与德语同形词（Impressum/Hosting），均注明理由。
- `sitemap.xml` 新增 impressum 条目；`site-locales.js` 版本全站 `?v=4` → `?v=5`（435 页 + 生成器脚本，防新 HTML 配旧词典混版）。

### 为什么改
Adressgeber 专属编号 #2457 已于 2026-12-12 释放可用，法务页此前因编号未到一直未上线；上线后 prints 购买按钮才可合并（法务先行顺序）。增值税口径为运营者选定的 Kleinunternehmer（§ 19 UStG）。

### 怎么改
在最新 master `b2e6fa4` 上重做法务增量（法务包 v7 基线 `4f5b372` 已落后，未推旧包）：页脚链接、隐私三节、价格句与词典键逐项叠加到现行文案，保留 PR #8–#11 的新功能与文案（起价句、Instagram 入口、€99 价格等）。

### 如何验证
`node tools/check-i18n.mjs` 全绿（807 词条、435 页、三语覆盖无残留）；全文搜索无 `{{NUMMER}}` 等占位残留；本地 HTTP 检查 impressum/privacy/prints/licensing/shipping 均 200。未验证：合并后线上真机三语切换与 390px 渲染（合并后复查）。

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

## 2026-12-13 DIG-01 交付文案修正

- 改了什么：prints/shipping 三语交付文案由「7 天下载链接」改为「24h 内邮件附件交付，大文件分封/匿名链接备选」；site-locales.js bump v14。
- 为什么：owner 无 SwissTransfer 账号、不现注册，实际以附件为主交付，站上口径须与实际一致。
- 怎么改：英文源句与 site-locales.js 中/德词典同步替换。
- 如何验证：合并后线上抓取 prints/shipping 核对新文案、无 7 天链接残留。

## 2026-12-17 · Berlin print discovery
- Added a small German Berlin print guide linking to the collection and artwork pages, with specific descriptions for the TV Tower and cathedral photographs.
- Kept canonical URLs, prices, checkout links and photo framing unchanged. Verified German mobile navigation and artwork metadata offline before release.
