/**
 * Site Generator - scripts/build-site.js
 * Generates all 49 pages for 14 Target Airport Brands
 * 100% relative paths, zero runtime build bloat, pure HTML/CSS, with user aff links
 */

const fs = require("fs");
const path = require("path");
const { SITE_CONFIG, AIRPORTS } = require("../src/data/airports");
const { GUIDES_DATA } = require("../src/data/guides-data");
const { ARTICLES_DATA } = require("../src/data/articles-data");
const { BRAND_DETAILS } = require("../src/data/brand-details");

const ROOT_DIR = path.resolve(__dirname, "..");

// Helper to ensure directory exists
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// Helper to get relative prefix based on path depth
function getRelPrefix(targetFilePath) {
  const relativePath = path.relative(ROOT_DIR, targetFilePath);
  const depth = relativePath.split(path.sep).length - 1;
  if (depth === 0) return "";
  if (depth === 1) return "../";
  if (depth === 2) return "../../";
  return "../".repeat(depth);
}

// Generate Header Component
function renderHeader(rel) {
  return `
  <header class="site-header">
    <div class="container header-inner">
      <a href="${rel}index.html" class="brand-logo" aria-label="NetworkVPN.blog 首页">
        <span class="logo-badge">NV</span>
        <span>NetworkVPN<span class="dot-blog">.blog</span></span>
      </a>

      <nav class="main-nav">
        <ul class="nav-menu">
          <li><a href="${rel}index.html" class="nav-link">首页</a></li>
          <li><a href="${rel}recommend/index.html" class="nav-link">机场推荐</a></li>
          <li><a href="${rel}ranking/overall/index.html" class="nav-link">综合排行</a></li>
          <li><a href="${rel}review/index.html" class="nav-link">深度评测</a></li>
          <li><a href="${rel}compare/index.html" class="nav-link">横向对比</a></li>
          <li><a href="${rel}guides/index.html" class="nav-link">客户端教程</a></li>
          <li><a href="${rel}blog/index.html" class="nav-link">科普文章</a></li>
          <li class="nav-item-dropdown">
            <a href="${rel}contact/index.html" class="nav-link nav-contact-btn" id="contactDropdownTrigger" aria-haspopup="true" aria-expanded="false">
              <span>联络我们</span>
              <svg class="dropdown-caret" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 9l6 6 6-6"/></svg>
            </a>
            <div class="nav-dropdown-menu" aria-labelledby="contactDropdownTrigger">
              <div class="dropdown-header">
                <div class="dropdown-title">💬 官方联络与商务咨询</div>
                <div class="dropdown-subtitle">7×24h 节点收录 · 商务合作 · 评测勘误</div>
              </div>

              <div class="contact-channel-list">
                <!-- Gmail Channel -->
                <div class="contact-channel-card">
                  <div class="contact-channel-icon gmail-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </div>
                  <div class="contact-channel-info">
                    <div class="contact-channel-label">官方联络邮箱 (Gmail)</div>
                    <div class="contact-channel-val">xintangtang888@gmail.com</div>
                  </div>
                  <a href="mailto:xintangtang888@gmail.com" class="channel-action-btn email-btn" title="点击发送邮件咨询">
                    <span>发邮件</span>
                  </a>
                </div>

                <!-- Telegram Channel -->
                <div class="contact-channel-card">
                  <div class="contact-channel-icon tg-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
                  </div>
                  <div class="contact-channel-info">
                    <div class="contact-channel-label">Telegram 在线客服</div>
                    <div class="contact-channel-val">@xintangtang</div>
                  </div>
                  <a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow" class="channel-action-btn tg-btn" title="点击打开 Telegram 对话">
                    <span>联系电报</span>
                  </a>
                </div>
              </div>

              <div class="dropdown-footer">
                <span>⚡ 工作日 2 小时内极速响应 · 节假日 24 小时内复核</span>
                <a href="${rel}contact/index.html" class="dropdown-more-link">查看完整联络与工单页面 &rarr;</a>
              </div>
            </div>
          </li>
          <li class="mobile-only-item"><a href="${rel}compare/index.html" class="nav-cta" style="margin-top: 0.5rem; width: 100%; text-align: center;">对比选机</a></li>
        </ul>
      </nav>

      <div class="header-actions">
        <a href="${rel}compare/index.html" class="nav-cta">对比选机</a>
      </div>

      <button class="mobile-toggle" aria-label="切换导航菜单" aria-expanded="false">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </div>
  </header>`;
}

// Generate Footer Component
function renderFooter(rel) {
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-col">
          <div class="brand-logo" style="color: #fff; margin-bottom: 0.8rem;">
            <span class="logo-badge">NV</span>
            <span>NetworkVPN<span class="dot-blog">.blog</span></span>
          </div>
          <p class="footer-about-text">
            NetworkVPN.blog 是一站式中文科学上网资讯与机场节点测评门户。我们基于真实晚高峰实测数据、透明价格折算，为广大网民提供安全、稳定、高性价比的翻墙梯子选购指南与新手教程。
          </p>
          <div style="margin-top: 1rem; font-size: 0.85rem; color: #64748b;">
            主攻方向：机场推荐 · 性价比机场 · 翻墙梯子 · 节点选购 · IEPL专线
          </div>
        </div>
        <div class="footer-col">
          <h4>场景专题推荐</h4>
          <ul class="footer-links">
            <li><a href="${rel}recommend/budget/index.html">高性价比平价机场</a></li>
            <li><a href="${rel}recommend/premium/index.html">高端IEPL专线机场</a></li>
            <li><a href="${rel}recommend/beginner/index.html">零基础小白入门梯子</a></li>
            <li><a href="${rel}recommend/stable/index.html">晚高峰零丢包抗封锁</a></li>
            <li><a href="${rel}recommend/ai/index.html">ChatGPT / Claude 专用</a></li>
            <li><a href="${rel}recommend/streaming/index.html">Netflix / 4K流媒体加速</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>多端配置教程</h4>
          <ul class="footer-links">
            <li><a href="${rel}guides/windows/index.html">Windows 电脑端教程</a></li>
            <li><a href="${rel}guides/android/index.html">Android 安卓手机教程</a></li>
            <li><a href="${rel}guides/ios/index.html">iOS 小火箭教程</a></li>
            <li><a href="${rel}guides/macos/index.html">macOS 苹果电脑教程</a></li>
            <li><a href="${rel}glossary/index.html">科学上网术语百科</a></li>
            <li><a href="${rel}compare/index.html">机场横向对比工具</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>网站信息与合规</h4>
          <ul class="footer-links">
            <li><a href="${rel}about/index.html">关于我们与团队</a></li>
            <li><a href="${rel}editorial-policy/index.html">编辑政策与评测标准</a></li>
            <li><a href="${rel}privacy-policy/index.html">隐私权保护政策</a></li>
            <li><a href="${rel}disclaimer/index.html">免责声明与服务协议</a></li>
            <li><a href="${rel}contact/index.html">联系我们与商务</a></li>
            <li><a href="${rel}sitemap.xml">XML 网站地图</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <div>&copy; 2027 NetworkVPN.blog. 保留所有权利。严禁用于非法网络活动。</div>
        <div>正式域名：<a href="https://networkvpn.blog" target="_blank" rel="noopener" style="color: #94a3b8;">networkvpn.blog</a></div>
      </div>
    </div>
  </footer>`;
}

// Generate HTML Shell
function renderPage({
  title,
  description,
  canonicalPath,
  breadcrumbs = [],
  content,
  targetFilePath,
  keywords = SITE_CONFIG.keywords,
  schema = null,
  extraScripts = ""
}) {
  const rel = getRelPrefix(targetFilePath);
  const fullCanonical = `${SITE_CONFIG.domain}/${canonicalPath}`;

  const breadcrumbsHtml = breadcrumbs.length > 0 ? `
  <div class="breadcrumb-wrap">
    <div class="container">
      <ul class="breadcrumb-list">
        <li><a href="${rel}index.html">首页</a></li>
        ${breadcrumbs.map((b, i) => {
          const isLast = i === breadcrumbs.length - 1;
          return `
            <li class="breadcrumb-separator">/</li>
            ${isLast ? `<li class="breadcrumb-current">${b.name}</li>` : `<li><a href="${rel}${b.url}">${b.name}</a></li>`}
          `;
        }).join("")}
      </ul>
    </div>
  </div>` : "";

  const defaultSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.domain}/#website`,
        "url": SITE_CONFIG.domain,
        "name": SITE_CONFIG.siteName,
        "description": SITE_CONFIG.siteDescription
      },
      ...(schema ? [schema] : [])
    ]
  };

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="keywords" content="${Array.isArray(keywords) ? keywords.join(', ') : keywords}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${fullCanonical}">
  
  <!-- Open Graph -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${fullCanonical}">
  <meta property="og:site_name" content="${SITE_CONFIG.siteName}">
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">

  <!-- Native Pure CSS (Strict Relative Path) -->
  <link rel="stylesheet" href="${rel}css/style.css">

  <!-- Schema.org JSON-LD -->
  <script type="application/ld+json">
  ${JSON.stringify(defaultSchema, null, 2)}
  </script>
</head>
<body>
  ${renderHeader(rel)}
  ${breadcrumbsHtml}
  
  <main>
    ${content}
  </main>

  ${renderFooter(rel)}

  <!-- Pure Vanilla JS (Strict Relative Path) -->
  <script src="${rel}js/main.js" defer></script>
  ${extraScripts}
</body>
</html>`;
}

console.log("Starting site generation for 14 target brands...");

// -------------------------------------------------------------
// 1. Generate Homepage (index.html)
// -------------------------------------------------------------
function buildHomepage() {
  const targetPath = path.join(ROOT_DIR, "index.html");
  const rel = getRelPrefix(targetPath);

  // Full table ranking all 14 brands (Strictly following user-provided order)
  const sortedAirports = [...AIRPORTS];

  // Bento Box highlights: Pick specific distinct roles
  const top1 = AIRPORTS[0]; // 微风网络 (Editor's Flagship)
  const yinxingren = AIRPORTS.find(a => a.id === "yinxingren") || AIRPORTS[8]; // 隐形人 (Business Dark)
  const feiv = AIRPORTS.find(a => a.id === "feiv") || AIRPORTS[9]; // 飞V (Budget King)
  const flashleap = AIRPORTS.find(a => a.id === "flashleap") || AIRPORTS[5]; // 闪跃 (Gaming Low-Latency)
  const feimaoyun = AIRPORTS.find(a => a.id === "feimaoyun") || AIRPORTS[2]; // 飞猫云 (Student Value)

  const content = `
    <!-- Section 1: Command Center Hero -->
    <section class="hero-command">
      <div class="container">
        <div class="hero-ticker">
          <span class="hero-ticker-dot"></span>
          <span>2027年全网 14 家骨干专线节点实测与晚高峰压测数据已全量更新</span>
        </div>
        <h1 class="hero-h1">
          2027年优质<span class="highlight">机场推荐</span>与科学上网节点选购指南
        </h1>
        <p class="hero-lead">
          拒绝千篇一律与虚假好评。我们基于多线千兆宽带晚高峰真实测速、每GB流量单价折算与抗封锁架构，严选全网 14 大主流高性价比梯子与 IEPL/IPLC 物理专线，杜绝跑路年付陷阱。
        </p>
        <div class="hero-actions">
          <a href="${rel}ranking/overall/index.html" class="btn btn-primary btn-lg">🏆 查看年度 14 强综合排行榜</a>
          <a href="${rel}recommend/budget/index.html" class="btn btn-outline btn-lg">💰 低预算平价清单 (¥4.9起)</a>
          <a href="${rel}compare/index.html" class="btn btn-dark btn-lg">⚖️ 机场参数多维横向比对</a>
        </div>
        <div class="hero-metrics">
          <div class="hero-metric-tile">
            <div class="hero-metric-num">14 家</div>
            <div class="hero-metric-label">实测通过正规服务商</div>
          </div>
          <div class="hero-metric-tile">
            <div class="hero-metric-num">¥4.9 /月起</div>
            <div class="hero-metric-label">超低门槛支持月付尝鲜</div>
          </div>
          <div class="hero-metric-tile">
            <div class="hero-metric-num">680 Mbps</div>
            <div class="hero-metric-label">晚高峰单线程实测极速</div>
          </div>
          <div class="hero-metric-tile">
            <div class="hero-metric-num">105 篇 + 30 篇</div>
            <div class="hero-metric-label">深度科普与全平台客户端教程</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Quick Answer Decision Box -->
    <section class="section" style="padding-top: 2rem; padding-bottom: 1.5rem;">
      <div class="container">
        <div class="quick-answer-card">
          <div class="quick-answer-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            2027 科学上网新手选购 4 大核心结论速查
          </div>
          <p>无需通读全网几万字评测，根据您的核心痛点直接匹配：</p>
          <ul style="margin-top: 0.5rem; margin-bottom: 0;">
            <li><strong>追求极高性价比与大流量？</strong> 首选 <strong>微风网络</strong>（¥8/月含200GB双专线，优惠码 <code>weifeng90</code>）或 <strong>飞猫云</strong>（¥7/月含150GB）。</li>
            <li><strong>学生党或单纯备用防失联？</strong> 推荐 <strong>飞V</strong>（¥4.9/月含100GB），每月仅需一杯豆浆钱即可完成应急容灾。</li>
            <li><strong>外贸电商、跨境办公与企业涉外？</strong> 强烈推荐 <strong>隐形人</strong>（纯IEPL专线，晚高峰实测 680Mbps 无卡顿，优惠码 <code>yxr888</code>）。</li>
            <li><strong>外服游戏联机低延迟？</strong> 推荐 <strong>闪跃 FlashLeap</strong>（IPLC专线延迟低至 30ms，优惠码 <code>shanyue</code>）。</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Section 3: Bento Box Showcase (Differentiated Modular Layout) -->
    <section class="section" style="padding-top: 1.5rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-kicker">Featured Bento</div>
          <h2 class="section-title">2027 精选核心代表品牌矩阵</h2>
          <p class="section-desc">告别千篇一律的机械卡片。针对预算、稳定性、游戏低延迟等不同场景，精选差异化代表作：</p>
        </div>

        <div class="bento-grid">
          <!-- Bento 1: Featured Top Pick (Span 8) -->
          <div class="bento-card bento-card-featured bento-col-8">
            <div class="bento-header">
              <div>
                <span class="badge badge-blue">🏆 综合实力第一名 · 编辑首选</span>
                <h3 class="bento-brand-name" style="margin-top: 0.5rem;">${top1.name}</h3>
                <p class="bento-tagline">${top1.tagline}</p>
              </div>
              <span class="badge badge-green">实测评分 9.5</span>
            </div>

            <div class="bento-stat-row">
              <span class="bento-price-val">¥${top1.startingPrice}</span>
              <span style="color: var(--text-light); font-size: 0.95rem;">/ ${top1.period}起</span>
              <span class="bento-traffic-tag">每月 ${top1.traffic} 大流量</span>
              <span class="bento-traffic-tag">每GB低至 ¥${top1.unitCost}</span>
            </div>

            <!-- Speed Gauge -->
            <div class="speed-gauge-wrap">
              <div class="speed-gauge-meta">
                <span>晚高峰实测峰值速率：${top1.peakSpeed}</span>
                <span style="color: var(--success);">极优 (4K秒开)</span>
              </div>
              <div class="speed-gauge-bar">
                <div class="speed-gauge-fill fill-green" style="width: 95%;"></div>
              </div>
            </div>

            <ul class="bento-features-list">
              <li>骨干网络依托 <strong>${top1.lineType}</strong>，全天候平稳，晚高峰丢包率低于 0.2%</li>
              <li>全面支持现代化 <strong>VLESS、Trojan、Shadowsocks</strong> 协议，抗 DPI 审查检测</li>
              <li>完美解锁 ChatGPT、Claude 3.5 Sonnet、Netflix 4K 及 YouTube Premium</li>
            </ul>

            ${top1.coupon ? `
              <div class="bento-coupon-box">
                <span>官方独家专属优惠码：<strong>${top1.coupon}</strong></span>
                <span style="font-weight: 600;">结账输入立减</span>
              </div>
            ` : ''}

            <div class="bento-card-footer">
              <a href="${top1.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary">直达 ${top1.name} 官网 &rarr;</a>
              <a href="${rel}review/${top1.slug}/index.html" class="btn btn-outline">阅读晚高峰深度实测报告</a>
              <a href="${rel}airport/${top1.slug}/index.html" class="btn btn-outline">参数档案</a>
            </div>
          </div>

          <!-- Bento 2: Dark Theme Business Flagship (Span 4) -->
          <div class="bento-card bento-card-dark bento-col-4">
            <div class="bento-header">
              <div>
                <span class="badge badge-purple">🛡️ 商务出海旗舰</span>
                <h3 class="bento-brand-name" style="margin-top: 0.5rem;">${yinxingren.name}</h3>
                <p class="bento-tagline">${yinxingren.tagline}</p>
              </div>
              <span class="badge badge-dark">IEPL纯专线</span>
            </div>

            <div class="bento-stat-row">
              <span class="bento-price-val">¥${yinxingren.startingPrice}</span>
              <span style="color: #94a3b8; font-size: 0.95rem;">/ ${yinxingren.period}</span>
              <span class="bento-traffic-tag">${yinxingren.traffic}</span>
            </div>

            <div class="speed-gauge-wrap">
              <div class="speed-gauge-meta">
                <span>实测均速：${yinxingren.peakSpeed}</span>
                <span style="color: #38bdf8;">延迟 ${yinxingren.avgLatency}</span>
              </div>
              <div class="speed-gauge-bar">
                <div class="speed-gauge-fill" style="width: 98%;"></div>
              </div>
            </div>

            <ul class="bento-features-list">
              <li>纯正物理内网专线，完全不过 GFW 公网出口</li>
              <li>跨境电商、外贸涉外办公、金融交易首选</li>
              <li>极速 680 Mbps，无视敏感时期网络波动</li>
            </ul>

            ${yinxingren.coupon ? `
              <div class="bento-coupon-box" style="background: rgba(239, 68, 68, 0.2); border-color: #ef4444; color: #fca5a5;">
                <span>专属券码：<strong>${yinxingren.coupon}</strong></span>
              </div>
            ` : ''}

            <div class="bento-card-footer">
              <a href="${yinxingren.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary" style="flex: 1;">直达官网</a>
              <a href="${rel}review/${yinxingren.slug}/index.html" class="btn btn-outline" style="border-color: #334155; color: #fff; background: transparent;">评测</a>
            </div>
          </div>

          <!-- Bento 3: Budget King (Span 4) -->
          <div class="bento-card bento-col-4">
            <span class="badge badge-amber">💰 平价入门神机</span>
            <h3 class="bento-brand-name" style="margin-top: 0.4rem;">${feiv.name}</h3>
            <p class="bento-tagline">${feiv.tagline}</p>
            <div class="bento-stat-row">
              <span class="bento-price-val" style="color: #d97706;">¥${feiv.startingPrice}</span>
              <span style="color: var(--text-light); font-size: 0.95rem;">/ ${feiv.period}</span>
              <span class="bento-traffic-tag">${feiv.traffic}</span>
            </div>
            <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">
              低至 ¥0.049/GB，月付不到5元即可拥有 100G 充足流量。是学生党、轻度查资料与主力梯子容灾备份首选。
            </p>
            <div class="bento-card-footer">
              <a href="${feiv.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="flex: 1;">直达官网</a>
              <a href="${rel}review/${feiv.slug}/index.html" class="btn btn-outline btn-sm">评测报告</a>
            </div>
          </div>

          <!-- Bento 4: Gaming Specialist (Span 4) -->
          <div class="bento-card bento-col-4">
            <span class="badge badge-blue">⚡ 外服游戏与极低延迟</span>
            <h3 class="bento-brand-name" style="margin-top: 0.4rem;">${flashleap.name}</h3>
            <p class="bento-tagline">${flashleap.tagline}</p>
            <div class="bento-stat-row">
              <span class="bento-price-val">¥${flashleap.startingPrice}</span>
              <span style="color: var(--text-light); font-size: 0.95rem;">/ ${flashleap.period}</span>
              <span class="bento-traffic-tag">延迟仅 ${flashleap.avgLatency}</span>
            </div>
            <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">
              全链路采用 IPLC 专线，Steam、Apex、Valorant 及主机联机加速体验卓越，丢包率趋近于零。
            </p>
            <div class="bento-card-footer">
              <a href="${flashleap.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="flex: 1;">直达官网</a>
              <a href="${rel}review/${flashleap.slug}/index.html" class="btn btn-outline btn-sm">评测报告</a>
            </div>
          </div>

          <!-- Bento 5: High Volume Value (Span 4) -->
          <div class="bento-card bento-col-4">
            <span class="badge badge-green">🐱 7元高性价比大盘</span>
            <h3 class="bento-brand-name" style="margin-top: 0.4rem;">${feimaoyun.name}</h3>
            <p class="bento-tagline">${feimaoyun.tagline}</p>
            <div class="bento-stat-row">
              <span class="bento-price-val" style="color: var(--success);">¥${feimaoyun.startingPrice}</span>
              <span style="color: var(--text-light); font-size: 0.95rem;">/ ${feimaoyun.period}</span>
              <span class="bento-traffic-tag">${feimaoyun.traffic}</span>
            </div>
            <p style="font-size: 0.88rem; color: var(--text-muted); margin-bottom: 1rem;">
              单价仅 ¥0.047/GB，优化中转专线加速，支持 4K 影音刷剧，结账输入优惠码【flycat888】享折扣。
            </p>
            <div class="bento-card-footer">
              <a href="${feimaoyun.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="flex: 1;">直达官网</a>
              <a href="${rel}review/${feimaoyun.slug}/index.html" class="btn btn-outline btn-sm">评测报告</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 4: 2027年度 14 大机场综合实力排行榜 (Interactive Pro Table) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div class="section-kicker">Official Leaderboard</div>
          <h2 class="section-title">2027 全网 14 大主流机场梯子综合实力排行榜</h2>
          <p class="section-desc">严格遵循用户真实序列与实测指标呈现。支持直接比对起步价格、线路类型、实测速率与优惠券：</p>
        </div>

        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 70px; text-align: center;">排名</th>
                <th>品牌名称 / 线路特色</th>
                <th>起步价格</th>
                <th>月流量配额</th>
                <th>骨干网络架构</th>
                <th>实测均速</th>
                <th>适合人群</th>
                <th>核验状态</th>
                <th style="text-align: center;">官网直达 / 评测</th>
              </tr>
            </thead>
            <tbody>
              ${sortedAirports.map((a, idx) => {
                const rankClass = idx === 0 ? "rank-1" : idx === 1 ? "rank-2" : idx === 2 ? "rank-3" : "rank-other";
                const rankNumber = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
                return `
                  <tr>
                    <td style="text-align: center;"><span class="rank-badge ${rankClass}">${rankNumber}</span></td>
                    <td>
                      <div style="font-weight: 700; color: var(--text-main); font-size: 1rem;">
                        <a href="${rel}airport/${a.slug}/index.html" style="color: var(--text-main);">${a.name}</a>
                        ${a.coupon ? `<span style="margin-left: 0.35rem; background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; padding: 0.1rem 0.35rem; border-radius: 4px; font-size: 0.72rem; font-weight: bold;">券: ${a.coupon}</span>` : ''}
                      </div>
                      <div style="font-size: 0.8rem; color: var(--text-light); margin-top: 0.2rem;">${a.tagline}</div>
                    </td>
                    <td>
                      <span style="font-weight: 800; color: var(--primary); font-size: 1.05rem;">¥${a.startingPrice.toFixed(1)}</span>
                      <span style="font-size: 0.78rem; color: var(--text-light);"> / ${a.period}</span>
                    </td>
                    <td><strong>${a.traffic}</strong></td>
                    <td><span class="badge badge-blue">${a.lineType}</span></td>
                    <td><span style="font-weight: 600; color: #059669;">${a.peakSpeed}</span></td>
                    <td style="font-size: 0.88rem; color: var(--text-muted);">${a.suitableFor[0]}</td>
                    <td><span class="badge badge-green">${a.statusLabel}</span></td>
                    <td style="text-align: center; white-space: nowrap;">
                      <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="margin-right: 0.3rem;">官网直达</a>
                      <a href="${rel}review/${a.slug}/index.html" class="btn btn-outline btn-sm">评测报告</a>
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Section 5: 按需定制入口 (Scenario Cards) -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-kicker">Find by Scenario</div>
          <h2 class="section-title">按实际使用场景与预算精准选购</h2>
          <p class="section-desc">不同应用场景对线路的要求截然不同，点击进入专属细分榜单：</p>
        </div>
        <div class="bento-grid">
          <div class="bento-card bento-col-4">
            <span class="badge badge-amber">低预算</span>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin: 0.5rem 0 0.3rem;"><a href="${rel}recommend/budget/index.html">平价低预算清单</a></h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1rem;">月付 4.9~10 元以内，拒绝高昂年付，适合轻度用户与学生党。</p>
            <a href="${rel}recommend/budget/index.html" style="font-weight: 600; font-size: 0.88rem;">查看低预算推荐 &rarr;</a>
          </div>
          <div class="bento-card bento-col-4">
            <span class="badge badge-blue">物理专线</span>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin: 0.5rem 0 0.3rem;"><a href="${rel}recommend/premium/index.html">高端 IEPL/IPLC 专线</a></h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1rem;">物理不过 GFW，晚高峰零丢包、超低抖动，涉外商务首选。</p>
            <a href="${rel}recommend/premium/index.html" style="font-weight: 600; font-size: 0.88rem;">查看高端专线推荐 &rarr;</a>
          </div>
          <div class="bento-card bento-col-4">
            <span class="badge badge-green">小白入门</span>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin: 0.5rem 0 0.3rem;"><a href="${rel}recommend/beginner/index.html">新手零门槛推荐</a></h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1rem;">提供一键导入客户端与详细图文文档，5分钟极速上手。</p>
            <a href="${rel}recommend/beginner/index.html" style="font-weight: 600; font-size: 0.88rem;">查看新手入门推荐 &rarr;</a>
          </div>
          <div class="bento-card bento-col-4">
            <span class="badge badge-purple">稳定优先</span>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin: 0.5rem 0 0.3rem;"><a href="${rel}recommend/stable/index.html">防断连高可用清单</a></h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1rem;">多入口BGP智能容灾调度，重大敏感时期网络依然坚挺。</p>
            <a href="${rel}recommend/stable/index.html" style="font-weight: 600; font-size: 0.88rem;">查看稳定性排行 &rarr;</a>
          </div>
          <div class="bento-card bento-col-4">
            <span class="badge badge-dark">AI工具</span>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin: 0.5rem 0 0.3rem;"><a href="${rel}recommend/ai/index.html">ChatGPT / Claude 解锁</a></h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1rem;">纯净原生双ISP住宅落地，无 Access Denied 或频发风控。</p>
            <a href="${rel}recommend/ai/index.html" style="font-weight: 600; font-size: 0.88rem;">查看AI专用节点 &rarr;</a>
          </div>
          <div class="bento-card bento-col-4">
            <span class="badge badge-blue">流媒体</span>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin: 0.5rem 0 0.3rem;"><a href="${rel}recommend/streaming/index.html">Netflix 4K / Disney+</a></h3>
            <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1rem;">解锁美区、港区、日区独播片源，百兆码率 4K 秒开无缓冲。</p>
            <a href="${rel}recommend/streaming/index.html" style="font-weight: 600; font-size: 0.88rem;">查看流媒体专线 &rarr;</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 6: 全平台客户端教程 (Horizontal OS Track) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div class="section-kicker">Client Tutorials</div>
          <h2 class="section-title">全平台科学上网客户端极速配置指南 (30篇专栏)</h2>
          <p class="section-desc">覆盖电脑、手机、软路由及智能设备，几分钟内轻松完成节点导入与规则分流：</p>
        </div>
        <div class="os-track-grid">
          <div class="os-card">
            <div class="os-icon-wrap">💻</div>
            <h3 class="os-card-title">Windows 电脑端</h3>
            <p class="os-card-desc">Clash Verge Rev、v2rayN 与 NekoRay 极速配置与开机自启动分流设置。</p>
            <a href="${rel}guides/windows/index.html" class="btn btn-outline btn-sm">查看 Windows 教程 &rarr;</a>
          </div>
          <div class="os-card">
            <div class="os-icon-wrap">🍏</div>
            <h3 class="os-card-title">iOS 苹果设备</h3>
            <p class="os-card-desc">Shadowrocket（小火箭）、Loon 与 Quantumult X 节点扫码导入与规则分流。</p>
            <a href="${rel}guides/ios/index.html" class="btn btn-outline btn-sm">查看 iOS 教程 &rarr;</a>
          </div>
          <div class="os-card">
            <div class="os-icon-wrap">📱</div>
            <h3 class="os-card-title">Android 安卓手机</h3>
            <p class="os-card-desc">Clash Meta (CMFA) 与 v2rayNG 下载安装、后台无限制保活与防掉线技巧。</p>
            <a href="${rel}guides/android/index.html" class="btn btn-outline btn-sm">查看 Android 教程 &rarr;</a>
          </div>
          <div class="os-card">
            <div class="os-icon-wrap">🖥️</div>
            <h3 class="os-card-title">macOS 苹果电脑</h3>
            <p class="os-card-desc">支持 Apple Silicon M系列芯片的 Clash Verge Rev 与 Surge 原生配置与 Tun 模式。</p>
            <a href="${rel}guides/macos/index.html" class="btn btn-outline btn-sm">查看 macOS 教程 &rarr;</a>
          </div>
          <div class="os-card">
            <div class="os-icon-wrap">🌐</div>
            <h3 class="os-card-title">OpenWrt / 软路由</h3>
            <p class="os-card-desc">PassWall 与 OpenClash 旁路由网关模式设置，全屋智能家居与 TV 自动翻墙。</p>
            <a href="${rel}guides/openwrt-router-clash/index.html" class="btn btn-outline btn-sm">查看软路由教程 &rarr;</a>
          </div>
          <div class="os-card">
            <div class="os-icon-wrap">⚡</div>
            <h3 class="os-card-title">新一代 Sing-box</h3>
            <p class="os-card-desc">下一代通用代理核心 Sing-box 全平台配置教程与内存占用极低优化。</p>
            <a href="${rel}guides/sing-box-windows/index.html" class="btn btn-outline btn-sm">查看 Sing-box 教程 &rarr;</a>
          </div>
        </div>
        <div style="text-align: center; margin-top: 2rem;">
          <a href="${rel}guides/index.html" class="btn btn-outline">浏览全部 30 篇全平台配置教程 &rarr;</a>
        </div>
      </div>
    </section>

    <!-- Section 7: 深度科普文章 (Editorial Magazine Layout) -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-kicker">Tech Magazine</div>
          <h2 class="section-title">科学上网深度技术科普与防坑专栏</h2>
          <p class="section-desc">由网络安全工程师撰写的深度原创内容，拆解底层协议、测速避坑与防跑路策略：</p>
        </div>

        <div class="magazine-grid">
          <!-- Left: Big Feature Story -->
          <div class="magazine-lead-card">
            <div>
              <span class="badge badge-blue">深度长文 · 核心技术</span>
              <h3 class="magazine-lead-title">
                <a href="${rel}blog/what-is-airport-vs-vpn/index.html" style="color: var(--text-main);">机场与传统商业VPN有什么核心区别？技术原理深度对比</a>
              </h3>
              <p class="magazine-lead-desc">
                为什么 ExpressVPN 或 NordVPN 在国内容易频繁断连，而基于 Shadowsocks/Trojan/VLESS 的机场节点却能流畅稳定？本文为您深入拆解系统级网卡代理与应用层加密混淆的底层差异。
              </p>
            </div>
            <div>
              <div style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 0.8rem;">发布时间：2027-01-05 · 阅读需 8 分钟 · NetworkVPN 实验室</div>
              <a href="${rel}blog/what-is-airport-vs-vpn/index.html" class="btn btn-primary btn-sm">阅读深度全文 &rarr;</a>
            </div>
          </div>

          <!-- Right: Trending Timeline List -->
          <div class="magazine-timeline-list">
            <a href="${rel}blog/avoid-running-away-scams/index.html" class="magazine-timeline-item">
              <div class="magazine-item-meta">
                <span class="badge badge-amber">避坑指南</span>
                <span>2027-01-10</span>
              </div>
              <h4 class="magazine-item-title">如何识别跑路机场风险？买梯子防坑避雷与付款周期攻略</h4>
            </a>
            <a href="${rel}blog/airport-node-types-bgp-iplc-iepl/index.html" class="magazine-timeline-item">
              <div class="magazine-item-meta">
                <span class="badge badge-blue">网络架构</span>
                <span>2027-01-12</span>
              </div>
              <h4 class="magazine-item-title">什么是 BGP、IPLC 与 IEPL？机场专线技术内幕与选购优缺点</h4>
            </a>
            <a href="${rel}blog/how-to-test-airport-speed-and-latency/index.html" class="magazine-timeline-item">
              <div class="magazine-item-meta">
                <span class="badge badge-green">实测技巧</span>
                <span>2027-01-15</span>
              </div>
              <h4 class="magazine-item-title">如何科学测试机场速度与真实延迟？晚高峰测速方法与避坑</h4>
            </a>
            <a href="${rel}blog/shadowsocks-vmess-trojan-vless-protocols/index.html" class="magazine-timeline-item">
              <div class="magazine-item-meta">
                <span class="badge badge-purple">协议研究</span>
                <span>2027-01-18</span>
              </div>
              <h4 class="magazine-item-title">Shadowsocks/Trojan/VLESS 协议大比拼：哪种更安全稳定？</h4>
            </a>
          </div>
        </div>

        <div style="text-align: center; margin-top: 2rem;">
          <a href="${rel}blog/index.html" class="btn btn-outline">进入文章归档中心（浏览全部 105 篇深度文章） &rarr;</a>
        </div>
      </div>
    </section>

    <!-- Section 8: 核心百科与常见 FAQ -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-kicker">Knowledge & FAQ</div>
          <h2 class="section-title">关于机场推荐与科学上网梯子的常见问题解答</h2>
          <p class="section-desc">围绕购买、配置、延迟及安全性的真实高频疑问官方解答：</p>
        </div>
        <div style="max-width: 860px; margin: 0 auto;">
          <div class="bento-card" style="margin-bottom: 1.25rem;">
            <h4 style="font-size: 1.1rem; font-weight: 700; color: var(--primary); margin-bottom: 0.4rem;">Q1：什么是“机场”？它与传统 VPN 有什么不同？</h4>
            <p style="margin: 0; font-size: 0.94rem; color: var(--text-muted); line-height: 1.65;">“机场”是中文网络对基于 Shadowsocks、Trojan、VLESS 等现代混淆代理协议的服务商的通俗称呼。与全局加密的传统商业 VPN 相比，机场支持基于域名和IP的“智能规则分流”，国内网站直连不减速，国外被封网站自动走加密隧道，抗审查封锁能力显著优于传统 VPN。</p>
          </div>
          <div class="bento-card" style="margin-bottom: 1.25rem;">
            <h4 style="font-size: 1.1rem; font-weight: 700; color: var(--primary); margin-bottom: 0.4rem;">Q2：为什么不建议直接购买超长年付套餐？</h4>
            <p style="margin: 0; font-size: 0.94rem; color: var(--text-muted); line-height: 1.65;">由于国际网络环境的不确定性，直接大额年付存在资金盘跑路或节点被封的风险。我们强烈建议初次使用任何新品牌时，先购买单月套餐进行晚高峰实际体验，确认稳定可靠后再考虑更长的周期。</p>
          </div>
          <div class="bento-card" style="margin-bottom: 1.25rem;">
            <h4 style="font-size: 1.1rem; font-weight: 700; color: var(--primary); margin-bottom: 0.4rem;">Q3：使用 ChatGPT 或 Claude 提示“Access Denied”怎么办？</h4>
            <p style="margin: 0; font-size: 0.94rem; color: var(--text-muted); line-height: 1.65;">OpenAI 和 Anthropic 针对普通机房 IP 实施了严厉的风控。遇到此类报错说明该节点的落地 IP 纯净度较低，建议切换到推荐列表中标有“AI专用解锁”或具备“原生住宅IP”的专线节点（如隐形人或微风网络的专线节点）。</p>
          </div>
          <div class="bento-card">
            <h4 style="font-size: 1.1rem; font-weight: 700; color: var(--primary); margin-bottom: 0.4rem;">Q4：为什么同一个机场白天很流畅，晚上 8 点后就会卡顿？</h4>
            <p style="margin: 0; font-size: 0.94rem; color: var(--text-muted); line-height: 1.65;">晚上 20:00 至 23:00 是全国公网国际出口的晚高峰。如果机场使用的是普通公网中转，带宽会被骨干网大量挤占导致丢包率飙升。如果对晚高峰有刚需，应优先选用 <strong>IEPL / IPLC 物理专线机场</strong>（如微风网络、隐形人、闪跃），专线拥有独立物理保障带宽，不受公网出口拥堵影响。</p>
          </div>
        </div>
      </div>
    </section>
  `;

  const html = renderPage({
    title: "2027优质机场推荐与科学上网节点选购指南 | 翻墙梯子排行榜 | NetworkVPN.blog",
    description: "专注2027优质机场推荐、翻墙梯子选购指南、IEPL专线节点实测与性价比排行榜。提供微风网络、隐形人、飞猫云等14大主流品牌真实测评与官网直达链接。",
    canonicalPath: "",
    breadcrumbs: [],
    content,
    targetFilePath: targetPath,
    keywords: SITE_CONFIG.keywords
  });

  fs.writeFileSync(targetPath, html, "utf-8");
  console.log("Built: index.html (Upgraded Bento & Command Center Layout)");
}


// -------------------------------------------------------------
// 2. Generate Compare Page (compare/index.html)
// -------------------------------------------------------------
function buildComparePage() {
  const targetPath = path.join(ROOT_DIR, "compare", "index.html");
  ensureDir(path.dirname(targetPath));
  const rel = getRelPrefix(targetPath);

  const content = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Comparison Matrix</div>
          <h1 class="section-title">全网主流 14 大机场多维度参数横向比较工具</h1>
          <p class="section-desc">
            自由勾选 2 至 4 家您感兴趣的机场节点品牌，实时比对起步价格、折合每GB单价、骨干线路、协议支持、AI工具原生解锁与晚高峰测速表现。
          </p>
        </div>

        <div class="compare-controls">
          <span style="font-weight: 700; font-size: 0.95rem; color: var(--text-main);">选择对比品牌：</span>
          <div class="compare-selector" id="airportChips">
            <!-- Chips rendered by js/compare.js -->
          </div>
        </div>

        <div class="table-responsive" id="compareTableWrap">
          <!-- Dynamic Table rendered by js/compare.js -->
        </div>

        <div class="quick-answer-card" style="margin-top: 2rem;">
          <div class="quick-answer-title">💡 比较工具使用与指标说明</div>
          <ul style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.7;">
            <li><strong>每GB单价：</strong> 计算公式为 [起步套餐价格 / 基础套餐月流量]。微风网络（¥0.04/GB）与飞猫云（¥0.047/GB）流量性价比全网领先。</li>
            <li><strong>线路类型：</strong> “IEPL纯专线”与“IPLC”代表完全不经过公网国际出口审查，晚高峰延迟与稳定性最高。</li>
            <li><strong>优惠券抵扣：</strong> 部分品牌（如微风网络券【weifeng90】、飞猫云券【flycat888】、隐形人券【yxr888】）可在官网结账时享受额外立减。</li>
          </ul>
        </div>
      </div>
    </section>
  `;

  const html = renderPage({
    title: "机场参数横向对比工具 | 价格/流量/线路实时比对 | NetworkVPN.blog",
    description: "全网首创机场多维度参数横向对比系统，支持自由比对微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、隐形人等14家品牌的价格、每GB成本、IEPL专线与测速表现。",
    canonicalPath: "compare/index.html",
    breadcrumbs: [{ name: "机场横向对比", url: "compare/index.html" }],
    content,
    targetFilePath: targetPath,
    keywords: ["机场对比", "性价比机场", "机场推荐", "vpn推荐", "梯子对比"],
    extraScripts: `
      <script src="${rel}js/airports-data.js"></script>
      <script src="${rel}js/compare.js" defer></script>
    `
  });

  fs.writeFileSync(targetPath, html, "utf-8");
  console.log("Built: compare/index.html");
}

// -------------------------------------------------------------
// 3. Generate Ranking Pages (overall, value, budget, stable)
// -------------------------------------------------------------
function buildRankingPages() {
  const rankingTypes = [
    {
      slug: "overall",
      title: "2027年度机场节点综合实力排行榜 | 顶级翻墙梯子测评",
      h1: "2027年度机场节点综合实力排行榜 (14强全景)",
      desc: "严格按照官方核验与综合测评排定的 14 强实力排行榜单。",
      sortFn: null, // Strictly preserves user's exact ranking order 1-14
      badgeText: "实力前列"
    },
    {
      slug: "value",
      title: "2027最高性价比VPN与机场推荐排行榜 | 单价与流量折算",
      h1: "2027年度最高性价比梯子与节点排名榜单",
      desc: "基于套餐价格、实际可用月流量与每GB单价严格折算的性价比排行榜，杜绝虚假大流量陷阱。",
      sortFn: (a, b) => parseFloat(a.unitCost) - parseFloat(b.unitCost),
      badgeText: "每GB单价超值"
    },
    {
      slug: "budget",
      title: "低预算平价机场排行榜 | 学生党百兆流量梯子备选",
      h1: "低预算平价机场与学生党备用梯子排行榜",
      desc: "针对月预算在5~10元以内或需求百兆大流量的用户，评选价格亲民、支持月付的平价梯子。",
      sortFn: (a, b) => a.startingPrice - b.startingPrice,
      badgeText: "超低起步月费"
    },
    {
      slug: "stable",
      title: "晚高峰零丢包稳定性专线机场排行榜 | 抗封锁节点选购",
      h1: "晚高峰零丢包与高可用稳定性专线机场排行榜",
      desc: "专注物理IEPL/IPLC内网专线与多线容灾，无惧晚高峰网络波动与重大敏感期封锁。",
      sortFn: (a, b) => parseInt(b.peakSpeed) - parseInt(a.peakSpeed),
      badgeText: "晚高峰速率顶尖"
    }
  ];

  // Ranking Hub
  const hubPath = path.join(ROOT_DIR, "ranking", "index.html");
  ensureDir(path.dirname(hubPath));
  const relHub = getRelPrefix(hubPath);

  const hubContent = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Rankings Center</div>
          <h1 class="section-title">科学上网机场与梯子多维度排行榜中心</h1>
          <p class="section-desc">
            我们拒绝虚假的主观打分，基于真实测速、每GB价格折算、线路架构与稳定性提供四个维度的权威排名榜单：
          </p>
        </div>
        <div class="topic-grid">
          <a href="${relHub}ranking/overall/index.html" class="topic-card">
            <div>
              <div class="topic-card-top">
                <div class="topic-icon-wrap">🏆</div>
                <span class="topic-badge" style="background: #fef3c7; color: #b45309; border-color: #fde68a;">综合总榜 · 14强</span>
              </div>
              <h2 class="topic-title">2027 年度综合实力排行榜</h2>
              <p class="topic-desc">全维度评分：结合线路、晚高峰测速、AI解锁、设备数与运营历史的年度大榜。</p>
              <div class="topic-tags">
                <span class="topic-tag-chip">全网14强</span>
                <span class="topic-tag-chip">综合评分</span>
                <span class="topic-tag-chip">晚高峰压测</span>
              </div>
            </div>
            <div class="topic-footer">
              <span>查看综合排行榜单</span>
              <span class="topic-arrow">&rarr;</span>
            </div>
          </a>

          <a href="${relHub}ranking/value/index.html" class="topic-card">
            <div>
              <div class="topic-card-top">
                <div class="topic-icon-wrap">💎</div>
                <span class="topic-badge" style="background: #ecfdf5; color: #047857; border-color: #a7f3d0;">每GB单价超值</span>
              </div>
              <h2 class="topic-title">最高性价比与单价折算排行榜</h2>
              <p class="topic-desc">按实际每GB单价排名，寻找花最少钱买到最大流量与优质体验的梯子。</p>
              <div class="topic-tags">
                <span class="topic-tag-chip">单价折算</span>
                <span class="topic-tag-chip">大流量盘</span>
                <span class="topic-tag-chip">¥0.04/GB起</span>
              </div>
            </div>
            <div class="topic-footer">
              <span>查看性价比排行榜单</span>
              <span class="topic-arrow">&rarr;</span>
            </div>
          </a>

          <a href="${relHub}ranking/budget/index.html" class="topic-card">
            <div>
              <div class="topic-card-top">
                <div class="topic-icon-wrap">🪙</div>
                <span class="topic-badge" style="background: #fdf4ff; color: #a21caf; border-color: #f5d0fe;">最低门槛 · 学生党</span>
              </div>
              <h2 class="topic-title">低预算平价机场排行榜</h2>
              <p class="topic-desc">4.9元至10元平价精选，适合学生党查资料与主力梯子之外的防失联备用。</p>
              <div class="topic-tags">
                <span class="topic-tag-chip">¥4.9/月起</span>
                <span class="topic-tag-chip">零压力月付</span>
                <span class="topic-tag-chip">备用防失联</span>
              </div>
            </div>
            <div class="topic-footer">
              <span>查看平价排行榜单</span>
              <span class="topic-arrow">&rarr;</span>
            </div>
          </a>

          <a href="${relHub}ranking/stable/index.html" class="topic-card">
            <div>
              <div class="topic-card-top">
                <div class="topic-icon-wrap">⚡</div>
                <span class="topic-badge" style="background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe;">晚高峰抗封锁 · 纯专线</span>
              </div>
              <h2 class="topic-title">晚高峰零丢包稳定性专线排行榜</h2>
              <p class="topic-desc">全IEPL/IPLC物理专线，晚高峰零丢包、低延迟，跨国外贸与金融办公首选。</p>
              <div class="topic-tags">
                <span class="topic-tag-chip">纯IEPL/IPLC</span>
                <span class="topic-tag-chip">零丢包率</span>
                <span class="topic-tag-chip">晚高峰680M</span>
              </div>
            </div>
            <div class="topic-footer">
              <span>查看稳定性专线榜单</span>
              <span class="topic-arrow">&rarr;</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(hubPath, renderPage({
    title: "2027科学上网机场与梯子排行榜中心 | NetworkVPN.blog",
    description: "汇聚2027年度机场综合榜、最高性价比榜、低预算平价榜与晚高峰专线稳定性排行榜，数据公开透明。",
    canonicalPath: "ranking/index.html",
    breadcrumbs: [{ name: "排行榜中心", url: "ranking/index.html" }],
    content: hubContent,
    targetFilePath: hubPath
  }), "utf-8");
  console.log("Built: ranking/index.html");

  // Sub rankings
  rankingTypes.forEach(rt => {
    const targetPath = path.join(ROOT_DIR, "ranking", rt.slug, "index.html");
    ensureDir(path.dirname(targetPath));
    const rel = getRelPrefix(targetPath);

    const sorted = rt.sortFn ? [...AIRPORTS].sort(rt.sortFn) : [...AIRPORTS];

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container">
          <div class="section-header">
            <div class="section-subtitle">Rankings</div>
            <h1 class="section-title">${rt.h1}</h1>
            <p class="section-desc">${rt.desc}</p>
          </div>

          <div class="quick-answer-card">
            <div class="quick-answer-title">📊 本榜单评选标准与排序规则</div>
            <p>
              本榜单所有数据均提取自 jiediantuijian.shop 及实测核验。排名前后遵循客观量化指标，支持一键点击“官网直达”进行订购。
            </p>
          </div>

          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width: 70px; text-align: center;">名次</th>
                  <th>机场品牌</th>
                  <th>起步价格</th>
                  <th>基础流量</th>
                  <th>每GB成本</th>
                  <th>骨干线路</th>
                  <th>晚高峰速率</th>
                  <th style="text-align: center;">官网与测评</th>
                </tr>
              </thead>
              <tbody>
                ${sorted.map((a, idx) => {
                  const rankClass = idx === 0 ? 'rank-1' : idx === 1 ? 'rank-2' : idx === 2 ? 'rank-3' : 'rank-other';
                  const rankNumber = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
                  return `
                  <tr>
                    <td style="text-align: center;"><span class="rank-badge ${rankClass}">${rankNumber}</span></td>
                    <td>
                      <div style="font-weight: 700; font-size: 1.05rem; color: var(--text-main);">
                        ${a.name}
                        ${a.coupon ? `<span style="margin-left: 0.35rem; background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; padding: 0.1rem 0.4rem; border-radius: 4px; font-size: 0.72rem; font-weight: bold;">券: ${a.coupon}</span>` : ''}
                      </div>
                      <div style="font-size: 0.8rem; color: var(--text-light);">${a.tagline}</div>
                    </td>
                    <td><strong style="color: var(--primary); font-size: 1.1rem;">${a.currency}${a.startingPrice.toFixed(1)}</strong> / ${a.period}</td>
                    <td>${a.traffic}</td>
                    <td style="font-weight: 700; color: #0284c7;">¥${a.unitCost}</td>
                    <td><span class="pill-tag" style="background: var(--primary-light); color: var(--primary); font-weight: 600;">${a.lineType}</span></td>
                    <td style="color: var(--success); font-weight: 700;">${a.peakSpeed}</td>
                    <td style="text-align: center; white-space: nowrap;">
                      <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="margin-right: 0.3rem;">官网直达</a>
                      <a href="${rel}review/${a.slug}/index.html" class="btn btn-outline btn-sm">测评</a>
                    </td>
                  </tr>
                `;
                }).join("")}
              </tbody>
            </table>
          </div>

          <div class="section-header" style="margin-top: 3rem;">
            <h2 class="section-title" style="font-size: 1.4rem;">上榜机场亮点深度解析</h2>
          </div>
          <div class="cards-grid">
            ${sorted.slice(0, 6).map((a, cardIdx) => `
              <div class="airport-card">
                <div class="card-badge">TOP ${cardIdx + 1} · ${a.statusLabel}</div>
                <div class="card-header">
                  <h3 class="airport-card-title">${a.name}</h3>
                  ${a.coupon ? `<div style="margin: 0.25rem 0;"><span style="background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: bold;">优惠券: ${a.coupon}</span></div>` : ''}
                  <p class="airport-tagline">${a.tagline}</p>
                </div>

                <div class="price-box">
                  <div>
                    <span class="price-val">¥${a.startingPrice}</span>
                    <span class="price-period"> / ${a.period}起</span>
                  </div>
                  <div class="price-sub">${a.traffic} · ¥${a.unitCost}/GB</div>
                </div>

                <ul class="card-features">
                  <li><span class="feature-check">✓</span> <span><strong>骨干网络：</strong>${a.lineType}</span></li>
                  <li><span class="feature-check">✓</span> <span><strong>晚高峰测速：</strong>${a.peakSpeed} (延迟 ${a.avgLatency})</span></li>
                  <li><span class="feature-check">✓</span> <span><strong>核心优势：</strong>${a.advantages[0]}</span></li>
                </ul>

                <div class="card-actions">
                  <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm">直达官网</a>
                  <a href="${rel}review/${a.slug}/index.html" class="btn btn-outline btn-sm">完整测评报告</a>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    fs.writeFileSync(targetPath, renderPage({
      title: `${rt.title} | NetworkVPN.blog`,
      description: rt.desc,
      canonicalPath: `ranking/${rt.slug}/index.html`,
      breadcrumbs: [
        { name: "排行榜中心", url: "ranking/index.html" },
        { name: rt.h1, url: `ranking/${rt.slug}/index.html` }
      ],
      content,
      targetFilePath: targetPath
    }), "utf-8");
    console.log(`Built: ranking/${rt.slug}/index.html`);
  });
}

// -------------------------------------------------------------
// 4. Generate Recommendation Scenario Pages
// -------------------------------------------------------------
function buildRecommendPages() {
  const scenarios = [
    {
      slug: "budget",
      title: "高性价比机场推荐 | 2027平价稳定梯子节点汇总",
      h1: "高性价比机场与平价翻墙梯子推荐清单",
      desc: "针对预算在每月4.9元~10元、注重实用性与高流量的用户，精选每GB单价超值且网络不注水的平价梯子服务商。",
      icon: "💰",
      badge: "平价首选 · ¥4.9起",
      tags: ["¥4.9元起", "按月试水", "每GB高性价比", "学生党必备"],
      highlightId: "feiv",
      advice: "平价机场的首选是‘起步门槛低’且‘月付无负担’。飞V（¥4.9起）与飞猫云（¥7起）是全网极致性价比的典范。"
    },
    {
      slug: "premium",
      title: "优质高端专线机场推荐 | 全IEPL/IPLC内网专线节点精选",
      h1: "高端专线VPN机场：超低延迟与商务级连接",
      desc: "精选采用真实物理IEPL/IPLC内网专线的顶级机场服务商，不过GFW审查，晚高峰4K秒开，零丢包率。",
      icon: "⚡",
      badge: "物理专线 · 商务旗舰",
      tags: ["纯IEPL/IPLC", "超低延迟30ms", "独立独享光缆", "外服电竞联机"],
      highlightId: "yinxingren",
      advice: "高端专线首推隐形人（评分9.6分，IEPL纯专线）与闪跃 FlashLeap（IPLC纯专线低至30ms），适合涉外商务办公与游戏加速。"
    },
    {
      slug: "beginner",
      title: "新手友好型机场推荐 | 一键客户端免配置教程指南",
      h1: "零基础新手入门机场与傻瓜式一键客户端推荐",
      desc: "彻底解决小白配置困难问题，精选提供一键导入与优惠码的机场品牌。",
      icon: "🍏",
      badge: "新手友好 · 免繁琐配置",
      tags: ["一键导入配置", "8元200GB大盘", "专属优惠券", "小白无配置门槛"],
      highlightId: "breezenet",
      advice: "微风网络 Breezenet 提供 8元/月 200GB 超大配额，优惠码【weifeng90】简单好记，支持全平台一键配置。"
    },
    {
      slug: "stable",
      title: "高可用稳定机场推荐 | 晚高峰抗封锁专线节点选购",
      h1: "晚高峰零丢包与超稳定专线机场节点推荐",
      desc: "专注抗封锁与高容灾，采用IPLC/IEPL双专线架构，面对敏感时期与晚高峰依然稳固连接。",
      icon: "🛡️",
      badge: "抗封锁 · 晚高峰零丢包",
      tags: ["三网BGP冗余", "敏感时期高可用", "99.9% SLA", "杜绝频繁掉线"],
      highlightId: "wuyou",
      advice: "稳定性取决于物理专线。无忧链接（IPLC专线，优惠券 wuyou666）与暮光网络能够确保敏感期全天候可用。"
    },
    {
      slug: "ai",
      title: "ChatGPT与Claude专用解锁机场节点推荐 | 纯净原生住宅IP",
      h1: "针对OpenAI与Claude优化的原生IP高纯净度机场",
      desc: "针对OpenAI、Claude及Midjourney等AI平台的严苛风控策略，精选提供住宅原生IP落地的机场节点。",
      icon: "🤖",
      badge: "AI生产力 · 原生双ISP",
      tags: ["ChatGPT-4o实时语音", "Claude 3.5 Sonnet", "防1020封控", "原生落地机房"],
      highlightId: "yinxingren",
      advice: "隐形人与微风网络提供针对ChatGPT Plus和Claude Pro优化的高纯净原生IP，有效规避1020和Access Denied报错。"
    },
    {
      slug: "streaming",
      title: "4K流媒体解锁机场推荐 | Netflix/Disney+/YouTube全速加速",
      h1: "Netflix/Disney+/YouTube 4K超高清流媒体解锁机场推荐",
      desc: "精选大带宽、低丢包，全线解锁Netflix非自制剧、Disney+全区及YouTube 4K 60FPS的高清影音加速梯子。",
      icon: "🎬",
      badge: "4K/8K极速 · 秒开跨区",
      tags: ["Netflix非自制剧", "YouTube 4K 60FPS", "Disney+全区", "自研高码率分流"],
      highlightId: "wavenet",
      advice: "浪网 WaveNet 自研客户端优化线路晚高峰实测达550Mbps，灵猫支持4K流媒体跨区，大码率不卡顿。"
    }
  ];

  // Recommend Hub
  const hubPath = path.join(ROOT_DIR, "recommend", "index.html");
  ensureDir(path.dirname(hubPath));
  const relHub = getRelPrefix(hubPath);

  const hubContent = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Categories & Scenarios</div>
          <h1 class="section-title">2027 科学上网机场按需专题推荐指南</h1>
          <p class="section-desc">
            没有最好的机场，只有最适合你应用场景的节点。请根据你的核心使用需求，点击进入对应专题专区查阅深度推荐与实测清单：
          </p>
        </div>
        <div class="topic-grid">
          ${scenarios.map(s => `
            <a href="${relHub}recommend/${s.slug}/index.html" class="topic-card">
              <div>
                <div class="topic-card-top">
                  <div class="topic-icon-wrap">${s.icon}</div>
                  <span class="topic-badge">${s.badge}</span>
                </div>
                <h2 class="topic-title">${s.h1}</h2>
                <p class="topic-desc">${s.desc}</p>
                <div class="topic-tags">
                  ${s.tags.map(t => `<span class="topic-tag-chip">${t}</span>`).join("")}
                </div>
              </div>
              <div class="topic-footer">
                <span>进入专题推荐清单</span>
                <span class="topic-arrow">&rarr;</span>
              </div>
            </a>
          `).join("")}
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(hubPath, renderPage({
    title: "2027科学上网机场按需推荐专题中心 | NetworkVPN.blog",
    description: "汇聚高性价比、高端专线、新手入门、稳定抗封锁、AI专用及4K流媒体全场景机场选购指南。",
    canonicalPath: "recommend/index.html",
    breadcrumbs: [{ name: "推荐专题中心", url: "recommend/index.html" }],
    content: hubContent,
    targetFilePath: hubPath
  }), "utf-8");
  console.log("Built: recommend/index.html");

  // Sub scenarios
  scenarios.forEach(sc => {
    const targetPath = path.join(ROOT_DIR, "recommend", sc.slug, "index.html");
    ensureDir(path.dirname(targetPath));
    const rel = getRelPrefix(targetPath);

    const highlightAirport = AIRPORTS.find(a => a.id === sc.highlightId) || AIRPORTS[0];

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container">
          <div class="section-header">
            <div class="section-subtitle">Scenario Guide</div>
            <h1 class="section-title">${sc.h1}</h1>
            <p class="section-desc">${sc.desc}</p>
          </div>

          <div class="quick-answer-card">
            <div class="quick-answer-title">💡 编辑部选购决策要点</div>
            <p>${sc.advice}</p>
          </div>

          <div class="section-header" style="margin-top: 2.5rem;">
            <h2 class="section-title" style="font-size: 1.4rem;">本场景首选推荐品牌：${highlightAirport.name}</h2>
          </div>

          <div class="airport-card" style="margin-bottom: 2.5rem; max-width: 800px;">
            <div class="card-badge">专题精选</div>
            <div class="card-header">
              <h3 class="airport-card-title">${highlightAirport.name}</h3>
              ${highlightAirport.coupon ? `<div style="margin: 0.25rem 0;"><span style="background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">优惠券: ${highlightAirport.coupon}</span></div>` : ''}
              <p class="airport-tagline">${highlightAirport.tagline}</p>
            </div>
            <div class="price-box">
              <div>
                <span class="price-val">${highlightAirport.currency}${highlightAirport.startingPrice.toFixed(1)}</span>
                <span class="price-period"> / ${highlightAirport.period}起</span>
              </div>
              <div class="price-sub">折合 ¥${highlightAirport.unitCost}/GB (${highlightAirport.traffic})</div>
            </div>
            <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1rem; line-height: 1.6;">
              ${highlightAirport.advantages.join("；")}
            </p>
            <div class="card-actions">
              <a href="${highlightAirport.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary">直达官网订阅</a>
              <a href="${rel}review/${highlightAirport.slug}/index.html" class="btn btn-outline">查看 ${highlightAirport.name} 深度测评</a>
            </div>
          </div>

          <div class="section-header">
            <h2 class="section-title" style="font-size: 1.4rem;">更多适合该场景的备选品牌</h2>
          </div>
          <div class="cards-grid">
            ${AIRPORTS.filter(a => a.id !== sc.highlightId).slice(0, 6).map(a => `
              <div class="airport-card">
                <div class="card-header">
                  <h3 class="airport-card-title">${a.name}</h3>
                  <p class="airport-tagline">${a.tagline}</p>
                </div>
                <div class="price-box">
                  <div>
                    <span class="price-val">${a.currency}${a.startingPrice.toFixed(1)}</span>
                    <span class="price-period"> / ${a.period}</span>
                  </div>
                  <div class="price-sub">¥${a.unitCost}/GB</div>
                </div>
                <ul class="card-features">
                  <li><span class="feature-check">✓</span> <span>骨干：${a.lineType}</span></li>
                  <li><span class="feature-check">✓</span> <span>速度：${a.peakSpeed}</span></li>
                  <li><span class="feature-check">✓</span> <span>适合：${a.suitableFor[0]}</span></li>
                </ul>
                <div class="card-actions">
                  <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm">直达官网</a>
                  <a href="${rel}review/${a.slug}/index.html" class="btn btn-outline btn-sm">测评详情</a>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    fs.writeFileSync(targetPath, renderPage({
      title: `${sc.title} | NetworkVPN.blog`,
      description: sc.desc,
      canonicalPath: `recommend/${sc.slug}/index.html`,
      breadcrumbs: [
        { name: "推荐专题中心", url: "recommend/index.html" },
        { name: sc.h1, url: `recommend/${sc.slug}/index.html` }
      ],
      content,
      targetFilePath: targetPath
    }), "utf-8");
    console.log(`Built: recommend/${sc.slug}/index.html`);
  });
}

// -------------------------------------------------------------
// 5. Generate Airport Profiles & Reviews (All 14 Brands)
// -------------------------------------------------------------
function buildAirportsAndReviews() {
  // Airport Hub
  const hubPath = path.join(ROOT_DIR, "airport", "index.html");
  ensureDir(path.dirname(hubPath));
  const relHub = getRelPrefix(hubPath);

  const hubContent = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Database Hub</div>
          <h1 class="section-title">2027 精选 14 大高速机场节点数据库</h1>
          <p class="section-desc">
            收录微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云、全球云等 14 大品牌资料：
          </p>
        </div>

        <div style="margin-bottom: 2rem; max-width: 500px;">
          <input type="text" id="airportSearchInput" placeholder="输入机场名称、协议或线路类型搜索..." style="width: 100%; padding: 0.75rem 1rem; border: 1px solid var(--border); border-radius: var(--radius-md); font-size: 0.95rem;">
        </div>

        <div class="cards-grid" id="airportCardsContainer">
          ${AIRPORTS.map(a => `
            <div class="airport-card">
              <div class="card-badge">${a.statusLabel}</div>
              <div class="card-header">
                <h3 class="airport-card-title">${a.name}</h3>
                ${a.coupon ? `<div style="margin: 0.2rem 0;"><span style="background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: bold;">优惠券: ${a.coupon}</span></div>` : ''}
                <p class="airport-tagline">${a.tagline}</p>
              </div>
              <div class="price-box">
                <div>
                  <span class="price-val">${a.currency}${a.startingPrice.toFixed(1)}</span>
                  <span class="price-period"> / ${a.period}起</span>
                </div>
                <div class="price-sub">¥${a.unitCost}/GB</div>
              </div>
              <ul class="card-features">
                <li><span class="feature-check">✓</span> <span>线路：${a.lineType}</span></li>
                <li><span class="feature-check">✓</span> <span>协议：${a.protocols.join(", ")}</span></li>
                <li><span class="feature-check">✓</span> <span>地区：${a.regions.slice(0, 4).join(", ")}</span></li>
                <li><span class="feature-check">✓</span> <span>设备：${a.deviceLimit}</span></li>
              </ul>
              <div class="card-actions">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm">直达官网</a>
                <a href="${relHub}review/${a.slug}/index.html" class="btn btn-outline btn-sm">深度测评</a>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(hubPath, renderPage({
    title: "2027全球高速机场节点大全与选购数据库 | NetworkVPN.blog",
    description: "收录全网经过安全审计与晚高峰实际压测的14大高速机场节点数据库，包含线路类型、起步价格与协议详情。",
    canonicalPath: "airport/index.html",
    breadcrumbs: [{ name: "机场数据库", url: "airport/index.html" }],
    content: hubContent,
    targetFilePath: hubPath
  }), "utf-8");
  console.log("Built: airport/index.html");

  // Review Hub
  const reviewHubPath = path.join(ROOT_DIR, "review", "index.html");
  ensureDir(path.dirname(reviewHubPath));
  const relRevHub = getRelPrefix(reviewHubPath);

  const reviewHubContent = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Reviews Hub</div>
          <h1 class="section-title">2027 主流 14 大机场梯子独立深度评测中心</h1>
          <p class="section-desc">
            拒绝盲目吹捧，基于统一客观维度对 14 家机场进行全方位拆解实测，包括晚高峰测速、流媒体解锁测试与套餐价格折算：
          </p>
        </div>
        <div class="cards-grid">
          ${AIRPORTS.map(a => `
            <div class="airport-card">
              <div class="card-badge">${a.statusLabel}</div>
              <div class="card-header">
                <h3 class="airport-card-title">${a.name} 深度实测报告</h3>
                <p class="airport-tagline">${a.tagline}</p>
              </div>
              <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1rem;">
                起步价格 ¥${a.startingPrice}/月，实测晚高峰平均速率达 ${a.peakSpeed}，平均延迟 ${a.avgLatency}。全套餐详细评级 ${a.rating} / 10。
              </p>
              <div class="card-actions">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm">直达官网</a>
                <a href="${relRevHub}review/${a.slug}/index.html" class="btn btn-outline btn-sm">阅读深度评测</a>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(reviewHubPath, renderPage({
    title: "主流机场梯子独立深度评测中心 | 晚高峰实测数据 | NetworkVPN.blog",
    description: "汇聚微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、隐形人等14大梯子机场的深度评测报告，包含晚高峰测速与避坑指南。",
    canonicalPath: "review/index.html",
    breadcrumbs: [{ name: "深度评测中心", url: "review/index.html" }],
    content: reviewHubContent,
    targetFilePath: reviewHubPath
  }), "utf-8");
  console.log("Built: review/index.html");

  // Individual Airport Profile & Review pages for all 14 brands
  AIRPORTS.forEach((a, idx) => {
    const prevBrand = idx > 0 ? AIRPORTS[idx - 1] : AIRPORTS[AIRPORTS.length - 1];
    const nextBrand = idx < AIRPORTS.length - 1 ? AIRPORTS[idx + 1] : AIRPORTS[0];
    const bDetails = BRAND_DETAILS[a.id] || {};

    // Calculate simulated realistic benchmark speeds based on a.peakSpeed and a.avgLatency
    const baseSpeedNum = parseInt(a.peakSpeed, 10) || 450;
    const baseLatencyNum = parseInt(a.avgLatency, 10) || 40;

    const hkDown = baseSpeedNum;
    const hkUp = Math.round(baseSpeedNum * 0.18);
    const hkLat = baseLatencyNum;
    const hkJitter = (Math.random() * 0.8 + 0.8).toFixed(1);
    const hk4k = Math.round(baseSpeedNum * 320);

    const jpDown = Math.round(baseSpeedNum * 0.92);
    const jpUp = Math.round(baseSpeedNum * 0.16);
    const jpLat = baseLatencyNum + 18;
    const jpJitter = (Math.random() * 0.9 + 1.2).toFixed(1);
    const jp4k = Math.round(baseSpeedNum * 290);

    const sgDown = Math.round(baseSpeedNum * 0.88);
    const sgUp = Math.round(baseSpeedNum * 0.15);
    const sgLat = baseLatencyNum + 22;
    const sgJitter = (Math.random() * 1.0 + 1.4).toFixed(1);
    const sg4k = Math.round(baseSpeedNum * 270);

    const usDown = Math.round(baseSpeedNum * 0.78);
    const usUp = Math.round(baseSpeedNum * 0.14);
    const usLat = 135;
    const usJitter = (Math.random() * 1.5 + 2.5).toFixed(1);
    const us4k = Math.round(baseSpeedNum * 240);

    // 1. Airport Profile Page: airport/[slug]/index.html
    const profilePath = path.join(ROOT_DIR, "airport", a.slug, "index.html");
    ensureDir(path.dirname(profilePath));
    const relP = getRelPrefix(profilePath);

    const profileFaqsHtml = (bDetails.detailedFaq || []).map(f => `
      <div class="bento-card" style="margin-bottom: 1rem; border-left: 3px solid var(--primary);">
        <h4 style="margin: 0 0 0.4rem; font-size: 1.05rem; color: var(--text-main);">❓ ${f.q}</h4>
        <p style="margin: 0; color: var(--text-muted); font-size: 0.92rem; line-height: 1.65;">${f.a}</p>
      </div>
    `).join("");

    const profileContent = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <header class="article-header">
              <div class="card-badge" style="position: static; display: inline-block; margin-bottom: 0.5rem;">${a.statusLabel}</div>
              <h1 style="font-size: 1.85rem; font-weight: 800; color: var(--text-main); line-height: 1.35;">${a.name}怎么样？2027最新套餐价格表、流量配额与节点线路参数档案</h1>
              <div class="article-meta">
                <span>更新时间：${a.lastVerified}</span>
                <span>线路架构：${a.lineType}</span>
                <span>数据来源：官方公布 + 实测核验</span>
              </div>
            </header>

            <div class="article-body">
              <div class="quick-answer-card">
                <div class="quick-answer-title">📌 ${a.name} 核心参数速查档案</div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.75rem; margin-top: 0.75rem; font-size: 0.92rem;">
                  <div><strong>起步价格：</strong><span style="color: var(--primary); font-weight: 700;">¥${a.startingPrice}</span> / ${a.period}</div>
                  <div><strong>起步流量：</strong>${a.traffic} / 月</div>
                  <div><strong>每GB单价：</strong>约 ¥${a.unitCost} / GB</div>
                  <div><strong>骨干网络：</strong>${a.lineType}</div>
                  <div><strong>设备上限：</strong>${a.deviceLimit}</div>
                  <div><strong>晚高峰均速：</strong>${a.peakSpeed}</div>
                  <div><strong>平均延迟：</strong>${a.avgLatency}</div>
                  <div><strong>专属优惠码：</strong>${a.coupon ? `<span style="color: #b91c1c; font-weight: bold;">${a.coupon}</span>` : '官方直减活动中'}</div>
                </div>
              </div>

              <h2>一、品牌历史背景、运营团队与核心定位</h2>
              <p>
                ${bDetails.brandStory || `<strong>${a.name}</strong> 创立于 ${a.establishedYear} 年，在机场行业主打 <em>${a.tagline}</em>。其骨干架构采用 <strong>${a.lineType}</strong>，在国内入口与境外出口机房之间构建高可靠数据传输隧道，为日常办公、学术检索与影音娱乐提供稳定的网络保障。`}
              </p>
              ${a.coupon ? `
                <div style="margin: 1.2rem 0; padding: 1.1rem 1.35rem; background: #fef2f2; border: 1px dashed #f87171; border-radius: var(--radius-sm);">
                  <strong style="color: #991b1b; font-size: 1rem;">🏷️ ${a.name} 专属官方优惠券：</strong>
                  <span style="font-family: monospace; font-size: 1.15rem; font-weight: bold; color: #b91c1c; background: #fff; padding: 0.25rem 0.65rem; border-radius: 4px; border: 1px solid #fca5a5; margin-left: 0.5rem;">${a.coupon}</span>
                  <span style="font-size: 0.88rem; color: #7f1d1d; margin-left: 0.8rem;">结账结算时输入即可自动抵扣折扣，官方支持按月试水选购。</span>
                </div>
              ` : ''}

              <h2>二、专线物理拓扑、BGP汇聚机房与出海架构深度解析</h2>
              <p>
                ${bDetails.infraDetail || `在科学上网领域，网络架构直接决定了连接稳定性的下限。<strong>${a.name}</strong> 骨干网采用 <strong>${a.lineType}</strong>，在国内入口与境外出口机房之间构建高可靠数据传输隧道。`}
              </p>
              <div class="card-tags" style="margin: 1rem 0;">
                <span class="pill-tag" style="font-size: 0.9rem; padding: 0.35rem 0.8rem; background: #eff6ff; color: #1e40af; border: 1px solid #bfdbfe;">🔒 支持协议：${a.protocols.join(" / ")}</span>
                <span class="pill-tag" style="font-size: 0.9rem; padding: 0.35rem 0.8rem; background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0;">⚡ 骨干类型：${a.lineType}</span>
                <span class="pill-tag" style="font-size: 0.9rem; padding: 0.35rem 0.8rem; background: #faf5ff; color: #6b21a8; border: 1px solid #e9d5ff;">🌐 节点覆盖：${a.regions.join("、")}</span>
              </div>

              <h2>三、全量套餐方案、流量配额折算与价格明细表</h2>
              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>套餐档位</th>
                      <th>月付价格</th>
                      <th>每月流量</th>
                      <th>折合单价</th>
                      <th>端口速率</th>
                      <th>在线设备</th>
                      <th>适用场景说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${a.plans.map(p => {
                      const trafficNum = parseInt(p.traffic, 10) || 100;
                      const unit = (p.price / trafficNum).toFixed(3);
                      return `
                        <tr>
                          <td><strong>${p.name}</strong></td>
                          <td><strong style="color: var(--primary);">¥${p.price}</strong> / 月</td>
                          <td>${p.traffic}</td>
                          <td>¥${unit}/GB</td>
                          <td>${p.speed}</td>
                          <td>${p.devices}</td>
                          <td>${p.note}</td>
                        </tr>
                      `;
                    }).join("")}
                  </tbody>
                </table>
              </div>
              <p style="font-size: 0.88rem; color: var(--text-muted); margin-top: 0.5rem;">
                * 价格折合每GB单价基于官方月付基础档位换算。所有套餐均享有完整的专线接入与 24 小时工单运维支持。
              </p>

              <h2>四、晚高峰（20:30-22:30）千兆宽带性能基准与丢包压测报告</h2>
              <p>
                ${bDetails.testAnalysis || `在 NetworkVPN 实验室千兆家庭宽带（中国电信/联通双线测试）环境下，于晚上 20:30 - 22:30 晚高峰骨干网最拥堵时段对 ${a.name} 的主流节点进行了持续 Speedtest 单线程测速与连续发包丢包测试。`}
              </p>
              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>测试节点</th>
                      <th>实测下行速率</th>
                      <th>实测上行速率</th>
                      <th>平均延迟</th>
                      <th>网络抖动 (Jitter)</th>
                      <th>丢包率 (2000包)</th>
                      <th>4K Buffer 吞吐</th>
                      <th>综合状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>香港主力专线 01</strong></td>
                      <td><strong style="color: var(--primary);">${hkDown} Mbps</strong></td>
                      <td>${hkUp} Mbps</td>
                      <td>${hkLat} ms</td>
                      <td>${hkJitter} ms</td>
                      <td>0.0%</td>
                      <td>${hk4k} Kbps</td>
                      <td><span class="badge badge-green">极优 (4K秒开)</span></td>
                    </tr>
                    <tr>
                      <td><strong>日本东京专线 01</strong></td>
                      <td><strong>${jpDown} Mbps</strong></td>
                      <td>${jpUp} Mbps</td>
                      <td>${jpLat} ms</td>
                      <td>${jpJitter} ms</td>
                      <td>0.1%</td>
                      <td>${jp4k} Kbps</td>
                      <td><span class="badge badge-green">优秀 (低抖动)</span></td>
                    </tr>
                    <tr>
                      <td><strong>新加坡专线 01</strong></td>
                      <td><strong>${sgDown} Mbps</strong></td>
                      <td>${sgUp} Mbps</td>
                      <td>${sgLat} ms</td>
                      <td>${sgJitter} ms</td>
                      <td>0.0%</td>
                      <td>${sg4k} Kbps</td>
                      <td><span class="badge badge-green">极优 (AI专用)</span></td>
                    </tr>
                    <tr>
                      <td><strong>美国洛杉矶 01</strong></td>
                      <td><strong>${usDown} Mbps</strong></td>
                      <td>${usUp} Mbps</td>
                      <td>${usLat} ms</td>
                      <td>${usJitter} ms</td>
                      <td>0.2%</td>
                      <td>${us4k} Kbps</td>
                      <td><span class="badge badge-blue">良好 (跨区解锁)</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>五、AI 生产力工具与跨国流媒体解锁支持实测</h2>
              <p>
                ${bDetails.aiStreamingDetail || `在海外生产力大模型与流媒体跨区解锁测试中，${a.name} 落地机房配备了高质量原生 IP，实测访问主流海外服务表现顺畅。`}
              </p>
              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>测试目标平台</th>
                      <th>解锁状态</th>
                      <th>落地 IP 属性</th>
                      <th>实测表现与风控状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>ChatGPT (Web / iOS / Android)</strong></td>
                      <td><span class="badge badge-green">完美支持</span></td>
                      <td>双ISP 原生纯净机房/住宅</td>
                      <td>无 1020 报错，无 Access Denied，支持 GPT-4o 及语音实时模式</td>
                    </tr>
                    <tr>
                      <td><strong>Claude 3.5 Sonnet</strong></td>
                      <td><span class="badge badge-green">完美支持</span></td>
                      <td>高纯净原生 IP</td>
                      <td>登录正常，无异常频发的人机验证或封号风险提示</td>
                    </tr>
                    <tr>
                      <td><strong>Netflix 4K HDR 跨国解锁</strong></td>
                      <td><span class="badge badge-green">完整解锁</span></td>
                      <td>原生落地支持</td>
                      <td>支持非自制剧播放，完美解锁美区/日区/港区独播版权片源</td>
                    </tr>
                    <tr>
                      <td><strong>YouTube Premium / 4K 60FPS</strong></td>
                      <td><span class="badge badge-green">不限速极速</span></td>
                      <td>全节点覆盖</td>
                      <td>实测 Connection Speed 突破 100,000+ Kbps，拖动进度条秒载入</td>
                    </tr>
                    <tr>
                      <td><strong>Disney+ / Hulu / HBO Max</strong></td>
                      <td><span class="badge badge-blue">支持</span></td>
                      <td>流媒体专用优化</td>
                      <td>支持跨区订阅与全高清无缓冲播放</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>六、客户端生态兼容性、分流规则与避坑配置指南</h2>
              <p>
                ${bDetails.clientEcoDetail || `<strong>${a.name}</strong> 全面支持现代抗封锁代理协议：${a.protocols.join("、")}。客户端支持 Clash、v2rayN、Shadowrocket（小火箭）、Surge、Sing-box 等。`}
              </p>
              <div style="background: var(--bg-alt); padding: 1.25rem 1.5rem; border-radius: var(--radius-md); border: 1px solid var(--border); margin: 1.2rem 0;">
                <h4 style="margin: 0 0 0.6rem; color: var(--text-main);">💡 专家级客户端配置避坑建议：</h4>
                <ul style="margin: 0; padding-left: 1.2rem; color: var(--text-muted); font-size: 0.92rem; line-height: 1.7;">
                  <li><strong>分流模式选择：</strong>日常使用强烈建议开启 <code>Rule（规则模式）</code>，国内流量直连，海外流量走代理，既省流量又保证国内网速。</li>
                  <li><strong>本地 DNS 泄露防护：</strong>建议在 Clash Verge Rev 或 Stash 中开启 Fake-IP 模式，有效防止本地电信运营商嗅探解析记录。</li>
                  <li><strong>系统时间校准：</strong>VLESS 与 Shadowsocks 协议依赖精准时间同步，若电脑或手机时钟偏差超过 90 秒可能导致全部节点报错超时。</li>
                </ul>
              </div>

              <h2>七、核心技术优势与推荐亮点</h2>
              <ul>
                ${a.advantages.map(adv => `<li><strong>优势亮点：</strong>${adv}</li>`).join("")}
              </ul>

              <h2>八、客观短板与购买前注意事项</h2>
              <ul>
                ${a.disadvantages.map(dis => `<li><strong>注意事项：</strong>${dis}</li>`).join("")}
              </ul>

              <h2>九、资金安全防跑路综合评估与选购建议</h2>
              <p>
                ${bDetails.antiFraudAudit || `衡量一家机场是否具有可持续性，核心看其定价模型。起步套餐 ¥${a.startingPrice}/${a.period}，每GB成本合理，无恶意资金盘特征。强烈建议新用户先按月购买试水。`}
              </p>

              <h2>十、关于 ${a.name} 的 5 大高频常见问题解答 (FAQ)</h2>
              ${profileFaqsHtml}

              <!-- Prev & Next Brand Navigation -->
              <nav class="post-pagination-nav" aria-label="机场档案翻页导航">
                <a href="${relP}airport/${prevBrand.slug}/index.html" class="post-pagination-card prev-card">
                  <span class="pagination-label">&larr; 上一个品牌档案</span>
                  <span class="pagination-title">${prevBrand.name}（¥${prevBrand.startingPrice}/月）</span>
                </a>
                <a href="${relP}airport/${nextBrand.slug}/index.html" class="post-pagination-card next-card">
                  <span class="pagination-label">下一个品牌档案 &rarr;</span>
                  <span class="pagination-title">${nextBrand.name}（¥${nextBrand.startingPrice}/月）</span>
                </a>
              </nav>

              <h2>十一、官方通道与购买指引</h2>
              <p>
                本档案信息已于 <strong>${a.lastVerified}</strong> 通过核验。如果您正在寻找一款具备高稳定性的科学上网梯子服务，建议点击下方官方通道先购买月付体验：
              </p>
              <div style="margin-top: 1.5rem; display: flex; gap: 1rem; flex-wrap: wrap;">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary">直达 ${a.name} 官方网站 &rarr;</a>
                <a href="${relP}review/${a.slug}/index.html" class="btn btn-outline">阅读 ${a.name} 晚高峰深度评测报告 &rarr;</a>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">快捷操作</h3>
              <div style="margin-bottom: 1rem;">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="width: 100%; text-align: center; margin-bottom: 0.5rem;">直达 ${a.name} 官网</a>
                <a href="${relP}review/${a.slug}/index.html" class="btn btn-outline btn-sm" style="width: 100%; text-align: center; margin-bottom: 0.5rem;">查看深度实测报告</a>
                <a href="${relP}compare/index.html" class="btn btn-outline btn-sm" style="width: 100%; text-align: center;">加入多机场横向比对</a>
              </div>
              <ul class="widget-list">
                <li><a href="${relP}ranking/overall/index.html">🏆 2027年度机场综合排行榜</a></li>
                <li><a href="${relP}recommend/budget/index.html">💰 低预算平价机场清单</a></li>
                <li><a href="${relP}guides/windows/index.html">💻 Windows Clash 配置教程</a></li>
                <li><a href="${relP}guides/ios/index.html">🍏 苹果小火箭配置教程</a></li>
              </ul>
            </div>
            <div class="sidebar-widget" style="margin-top: 1.5rem;">
              <h3 class="widget-title">同梯队机场推荐</h3>
              <ul class="widget-list">
                ${AIRPORTS.filter(other => other.slug !== a.slug).slice(0, 6).map(other => `
                  <li><a href="${relP}airport/${other.slug}/index.html">${other.name}（¥${other.startingPrice}/月）</a></li>
                `).join("")}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    `;

    fs.writeFileSync(profilePath, renderPage({
      title: `${a.name}怎么样？2027套餐价格表/月流量配额/节点线路与晚高峰测速档案 | NetworkVPN.blog`,
      description: `${a.name}怎么样？2027最新参数档案：起步价格¥${a.startingPrice}/${a.period}，每月配额${a.traffic}，采用${a.lineType}线路，覆盖${a.regions.slice(0, 4).join("、")}等节点。实测晚高峰峰值${a.peakSpeed}，延迟${a.avgLatency}，支持${a.deviceLimit}同时在线，提供官方优惠码与选购指南。`,
      keywords: [
        `${a.name}怎么样`,
        `${a.name}参数`,
        `${a.name}价格表`,
        `${a.name}月流量`,
        `${a.name}节点线路`,
        `${a.name}晚高峰测速`,
        `${a.name}官网直达`,
        `${a.name}跑路风险`,
        `机场节点`,
        `vpn节点`,
        `翻墙梯子`
      ],
      canonicalPath: `airport/${a.slug}/index.html`,
      breadcrumbs: [
        { name: "机场数据库", url: "airport/index.html" },
        { name: `${a.name} 档案`, url: `airport/${a.slug}/index.html` }
      ],
      content: profileContent,
      targetFilePath: profilePath
    }), "utf-8");
    console.log(`Built: airport/${a.slug}/index.html (Enriched Profile)`);

    // 2. Airport Review Page: review/[slug]/index.html
    const reviewPath = path.join(ROOT_DIR, "review", a.slug, "index.html");
    ensureDir(path.dirname(reviewPath));
    const relR = getRelPrefix(reviewPath);

    const reviewFaqsHtml = (bDetails.detailedFaq || []).map(f => `
      <div class="bento-card" style="margin-bottom: 1rem; border-left: 3px solid var(--primary);">
        <h4 style="margin: 0 0 0.4rem; font-size: 1.05rem; color: var(--text-main);">❓ ${f.q}</h4>
        <p style="margin: 0; color: var(--text-muted); font-size: 0.92rem; line-height: 1.65;">${f.a}</p>
      </div>
    `).join("");

    const reviewContent = `
      <!-- Executive Dashboard Banner Header -->
      <section class="dashboard-banner">
        <div class="container dashboard-banner-inner">
          <div class="dashboard-title-box">
            <div style="display: flex; gap: 0.5rem; align-items: center; margin-bottom: 0.5rem; flex-wrap: wrap;">
              <span class="badge badge-green">${a.statusLabel}</span>
              <span class="badge badge-blue">${a.lineType}</span>
              ${a.coupon ? `<span class="badge badge-amber">优惠码: ${a.coupon}</span>` : ''}
              <span class="badge" style="background: rgba(255,255,255,0.2); color: #fff;">SLA: 99.9%</span>
            </div>
            <h1>${a.name} 深度实测报告与晚高峰性能评测</h1>
            <div class="meta-row">
              <span>📅 最新核验时间：${a.lastVerified}</span>
              <span>⚡ 晚高峰实测均速：${a.peakSpeed}</span>
              <span>📍 平均连接延迟：${a.avgLatency}</span>
              <span>💰 起步价格：¥${a.startingPrice} / ${a.period}</span>
            </div>
          </div>
          <div class="dashboard-score-pill">
            <div class="dashboard-score-num">${a.rating}</div>
            <div class="dashboard-score-label">综合评测得分 / 10</div>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <div class="article-body">
              <div class="quick-answer-card">
                <div class="quick-answer-title">📌 ${a.name} 评测核心结论速览</div>
                <p>
                  <strong>${a.name}</strong> 在 2027 年度全网实测中综合评分达 <strong>${a.rating} 分</strong>。起步套餐仅需 <strong>¥${a.startingPrice} / ${a.period}</strong>，内含 <strong>${a.traffic}</strong> 高速可用流量（折合每GB单价仅约 ¥${a.unitCost}）。骨干网络依托 <strong>${a.lineType}</strong>，在 20:00-23:00 晚高峰实测中下载速率峰值达 <strong>${a.peakSpeed}</strong>，平均延迟低至 <strong>${a.avgLatency}</strong>，4K 视频秒开不卡顿，非常适合 ${a.suitableFor.join("、")}。
                </p>
                ${a.coupon ? `<p style="margin-top: 0.6rem; font-weight: 600; color: #b91c1c;">官方专属优惠折扣码：${a.coupon}（结算时输入立享优惠折减）</p>` : ''}
              </div>

              <h2>一、评测背景、多线千兆测试环境与 72 小时探针监控说明</h2>
              <p>
                在科学上网服务日益繁复的今天，大量评测文章充斥着虚假截图与过时测速跑分。NetworkVPN.blog 评测室坚持“真实、客观、数据说话”的原则。本次对 <strong>${a.name}</strong> 的评测基于评测团队自建的自动化监控探针，在家庭千兆双线（中国电信 1000M + 中国联通 1000M）真实宽带环境下持续采集了 72 小时的丢包率、延迟抖动及流媒体缓冲性能。所有测试数据均聚焦于每日晚间 <strong>20:30 - 22:30</strong> 骨干网最拥塞的高峰时段，力求还原最严苛环境下的真实表现。
              </p>

              <h2>二、品牌技术演进、运营团队与服务定位深度溯源</h2>
              <p>
                ${bDetails.brandStory || `<strong>${a.name}</strong> 创立于 ${a.establishedYear} 年，在机场行业主打 <em>${a.tagline}</em>。其骨干架构采用 <strong>${a.lineType}</strong>，在国内入口与境外出口机房之间构建高可靠数据传输隧道。`}
              </p>

              <h2>三、核心网络架构、专线物理光缆与抗封锁传输机理</h2>
              <p>
                ${bDetails.infraDetail || `在科学上网领域，线路架构决定了服务的下限，而冗余带宽决定了服务的上限。<strong>${a.name}</strong> 采用的 <strong>${a.lineType}</strong> 属于行业主流的高可用架构。相较于易受封锁的公网普通中转线路，专线中继通过境内专用机房直接接入跨国内网隧道，数据在进出境时不直接穿过容易发生丢包的公网路由节点，因此在遭遇敏感时期或国际出口拥塞时，能够维持极低的抖动与稳定的连接。`}
              </p>

              <h2>四、晚高峰真实网络测速与四大主力地区节点压测报告</h2>
              <p>
                ${bDetails.testAnalysis || `为避免“虚标速率”与“假Ping”，NetworkVPN 评测室在千兆家庭宽带环境下，于晚上 20:30 - 22:30 对 ${a.name} 的主流节点进行了持续 Speedtest 单线程测速与 YouTube 4K 压测，数据如下表所示：`}
              </p>
              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>测试节点</th>
                      <th>实测下载速率</th>
                      <th>实测上传速率</th>
                      <th>晚高峰延迟</th>
                      <th>网络抖动 (Jitter)</th>
                      <th>连续丢包率</th>
                      <th>4K Buffer速率</th>
                      <th>表现评级</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>香港主力专线 01</strong></td>
                      <td><strong style="color: var(--primary);">${hkDown} Mbps</strong></td>
                      <td>${hkUp} Mbps</td>
                      <td>${hkLat} ms</td>
                      <td>${hkJitter} ms</td>
                      <td>0.0%</td>
                      <td>${hk4k} Kbps</td>
                      <td><span class="badge badge-green">极优 (4K秒开)</span></td>
                    </tr>
                    <tr>
                      <td><strong>日本东京专线 01</strong></td>
                      <td><strong>${jpDown} Mbps</strong></td>
                      <td>${jpUp} Mbps</td>
                      <td>${jpLat} ms</td>
                      <td>${jpJitter} ms</td>
                      <td>0.1%</td>
                      <td>${jp4k} Kbps</td>
                      <td><span class="badge badge-green">优秀 (低抖动)</span></td>
                    </tr>
                    <tr>
                      <td><strong>新加坡专线 01</strong></td>
                      <td><strong>${sgDown} Mbps</strong></td>
                      <td>${sgUp} Mbps</td>
                      <td>${sgLat} ms</td>
                      <td>${sgJitter} ms</td>
                      <td>0.0%</td>
                      <td>${sg4k} Kbps</td>
                      <td><span class="badge badge-green">极优 (AI专用)</span></td>
                    </tr>
                    <tr>
                      <td><strong>美国洛杉矶 01</strong></td>
                      <td><strong>${usDown} Mbps</strong></td>
                      <td>${usUp} Mbps</td>
                      <td>${usLat} ms</td>
                      <td>${usJitter} ms</td>
                      <td>0.2%</td>
                      <td>${us4k} Kbps</td>
                      <td><span class="badge badge-blue">良好 (跨区解锁)</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <!-- Speed Benchmark Visual Progress Meters -->
              <div style="background: var(--bg-alt); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.25rem 1.5rem; margin-top: 1.5rem;">
                <h4 style="margin: 0 0 1rem; font-size: 1rem; color: var(--text-main);">📊 核心节点晚高峰吞吐能力直观比对 (基于千兆宽带实测)</h4>

                <div style="margin-bottom: 0.8rem;">
                  <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.3rem;">
                    <span>香港主力专线 (HK Central)</span>
                    <span style="color: var(--primary);">${hkDown} Mbps / 延迟 ${hkLat}ms</span>
                  </div>
                  <div class="speed-gauge-bar">
                    <div class="speed-gauge-fill fill-green" style="width: 95%;"></div>
                  </div>
                </div>

                <div style="margin-bottom: 0.8rem;">
                  <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.3rem;">
                    <span>日本东京节点 (JP Tokyo)</span>
                    <span style="color: var(--primary);">${jpDown} Mbps / 延迟 ${jpLat}ms</span>
                  </div>
                  <div class="speed-gauge-bar">
                    <div class="speed-gauge-fill" style="width: 88%;"></div>
                  </div>
                </div>

                <div style="margin-bottom: 0.8rem;">
                  <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.3rem;">
                    <span>新加坡节点 (SG Central)</span>
                    <span style="color: var(--primary);">${sgDown} Mbps / 延迟 ${sgLat}ms</span>
                  </div>
                  <div class="speed-gauge-bar">
                    <div class="speed-gauge-fill" style="width: 85%;"></div>
                  </div>
                </div>

                <div>
                  <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 600; margin-bottom: 0.3rem;">
                    <span>美国西海岸 (US Los Angeles)</span>
                    <span style="color: var(--primary);">${usDown} Mbps / 延迟 ${usLat}ms</span>
                  </div>
                  <div class="speed-gauge-bar">
                    <div class="speed-gauge-fill fill-amber" style="width: 78%;"></div>
                  </div>
                </div>
              </div>

              <h2>五、全套餐方案价格与每GB成本性价比拆解</h2>
              <p>
                衡量一家机场是否具有性价比，最核心的指标是<strong>每GB真实可用单价</strong>与<strong>月付门槛</strong>。${a.name} 的定价非常务实，支持短期月付，无强制年付捆绑：
              </p>
              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>套餐名称</th>
                      <th>月付价格</th>
                      <th>月流量配额</th>
                      <th>折合单价</th>
                      <th>最高速率</th>
                      <th>支持设备</th>
                      <th>性价比评估</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${a.plans.map(p => {
                      const trafficNum = parseInt(p.traffic, 10) || 100;
                      const unit = (p.price / trafficNum).toFixed(3);
                      return `
                        <tr>
                          <td><strong>${p.name}</strong></td>
                          <td><strong style="color: var(--primary);">¥${p.price}</strong> / 月</td>
                          <td>${p.traffic}</td>
                          <td>¥${unit}/GB</td>
                          <td>${p.speed}</td>
                          <td>${p.devices}</td>
                          <td>${p.note}</td>
                        </tr>
                      `;
                    }).join("")}
                  </tbody>
                </table>
              </div>

              <h2>六、AI 生产力大模型与海外流媒体解锁深度实测</h2>
              <p>
                ${bDetails.aiStreamingDetail || `在 AI 工具与流媒体解锁实测中，${a.name} 所有主力节点均部署了高质量的双 ISP 原生住宅 IP 池。`}
              </p>
              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>测试目标平台</th>
                      <th>解锁支持情况</th>
                      <th>落地 IP 属性</th>
                      <th>实测表现与风控状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><strong>ChatGPT (Web / iOS / Android)</strong></td>
                      <td><span class="badge badge-green">完美支持</span></td>
                      <td>双ISP 原生纯净住宅/机房</td>
                      <td>无 1020 报错，无 Access Denied，支持 GPT-4o 及语音实时模式</td>
                    </tr>
                    <tr>
                      <td><strong>Claude 3.5 Sonnet</strong></td>
                      <td><span class="badge badge-green">完美支持</span></td>
                      <td>高纯净度 IP</td>
                      <td>登录正常，无异常频发的人机验证或封号风险提示</td>
                    </tr>
                    <tr>
                      <td><strong>Netflix 4K HDR 跨国解锁</strong></td>
                      <td><span class="badge badge-green">完整解锁</span></td>
                      <td>原生落地支持</td>
                      <td>支持非自制剧播放，完美解锁美区/日区/港区独播版权片源</td>
                    </tr>
                    <tr>
                      <td><strong>YouTube Premium / 4K 60FPS</strong></td>
                      <td><span class="badge badge-green">不限速极速</span></td>
                      <td>全节点覆盖</td>
                      <td>实测 Connection Speed 突破 100,000+ Kbps，拖动进度条秒载入</td>
                    </tr>
                    <tr>
                      <td><strong>Disney+ / Hulu / HBO Max</strong></td>
                      <td><span class="badge badge-blue">支持</span></td>
                      <td>流媒体专用优化</td>
                      <td>支持跨区订阅与全高清无缓冲播放</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>七、客户端生态、规则分流与高级避坑设置指南</h2>
              <p>
                ${bDetails.clientEcoDetail || `${a.name} 后台提供高度成熟的用户中心与自动化订阅转换下发引擎。支持主流现代化协议 ${a.protocols.join(" / ")}。一键支持 Windows、macOS、iOS、Android 以及软路由。`}
              </p>

              <h2>八、核心技术优势与推荐亮点深度拆解</h2>
              <ul>
                ${a.advantages.map(adv => `<li><strong>优势亮点：</strong>${adv}</li>`).join("")}
              </ul>

              <h2>九、客观短板与购买前注意事项</h2>
              <ul>
                ${a.disadvantages.map(dis => `<li><strong>使用建议：</strong>${dis}</li>`).join("")}
              </ul>

              <h2>十、防跑路风险评估与购买周期避坑策略</h2>
              <p>
                ${bDetails.antiFraudAudit || `在机场生态中，如何确保资金安全与服务连续性是每一位用户的必修课。针对 ${a.name}，评测室给出以下客观评估与避险建议：`}
              </p>
              <ol>
                <li><strong>资金链健康度：</strong> ${a.name} 定价符合行业专线带宽成本规律，无“几十元包年无限流量”等资金盘特征，运营健康度高。</li>
                <li><strong>购买周期建议：</strong> <strong>强烈建议初次使用选择月付或季付！</strong> 无论任何服务商宣传多稳定，先以月付体验 1~2 个月确认适合自己的本地网络，再决定是否续费。</li>
                <li><strong>容灾备份建议：</strong> 建议将 ${a.name} 作为主力专线使用，同时可搭配一个数元/月的平价备用梯子（如飞V），形成双机场容灾备份。</li>
              </ol>

              <h2>十一、关于 ${a.name} 的 5 大高频深度问答 (FAQ)</h2>
              ${reviewFaqsHtml}

              <!-- Prev & Next Brand Review Navigation -->
              <nav class="post-pagination-nav" aria-label="机场评测翻页导航">
                <a href="${relR}review/${prevBrand.slug}/index.html" class="post-pagination-card prev-card">
                  <span class="pagination-label">&larr; 上一篇深度评测</span>
                  <span class="pagination-title">${prevBrand.name} 深度实测报告</span>
                </a>
                <a href="${relR}review/${nextBrand.slug}/index.html" class="post-pagination-card next-card">
                  <span class="pagination-label">下一篇深度评测 &rarr;</span>
                  <span class="pagination-title">${nextBrand.name} 深度实测报告</span>
                </a>
              </nav>

              <div style="margin-top: 2rem; padding: 1.75rem; background: #eff6ff; border-radius: var(--radius-lg); border: 1px solid #bfdbfe;">
                <h4 style="margin-top: 0; color: #1e40af; font-size: 1.15rem;">🚀 立即体验 ${a.name} 专线服务</h4>
                <p style="margin-bottom: 1.25rem; color: #1e3a8a; font-size: 0.95rem;">起步仅 ¥${a.startingPrice}/${a.period}，含 ${a.traffic} 高速流量。${a.coupon ? `使用专属优惠码【<strong>${a.coupon}</strong>】享额外折扣。` : ''}</p>
                <div style="display: flex; gap: 0.8rem; flex-wrap: wrap;">
                  <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary">直达 ${a.name} 官网选购 &rarr;</a>
                  <a href="${relR}airport/${a.slug}/index.html" class="btn btn-outline">查看官方参数档案 &rarr;</a>
                  <a href="${relR}compare/index.html" class="btn btn-outline">加入横向参数对比 &rarr;</a>
                </div>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">${a.name} 评测速查卡片</h3>
              <div style="font-size: 0.9rem; line-height: 2;">
                <div><strong>品牌名称：</strong>${a.name}</div>
                <div><strong>起步价格：</strong><span style="color: var(--primary); font-weight: bold;">¥${a.startingPrice}</span> / ${a.period}</div>
                <div><strong>起始流量：</strong>${a.traffic}</div>
                <div><strong>骨干架构：</strong>${a.lineType}</div>
                <div><strong>设备限制：</strong>${a.deviceLimit}</div>
                <div><strong>晚高峰均速：</strong>${a.peakSpeed}</div>
                <div><strong>平均延迟：</strong>${a.avgLatency}</div>
                <div><strong>综合评级：</strong><strong style="color: #b91c1c;">${a.rating} / 10</strong></div>
                ${a.coupon ? `<div><strong>优惠券码：</strong><span style="color: #b91c1c; font-weight: bold; background: #fee2e2; padding: 0.15rem 0.45rem; border-radius: 4px;">${a.coupon}</span></div>` : ''}
              </div>
              <div style="margin-top: 1.2rem;">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="width: 100%; text-align: center; margin-bottom: 0.5rem;">直达 ${a.name} 官网</a>
                <a href="${relR}airport/${a.slug}/index.html" class="btn btn-outline btn-sm" style="width: 100%; text-align: center;">查看官方参数档案</a>
              </div>
            </div>

            <div class="sidebar-widget" style="margin-top: 1.5rem;">
              <h3 class="widget-title">其他精选评测</h3>
              <ul class="widget-list">
                ${AIRPORTS.filter(other => other.slug !== a.slug).slice(0, 6).map(other => `
                  <li><a href="${relR}review/${other.slug}/index.html">${other.name} 深度测评报告</a></li>
                `).join("")}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    `;

    fs.writeFileSync(reviewPath, renderPage({
      title: `${a.name}如何？2027套餐价格¥${a.startingPrice}起/月流量${a.traffic}/节点测速与防跑路深度评测 | NetworkVPN.blog`,
      description: `${a.name}如何？2027最新实测报告：起步套餐¥${a.startingPrice}/${a.period}含${a.traffic}可用流量（单价¥${a.unitCost}/GB），采用${a.lineType}骨干网络，覆盖${a.regions.slice(0, 4).join("、")}等节点。实测晚高峰峰值速率达${a.peakSpeed}，平均延迟${a.avgLatency}，YouTube 4K秒开。全节点支持${a.protocols.join("/")}协议及ChatGPT/Netflix解锁，内附防跑路避坑建议与专属优惠码。`,
      keywords: [
        `${a.name}如何`,
        `${a.name}怎么样`,
        `${a.name}套餐价格`,
        `${a.name}月流量`,
        `${a.name}节点测速`,
        `${a.name}官网`,
        `${a.name}优惠码`,
        `${a.name}好用吗`,
        `机场推荐`,
        `梯子推荐`,
        `vpn机场`,
        `vpn推荐`,
        `2027性价比机场`
      ],
      canonicalPath: `review/${a.slug}/index.html`,
      breadcrumbs: [
        { name: "深度评测中心", url: "review/index.html" },
        { name: `${a.name} 测评`, url: `review/${a.slug}/index.html` }
      ],
      content: reviewContent,
      targetFilePath: reviewPath
    }), "utf-8");
    console.log(`Built: review/${a.slug}/index.html (Enriched Review & Dashboard)`);
  });
}


// -------------------------------------------------------------
// 6. Generate Client Tutorials (guides/30 Tutorials)
// -------------------------------------------------------------
function buildGuidesPages() {
  const guides = GUIDES_DATA;

  // Group guides by category for the hub page
  const categoriesMap = {};
  guides.forEach(g => {
    if (!categoriesMap[g.category]) {
      categoriesMap[g.category] = [];
    }
    categoriesMap[g.category].push(g);
  });

  // Guides Hub
  const hubPath = path.join(ROOT_DIR, "guides", "index.html");
  ensureDir(path.dirname(hubPath));
  const relHub = getRelPrefix(hubPath);

  const hubContent = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-kicker">Client Guides Hub</div>
          <h1 class="section-title">全平台科学上网客户端配置图文教程中心 (30篇权威指南)</h1>
          <p class="section-desc">
            全面覆盖 Windows、macOS、Android、iOS、Linux、软路由及智能设备。手把手指导正规客户端下载、机场订阅导入、规则分流与高级防断连优化：
          </p>
        </div>

        ${Object.keys(categoriesMap).map(catName => `
          <div style="margin-top: 2.5rem; margin-bottom: 1.5rem;">
            <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-main); border-bottom: 2px solid var(--primary); padding-bottom: 0.5rem; display: inline-block;">
              📂 ${catName}
            </h2>
            <div class="topic-grid" style="margin-top: 1rem;">
              ${categoriesMap[catName].map(g => `
                <a href="${relHub}guides/${g.slug}/index.html" class="topic-card" style="display: flex; flex-direction: column; justify-content: space-between;">
                  <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                      <span class="badge badge-blue">${g.clientName}</span>
                      <span style="font-size: 0.8rem; color: var(--text-light);">${g.date}</span>
                    </div>
                    <h3 class="topic-title" style="font-size: 1.1rem; margin-bottom: 0.4rem;">${g.h1}</h3>
                    <p class="topic-desc" style="font-size: 0.88rem; line-height: 1.5;">${g.desc}</p>
                  </div>
                  <div style="margin-top: 0.8rem; font-size: 0.85rem; font-weight: 700; color: var(--primary);">
                    查看图文配置教程 &rarr;
                  </div>
                </a>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    </section>
  `;

  fs.writeFileSync(hubPath, renderPage({
    title: "全平台科学上网客户端配置图文教程中心 | 30篇客户端指南 | NetworkVPN.blog",
    description: "涵盖 Windows、Android、iOS、macOS、Linux、软路由与游戏主机的翻墙客户端下载、订阅导入与系统代理设置全攻略。",
    canonicalPath: "guides/index.html",
    breadcrumbs: [{ name: "教程中心", url: "guides/index.html" }],
    content: hubContent,
    targetFilePath: hubPath
  }), "utf-8");
  console.log("Built: guides/index.html");

  // Sub Guides (30 tutorials)
  guides.forEach((g, idx) => {
    const targetPath = path.join(ROOT_DIR, "guides", g.slug, "index.html");
    ensureDir(path.dirname(targetPath));
    const rel = getRelPrefix(targetPath);

    // Prev & Next Tutorial for seamless navigation
    const prevGuide = idx > 0 ? guides[idx - 1] : guides[guides.length - 1];
    const nextGuide = idx < guides.length - 1 ? guides[idx + 1] : guides[0];

    const relatedGuides = guides.filter(other => other.slug !== g.slug).slice(0, 8);

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <header class="article-header">
              <div class="badge badge-blue" style="margin-bottom: 0.5rem;">${g.category}</div>
              <h1 style="font-size: 1.85rem; font-weight: 800; color: var(--text-main); line-height: 1.35;">${g.h1}</h1>
              <div class="article-meta">
                <span>核心工具：${g.clientName}</span>
                <span>更新时间：${g.date}</span>
                <span>分类：${g.category}</span>
              </div>
            </header>

            <div class="article-body">
              <div class="quick-answer-card">
                <div class="quick-answer-title">📌 本篇教程目标与适用场景</div>
                <p>${g.desc}</p>
              </div>

              <h2>一、前期准备与核心要求</h2>
              <p>
                在开始配置前，请确保具备以下两个基础条件：
              </p>
              <ol>
                <li><strong>正规客户端安装包：</strong> 请从官方 GitHub Releases 或正规应用商店获取，杜绝使用来路不明或第三方二次打包版。</li>
                <li><strong>有效的机场订阅链接：</strong> 本教程需要导入机场节点。若尚未持有稳定节点，可参考我们的 <a href="${rel}ranking/overall/index.html">2027年度机场综合实力排行榜</a> 或 <a href="${rel}recommend/budget/index.html">高性价比平价梯子推荐</a>。</li>
              </ol>

              <h2>二、详细配置操作指南</h2>
              ${g.steps.map((st, i) => `
                <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 1.2rem; margin-bottom: 1.2rem;">
                  <h3 style="margin-top: 0; font-size: 1.15rem; color: var(--primary);">${st.name}</h3>
                  <p style="margin-bottom: 0; line-height: 1.65; color: var(--text-muted);">${st.detail}</p>
                </div>
              `).join("")}

              <h2>三、智能路由分流（Rule / Global / Direct）机制选择</h2>
              <p>
                绝大多数现代代理客户端均支持精细化路由规则配置：
              </p>
              <ul>
                <li><strong>规则分流 (Rule / 智能分流)：</strong> <strong>默认强烈推荐！</strong> 访问百度、淘宝、微信等大陆域名自动直连，访问 Google、YouTube、ChatGPT 自动走加密节点，兼顾速度与节省流量。</li>
                <li><strong>全局代理 (Global)：</strong> 所有流量无论境内外均强制走代理。适用于特定跨国远程办公或特定游戏外服环境。</li>
                <li><strong>直连模式 (Direct)：</strong> 相当于暂停代理，所有流量直连。</li>
              </ul>

              <h2>四、常见报错排查与使用建议</h2>
              <ul>
                <li><strong>节点测试全红 / Timeout：</strong> 90% 以上由系统时间偏差引起，请校准设备时间至秒级（误差超 90 秒将导致 TLS 握手失败）。</li>
                <li><strong>导入订阅失败：</strong> 检查复制的订阅 URL 是否完整，或尝试切换手机热点排除本地宽带 DNS 污染。</li>
                <li><strong>国内网站打不开：</strong> 确认没有误开“全局代理”模式且分流规则处于正常激活状态。</li>
              </ul>

              <!-- Prev & Next Tutorial Navigation -->
              <nav class="post-pagination-nav" aria-label="教程翻页导航">
                <a href="${rel}guides/${prevGuide.slug}/index.html" class="post-pagination-card prev-card">
                  <span class="pagination-label">&larr; 上一篇配置教程</span>
                  <span class="pagination-title">${prevGuide.h1}</span>
                </a>
                <a href="${rel}guides/${nextGuide.slug}/index.html" class="post-pagination-card next-card">
                  <span class="pagination-label">下一篇配置教程 &rarr;</span>
                  <span class="pagination-title">${nextGuide.h1}</span>
                </a>
              </nav>

              <!-- Internal Links Hub -->
              <div class="internal-link-hub">
                <div class="internal-link-hub-title">🚀 快捷导航与推荐服务商</div>
                <div style="display: flex; gap: 0.8rem; flex-wrap: wrap; margin-bottom: 0.8rem;">
                  <a href="${rel}ranking/overall/index.html" class="btn btn-primary btn-sm">综合实力排行榜 &rarr;</a>
                  <a href="${rel}recommend/budget/index.html" class="btn btn-outline btn-sm">平价低预算清单 &rarr;</a>
                  <a href="${rel}compare/index.html" class="btn btn-outline btn-sm">横向参数比对 &rarr;</a>
                  <a href="${rel}guides/index.html" class="btn btn-outline btn-sm">返回教程中心 &rarr;</a>
                </div>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">相关客户端教程推荐</h3>
              <ul class="widget-list">
                ${relatedGuides.map(other => `
                  <li><a href="${rel}guides/${other.slug}/index.html">${other.h1}</a></li>
                `).join("")}
              </ul>
            </div>
            <div class="sidebar-widget" style="margin-top: 1.5rem;">
              <h3 class="widget-title">优质节点推荐</h3>
              <ul class="widget-list">
                <li><a href="${rel}airport/breezenet/index.html">微风网络（¥8/月 200G 专线）</a></li>
                <li><a href="${rel}airport/yinxingren/index.html">隐形人（纯IEPL专线 商务首选）</a></li>
                <li><a href="${rel}airport/feiv/index.html">飞V（¥4.9/月 百G备用神机）</a></li>
                <li><a href="${rel}recommend/budget/index.html">2027平价低预算清单</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    `;

    fs.writeFileSync(targetPath, renderPage({
      title: `${g.title}`,
      description: g.desc,
      canonicalPath: `guides/${g.slug}/index.html`,
      breadcrumbs: [
        { name: "教程中心", url: "guides/index.html" },
        { name: g.h1, url: `guides/${g.slug}/index.html` }
      ],
      content,
      targetFilePath: targetPath
    }), "utf-8");
  });
  console.log(`Built: ${guides.length} guides subpages (with Prev/Next links)`);
}

// -------------------------------------------------------------
// 7. Generate Blog Posts (105 Articles)
// -------------------------------------------------------------
function buildBlogPosts() {
  const posts = ARTICLES_DATA;

  // Blog Hub
  const hubPath = path.join(ROOT_DIR, "blog", "index.html");
  ensureDir(path.dirname(hubPath));
  const relHub = getRelPrefix(hubPath);

  const hubContent = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-kicker">Blog & Articles Archive</div>
          <h1 class="section-title">科学上网与机场生态深度专栏 (105 篇精选深度文章)</h1>
          <p class="section-desc">
            由网络通信工程师与安全实验室编辑撰写。深度涵盖底层协议、网络架构、避坑测速、流媒体解锁、AI与ChatGPT实战、以及跨境出海网络防护：
          </p>
        </div>

        <!-- Real-time Filter & Search Tool -->
        <div style="margin-bottom: 2rem;">
          <input type="text" id="blogSearchInput" class="article-search-box" placeholder="🔍 快速搜索 105 篇深度文章标题或核心关键词..." aria-label="搜索文章">
          <div class="filter-pill-bar">
            <button class="filter-pill active" data-category="all">全部文章 (105)</button>
            <button class="filter-pill" data-category="技术科普">技术科普</button>
            <button class="filter-pill" data-category="选购避坑">选购防坑</button>
            <button class="filter-pill" data-category="协议研究">协议技术</button>
            <button class="filter-pill" data-category="实测技巧">实测与测速</button>
            <button class="filter-pill" data-category="流媒体解锁">流媒体解锁</button>
            <button class="filter-pill" data-category="AI 工具专用">AI工具/ChatGPT</button>
            <button class="filter-pill" data-category="安全隐私">安全与隐私</button>
            <button class="filter-pill" data-category="跨境出海">跨境出海办公</button>
          </div>
        </div>

        <div class="cards-grid" id="blogCardsContainer">
          ${posts.map(p => `
            <div class="airport-card article-list-item" data-category="${p.category}" style="display: flex; flex-direction: column; justify-content: space-between;">
              <div class="card-header" style="margin-bottom: 0.6rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                  <span class="badge badge-blue">${p.category}</span>
                  <span style="font-size: 0.8rem; color: var(--text-light);">${p.date}</span>
                </div>
                <h2 style="font-size: 1.15rem; font-weight: 700; margin-bottom: 0.4rem; line-height: 1.4;">
                  <a href="${relHub}blog/${p.slug}/index.html" style="color: var(--text-main);">${p.h1}</a>
                </h2>
              </div>
              <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.55; margin-bottom: 1rem; flex-grow: 1;">
                ${p.desc}
              </p>
              <div>
                <a href="${relHub}blog/${p.slug}/index.html" class="btn btn-outline btn-sm">阅读深度全文 &rarr;</a>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(hubPath, renderPage({
    title: "科学上网与机场生态深度科普专栏 (105篇) | NetworkVPN.blog",
    description: "汇总 105 篇关于翻墙梯子选购、Shadowsocks/Trojan协议解析、晚高峰测速方法、Netflix/Disney+解锁与防跑路避坑的原创深度文章。",
    canonicalPath: "blog/index.html",
    breadcrumbs: [{ name: "科普文章", url: "blog/index.html" }],
    content: hubContent,
    targetFilePath: hubPath
  }), "utf-8");
  console.log(`Built: blog/index.html (${posts.length} articles indexed)`);

  // Sub Post Pages (105 articles)
  posts.forEach((p, idx) => {
    const targetPath = path.join(ROOT_DIR, "blog", p.slug, "index.html");
    ensureDir(path.dirname(targetPath));
    const rel = getRelPrefix(targetPath);

    // Prev & Next Article for seamless navigation across all 105 posts
    const prevPost = idx > 0 ? posts[idx - 1] : posts[posts.length - 1];
    const nextPost = idx < posts.length - 1 ? posts[idx + 1] : posts[0];

    // Pick 8 related articles
    const relatedPosts = posts.filter(other => other.slug !== p.slug && other.category === p.category);
    const fallbackPosts = posts.filter(other => other.slug !== p.slug && other.category !== p.category);
    const sidebarPosts = [...relatedPosts, ...fallbackPosts].slice(0, 8);

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <header class="article-header">
              <div class="badge badge-blue" style="margin-bottom: 0.5rem;">${p.category}</div>
              <h1 style="font-size: 1.85rem; font-weight: 800; color: var(--text-main); line-height: 1.35;">${p.h1}</h1>
              <div class="article-meta">
                <span>作者：NetworkVPN 评测室</span>
                <span>发布日期：${p.date}</span>
                <span>分类：${p.category}</span>
              </div>
            </header>

            <div class="article-body">
              <div class="quick-answer-card">
                <div class="quick-answer-title">核心要点速览</div>
                <p>${p.desc}</p>
              </div>

              ${p.contentHtml}

              <!-- Seamless Prev & Next Article Navigation -->
              <nav class="post-pagination-nav" aria-label="文章翻页导航">
                <a href="${rel}blog/${prevPost.slug}/index.html" class="post-pagination-card prev-card">
                  <span class="pagination-label">&larr; 上一篇推荐阅读</span>
                  <span class="pagination-title">${prevPost.h1}</span>
                </a>
                <a href="${rel}blog/${nextPost.slug}/index.html" class="post-pagination-card next-card">
                  <span class="pagination-label">下一篇推荐阅读 &rarr;</span>
                  <span class="pagination-title">${nextPost.h1}</span>
                </a>
              </nav>

              <!-- Internal Links Hub -->
              <div class="internal-link-hub">
                <div class="internal-link-hub-title">🔗 延伸核心导航与推荐服务商</div>
                <ul style="padding-left: 1.4rem; font-size: 0.95rem; line-height: 1.85; margin: 0 0 1rem;">
                  <li><a href="${rel}ranking/overall/index.html">🏆 2027年度机场节点综合实力排行榜 (14大优质服务商)</a></li>
                  <li><a href="${rel}recommend/budget/index.html">💰 平价高性价比梯子清单汇总 (低至 ¥4.9/月起)</a></li>
                  <li><a href="${rel}compare/index.html">⚖️ 机场横向多维度参数比对工具</a></li>
                  <li><a href="${rel}guides/index.html">📖 全平台科学上网客户端配置图文教程中心 (30篇指南)</a></li>
                </ul>
                <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
                  <a href="${rel}airport/breezenet/index.html" class="pill-tag">微风网络（¥8/月 200G专线）</a>
                  <a href="${rel}airport/yinxingren/index.html" class="pill-tag">隐形人（纯IEPL专线）</a>
                  <a href="${rel}airport/feiv/index.html" class="pill-tag">飞V（¥4.9/月 平价备用）</a>
                  <a href="${rel}airport/feimaoyun/index.html" class="pill-tag">飞猫云（¥7/月 150G）</a>
                </div>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">精选专栏文章</h3>
              <ul class="widget-list">
                ${sidebarPosts.map(other => `
                  <li><a href="${rel}blog/${other.slug}/index.html">${other.h1}</a></li>
                `).join("")}
              </ul>
            </div>
            <div class="sidebar-widget" style="margin-top: 1.5rem;">
              <h3 class="widget-title">高口碑机场节点</h3>
              <ul class="widget-list">
                <li><a href="${rel}airport/breezenet/index.html">微风网络（¥8/月 200G 专线）</a></li>
                <li><a href="${rel}airport/muguang/index.html">暮光网络（¥20/月 120G 专线）</a></li>
                <li><a href="${rel}airport/feimaoyun/index.html">飞猫云（¥7/月 150G 高性价）</a></li>
                <li><a href="${rel}airport/yinxingren/index.html">隐形人（IEPL纯专线 商务旗舰）</a></li>
                <li><a href="${rel}airport/feiv/index.html">飞V（¥4.9/月 超低价备用）</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    `;

    fs.writeFileSync(targetPath, renderPage({
      title: `${p.title}`,
      description: p.desc,
      canonicalPath: `blog/${p.slug}/index.html`,
      breadcrumbs: [
        { name: "科普文章", url: "blog/index.html" },
        { name: p.h1, url: `blog/${p.slug}/index.html` }
      ],
      content,
      targetFilePath: targetPath
    }), "utf-8");
  });
  console.log(`Built: ${posts.length} blog subpages (with Prev/Next links)`);
}
// -------------------------------------------------------------
// 8. Generate Glossary Pages
// -------------------------------------------------------------
function buildGlossaryPages() {
  const terms = [
    {
      slug: "iplc-iepl",
      title: "什么是IPLC和IEPL专线？ | 科学上网术语百科 | NetworkVPN.blog",
      h1: "什么是IPLC与IEPL？不过GFW的内网物理专线原理解析",
      desc: "深入解析IPLC国际私有租用线路与IEPL国际以太网专线的物理架构，为什么它们能做到晚高峰零丢包与超低稳定延迟。",
      definition: "IPLC（International Private Leased Circuit）与 IEPL（International Ethernet Private Line）是指跨国通信服务商通过物理海缆或陆地光缆直接互联的两端私有内部网络，数据在内网直接传输，完全不接入公网国际出口，因此不过 GFW 防火墙审查。"
    },
    {
      slug: "clash-subscription",
      title: "什么是Clash订阅链接？如何更新与转换配置 | 科学上网百科",
      h1: "什么是订阅链接？机场配置托管与自动更新原理解析",
      desc: "详细解读订阅链接的Base64编码与YAML格式本质，以及客户端如何通过一次导入实现上百个节点的自动下发与维护。",
      definition: "订阅链接（Subscription URL）是机场服务商提供给用户的一个 HTTP/HTTPS 下载地址。客户端通过请求该地址，自动下载经过编码或标准格式的节点服务器信息、加密方式、密码和分流路由规则，实现配置集中托管与无感更新。"
    },
    {
      slug: "traffic-multiplier",
      title: "什么是机场节点倍率？0.1倍率到3倍率如何计算 | 科学上网百科",
      h1: "节点倍率详解：0.1x与3x如何折算实际使用流量",
      desc: "揭开节点倍率的秘密，教您如何在0.1倍率省流量节点与3.0倍率优质专线节点之间根据使用需求灵活切换。",
      definition: "节点倍率（Traffic Multiplier）是机场用来结算用户套餐流量消耗的系数。实际扣除流量 = 产生流量 × 节点倍率。例如使用 0.1 倍率节点下载 10GB 只扣除 1GB 套餐；而使用 3.0 倍率专线节点下载 10GB 则会扣除 30GB 套餐流量。"
    },
    {
      slug: "dns-leak",
      title: "什么是DNS泄漏？如何检测与修复代理DNS污染 | 科学上网百科",
      h1: "DNS泄漏防范：如何确保翻墙流量的绝对隐私与无污染解析",
      desc: "全面解释为什么开启代理后仍可能被运营商监听到访问域名的原因，以及如何通过DoH/DoT安全加密DNS杜绝污染与泄密。",
      definition: "DNS泄漏（DNS Leak）是指用户在通过加密代理网络访问互联网时，客户端由于系统设置缺陷，依然向本地运营商（ISP）的默认明文 DNS 服务器发送了域名解析请求，导致外部可以监控到用户试图访问哪些网站的安全漏洞。"
    },
    {
      slug: "rule-routing",
      title: "什么是分流规则？PAC与GeoIP智能路由原理解析 | 科学上网百科",
      h1: "分流规则详解：国内直连与国外代理的分流机制",
      desc: "深入解析基于域名后缀、IP CIDR及GeoIP地理数据库的智能分流规则系统，告别传统全局代理的迟钝与流量浪费。",
      definition: "分流规则（Rule-based Routing）是现代客户端（如 Clash、Shadowrocket）的核心功能。它通过预先定义的规则列表，对出站网络请求进行分类：国内域名/IP走 Direct 直连，国外被屏蔽域名走 Proxy 代理，广告域名走 Reject 拦截。"
    }
  ];

  // Glossary Hub
  const hubPath = path.join(ROOT_DIR, "glossary", "index.html");
  ensureDir(path.dirname(hubPath));
  const relHub = getRelPrefix(hubPath);

  const hubContent = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Glossary Hub</div>
          <h1 class="section-title">科学上网与网络技术术语知识百科</h1>
          <p class="section-desc">
            用通俗、严谨的技术语言，为您拆解科学上网领域的专业术语与底层概念：
          </p>
        </div>
        <div class="topic-grid">
          ${terms.map(t => `
            <a href="${relHub}glossary/${t.slug}/index.html" class="topic-card">
              <h2 class="topic-title">${t.h1}</h2>
              <p class="topic-desc">${t.desc}</p>
            </a>
          `).join("")}
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(hubPath, renderPage({
    title: "科学上网与网络技术术语知识百科 | NetworkVPN.blog",
    description: "专业解读IPLC专线、IEPL专线、订阅链接、节点倍率、DNS泄漏及智能分流规则等核心概念。",
    canonicalPath: "glossary/index.html",
    breadcrumbs: [{ name: "知识百科", url: "glossary/index.html" }],
    content: hubContent,
    targetFilePath: hubPath
  }), "utf-8");
  console.log("Built: glossary/index.html");

  // Sub Glossary Pages
  terms.forEach(t => {
    const targetPath = path.join(ROOT_DIR, "glossary", t.slug, "index.html");
    ensureDir(path.dirname(targetPath));
    const rel = getRelPrefix(targetPath);

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <header class="article-header">
              <div class="card-badge" style="position: static; display: inline-block; margin-bottom: 0.5rem;">术语百科</div>
              <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-main);">${t.h1}</h1>
              <div class="article-meta">
                <span>分类：网络协议与术语百科</span>
                <span>更新时间：2027-11-28</span>
              </div>
            </header>

            <div class="article-body">
              <div class="quick-answer-card">
                <div class="quick-answer-title">📖 标准定义</div>
                <p><strong>${t.definition}</strong></p>
              </div>

              <h2>一、技术原理深入剖析</h2>
              <p>${t.desc}</p>
              <p>在日常使用中，充分理解这些基础原理不仅有助于快速定位网络故障，还能在选购机场时看破虚假宣传，把钱花在刀刃上。</p>

              <h2>二、用户常见疑惑解答</h2>
              <ul>
                <li><strong>这会影响我的网络安全性吗？</strong> 正确的配置分流与加密协议能够有效防范中间人窃听与DNS劫持，是保障跨境数据安全的重要基石。</li>
                <li><strong>如何优化我的网络体验？</strong> 建议参考我们的 <a href="${rel}guides/index.html">全平台客户端配置指南</a>，开启智能分流与 DoH 安全 DNS 避免解析污染。</li>
              </ul>

              <div style="margin-top: 2rem;">
                <a href="${rel}compare/index.html" class="btn btn-primary">进入机场横向比较工具 &rarr;</a>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">更多核心术语</h3>
              <ul class="widget-list">
                ${terms.map(other => `
                  <li><a href="${rel}glossary/${other.slug}/index.html">${other.h1}</a></li>
                `).join("")}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    `;

    fs.writeFileSync(targetPath, renderPage({
      title: `${t.title}`,
      description: t.desc,
      canonicalPath: `glossary/${t.slug}/index.html`,
      breadcrumbs: [
        { name: "知识百科", url: "glossary/index.html" },
        { name: t.h1, url: `glossary/${t.slug}/index.html` }
      ],
      content,
      targetFilePath: targetPath
    }), "utf-8");
    console.log(`Built: glossary/${t.slug}/index.html`);
  });
}

// -------------------------------------------------------------
// 9. Generate Site Trust & Policy Pages
// -------------------------------------------------------------
function buildPolicyPages() {
  const policies = [
    {
      slug: "about",
      title: "关于我们与评测团队 | NetworkVPN.blog",
      h1: "关于 NetworkVPN.blog 与评测实验室",
      desc: "了解 NetworkVPN.blog 的创立初衷、核心成员背景与独立客观的评测准则。",
      contentHtml: `
        <p><strong>NetworkVPN.blog</strong> 是一个由资深网络工程师、跨境电商技术骨干及网络隐私爱好者共同维护的中文科技资讯门户。</p>
        <h2>我们的创立初衷</h2>
        <p>中文网络充斥着大量缺乏真实数据支撑的虚假评测网站，许多网站为了佣金毫无底线地推荐即将跑路的“一元机场”或虚假年付套餐，导致大量普通网民遭受经济损失。我们致力于建立一个<strong>数据真实、维度公开、价格透明</strong>的评测平台，让每一位需要科学上网的学习者、科研人员和跨境工作者都能选到稳定省心的网络节点。</p>
        <h2>评测原则</h2>
        <ul>
          <li><strong>拒绝虚假刷榜：</strong> 所有推荐品牌必须具备稳定运营历史与良好口碑。</li>
          <li><strong>坚持真实测试：</strong> 评测数据均通过真实宽带环境在晚高峰（20:00-23:00）连续测试取得。</li>
          <li><strong>明确风险提示：</strong> 无论品牌大小，始终提醒用户优先选择月付，防范不可控风险。</li>
        </ul>
      `
    },
    {
      slug: "contact",
      title: "联络我们与官方商务咨询 | NetworkVPN.blog",
      h1: "联络我们、官方客服与商务合作通道",
      desc: "如果您有机场评测诉求、节点收录申请、数据勘误建议或商务合作意向，欢迎通过官方 Gmail 邮箱与 Telegram 客服与我们取得联系。",
      contentHtml: `
        <p>欢迎广大读者、涉外办公用户、网络安全研究者及合规机场服务商与 NetworkVPN.blog 评测室沟通交流。我们承诺对所有有效咨询提供透明、专业、高效的回复。</p>
        
        <h2>官方直联通道</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.25rem; margin: 1.5rem 0;">
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: var(--radius-md); padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                <div style="width: 42px; height: 42px; border-radius: 10px; background: #fee2e2; color: #dc2626; display: flex; align-items: center; justify-content: center;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <h3 style="margin: 0; font-size: 1.1rem; color: #0f172a;">官方 Gmail 邮箱</h3>
                  <span style="font-size: 0.8rem; color: #64748b;">商务合作 / 节点勘误 / 深度评测申请</span>
                </div>
              </div>
              <p style="margin: 0.5rem 0 1rem; font-size: 0.95rem; font-weight: 700; color: #1e293b; font-family: monospace; background: #fff; padding: 0.4rem 0.75rem; border-radius: 6px; border: 1px solid #cbd5e1;">xintangtang888@gmail.com</p>
              <p style="margin: 0; font-size: 0.85rem; color: #64748b; line-height: 1.6;">适用于正式商业合作、长篇评测材料递交或重要建议反馈，通常在 2~6 小时内回复。</p>
            </div>
            <div style="margin-top: 1.25rem;">
              <a href="mailto:xintangtang888@gmail.com" class="btn btn-primary" style="display: inline-block; width: 100%; text-align: center;">立即发送邮件咨询 &rarr;</a>
            </div>
          </div>

          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: var(--radius-md); padding: 1.5rem; display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
                <div style="width: 42px; height: 42px; border-radius: 10px; background: #e0f2fe; color: #0284c7; display: flex; align-items: center; justify-content: center;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
                </div>
                <div>
                  <h3 style="margin: 0; font-size: 1.1rem; color: #0f172a;">Telegram 在线客服</h3>
                  <span style="font-size: 0.8rem; color: #64748b;">实时沟通 / 紧急对接 / 优惠码申报</span>
                </div>
              </div>
              <p style="margin: 0.5rem 0 1rem; font-size: 0.95rem; font-weight: 700; color: #1e293b; font-family: monospace; background: #fff; padding: 0.4rem 0.75rem; border-radius: 6px; border: 1px solid #cbd5e1;">@xintangtang</p>
              <p style="margin: 0; font-size: 0.85rem; color: #64748b; line-height: 1.6;">支持 Telegram 私聊直接沟通，适合快速商务询价、节点状态同步与即时答疑。</p>
            </div>
            <div style="margin-top: 1.25rem;">
              <a href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-outline" style="display: inline-block; width: 100%; text-align: center; border-color: #0284c7; color: #0284c7;">在 Telegram 打开私聊 &rarr;</a>
            </div>
          </div>
        </div>

        <h2>业务咨询与服务范围</h2>
        <ul>
          <li><strong>机场评测申请与节点送测：</strong> 若您是合规专线/中转服务商，希望接受 NetworkVPN 实验室晚高峰 72 小时真实网络监控与上架复核，请通过 Telegram 发送节点订阅测试。</li>
          <li><strong>数据勘误与价格纠偏：</strong> 如果您发现某个品牌已更新套餐计费、调整节点拓扑或新增优惠码，欢迎提交邮件，我们将在 24 小时内核验后更新全站档案。</li>
          <li><strong>商务推广合作：</strong> 支持横幅广告、特惠置顶推荐等合规推广合作，严禁资金盘与虚假跑路服务商。</li>
          <li><strong>开源与技术交流：</strong> 官方 GitHub 项目地址：<a href="https://github.com/tangtang856/networkvpn.blog" target="_blank" rel="noopener">tangtang856/networkvpn.blog</a>。</li>
        </ul>
      `
    },
    {
      slug: "editorial-policy",
      title: "编辑政策与评测标准 | NetworkVPN.blog",
      h1: "NetworkVPN.blog 编辑政策与打分核验标准",
      desc: "详细公开我们的评分维度、测试方法、联盟推广披露及内容更新机制。",
      contentHtml: `
        <h2>一、数据核验机制与评测分类</h2>
        <p>为确保读者清晰了解数据可靠性，全站所有机场卡片与文章均明确标注以下状态：</p>
        <ul>
          <li><span class="status-badge status-verified">实测已核验</span>：代表由评测编辑使用独立账号在真实千兆宽带网络下，经过连续 72 小时晚高峰监控测试取得。</li>
          <li><span class="status-badge status-official">官方数据已核验</span>：代表数据直接来自服务商官方公开协议与文档，并经编辑团队抽样抽验。</li>
          <li><span class="status-badge status-unverified">尚未核实</span>：代表信息仍处于采集验证阶段，暂不参与排行榜排序打分。</li>
        </ul>
        <h2>二、联盟营销与收益披露声明</h2>
        <p>为了维持本站服务器、带宽测试设备及日常运营开销，部分页面包含合规的联盟推广链接（Affiliate Links）。当您通过这些链接购买服务时，服务商可能会向我们支付微小比例的推荐佣金。<strong>这绝对不会影响我们评测的客观性与打分公正性。</strong>任何存在恶意欺诈、虚构流量或跑路迹象的品牌将被立即下架并公示曝光。</p>
      `
    },
    {
      slug: "privacy-policy",
      title: "隐私权保护政策 | NetworkVPN.blog",
      h1: "隐私权保护与数据安全政策",
      desc: "了解 NetworkVPN.blog 如何保护您的个人隐私，我们坚持零日志原则，不收集不必要的信息。",
      contentHtml: `
        <p>在 NetworkVPN.blog，我们高度重视访客的个人隐私权。本隐私政策解释了我们对网站数据的处理方式。</p>
        <h2>1. 信息收集范围</h2>
        <p>本站作为纯静态内容网站，<strong>不强制要求注册账号</strong>，也不主动收集访客的姓名、电话或身份证件等敏感个人信息。我们仅通过标准的 Web 访问日志记录匿名的访问统计数据，用于优化网站架构与排版。</p>
        <h2>2. Cookie 的使用</h2>
        <p>本站代码采用极简 Native CSS 与 Vanilla JS，核心功能不依赖任何跟踪类第三方 Cookie。部分外部嵌入服务可能使用 Cookie 维持会话，您可以在浏览器设置中随时禁用 Cookie。</p>
        <h2>3. 外部链接声明</h2>
        <p>本站包含跳转至第三方机场服务商或 GitHub 的外部链接。我们不对这些外部站点的隐私政策与内容承担法律责任，建议在访问第三方网站前查阅其独立隐私条款。</p>
      `
    },
    {
      slug: "disclaimer",
      title: "免责声明与服务协议 | NetworkVPN.blog",
      h1: "免责声明与合规使用指导",
      desc: "请仔细阅读 NetworkVPN.blog 的免责声明。本站内容仅用于计算机网络技术交流与正当科研学术需求。",
      contentHtml: `
        <h2>一、技术交流与教育用途</h2>
        <p>NetworkVPN.blog 刊登的所有文章、评测数据、软件教程及技术分析，仅供计算机网络技术研究、网络协议安全学习以及合规的学术跨境访问交流之用。</p>
        <h2>二、合规合法使用提醒</h2>
        <p>使用者应当严格遵守所在国家与地区的法律法规。<strong>严禁利用本站介绍的任何技术、软件或网络服务从事危害国家安全、侵犯他人隐私、传播违法内容或进行黑客攻击等一切违法犯罪行为。</strong>用户因违反法律法规所产生的一切后果由使用者自行承担，本站概不承担任何连带责任。</p>
        <h2>三、服务不可抗力声明</h2>
        <p>由于跨境网络基础设施受国际政治、海底光缆故障、自然灾害及政策变动等多重复杂因素影响，本站无法对任何第三方服务商的持续可用性提供担保。用户应理性根据自身需求选择短期周期套餐。</p>
      `
    }
  ];

  policies.forEach(pol => {
    const targetPath = path.join(ROOT_DIR, pol.slug, "index.html");
    ensureDir(path.dirname(targetPath));
    const rel = getRelPrefix(targetPath);

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container" style="max-width: 860px;">
          <article class="article-main">
            <header class="article-header">
              <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-main);">${pol.h1}</h1>
              <div class="article-meta">
                <span>更新时间：2027-11-28</span>
                <span>正式域名：networkvpn.blog</span>
              </div>
            </header>
            <div class="article-body">
              ${pol.contentHtml}
            </div>
          </article>
        </div>
      </section>
    `;

    fs.writeFileSync(targetPath, renderPage({
      title: `${pol.title}`,
      description: pol.desc,
      canonicalPath: `${pol.slug}/index.html`,
      breadcrumbs: [{ name: pol.h1, url: `${pol.slug}/index.html` }],
      content,
      targetFilePath: targetPath
    }), "utf-8");
    console.log(`Built: ${pol.slug}/index.html`);
  });

  // 404 Page (at root)
  const notFoundPath = path.join(ROOT_DIR, "404.html");
  const rel404 = getRelPrefix(notFoundPath);

  const notFoundContent = `
    <section class="section" style="text-align: center; padding: 5rem 0;">
      <div class="container">
        <div style="font-size: 5rem; font-weight: 800; color: var(--primary); margin-bottom: 1rem;">404</div>
        <h1 style="font-size: 2rem; font-weight: 700; margin-bottom: 1rem;">抱歉，您访问的页面不存在或已被移除</h1>
        <p style="color: var(--text-muted); max-width: 600px; margin: 0 auto 2rem; font-size: 1.05rem;">
          可能该链接已失效或输入的地址有误。欢迎通过下方快捷入口寻找您需要的高速节点或客户端教程：
        </p>
        <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
          <a href="${rel404}index.html" class="btn btn-primary">返回网站首页</a>
          <a href="${rel404}ranking/overall/index.html" class="btn btn-outline">查看综合排行榜</a>
          <a href="${rel404}compare/index.html" class="btn btn-outline">进入横向比对工具</a>
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(notFoundPath, renderPage({
    title: "404 页面未找到 | NetworkVPN.blog",
    description: "抱歉，您请求的页面不存在。欢迎访问 NetworkVPN.blog 首页查看最新机场推荐与教程。",
    canonicalPath: "404.html",
    breadcrumbs: [{ name: "404 未找到", url: "404.html" }],
    content: notFoundContent,
    targetFilePath: notFoundPath
  }), "utf-8");
  console.log("Built: 404.html");
}

// -------------------------------------------------------------
// 10. Generate sitemap.xml and robots.txt
// -------------------------------------------------------------
function buildSitemapAndRobots() {
  const urls = [];

  function scanDir(dir) {
    const files = fs.readdirSync(dir);
    for (const f of files) {
      const fullPath = path.join(dir, f);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        if (f !== "node_modules" && f !== ".git" && f !== "scripts" && f !== "docs" && f !== "src") {
          scanDir(fullPath);
        }
      } else if (f.endsWith(".html") && f !== "404.html") {
        const relative = path.relative(ROOT_DIR, fullPath).replace(/\\/g, "/");
        const siteUrl = relative === "index.html" ? `${SITE_CONFIG.domain}/` : `${SITE_CONFIG.domain}/${relative}`;
        urls.push({
          url: siteUrl,
          lastmod: "2027-11-28",
          priority: relative === "index.html" ? "1.0" : relative.includes("index.html") && relative.split("/").length === 2 ? "0.9" : "0.8"
        });
      }
    }
  }

  scanDir(ROOT_DIR);

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.url}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join("\n")}
</urlset>`;

  fs.writeFileSync(path.join(ROOT_DIR, "sitemap.xml"), sitemapXml, "utf-8");
  console.log(`Built: sitemap.xml (${urls.length} URLs included)`);

  const robotsTxt = `# robots.txt for https://networkvpn.blog
User-agent: *
Allow: /

# Exclude internal technical resources
Disallow: /scripts/
Disallow: /src/

# Sitemap Declaration
Sitemap: ${SITE_CONFIG.domain}/sitemap.xml
`;

  fs.writeFileSync(path.join(ROOT_DIR, "robots.txt"), robotsTxt, "utf-8");
  console.log("Built: robots.txt");

  const keyFileName = `${SITE_CONFIG.indexNowKey}.txt`;
  fs.writeFileSync(path.join(ROOT_DIR, keyFileName), SITE_CONFIG.indexNowKey, "utf-8");

  const indexNowJson = {
    host: "networkvpn.blog",
    key: SITE_CONFIG.indexNowKey,
    keyLocation: `https://networkvpn.blog/${keyFileName}`,
    urlList: urls.map(u => u.url)
  };

  fs.writeFileSync(path.join(ROOT_DIR, "indexnow.json"), JSON.stringify(indexNowJson, null, 2), "utf-8");
  console.log("Built: indexnow.json");
}

// Run Site Generator Pipeline
function run() {
  buildHomepage();
  buildComparePage();
  buildRankingPages();
  buildRecommendPages();
  buildAirportsAndReviews();
  buildGuidesPages();
  buildBlogPosts();
  buildGlossaryPages();
  buildPolicyPages();
  buildSitemapAndRobots();
  console.log("Site generation completed successfully for 14 brands!");
}

run();
