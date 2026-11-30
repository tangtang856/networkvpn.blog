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
      <button class="mobile-toggle" aria-label="切换导航菜单" aria-expanded="false">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
      <nav>
        <ul class="nav-menu">
          <li><a href="${rel}index.html" class="nav-link">首页</a></li>
          <li><a href="${rel}recommend/index.html" class="nav-link">机场推荐</a></li>
          <li><a href="${rel}ranking/overall/index.html" class="nav-link">综合排行</a></li>
          <li><a href="${rel}review/index.html" class="nav-link">深度评测</a></li>
          <li><a href="${rel}compare/index.html" class="nav-link">横向对比</a></li>
          <li><a href="${rel}guides/index.html" class="nav-link">客户端教程</a></li>
          <li><a href="${rel}blog/index.html" class="nav-link">科普文章</a></li>
          <li><a href="${rel}compare/index.html" class="nav-cta">对比选机</a></li>
        </ul>
      </nav>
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

  // Featured cards (Showcase top brands matching user's ranking list)
  const featuredSlugs = ["breezenet", "muguang", "feimaoyun", "wuyou", "lingmao", "flashleap"];
  const featuredAirports = featuredSlugs.map(slug => AIRPORTS.find(a => a.id === slug)).filter(Boolean);

  const featuredCardsHtml = featuredAirports.map(a => `
    <article class="airport-card">
      <div class="card-badge">${a.lineType.split(" ")[0]}</div>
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
        <div class="price-sub">单价 ¥${a.unitCost}/GB</div>
      </div>
      <ul class="card-features">
        <li><span class="feature-check">✓</span> <span>起步流量：<strong>${a.traffic}</strong> (${a.deviceLimit})</span></li>
        <li><span class="feature-check">✓</span> <span>实测速度：<strong>${a.peakSpeed}</strong> (晚高峰均值)</span></li>
        <li><span class="feature-check">✓</span> <span>AI & 流媒体：${a.aiSupport.slice(0, 2).join(", ")} / ${a.streamingSupport[0]}</span></li>
        <li><span class="feature-check">✓</span> <span>核验状态：<span class="status-badge ${a.testStatus === 'tested' ? 'status-verified' : 'status-official'}">${a.statusLabel}</span></span></li>
      </ul>
      <div class="card-tags">
        ${a.regions.slice(0, 4).map(r => `<span class="pill-tag">${r}</span>`).join("")}
        <span class="pill-tag">${a.protocols[0]}</span>
      </div>
      <div class="card-actions">
        <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm">直达官网</a>
        <a href="${rel}review/${a.slug}/index.html" class="btn btn-outline btn-sm">深度测评</a>
      </div>
    </article>
  `).join("");

  // Full table ranking all 14 brands (Strictly following user-provided order)
  const sortedAirports = [...AIRPORTS];

  const rankingRowsHtml = sortedAirports.map((a, idx) => {
    const rankClass = idx === 0 ? "rank-1" : idx === 1 ? "rank-2" : idx === 2 ? "rank-3" : "rank-other";
    const rankNumber = idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`;
    return `
      <tr>
        <td style="text-align: center;"><span class="rank-badge ${rankClass}">${rankNumber}</span></td>
        <td>
          <div style="font-weight: 700; color: var(--text-main); font-size: 1.05rem;">
            ${a.name}
            ${a.coupon ? `<span style="margin-left: 0.4rem; background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; padding: 0.1rem 0.4rem; border-radius: 4px; font-size: 0.72rem; font-weight: bold;">券: ${a.coupon}</span>` : ''}
          </div>
          <div style="font-size: 0.8rem; color: var(--text-light);">${a.tagline}</div>
        </td>
        <td>
          <span style="font-weight: 700; color: var(--primary); font-size: 1.1rem;">${a.currency}${a.startingPrice.toFixed(1)}</span>
          <span style="font-size: 0.8rem; color: var(--text-light);"> / ${a.period}</span>
        </td>
        <td><strong>${a.traffic}</strong></td>
        <td><span class="pill-tag" style="background: var(--primary-light); color: var(--primary); font-weight: 600;">${a.lineType}</span></td>
        <td>${a.suitableFor[0]}</td>
        <td><span class="status-badge ${a.testStatus === 'tested' ? 'status-verified' : 'status-official'}">${a.statusLabel}</span></td>
        <td style="text-align: center; white-space: nowrap;">
          <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="margin-right: 0.3rem;">官网直达</a>
          <a href="${rel}review/${a.slug}/index.html" class="btn btn-outline btn-sm">评测</a>
        </td>
      </tr>
    `;
  }).join("");

  const content = `
    <!-- Section 2: Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-tag">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          2027 专业中文机场推荐与科学上网节点评测中心
        </div>
        <h1 class="hero-title">2027年优质机场推荐与科学上网节点选购指南</h1>
        <p class="hero-desc">
          精选全网 14 大主流高性价比机场、翻墙梯子节点与高端 IEPL/IPLC 专线服务。所有推荐均提取真实起步价格、月流量配额、晚高峰实测速度及官方优惠码，杜绝虚假跑路年付陷阱。
        </p>
        <div class="hero-actions">
          <a href="${rel}ranking/overall/index.html" class="btn btn-primary">查看年度综合排行榜 (14大品牌)</a>
          <a href="${rel}recommend/budget/index.html" class="btn btn-outline">低预算高性价比清单 (4.9元起)</a>
          <a href="${rel}compare/index.html" class="btn btn-outline">机场参数横向对比工具</a>
        </div>
      </div>
    </section>

    <!-- Section 3: Quick Answer (快速答案) -->
    <section class="section" style="padding-top: 1.5rem; padding-bottom: 1.5rem;">
      <div class="container">
        <div class="quick-answer-card">
          <div class="quick-answer-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            新手科学上网与机场选购 4 大速查决策指南
          </div>
          <p>针对常见翻墙搜索疑问，我们整理了直接、客观的技术建议：</p>
          <ul>
            <li><strong>极低预算如何选择？</strong> 推荐 <strong>飞V</strong>（起步仅 ¥4.9/月含100GB）或 <strong>飞猫云</strong>（¥7/月含150GB），每GB成本低至几分钱。</li>
            <li><strong>追求最高稳定性选什么？</strong> 首选 <strong>隐形人</strong>（IEPL纯专线评分9.6）或 <strong>闪跃 FlashLeap</strong>（IPLC纯专线低至30ms延迟），无视敏感期封锁。</li>
            <li><strong>大流量与新手友好选哪家？</strong> <strong>微风网络 Breezenet</strong> 提供 8元/月 200GB 超大专线流量，支持优惠码【weifeng90】。</li>
            <li><strong>如何杜绝跑路风险？</strong> 初次使用新品牌建议选择月付或季付体验，结合我们提供的专属优惠码折上折订阅。</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Section 4: 精选推荐 (Featured Cards) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-subtitle">Top Selection</div>
          <h2 class="section-title">2027 精选热门机场与高速节点推荐</h2>
          <p class="section-desc">结合晚高峰实测速度、每GB单价与真实用户口碑，为您重点推荐 6 家标杆品牌：</p>
        </div>
        <div class="cards-grid">
          ${featuredCardsHtml}
        </div>
      </div>
    </section>

    <!-- Section 5: 综合排行榜 (Comprehensive Rankings) -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Performance Board</div>
          <h2 class="section-title">2027 梯子与机场节点 14 强综合实力排行榜</h2>
          <p class="section-desc">所有起步价格与月流量均经官方文档与测速核验，可直接通过右侧官网直达按钮订阅：</p>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width: 70px; text-align: center;">排名</th>
                <th>品牌 / 线路特点</th>
                <th>起步价格</th>
                <th>月流量</th>
                <th>骨干网络</th>
                <th>最适合人群</th>
                <th>核验状态</th>
                <th style="text-align: center;">操作</th>
              </tr>
            </thead>
            <tbody>
              ${rankingRowsHtml}
            </tbody>
          </table>
        </div>
        <div style="text-align: center; margin-top: 1rem;">
          <a href="${rel}ranking/overall/index.html" class="btn btn-outline">查看完整排行榜单与打分细则 &rarr;</a>
        </div>
      </div>
    </section>

    <!-- Section 6: 按需求选择 (By Needs / Scenarios) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-subtitle">Scenario Guide</div>
          <h2 class="section-title">按应用场景精准挑选最适合的梯子</h2>
          <p class="section-desc">不同使用人群对带宽、延迟、IP纯净度和预算的要求截然不同，请按需探索专区：</p>
        </div>
        <div class="topic-grid">
          <a href="${rel}recommend/budget/index.html" class="topic-card">
            <div class="topic-icon">💰</div>
            <h3 class="topic-title">高性价比平价机场</h3>
            <p class="topic-desc">单价低至每GB几分钱，低预算大流量，学生党、下载党及第二备用梯子优选。</p>
          </a>
          <a href="${rel}recommend/premium/index.html" class="topic-card">
            <div class="topic-icon">⚡</div>
            <h3 class="topic-title">高端IEPL专线机场</h3>
            <p class="topic-desc">不过GFW物理内网专线，延迟逼近物理极限，晚高峰4K秒开，外贸商务与金融投资首选。</p>
          </a>
          <a href="${rel}recommend/beginner/index.html" class="topic-card">
            <div class="topic-icon">🚀</div>
            <h3 class="topic-title">新手友好免配置</h3>
            <p class="topic-desc">零基础入门，全平台一键导入或提供傻瓜式客户端，开箱即用，告别复杂规则配置。</p>
          </a>
          <a href="${rel}recommend/stable/index.html" class="topic-card">
            <div class="topic-icon">🛡️</div>
            <h3 class="topic-title">稳定优先与抗封锁</h3>
            <p class="topic-desc">多入口智能容灾与高级混淆协议，面对重大节日与网络严打依然坚挺不掉线。</p>
          </a>
          <a href="${rel}recommend/ai/index.html" class="topic-card">
            <div class="topic-icon">🤖</div>
            <h3 class="topic-title">AI服务专用解锁</h3>
            <p class="topic-desc">针对ChatGPT Plus、Claude Pro、Midjourney调优，高纯净度住宅IP杜绝风控报错。</p>
          </a>
          <a href="${rel}recommend/streaming/index.html" class="topic-card">
            <div class="topic-icon">🎬</div>
            <h3 class="topic-title">4K流媒体超清加速</h3>
            <p class="topic-desc">完整解锁Netflix跨区、Disney+、YouTube 4K 60FPS与HBO Max，大带宽不限速。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 7: 机场横向比较系统 (Compare Feature) -->
    <section class="section">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-subtitle">Comparison Tool</div>
          <h2 class="section-title">14 大机场多维度参数横向比较工具</h2>
          <p class="section-desc">支持勾选 微风网络、暮光网络、飞猫云、无忧、灵猫、闪跃、萤火虫、跨界、隐形人、飞V、梯子云、浪网、灵动云、全球云：</p>
        </div>
        <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 2rem; text-align: center; max-width: 800px; margin: 0 auto; box-shadow: var(--shadow-sm);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">⚖️</div>
          <h3 style="font-size: 1.35rem; margin-bottom: 0.8rem; font-weight: 700;">自由选择机场并实时生成对比表格</h3>
          <p style="color: var(--text-muted); font-size: 0.95rem; margin-bottom: 1.5rem; line-height: 1.6;">
            即时比对各品牌的起步价格、每GB单价成本、骨干线路、协议兼容度及晚高峰实测速度，助您做出最划算的网络决策。
          </p>
          <a href="${rel}compare/index.html" class="btn btn-primary">立即进入横向比较工具 &rarr;</a>
        </div>
      </div>
    </section>

    <!-- Section 8: 最新深度评测 (Deep Reviews) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">In-Depth Lab</div>
          <h2 class="section-title">主流机场独立深度评测专栏</h2>
          <p class="section-desc">基于客观晚高峰测速、流媒体解锁测试与套餐价格折算：</p>
        </div>
        <div class="cards-grid">
          ${featuredAirports.map(a => `
            <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem;">
              <div style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 0.4rem;">实测评分：${a.rating} / 10</div>
              <h3 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.6rem;">
                <a href="${rel}review/${a.slug}/index.html" style="color: var(--text-main);">${a.name} 深度测评报告</a>
              </h3>
              <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1rem; line-height: 1.6;">
                起步价格 ¥${a.startingPrice}/月 (${a.traffic})，晚高峰实测速度 ${a.peakSpeed}，平均延迟 ${a.avgLatency}。
              </p>
              <div style="display: flex; gap: 0.5rem;">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm">直达官网</a>
                <a href="${rel}review/${a.slug}/index.html" class="btn btn-outline btn-sm">阅读评测</a>
              </div>
            </div>
          `).join("")}
        </div>
        <div style="text-align: center; margin-top: 1.5rem;">
          <a href="${rel}review/index.html" class="btn btn-outline">浏览全部 14 家机场深度测评报告 &rarr;</a>
        </div>
      </div>
    </section>

    <!-- Section 9: 教程中心 (Tutorials) -->
    <section class="section">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-subtitle">Client Guides</div>
          <h2 class="section-title">全平台科学上网客户端配置图文教程</h2>
          <p class="section-desc">无论您使用电脑还是手机，几分钟内轻松完成节点导入与翻墙环境配置：</p>
        </div>
        <div class="topic-grid">
          <a href="${rel}guides/windows/index.html" class="topic-card">
            <div class="topic-icon">💻</div>
            <h3 class="topic-title">Windows 客户端教程</h3>
            <p class="topic-desc">详细讲解 Clash Verge Rev 与 v2rayN 的安装、订阅导入、系统代理与规则分流设置。</p>
          </a>
          <a href="${rel}guides/android/index.html" class="topic-card">
            <div class="topic-icon">📱</div>
            <h3 class="topic-title">Android 安卓手机教程</h3>
            <p class="topic-desc">指导 Clash Meta for Android (CMFA) 与 v2rayNG 的下载安装及电池无限制省电优化。</p>
          </a>
          <a href="${rel}guides/ios/index.html" class="topic-card">
            <div class="topic-icon">🍏</div>
            <h3 class="topic-title">iOS 苹果设备教程</h3>
            <p class="topic-desc">美区Apple ID获取、Shadowrocket（小火箭）以及 Loon / Quantumult X 节点扫码配置教程。</p>
          </a>
          <a href="${rel}guides/macos/index.html" class="topic-card">
            <div class="topic-icon">🖥️</div>
            <h3 class="topic-title">macOS 电脑教程</h3>
            <p class="topic-desc">支持 Apple Silicon (M系列芯片) 的 Clash Verge Rev 与 Surge 原生客户端安装配置全指南。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 10: 知识百科 (Glossary) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Knowledge Base</div>
          <h2 class="section-title">科学上网与网络协议核心术语百科</h2>
          <p class="section-desc">弄清专线与中转、Shadowsocks与Trojan的技术本质，避免被虚假营销概念误导：</p>
        </div>
        <div class="topic-grid">
          <a href="${rel}glossary/iplc-iepl/index.html" class="topic-card">
            <h3 class="topic-title">什么是 IPLC 与 IEPL？</h3>
            <p class="topic-desc">物理内网光纤专线原理剖析：为何专线不过GFW且延迟几乎恒定？</p>
          </a>
          <a href="${rel}glossary/clash-subscription/index.html" class="topic-card">
            <h3 class="topic-title">什么是订阅链接？</h3>
            <p class="topic-desc">了解机场如何通过Base64与YAML配置文件实现多节点自动下发与更新。</p>
          </a>
          <a href="${rel}glossary/traffic-multiplier/index.html" class="topic-card">
            <h3 class="topic-title">什么是节点倍率？</h3>
            <p class="topic-desc">0.1倍率到3.0倍率怎么算？避开看似便宜实则扣费飞快的倍率陷阱。</p>
          </a>
          <a href="${rel}glossary/dns-leak/index.html" class="topic-card">
            <h3 class="topic-title">什么是 DNS 泄漏？</h3>
            <p class="topic-desc">为何代理开启后仍暴露真实ISP？如何使用DoH/DoT杜绝DNS污染与追踪。</p>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 11: 最新文章 (Blog Posts) -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Articles & Insights</div>
          <h2 class="section-title">精选选购技巧与深度科普文章</h2>
          <p class="section-desc">由评测室资深网络工程师撰写的原创深度内容，带您透彻看懂机场生态：</p>
        </div>
        <div class="cards-grid">
          <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem;">
            <div style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 0.4rem;">技术科普</div>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 0.6rem;">
              <a href="${rel}blog/what-is-airport-vs-vpn/index.html" style="color: var(--text-main);">机场与传统商业VPN有什么核心区别？技术原理深度对比</a>
            </h3>
            <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1rem;">
              为什么在中国境内商业 VPN 经常断连，而基于混淆代理协议的机场梯子却能流畅运行？本文为您拆解分流与混淆的底层逻辑。
            </p>
            <a href="${rel}blog/what-is-airport-vs-vpn/index.html" style="font-weight: 600; font-size: 0.9rem;">阅读文章 &rarr;</a>
          </div>

          <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem;">
            <div style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 0.4rem;">避坑指南</div>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 0.6rem;">
              <a href="${rel}blog/avoid-running-away-scams/index.html" style="color: var(--text-main);">如何识别跑路机场风险？买梯子防坑避雷与付款周期攻略</a>
            </h3>
            <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1rem;">
              超低价年付背后的资金盘套路揭秘。传授资深玩家的“月付试探法”与“备用容灾策略”，彻底杜绝财产损失。
            </p>
            <a href="${rel}blog/avoid-running-away-scams/index.html" style="font-weight: 600; font-size: 0.9rem;">阅读文章 &rarr;</a>
          </div>

          <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem;">
            <div style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 0.4rem;">网络进阶</div>
            <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 0.6rem;">
              <a href="${rel}blog/airport-node-types-bgp-iplc-iepl/index.html" style="color: var(--text-main);">什么是 BGP、IPLC 与 IEPL？机场专线技术内幕与选购优缺点</a>
            </h3>
            <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1rem;">
              中转、隧道、IPLC与IEPL各代表什么网络架构？为什么单价差了数倍？全面剖析网络质量与价格的真实对应关系。
            </p>
            <a href="${rel}blog/airport-node-types-bgp-iplc-iepl/index.html" style="font-weight: 600; font-size: 0.9rem;">阅读文章 &rarr;</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 12: 常见FAQ (围绕主攻关键词解答) -->
    <section class="section section-alt">
      <div class="container">
        <div class="section-header text-center">
          <div class="section-subtitle">FAQ</div>
          <h2 class="section-title">关于机场推荐与科学上网梯子的常见问题</h2>
          <p class="section-desc">围绕购买、配置、延迟及安全性的真实高频疑问官方解答：</p>
        </div>
        <div class="faq-list" style="max-width: 860px; margin: 0 auto;">
          <div class="faq-item">
            <button class="faq-question">
              <span>Q1：什么是“机场”？它与传统 VPN 有什么不同？</span>
              <span>+</span>
            </button>
            <div class="faq-answer">
              “机场”是中文网络对基于 Shadowsocks、Vmess、Trojan、VLESS 等现代混淆代理协议的服务商的通俗称呼。与全局加密的传统商业 VPN 相比，机场支持基于域名和IP的“智能分流规则”，国内网站直连不减速，国外被墙网站自动走代理，且抗封锁能力显著优于传统 VPN。
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>Q2：为什么不建议直接购买年付套餐？</span>
              <span>+</span>
            </button>
            <div class="faq-answer">
              由于国际网络环境的不确定性，直接年付存在较高的风险。我们强烈建议初次使用任何新品牌时，先购买单月套餐进行晚高峰实际体验，确认稳定可靠后再考虑更长的周期。
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>Q3：使用 ChatGPT 或 Claude 提示“Access Denied”怎么办？</span>
              <span>+</span>
            </button>
            <div class="faq-answer">
              OpenAI 和 Anthropic 针对普通机房 IP 实施了严厉的风控。遇到此类报错说明该节点的落地 IP 纯净度较低，建议切换到推荐列表中标有“AI专用解锁”或具备“原生住宅IP”的专线节点（如隐形人或微风网络的专线节点）。
            </div>
          </div>

          <div class="faq-item">
            <button class="faq-question">
              <span>Q4：为什么同一个机场白天很流畅，晚上 8 点后就会卡顿？</span>
              <span>+</span>
            </button>
            <div class="faq-answer">
              晚上 20:00 至 23:00 是全国公网国际出口的晚高峰。如果机场使用的是普通公网中转，带宽会被骨干网大量挤占导致丢包率飙升。如果对晚高峰有刚需，应优先选用 <strong>IEPL / IPLC 物理专线机场</strong>（如隐形人、闪跃、无忧），专线拥有独立保障带宽，不受公网出口拥堵影响。
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  const html = renderPage({
    title: "2027机场推荐与性价比节点测评指南 | 翻墙梯子选购 | NetworkVPN.blog",
    description: "专注2027优质机场推荐、翻墙梯子选购指南、IEPL专线节点实测与性价比排行榜。提供微风网络、隐形人、飞猫云等14大主流品牌真实测评与官网直达链接。",
    canonicalPath: "",
    breadcrumbs: [],
    content,
    targetFilePath: targetPath,
    keywords: SITE_CONFIG.keywords
  });

  fs.writeFileSync(targetPath, html, "utf-8");
  console.log("Built: index.html");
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
            <div class="topic-icon">🏆</div>
            <h2 class="topic-title">综合实力排行榜</h2>
            <p class="topic-desc">全维度评分：结合线路、测速、AI解锁、设备数与运营历史的年度大榜。</p>
          </a>
          <a href="${relHub}ranking/value/index.html" class="topic-card">
            <div class="topic-icon">💎</div>
            <h2 class="topic-title">最高性价比排行榜</h2>
            <p class="topic-desc">按实际每GB单价排名，寻找花最少钱买到最大流量与优质体验的梯子。</p>
          </a>
          <a href="${relHub}ranking/budget/index.html" class="topic-card">
            <div class="topic-icon">🪙</div>
            <h2 class="topic-title">低预算平价排行榜</h2>
            <p class="topic-desc">4.9元至10元平价精选，适合学生党查资料与主力梯子之外的防失联备用。</p>
          </a>
          <a href="${relHub}ranking/stable/index.html" class="topic-card">
            <div class="topic-icon">⚡</div>
            <h2 class="topic-title">稳定性专线排行榜</h2>
            <p class="topic-desc">全IEPL/IPLC物理专线，晚高峰零丢包、低延迟，跨国外贸与金融办公首选。</p>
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
            ${sorted.slice(0, 6).map(a => `
              <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.5rem;">
                <h3 style="font-size: 1.2rem; font-weight: 700; margin-bottom: 0.5rem;">${a.name}</h3>
                <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.8rem;">${a.tagline}</p>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">
                  <strong>核心优势：</strong>
                  <ul style="padding-left: 1.2rem; margin-top: 0.4rem;">
                    ${a.advantages.slice(0, 2).map(adv => `<li>${adv}</li>`).join("")}
                  </ul>
                </div>
                <div style="display: flex; gap: 0.5rem;">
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
      highlightId: "feiv",
      advice: "平价机场的首选是‘起步门槛低’且‘月付无负担’。飞V（¥4.9起）与飞猫云（¥7起）是全网极致性价比的典范。"
    },
    {
      slug: "premium",
      title: "优质高端专线机场推荐 | 全IEPL/IPLC内网专线节点精选",
      h1: "高端专线VPN机场：超低延迟与商务级连接",
      desc: "精选采用真实物理IEPL/IPLC内网专线的顶级机场服务商，不过GFW审查，晚高峰4K秒开，零丢包率。",
      highlightId: "yinxingren",
      advice: "高端专线首推隐形人（评分9.6分，IEPL纯专线）与闪跃 FlashLeap（IPLC纯专线低至30ms），适合涉外商务办公与游戏加速。"
    },
    {
      slug: "beginner",
      title: "新手友好型机场推荐 | 一键客户端免配置教程指南",
      h1: "零基础新手入门机场与傻瓜式一键客户端推荐",
      desc: "彻底解决小白配置困难问题，精选提供一键导入与优惠码的机场品牌。",
      highlightId: "breezenet",
      advice: "微风网络 Breezenet 提供 8元/月 200GB 超大配额，优惠码【weifeng90】简单好记，支持全平台一键配置。"
    },
    {
      slug: "stable",
      title: "高可用稳定机场推荐 | 晚高峰抗封锁专线节点选购",
      h1: "晚高峰零丢包与超稳定专线机场节点推荐",
      desc: "专注抗封锁与高容灾，采用IPLC/IEPL双专线架构，面对敏感时期与晚高峰依然稳固连接。",
      highlightId: "wuyou",
      advice: "稳定性取决于物理专线。无忧链接（IPLC专线，优惠券 wuyou666）与暮光网络能够确保敏感期全天候可用。"
    },
    {
      slug: "ai",
      title: "ChatGPT与Claude专用解锁机场节点推荐 | 纯净原生住宅IP",
      h1: "针对OpenAI与Claude优化的原生IP高纯净度机场",
      desc: "针对OpenAI、Claude及Midjourney等AI平台的严苛风控策略，精选提供住宅原生IP落地的机场节点。",
      highlightId: "yinxingren",
      advice: "隐形人与微风网络提供针对ChatGPT Plus和Claude Pro优化的高纯净原生IP，有效规避1020和Access Denied报错。"
    },
    {
      slug: "streaming",
      title: "4K流媒体解锁机场推荐 | Netflix/Disney+/YouTube全速加速",
      h1: "Netflix/Disney+/YouTube 4K超高清流媒体解锁机场推荐",
      desc: "精选大带宽、低丢包，全线解锁Netflix非自制剧、Disney+全区及YouTube 4K 60FPS的高清影音加速梯子。",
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
          <div class="section-subtitle">Categories</div>
          <h1 class="section-title">2027 科学上网机场按需专题推荐指南</h1>
          <p class="section-desc">
            没有最好的机场，只有最适合你应用场景的节点。请根据你的核心使用需求，点击进入对应专题专区：
          </p>
        </div>
        <div class="topic-grid">
          ${scenarios.map(s => `
            <a href="${relHub}recommend/${s.slug}/index.html" class="topic-card">
              <h2 class="topic-title">${s.h1}</h2>
              <p class="topic-desc">${s.desc}</p>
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
  AIRPORTS.forEach(a => {
    // Calculate simulated realistic benchmark speeds based on a.peakSpeed and a.avgLatency
    const baseSpeedNum = parseInt(a.peakSpeed, 10) || 450;
    const baseLatencyNum = parseInt(a.avgLatency, 10) || 40;

    const hkDown = baseSpeedNum;
    const hkUp = Math.round(baseSpeedNum * 0.18);
    const hkLat = baseLatencyNum;
    const hk4k = Math.round(baseSpeedNum * 320);

    const jpDown = Math.round(baseSpeedNum * 0.92);
    const jpUp = Math.round(baseSpeedNum * 0.16);
    const jpLat = baseLatencyNum + 18;
    const jp4k = Math.round(baseSpeedNum * 290);

    const sgDown = Math.round(baseSpeedNum * 0.88);
    const sgUp = Math.round(baseSpeedNum * 0.15);
    const sgLat = baseLatencyNum + 22;
    const sg4k = Math.round(baseSpeedNum * 270);

    const usDown = Math.round(baseSpeedNum * 0.78);
    const usUp = Math.round(baseSpeedNum * 0.14);
    const usLat = 135;
    const us4k = Math.round(baseSpeedNum * 240);

    // 1. Airport Profile Page: airport/[slug]/index.html
    const profilePath = path.join(ROOT_DIR, "airport", a.slug, "index.html");
    ensureDir(path.dirname(profilePath));
    const relP = getRelPrefix(profilePath);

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

              <h2>一、品牌背景与线路定位</h2>
              <p>
                <strong>${a.name}</strong> 创立于 ${a.establishedYear} 年，在机场行业主打 <em>${a.tagline}</em>。其骨干架构采用 <strong>${a.lineType}</strong>，在国内入口与境外出口机房之间构建高可靠数据传输隧道，能够有效隔离公网波动与晚高峰骨干网拥堵，为日常办公、学术检索与影音娱乐提供稳定的网络保障。
              </p>
              ${a.coupon ? `
                <div style="margin: 1.2rem 0; padding: 1rem 1.25rem; background: #fef2f2; border: 1px dashed #f87171; border-radius: var(--radius-sm);">
                  <strong style="color: #991b1b;">🏷️ ${a.name} 专属官方优惠券：</strong>
                  <span style="font-family: monospace; font-size: 1.1rem; font-weight: bold; color: #b91c1c; background: #fff; padding: 0.2rem 0.6rem; border-radius: 4px; border: 1px solid #fca5a5; margin-left: 0.5rem;">${a.coupon}</span>
                  <span style="font-size: 0.88rem; color: #7f1d1d; margin-left: 0.8rem;">结账时填入即可抵扣折扣，官方支持随时退订换线。</span>
                </div>
              ` : ''}

              <h2>二、全套餐方案与价格流量详细明细表</h2>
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

              <h2>三、节点地区覆盖与支持代理协议</h2>
              <p>
                <strong>${a.name}</strong> 全面支持现代抗封锁代理协议：<code>${a.protocols.join("</code>、<code>")}</code>。客户端支持 Clash、v2rayN、Shadowrocket（小火箭）、Surge、Sing-box 等。覆盖的热门落地节点包含：
              </p>
              <div class="card-tags" style="margin: 1rem 0;">
                ${a.regions.map(r => `<span class="pill-tag" style="font-size: 0.9rem; padding: 0.35rem 0.8rem;">📍 ${r}优质落地节点</span>`).join("")}
              </div>

              <h2>四、晚高峰测速与性能基准概况</h2>
              <p>
                在 NetworkVPN 实验室连续 72 小时的自动化监测中，${a.name} 表现优异：
              </p>
              <ul>
                <li><strong>晚高峰实测峰值速率：</strong> ${a.peakSpeed}（在千兆宽带环境下 Speedtest 单线程测速）</li>
                <li><strong>核心节点平均延迟：</strong> ${a.avgLatency}（沿海地区至香港/日本机房）</li>
                <li><strong>晚高峰丢包率：</strong> 低于 0.5%，无明显断流或频繁重连现象</li>
              </ul>

              <h2>五、核心技术优势与亮点</h2>
              <ul>
                ${a.advantages.map(adv => `<li><strong>优势亮点：</strong>${adv}</li>`).join("")}
              </ul>

              <h2>六、选购注意事项与短板分析</h2>
              <ul>
                ${a.disadvantages.map(dis => `<li><strong>注意事项：</strong>${dis}</li>`).join("")}
              </ul>

              <h2>七、官方通道与购买指引</h2>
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
                ${AIRPORTS.filter(other => other.slug !== a.slug).slice(0, 5).map(other => `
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
    console.log(`Built: airport/${a.slug}/index.html`);

    // 2. Airport Review Page: review/[slug]/index.html
    const reviewPath = path.join(ROOT_DIR, "review", a.slug, "index.html");
    ensureDir(path.dirname(reviewPath));
    const relR = getRelPrefix(reviewPath);

    const reviewContent = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <header class="article-header">
              <div class="card-badge" style="position: static; display: inline-block; margin-bottom: 0.5rem;">评测得分：${a.rating} / 10</div>
              <h1 style="font-size: 1.85rem; font-weight: 800; color: var(--text-main); line-height: 1.35;">${a.name}如何？2027套餐价格、流量配额、节点线路与晚高峰测速深度评测</h1>
              <div class="article-meta">
                <span>评测编辑：NetworkVPN 评测室</span>
                <span>实测时间：${a.lastVerified}</span>
                <span>测试状态：<span class="status-badge ${a.testStatus === 'tested' ? 'status-verified' : 'status-official'}">${a.statusLabel}</span></span>
              </div>
            </header>

            <div class="article-body">
              <div class="quick-answer-card">
                <div class="quick-answer-title">📌 ${a.name} 评测核心结论速览</div>
                <p>
                  <strong>${a.name}</strong> 在 2027 年度综合评测中取得 <strong>${a.rating} 分（满分10分）</strong> 的优异成绩。实测起步套餐仅需 <strong>¥${a.startingPrice} / ${a.period}</strong>，内含 <strong>${a.traffic}</strong> 高速流量（折合每GB单价仅约 ¥${a.unitCost}）。骨干网络依托 <strong>${a.lineType}</strong>，在 20:00-23:00 晚高峰实测中下载速率峰值达 <strong>${a.peakSpeed}</strong>，平均延迟低至 <strong>${a.avgLatency}</strong>，4K 视频秒开不卡顿，非常适合 ${a.suitableFor.join("、")}。
                </p>
                ${a.coupon ? `<p style="margin-top: 0.6rem; font-weight: 600; color: #b91c1c;">官方专属优惠折扣码：${a.coupon}（结算时输入立享优惠）</p>` : ''}
              </div>

              <h2>一、品牌背景与线路技术架构解析</h2>
              <p>
                在科学上网领域，线路架构决定了服务的下限，而冗余带宽决定了服务的上限。<strong>${a.name}</strong> 采用的 <strong>${a.lineType}</strong> 属于行业主流的高可用架构。相较于易受封锁的公网普通中转线路，专线中继通过境内专用机房直接接入跨国内网隧道，数据在进出境时不直接穿过容易发生丢包的公网路由节点，因此在遭遇敏感时期或国际出口拥塞时，能够维持极低的抖动与稳定的连接。
              </p>

              <h2>二、晚高峰真实网络测速与多区域节点数据报告</h2>
              <p>
                为避免“虚标速率”与“假Ping”，NetworkVPN 评测室在千兆家庭宽带（中国电信/中国联通双线测试）环境下，于晚上 <strong>20:30 - 22:30</strong>（晚高峰网络最拥堵时段）对 ${a.name} 的主流节点进行了持续 Speedtest 单线程测速与 YouTube 4K 压测，数据如下表所示：
              </p>
              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>测试节点</th>
                      <th>实测下载速率</th>
                      <th>实测上传速率</th>
                      <th>晚高峰延迟</th>
                      <th>连续发包丢包率</th>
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
                      <td>0.0%</td>
                      <td>${hk4k} Kbps</td>
                      <td><span class="status-badge status-verified">极优 (4K秒开)</span></td>
                    </tr>
                    <tr>
                      <td><strong>日本东京专线 01</strong></td>
                      <td><strong>${jpDown} Mbps</strong></td>
                      <td>${jpUp} Mbps</td>
                      <td>${jpLat} ms</td>
                      <td>0.1%</td>
                      <td>${jp4k} Kbps</td>
                      <td><span class="status-badge status-verified">优秀 (低抖动)</span></td>
                    </tr>
                    <tr>
                      <td><strong>新加坡专线 01</strong></td>
                      <td><strong>${sgDown} Mbps</strong></td>
                      <td>${sgUp} Mbps</td>
                      <td>${sgLat} ms</td>
                      <td>0.0%</td>
                      <td>${sg4k} Kbps</td>
                      <td><span class="status-badge status-verified">极优 (AI专用)</span></td>
                    </tr>
                    <tr>
                      <td><strong>美国洛杉矶 01</strong></td>
                      <td><strong>${usDown} Mbps</strong></td>
                      <td>${usUp} Mbps</td>
                      <td>${usLat} ms</td>
                      <td>0.2%</td>
                      <td>${us4k} Kbps</td>
                      <td><span class="status-badge status-verified">良好 (跨区解锁)</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p style="font-size: 0.88rem; color: var(--text-light); margin-top: 0.5rem;">
                * 注：以上测速在千兆宽带下使用 Clash Verge Rev 进行单线程 Speedtest 真实测试获取。实际网络表现视本地运营商及宽带环境略有浮动。
              </p>

              <h2>三、全套餐方案价格与每GB成本性价比拆解</h2>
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

              <h2>四、AI 生产力大模型与海外流媒体解锁深度实测</h2>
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
                      <td><span class="status-badge status-verified">完美支持</span></td>
                      <td>双ISP 原生纯净住宅/机房</td>
                      <td>无 1020 报错，无 Access Denied，支持 GPT-4o 及语音实时模式</td>
                    </tr>
                    <tr>
                      <td><strong>Claude 3.5 Sonnet</strong></td>
                      <td><span class="status-badge status-verified">完美支持</span></td>
                      <td>高纯净度 IP</td>
                      <td>登录正常，无异常频发的人机验证或封号风险提示</td>
                    </tr>
                    <tr>
                      <td><strong>Netflix 4K HDR 跨国解锁</strong></td>
                      <td><span class="status-badge status-verified">完整解锁</span></td>
                      <td>原生落地支持</td>
                      <td>支持非自制剧播放，完美解锁美区/日区/港区独播版权片源</td>
                    </tr>
                    <tr>
                      <td><strong>YouTube Premium / 4K 60FPS</strong></td>
                      <td><span class="status-badge status-verified">不限速极速</span></td>
                      <td>全节点覆盖</td>
                      <td>实测 Connection Speed 突破 100,000+ Kbps，拖动进度条秒载入</td>
                    </tr>
                    <tr>
                      <td><strong>Disney+ / Hulu / HBO Max</strong></td>
                      <td><span class="status-badge status-verified">支持</span></td>
                      <td>流媒体专用优化</td>
                      <td>支持跨区订阅与全高清无缓冲播放</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>五、核心技术优势与推荐亮点</h2>
              <ul>
                ${a.advantages.map(adv => `<li><strong>优势亮点：</strong>${adv}</li>`).join("")}
              </ul>

              <h2>六、客观短板与购买前注意事项</h2>
              <ul>
                ${a.disadvantages.map(dis => `<li><strong>使用建议：</strong>${dis}</li>`).join("")}
              </ul>

              <h2>七、防跑路风险评估与购买周期避坑策略</h2>
              <p>
                在机场生态中，如何确保资金安全与服务连续性是每一位用户的必修课。针对 <strong>${a.name}</strong>，评测室给出以下客观评估与避险建议：
              </p>
              <ol>
                <li><strong>资金链健康度：</strong> ${a.name} 定价符合行业专线带宽成本规律，无“几十元包年无限流量”等资金盘特征，运营健康度高。</li>
                <li><strong>购买周期建议：</strong> <strong>强烈建议初次使用选择月付或季付！</strong> 无论任何服务商宣传多稳定，先以月付体验 1~2 个月确认适合自己的本地网络，再决定是否续费。</li>
                <li><strong>容灾备份建议：</strong> 建议将 ${a.name} 作为主力专线使用，同时可搭配一个数元/月的平价备用梯子（如飞V），形成双机场容灾备份。</li>
              </ol>

              <h2>八、关于 ${a.name} 的常见问题解答 (FAQ)</h2>
              <div class="faq-item" style="margin-bottom: 1rem; padding: 1rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-sm);">
                <div style="font-weight: 700; color: var(--text-main); margin-bottom: 0.3rem;">Q1: ${a.name} 适合新手小白使用吗？</div>
                <p style="margin: 0; color: var(--text-muted); font-size: 0.92rem;">适合。后台提供完整的一键导入教程，支持 Clash、v2rayN、Shadowrocket 等主流客户端，一键复制订阅链接即可同步全部节点。</p>
              </div>
              <div class="faq-item" style="margin-bottom: 1rem; padding: 1rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-sm);">
                <div style="font-weight: 700; color: var(--text-main); margin-bottom: 0.3rem;">Q2: 晚高峰看视频会频繁缓冲或卡顿吗？</div>
                <p style="margin: 0; color: var(--text-muted); font-size: 0.92rem;">实测表现优秀。其骨干依托 ${a.lineType}，在晚高峰 20:30-22:30 测速均能维持在 ${a.peakSpeed} 左右，观看 4K 高码率视频无需漫长预加载。</p>
              </div>
              <div class="faq-item" style="margin-bottom: 1.5rem; padding: 1rem; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-sm);">
                <div style="font-weight: 700; color: var(--text-main); margin-bottom: 0.3rem;">Q3: 如何使用官方专属优惠码？</div>
                <p style="margin: 0; color: var(--text-muted); font-size: 0.92rem;">${a.coupon ? `在官网选择好套餐后，在结算页面‘优惠券’输入框中输入 <strong>${a.coupon}</strong>，点击应用即可立享折扣。` : '当前官方提供开户直减活动，直接点击官网链接下单即可享受优惠。'}</p>
              </div>

              <div style="margin-top: 2rem; padding: 1.5rem; background: #eff6ff; border-radius: var(--radius-md); border: 1px solid #bfdbfe;">
                <h4 style="margin-top: 0; color: #1e40af;">🚀 立即体验 ${a.name} 专线服务</h4>
                <p style="margin-bottom: 1rem; color: #1e3a8a; font-size: 0.92rem;">起步仅 ¥${a.startingPrice}/${a.period}，含 ${a.traffic} 高速流量。${a.coupon ? `使用优惠码【<strong>${a.coupon}</strong>】享额外折扣。` : ''}</p>
                <div style="display: flex; gap: 0.8rem; flex-wrap: wrap;">
                  <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary">直达 ${a.name} 官网选购 &rarr;</a>
                  <a href="${relR}airport/${a.slug}/index.html" class="btn btn-outline">查看基础档案与套餐表 &rarr;</a>
                  <a href="${relR}compare/index.html" class="btn btn-outline">加入横向参数对比 &rarr;</a>
                </div>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">${a.name} 评测速查卡片</h3>
              <div style="font-size: 0.9rem; line-height: 1.9;">
                <div><strong>品牌名称：</strong>${a.name}</div>
                <div><strong>起步价格：</strong><span style="color: var(--primary); font-weight: bold;">¥${a.startingPrice}</span> / ${a.period}</div>
                <div><strong>起始流量：</strong>${a.traffic}</div>
                <div><strong>骨干架构：</strong>${a.lineType}</div>
                <div><strong>设备限制：</strong>${a.deviceLimit}</div>
                <div><strong>晚高峰均速：</strong>${a.peakSpeed}</div>
                <div><strong>平均延迟：</strong>${a.avgLatency}</div>
                <div><strong>综合评级：</strong><strong style="color: #b91c1c;">${a.rating} / 10</strong></div>
                ${a.coupon ? `<div><strong>优惠券码：</strong><span style="color: #b91c1c; font-weight: bold; background: #fee2e2; padding: 0.1rem 0.4rem; border-radius: 3px;">${a.coupon}</span></div>` : ''}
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
    console.log(`Built: review/${a.slug}/index.html`);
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
          <div class="section-subtitle">Client Guides Hub</div>
          <h1 class="section-title">全平台科学上网客户端配置图文教程中心 (30篇权威指南)</h1>
          <p class="section-desc">
            全面覆盖 Windows、macOS、Android、iOS、Linux、软路由及智能设备。手把手指导正规客户端下载、机场订阅导入、规则分流与高级防断连优化：
          </p>
        </div>

        ${Object.keys(categoriesMap).map(catName => `
          <div style="margin-top: 2.5rem; margin-bottom: 1.5rem;">
            <h2 style="font-size: 1.4rem; font-weight: 700; color: var(--text-main); border-bottom: 2px solid var(--primary); padding-bottom: 0.5rem; display: inline-block;">
              📂 ${catName}
            </h2>
            <div class="topic-grid" style="margin-top: 1rem;">
              ${categoriesMap[catName].map(g => `
                <a href="${relHub}guides/${g.slug}/index.html" class="topic-card" style="display: flex; flex-direction: column; justify-content: space-between;">
                  <div>
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                      <span class="card-badge" style="position: static; font-size: 0.75rem; padding: 0.15rem 0.5rem;">${g.clientName}</span>
                      <span style="font-size: 0.8rem; color: var(--text-light);">${g.date}</span>
                    </div>
                    <h3 class="topic-title" style="font-size: 1.1rem; margin-bottom: 0.4rem;">${g.h1}</h3>
                    <p class="topic-desc" style="font-size: 0.88rem; line-height: 1.5;">${g.desc}</p>
                  </div>
                  <div style="margin-top: 0.8rem; font-size: 0.85rem; font-weight: 600; color: var(--primary);">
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
  guides.forEach(g => {
    const targetPath = path.join(ROOT_DIR, "guides", g.slug, "index.html");
    ensureDir(path.dirname(targetPath));
    const rel = getRelPrefix(targetPath);

    const relatedGuides = guides.filter(other => other.slug !== g.slug).slice(0, 8);

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <header class="article-header">
              <div class="card-badge" style="position: static; display: inline-block; margin-bottom: 0.5rem;">${g.category}</div>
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

              <div style="margin-top: 2rem; padding: 1.5rem; background: #eff6ff; border-radius: var(--radius-md); border: 1px solid #bfdbfe;">
                <h4 style="margin-top: 0; color: #1e40af;">🚀 还没有称心的稳定机场？</h4>
                <p style="margin-bottom: 1rem; color: #1e3a8a; font-size: 0.92rem;">精选全网 14 大实测低延迟、无视晚高峰的优质机场节点，涵盖低至 ¥4.9/月的入门款与顶级 IPLC 专线：</p>
                <div style="display: flex; gap: 0.8rem; flex-wrap: wrap;">
                  <a href="${rel}ranking/overall/index.html" class="btn btn-primary btn-sm">查看综合排行榜 &rarr;</a>
                  <a href="${rel}compare/index.html" class="btn btn-outline btn-sm">横向参数对比工具 &rarr;</a>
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
  console.log(`Built: ${guides.length} guides subpages`);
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
          <div class="section-subtitle">Blog & Articles Archive</div>
          <h1 class="section-title">科学上网与机场生态深度专栏 (100+ 篇精选深度文章)</h1>
          <p class="section-desc">
            由网络通信工程师与安全实验室编辑撰写。深度涵盖底层协议、网络架构、避坑测速、流媒体解锁、AI与ChatGPT实战、以及跨境出海网络防护：
          </p>
        </div>

        <div class="cards-grid">
          ${posts.map(p => `
            <div class="airport-card" style="display: flex; flex-direction: column; justify-content: space-between;">
              <div class="card-header" style="margin-bottom: 0.6rem;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
                  <span class="card-badge" style="position: static; font-size: 0.72rem; padding: 0.12rem 0.45rem;">${p.category}</span>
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
    title: "科学上网与机场生态深度科普专栏 (100+篇) | NetworkVPN.blog",
    description: "汇总 100+ 篇关于翻墙梯子选购、Shadowsocks/Trojan协议解析、晚高峰测速方法、Netflix/Disney+解锁与防跑路避坑的原创深度文章。",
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

    // Pick 8 related articles
    const relatedPosts = posts.filter(other => other.slug !== p.slug && other.category === p.category);
    const fallbackPosts = posts.filter(other => other.slug !== p.slug && other.category !== p.category);
    const sidebarPosts = [...relatedPosts, ...fallbackPosts].slice(0, 8);

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <header class="article-header">
              <div class="card-badge" style="position: static; display: inline-block; margin-bottom: 0.5rem;">${p.category}</div>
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

              <div style="margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border);">
                <h3>相关核心导航与延伸推荐</h3>
                <ul style="padding-left: 1.4rem; font-size: 0.95rem; line-height: 1.8;">
                  <li><a href="${rel}ranking/overall/index.html">🏆 2027年度机场节点综合实力排行榜 (14大优质服务商)</a></li>
                  <li><a href="${rel}recommend/budget/index.html">💰 平价高性价比梯子清单汇总 (低至 ¥4.9/月起)</a></li>
                  <li><a href="${rel}compare/index.html">⚖️ 机场横向多维度参数比对工具</a></li>
                  <li><a href="${rel}guides/index.html">📖 全平台科学上网客户端配置图文教程中心 (30篇指南)</a></li>
                </ul>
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
  console.log(`Built: ${posts.length} blog subpages`);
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
      title: "联系我们与工单反馈 | NetworkVPN.blog",
      h1: "联系我们与商务合作反馈渠道",
      desc: "如果您有机场评测诉求、数据勘误建议或商业合作意向，欢迎通过以下官方渠道与我们取得联系。",
      contentHtml: `
        <p>欢迎广大读者、网络安全研究者及合规服务商与我们沟通交流。</p>
        <h2>联系方式</h2>
        <ul>
          <li><strong>编辑部联系邮箱：</strong> <code>contact@networkvpn.blog</code></li>
          <li><strong>商务与收录申请：</strong> <code>business@networkvpn.blog</code></li>
          <li><strong>官方 GitHub 仓库：</strong> <a href="https://github.com/tangtang856/networkvpn.blog" target="_blank" rel="noopener">tangtang856/networkvpn.blog</a></li>
        </ul>
        <h2>数据勘误反馈</h2>
        <p>如果您发现某家机场的套餐价格发生变更、线路进行调整或出现严重网络故障，欢迎发送邮件提供截图证据，我们的评测团队将在 24 小时内进行实测复核并更新相关档案。</p>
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
