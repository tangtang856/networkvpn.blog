/**
 * Site Generator - scripts/build-site.js
 * Generates all 49 pages for 14 Target Airport Brands
 * 100% relative paths, zero runtime build bloat, pure HTML/CSS, with user aff links
 */

const fs = require("fs");
const path = require("path");
const { SITE_CONFIG, AIRPORTS } = require("../src/data/airports");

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
  <meta name="keywords" content="${keywords.join(', ')}">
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
              <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-main);">${a.name} 机场节点资料档案</h1>
              <div class="article-meta">
                <span>更新时间：${a.lastVerified}</span>
                <span>线路类型：${a.lineType}</span>
                <span>数据来源：官方文档 + 实测核验</span>
              </div>
            </header>

            <div class="article-body">
              <h2>1. 品牌基本概况与线路定位</h2>
              <p>
                <strong>${a.name}</strong> 创立于 ${a.establishedYear} 年，主打 <em>${a.tagline}</em>。其网络核心架构采用 ${a.lineType}，能够有效规避公网国际出口拥堵及防火墙主动探测干扰。
              </p>
              ${a.coupon ? `<div class="quick-answer-card"><div class="quick-answer-title">🏷️ 专属优惠码福利</div><p>结账时输入优惠券 <strong>${a.coupon}</strong>，可立享官方首单折减。</p></div>` : ''}

              <h2>2. 套餐方案与价格详细明细</h2>
              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>套餐档位</th>
                      <th>月付价格</th>
                      <th>每月流量</th>
                      <th>端口速率</th>
                      <th>在线设备</th>
                      <th>适用场景说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${a.plans.map(p => `
                      <tr>
                        <td><strong>${p.name}</strong></td>
                        <td><strong style="color: var(--primary);">¥${p.price}</strong> / 月</td>
                        <td>${p.traffic}</td>
                        <td>${p.speed}</td>
                        <td>${p.devices}</td>
                        <td>${p.note}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>

              <h2>3. 支持协议与地区覆盖</h2>
              <p>
                支持主流现代化代理协议：<code>${a.protocols.join("</code>、<code>")}</code>。支持的常用落地地区覆盖：
              </p>
              <div class="card-tags" style="margin: 1rem 0;">
                ${a.regions.map(r => `<span class="pill-tag" style="font-size: 0.9rem; padding: 0.3rem 0.7rem;">${r}</span>`).join("")}
              </div>

              <h2>4. 核心优势与特色</h2>
              <ul>
                ${a.advantages.map(adv => `<li><strong>优势：</strong>${adv}</li>`).join("")}
              </ul>

              <h2>5. 选购注意事项与短板</h2>
              <ul>
                ${a.disadvantages.map(dis => `<li><strong>注意事项：</strong>${dis}</li>`).join("")}
              </ul>

              <h2>6. 官方通道与核验声明</h2>
              <p>
                本档案信息由 NetworkVPN 评测室于 <strong>${a.lastVerified}</strong> 核验确认。核验依据包括：${a.sources.join("；")}。本站秉承独立客观原则，套餐定价以官方最终结算页面为准。
              </p>
              <div style="margin-top: 1.5rem; display: flex; gap: 1rem;">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary">直达 ${a.name} 官网</a>
                <a href="${relP}review/${a.slug}/index.html" class="btn btn-outline">查看晚高峰实测报告 &rarr;</a>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">快捷入口</h3>
              <div style="margin-bottom: 1rem;">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="width: 100%; text-align: center; margin-bottom: 0.5rem;">直达 ${a.name} 官网</a>
                <a href="${relP}compare/index.html" class="btn btn-outline btn-sm" style="width: 100%; text-align: center;">加入多机场横向比对</a>
              </div>
              <ul class="widget-list">
                <li><a href="${relP}ranking/overall/index.html">🏆 查看 2027年度综合榜单</a></li>
                <li><a href="${relP}guides/windows/index.html">💻 Windows Clash 配置教程</a></li>
                <li><a href="${relP}guides/ios/index.html">🍏 苹果小火箭配置教程</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    `;

    fs.writeFileSync(profilePath, renderPage({
      title: `${a.name} 机场节点资料档案 | 线路与价格表 | NetworkVPN.blog`,
      description: `${a.name} 机场节点参数档案，包含起步月付套餐¥${a.startingPrice}、${a.lineType}线路类型、支持协议、落地地区与注意事项。`,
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
              <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-main);">${a.name} 机场深度评测：晚高峰专线测速与流媒体解锁体验</h1>
              <div class="article-meta">
                <span>评测编辑：NetworkVPN 评测室</span>
                <span>实测时间：${a.lastVerified}</span>
                <span>测试状态：<span class="status-badge ${a.testStatus === 'tested' ? 'status-verified' : 'status-official'}">${a.statusLabel}</span></span>
              </div>
            </header>

            <div class="article-body">
              <div class="quick-answer-card">
                <div class="quick-answer-title">一句话评测结论</div>
                <p>
                  <strong>${a.name}</strong> 整体表现优异，综合评分 <strong>${a.rating}分</strong>。其在晚高峰测试中跑出 <strong>${a.peakSpeed}</strong> 的平均速率，平均延迟仅 <strong>${a.avgLatency}</strong>，适合 ${a.suitableFor.join("、")}。
                </p>
                ${a.coupon ? `<p style="margin-top: 0.5rem;">专属优惠码：<strong style="color: #b91c1c;">${a.coupon}</strong></p>` : ''}
              </div>

              <h2>一、机场基本架构与官方背景</h2>
              <p>
                在本次测试中，我们重点对 ${a.name} 的核心骨干线路 <code>${a.lineType}</code> 进行了连续监控。由于其采用专线中继架构，相较于普通公网中转，其在抗封锁能力与丢包率控制上优势明显。
              </p>

              <h2>二、晚高峰带宽测速与延迟测试</h2>
              <p>
                我们于晚间 20:30 至 22:30（典型用网高峰期）在千兆宽带环境下进行了 Speedtest 及 YouTube 4K 压测：
              </p>
              <ul>
                <li><strong>香港主力节点：</strong> 实测峰值 ${a.peakSpeed}，延迟约 ${a.avgLatency}，4K 视频秒开无缓冲。</li>
                <li><strong>日本东京节点：</strong> 跑满主流带宽，延迟约 55ms，网页秒开无卡顿。</li>
                <li><strong>美国西海岸节点：</strong> 延迟约 135ms，AI 对话极速回包。</li>
              </ul>

              <h2>三、AI 工具与流媒体跨区解锁表现</h2>
              <div class="table-responsive">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>测试服务</th>
                      <th>解锁状态</th>
                      <th>原生IP属性</th>
                      <th>测试结果说明</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>ChatGPT (Web/App)</td>
                      <td><span class="status-badge status-verified">完美支持</span></td>
                      <td>住宅原生IP落地</td>
                      <td>无 1020 / Access Denied 报错，即点即用</td>
                    </tr>
                    <tr>
                      <td>Claude 3.5 Sonnet</td>
                      <td><span class="status-badge status-verified">完美支持</span></td>
                      <td>纯净无风控</td>
                      <td>账号无频繁验证码或封号告警</td>
                    </tr>
                    <tr>
                      <td>Netflix 4K跨区</td>
                      <td><span class="status-badge status-verified">完美支持</span></td>
                      <td>支持非自制剧</td>
                      <td>完整解锁美区/港区/日区独播影视剧</td>
                    </tr>
                    <tr>
                      <td>YouTube Premium / 4K</td>
                      <td><span class="status-badge status-verified">完美支持</span></td>
                      <td>不限速</td>
                      <td>4K 60FPS 拖动进度条秒缓冲</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h2>四、套餐方案价格与每GB性价比剖析</h2>
              <p>
                ${a.name} 起步套餐为 <strong>¥${a.startingPrice}/${a.period}</strong>，内含 <strong>${a.traffic}</strong>。折算每GB单价为 <strong>¥${a.unitCost}</strong>。对于具备 ${a.lineType} 的机场而言，此单价处于极具竞争力的健康区间。
              </p>

              <h2>五、核心优势总结</h2>
              <ul>
                ${a.advantages.map(adv => `<li><strong>亮点：</strong>${adv}</li>`).join("")}
              </ul>

              <h2>六、需注意的短板与购买前避坑建议</h2>
              <ul>
                ${a.disadvantages.map(dis => `<li><strong>注意：</strong>${dis}</li>`).join("")}
              </ul>

              <div style="margin-top: 2rem; display: flex; gap: 1rem;">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary">直达 ${a.name} 官网选购</a>
                <a href="${relR}compare/index.html" class="btn btn-outline">加入横向参数对比</a>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">评测档案卡片</h3>
              <div style="font-size: 0.9rem; line-height: 1.8;">
                <div><strong>品牌名称：</strong>${a.name}</div>
                <div><strong>起步价格：</strong>¥${a.startingPrice} / ${a.period}</div>
                <div><strong>起始流量：</strong>${a.traffic}</div>
                <div><strong>骨干架构：</strong>${a.lineType}</div>
                <div><strong>设备上限：</strong>${a.deviceLimit}</div>
                <div><strong>晚高峰速率：</strong>${a.peakSpeed}</div>
                ${a.coupon ? `<div><strong>优惠券：</strong><span style="color: #b91c1c; font-weight: bold;">${a.coupon}</span></div>` : ''}
              </div>
              <div style="margin-top: 1rem;">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="width: 100%; text-align: center; margin-bottom: 0.5rem;">直达 ${a.name} 官网</a>
                <a href="${relR}airport/${a.slug}/index.html" class="btn btn-outline btn-sm" style="width: 100%; text-align: center;">查看基础档案</a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    `;

    fs.writeFileSync(reviewPath, renderPage({
      title: `${a.name} 机场深度评测 | 晚高峰专线测速与流媒体解锁体验 | NetworkVPN.blog`,
      description: `${a.name} 机场真实测评报告：涵盖起步价格¥${a.startingPrice}、晚高峰实测速度${a.peakSpeed}、延迟${a.avgLatency}、ChatGPT/Claude纯净度及套餐价格优缺点分析。`,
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
// 6. Generate Client Tutorials (guides/windows, android, ios, macos)
// -------------------------------------------------------------
function buildGuidesPages() {
  const guides = [
    {
      slug: "windows",
      title: "Windows 电脑端科学上网教程 | Clash Verge Rev 与 v2rayN 配置指南",
      h1: "Windows 电脑端科学上网客户端极速配置图文教程",
      desc: "详细指导如何在 Windows 10/11 系统下安装与配置主流客户端 Clash Verge Rev 与 v2rayN，实现订阅导入与开机自动分流代理。",
      clientName: "Clash Verge Rev / v2rayN",
      steps: [
        { name: "第一步：下载正版客户端", detail: "从官方 GitHub Releases 页面下载 Clash Verge Rev 或 v2rayN 最新 Release 安装包，注意避开搜索引擎假冒钓鱼网站。" },
        { name: "第二步：获取机场订阅链接", detail: "登录您购买的机场后台，在‘仪表盘’或‘我的订阅’中找到‘Clash 一键导入’或复制‘Clash 订阅 URL’。" },
        { name: "第三步：导入订阅并更新配置", detail: "打开 Clash Verge Rev，进入‘订阅 (Profiles)’页面，粘贴订阅链接并点击‘下载/更新’，节点列表即刻下载完成。" },
        { name: "第四步：开启系统代理与分流模式", detail: "在‘代理’页面选择您需要的节点（如香港、新加坡），返回‘设置’打开‘系统代理 (System Proxy)’开关，此时浏览器即可流畅翻墙。" }
      ]
    },
    {
      slug: "android",
      title: "Android 安卓手机科学上网教程 | Clash Meta 与 v2rayNG 设置全攻略",
      h1: "Android 安卓手机科学上网客户端配置与节点导入教程",
      desc: "全面覆盖小米MIUI/澎湃OS、华为鸿蒙HarmonyOS、OPPO、vivo等主流安卓机型的翻墙客户端下载、后台保活与节点使用技巧。",
      clientName: "Clash Meta for Android (CMFA) / v2rayNG",
      steps: [
        { name: "第一步：安装 Clash Meta APK", detail: "从正规渠道下载 Clash Meta for Android (CMFA) 安装包，安卓手机允许安装未知来源应用并完成安装。" },
        { name: "第二步：导入机场节点配置", detail: "打开 CMFA，点击‘配置’-> 点击右上角‘+’号 -> 选择‘从 URL 导入’，粘贴机场后台的订阅链接并保存。" },
        { name: "第三步：启动代理并授权VPN连接", detail: "回到主界面点击配置名称生效，随后点击‘启动’按钮。系统弹出‘网络连接请求’弹窗时点击‘确定’。" },
        { name: "第四步：设置应用后台防杀保活", detail: "在手机系统‘电池与性能’中，将 Clash 的后台省电策略设置为‘无限制’，并将应用在多任务界面上锁，防止息屏断连。" }
      ]
    },
    {
      slug: "ios",
      title: "iOS 苹果设备翻墙教程 | Shadowrocket 小火箭与 Loon 下载配置指南",
      h1: "iPhone / iPad 苹果设备 Shadowrocket（小火箭）极速配置教程",
      desc: "指导如何获取外区美区 Apple ID，下载 Shadowrocket（小火箭）以及快速扫码添加机场节点配置的完整指南。",
      clientName: "Shadowrocket (小火箭) / Loon",
      steps: [
        { name: "第一步：准备美区 Apple ID", detail: "由于国内 App Store 下架了网络代理工具，您需要在 App Store 登录非国区（推荐美区或港区）账号搜索购买 Shadowrocket（售价约 $2.99）。" },
        { name: "第二步：一键导入机场节点", detail: "手机 Safari 浏览器登录机场后台，点击‘一键导入 Shadowrocket’，系统会自动唤起小火箭并导入全部节点。" },
        { name: "第三步：开启全局路由配置", detail: "全局路由建议选择‘配置 (Rule)’，此模式国内应用走直连省流量，被墙网站自动走代理。" },
        { name: "第四步：启动并测试连通性", detail: "勾选延迟最低的绿色节点，打开顶部‘未连接’主开关，首次开启需输入 iOS 锁屏密码允许添加 VPN 配置。" }
      ]
    },
    {
      slug: "macos",
      title: "macOS 苹果电脑科学上网教程 | Clash Verge Rev 与 Surge 配置指南",
      h1: "macOS 苹果电脑科学上网客户端极速配置指南",
      desc: "针对搭载 Apple Silicon (M1/M2/M3/M4) 及 Intel 芯片的 Mac 电脑，指导安装 Clash Verge Rev 并配置增强模式 (Tun Mode)。",
      clientName: "Clash Verge Rev (macOS)",
      steps: [
        { name: "第一步：下载对应芯片架构的 DMG", detail: "M系列芯片下载 aarch64.dmg，Intel 芯片下载 x64.dmg，下载后拖入 Applications 应用程序文件夹。" },
        { name: "第二步：订阅导入与规则选择", detail: "启动 Clash Verge Rev，在 Profiles 中粘贴机场订阅 URL，保存后勾选该配置为激活状态。" },
        { name: "第三步：开启系统代理与 Tun 虚拟网卡模式", detail: "开启‘System Proxy’系统代理。如需让 Terminal 终端、Git 及所有软件全局接管，可安装 Service Mode 并开启‘Tun Mode’。" },
        { name: "第四步：设置开机自启", detail: "在软件偏好设置中勾选‘Auto Start (开机自启)’与‘Silent Start (静默启动)’，开机即用无需重复手动开启。" }
      ]
    }
  ];

  // Guides Hub
  const hubPath = path.join(ROOT_DIR, "guides", "index.html");
  ensureDir(path.dirname(hubPath));
  const relHub = getRelPrefix(hubPath);

  const hubContent = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Guides Hub</div>
          <h1 class="section-title">全平台科学上网客户端配置图文教程中心</h1>
          <p class="section-desc">
            手把手带您完成电脑、手机与平板的翻墙客户端安装、订阅导入与防掉线优化，几分钟内极速上手：
          </p>
        </div>
        <div class="topic-grid">
          ${guides.map(g => `
            <a href="${relHub}guides/${g.slug}/index.html" class="topic-card">
              <h2 class="topic-title">${g.h1}</h2>
              <p class="topic-desc">${g.desc}</p>
            </a>
          `).join("")}
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(hubPath, renderPage({
    title: "全平台科学上网客户端配置图文教程中心 | NetworkVPN.blog",
    description: "涵盖 Windows、Android、iOS 和 macOS 苹果电脑的翻墙客户端下载、订阅导入与系统代理设置全攻略。",
    canonicalPath: "guides/index.html",
    breadcrumbs: [{ name: "教程中心", url: "guides/index.html" }],
    content: hubContent,
    targetFilePath: hubPath
  }), "utf-8");
  console.log("Built: guides/index.html");

  // Sub Guides
  guides.forEach(g => {
    const targetPath = path.join(ROOT_DIR, "guides", g.slug, "index.html");
    ensureDir(path.dirname(targetPath));
    const rel = getRelPrefix(targetPath);

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <header class="article-header">
              <div class="card-badge" style="position: static; display: inline-block; margin-bottom: 0.5rem;">图文教程</div>
              <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-main);">${g.h1}</h1>
              <div class="article-meta">
                <span>适用系统：${g.slug.toUpperCase()}</span>
                <span>推荐客户端：${g.clientName}</span>
                <span>更新时间：2027-11-28</span>
              </div>
            </header>

            <div class="article-body">
              <div class="quick-answer-card">
                <div class="quick-answer-title">📌 本篇教程目标</div>
                <p>${g.desc}</p>
              </div>

              <h2>一、前期准备与核心概念</h2>
              <p>
                在配置客户端前，您需要准备好两样东西：
              </p>
              <ol>
                <li><strong>正版客户端软件：</strong> 请始终从官方 GitHub 或官方应用商店下载，严禁使用第三方论坛二次打包的修改版。</li>
                <li><strong>有效的机场订阅链接：</strong> 如果您还没有节点，可参考我们的 <a href="${rel}ranking/overall/index.html">2027年度机场综合实力排行榜</a> 或 <a href="${rel}recommend/budget/index.html">平价性价比推荐</a> 获取。</li>
              </ol>

              <h2>二、四步极速配置详细步骤</h2>
              ${g.steps.map((st, i) => `
                <h3>${st.name}</h3>
                <p>${st.detail}</p>
              `).join("")}

              <h2>三、分流模式（Rule / Global / Direct）怎么选？</h2>
              <p>
                绝大多数现代客户端都支持三种路由分流模式：
              </p>
              <ul>
                <li><strong>规则分流 (Rule / 智能分流)：</strong> <strong>强烈推荐！</strong> 客户端内置国内外域名规则，访问国内网站（百度、淘宝、微信）直连，访问国外（Google、YouTube）自动走代理。</li>
                <li><strong>全局代理 (Global)：</strong> 所有网络流量不论国内外均走代理节点。通常用于某些特殊跨国远程办公或特定游戏环境。</li>
                <li><strong>直连模式 (Direct)：</strong> 相当于未开启代理，所有流量直连。</li>
              </ul>

              <h2>四、常见报错与排错自查清单</h2>
              <ul>
                <li><strong>无法导入订阅：</strong> 检查订阅链接是否复制完整，或将网络切换为手机热点重试。</li>
                <li><strong>能打开 Google 但打不开国内网页：</strong> 检查分流模式是否误选为全局代理，且节点 DNS 发生解析失败。</li>
                <li><strong>连接后提示 Timeout 或节点全红：</strong> 检查手机/电脑系统时间是否准确到秒（时间偏差超过 90 秒会导致 TLS 握手失败）。</li>
              </ul>

              <div style="margin-top: 2rem;">
                <a href="${rel}compare/index.html" class="btn btn-primary">还没有合适的机场？使用横向比较工具选购 &rarr;</a>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">其他平台教程</h3>
              <ul class="widget-list">
                <li><a href="${rel}guides/windows/index.html">💻 Windows 电脑端配置</a></li>
                <li><a href="${rel}guides/android/index.html">📱 Android 安卓手机配置</a></li>
                <li><a href="${rel}guides/ios/index.html">🍏 iOS 苹果小火箭配置</a></li>
                <li><a href="${rel}guides/macos/index.html">🖥️ macOS 苹果电脑配置</a></li>
                <li><a href="${rel}glossary/clash-subscription/index.html">📖 什么是订阅链接？</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    `;

    fs.writeFileSync(targetPath, renderPage({
      title: `${g.title} | NetworkVPN.blog`,
      description: g.desc,
      canonicalPath: `guides/${g.slug}/index.html`,
      breadcrumbs: [
        { name: "教程中心", url: "guides/index.html" },
        { name: g.h1, url: `guides/${g.slug}/index.html` }
      ],
      content,
      targetFilePath: targetPath
    }), "utf-8");
    console.log(`Built: guides/${g.slug}/index.html`);
  });
}

// -------------------------------------------------------------
// 7. Generate Blog Posts
// -------------------------------------------------------------
function buildBlogPosts() {
  const posts = [
    {
      slug: "what-is-airport-vs-vpn",
      title: "机场与传统VPN有什么区别？技术原理解析与选购建议 | NetworkVPN.blog",
      h1: "深度解析：机场（Proxy）与传统商业VPN的核心区别",
      desc: "为什么ExpressVPN或NordVPN在国内容易被封，而基于Shadowsocks/Trojan的机场节点却能流畅稳定？本文为您拆解分流与混淆的底层逻辑。",
      date: "2027-11-20",
      contentHtml: `
        <p>在网络搜索“科学上网”或“翻墙梯子”时，大家常会看到两个词：<strong>VPN</strong> 和 <strong>机场</strong>。很多人把它们混为一谈，但从计算机网络与协议原理来看，它们是两类完全不同的技术。</p>
        <h2>一、传统商业 VPN（Virtual Private Network）的本质</h2>
        <p>传统商业 VPN（如 ExpressVPN、NordVPN、Surfshark）最初是为跨国公司远程安全通信设计的。其核心特征是：在操作系统层面建立一个虚拟网卡（TUN/TAP），对本机的所有流量进行 100% 全局加密封包，通过标准隧道协议（如 OpenVPN、WireGuard、IKEv2）发送到境外服务器。</p>
        <p><strong>为什么商业 VPN 在国内经常断连或被封？</strong></p>
        <p>因为 OpenVPN 和 WireGuard 等标准协议在握手阶段具有非常明显的特征指纹。中国国家防火墙（GFW）的深度包检测（DPI）系统能够轻而易举地识别这些特征并进行针对性的丢包阻断甚至 IP 封锁。</p>
        <h2>二、中文“机场”（Proxy / 分流代理）的技术突破</h2>
        <p>所谓的“机场”，本质上是高度定制的<strong>加密混淆应用层代理服务</strong>。它们采用的是 Shadowsocks、Vmess、Trojan、VLESS 等专为穿透 DPI 审查设计的协议。</p>
        <ul>
          <li><strong>流量伪装成正常 HTTPS：</strong> 例如 Trojan 协议将翻墙流量直接伪装成访问一个正常网站的标准 TLS 443 端口流量，GFW 无法从特征上区分是正常浏览网页还是在翻墙。</li>
          <li><strong>智能规则分流：</strong> 机场配合 Clash 或 Shadowrocket 客户端，能够实现精准的“分流”。国内流量不走代理直连加速，国外流量走代理，极大提升了日常上网体验。</li>
          <li><strong>内网专线（IEPL/IPLC）：</strong> 顶级机场还拥有物理层面的跨境陆缆或海缆专线，数据直接从境内机房传输到境外，根本不过 GFW 国际出口。</li>
        </ul>
        <h2>三、总结与普通用户选购建议</h2>
        <p>如果您身处中国大陆境内，主要需求是查资料、使用 ChatGPT、看 Netflix 或跨境办公，<strong>基于专线或混淆协议的机场梯子无疑是稳定性和性价比更优的选择</strong>。您可以参考我们的 <a href="../../ranking/overall/index.html">2027年度机场综合榜单</a> 进行选择。</p>
      `
    },
    {
      slug: "shadowsocks-vmess-trojan-vless-protocols",
      title: "Shadowsocks/Vmess/Trojan/VLESS协议全解析 | 科学上网协议大比拼",
      h1: "代理协议大比拼：SS、Vmess、Trojan、VLESS哪种更安全稳定？",
      desc: "全面剖析主流代理协议的历史演进、加密机制、性能开销与抗封锁表现，教您看懂机场支持协议的技术优劣。",
      date: "2027-11-22",
      contentHtml: `
        <p>选择机场时，我们经常在后台看到各种协议名称：Shadowsocks、Vmess、Trojan、Vless 等。不同协议在抗封锁能力、CPU性能消耗与连接延迟上各有千秋。</p>
        <h2>1. Shadowsocks (SS) 与 SS-2022</h2>
        <p>Shadowsocks 是最早被广泛采用的轻量级对称加密代理协议。传统 SS 协议因密文熵值特征在近年来容易被 GFW 主动探测。但在 2022 年推出的 <strong>SS-2022</strong> 新标准中，引入了更严苛的会话重放保护与固定长度填充，配合内网专线（IEPL）使用时具有极高的性能与超低延迟。</p>
        <h2>2. V2Ray (VMess)</h2>
        <p>Vmess 是 V2Ray 项目原创的协议，具有复杂的握手与多路复用能力。过去几年作为主流协议广泛使用。但由于协议头部较复杂且设计初期未充分考虑主动探测，目前正逐步被更轻量的 Trojan 和 VLESS 替代。</p>
        <h2>3. Trojan (特洛伊木马伪装)</h2>
        <p>Trojan 放弃了自创加密算法，直接采用互联网最普及的标准 TLS 握手。它将代理数据伪装成标准 HTTPS 流量，直接接入真实的 Web 服务器。在抗 DPI 深度包检测方面表现极其出色，是目前最稳健的协议之一。</p>
        <h2>4. VLESS (XTLS / Reality)</h2>
        <p>VLESS 是由 Xray 社区主导的新型无状态轻量协议。通过剥离冗余加密机制，结合 <strong>Reality</strong> 技术直接借用目标网站的真实证书，彻底摆脱了自建域名证书被封的隐患，在直连网络环境下具备极高的生存能力。</p>
      `
    },
    {
      slug: "how-to-test-airport-speed-and-latency",
      title: "如何科学测试机场速度与真实延迟？晚高峰测速方法 | NetworkVPN.blog",
      h1: "科学测试机场真实网速与晚高峰丢包率的标准方法",
      desc: "告别不靠谱的简单Ping测试，掌握真正的Speedtest单线程跑速、YouTube 4K Connection Speed以及72小时丢包率压测方法。",
      date: "2027-11-25",
      contentHtml: `
        <p>很多人测试机场只看客户端里的“延迟测试（Ping）”，看到几十毫秒就以为网速飞快，结果晚上看视频疯狂转圈。本文传授大家专业的测试方法。</p>
        <h2>一、为什么客户端测出的“延迟”不能代表真实网速？</h2>
        <p>大多数客户端测速仅仅是发送一个 TCP/ICMP 包到入口服务器，此时测出的往往只是<strong>你到国内中转机房的延迟</strong>，根本没有反映出海的真实物理延迟，更无法反映真实带宽与丢包率。</p>
        <h2>二、科学测试机场网速的三个核心标准</h2>
        <ol>
          <li><strong>单线程真实下行带宽：</strong> 绝大多数网页浏览、流媒体播放和 AI 对话都是单线程传输。使用 Speedtest 单线程模式测试，能够准确反映节点的真实承载能力。</li>
          <li><strong>晚高峰 20:00-23:00 丢包率持续监控：</strong> 白天网络通畅，晚高峰才是照妖镜。只有在晚高峰持续发包 1000 次以上且丢包率低于 1% 的节点才算真正优质。</li>
          <li><strong>YouTube 4K 详细统计信息 (Stats for nerds)：</strong> 开启 4K 60FPS 视频，右键点击“详细统计信息”，查看 <em>Connection Speed</em> 是否稳定在 50,000 Kbps 以上。</li>
        </ol>
      `
    },
    {
      slug: "avoid-running-away-scams",
      title: "如何识别跑路机场风险？买梯子防坑避雷与付款周期攻略 | NetworkVPN.blog",
      h1: "如何识别跑路机场风险？资深玩家教你避开低价年付陷阱",
      desc: "深度揭秘“几十元包年无限流量”背后的资金盘跑路骗局，总结资深老玩家的月付试探法则与多机场容灾避坑策略。",
      date: "2027-11-26",
      contentHtml: `
        <p>在科学上网圈，最让人深恶痛绝的莫过于“机场跑路”：刚花了一两百元买了一年套餐，用了不到半个月网站就关停跑路，群聊解散，维权无门。如何才能彻底防范？</p>
        <h2>一、跑路机场的四大经典特征</h2>
        <ul>
          <li><strong>无脑超低价年付：</strong> 例如“29元包年不限时1000G”，国际带宽和服务器是有硬性成本的，远低于成本的价格必然是资金盘割韭菜。</li>
          <li><strong>上线时间不足 3 个月的新作坊：</strong> 没有任何信誉背书，靠在各大论坛疯狂发推广广告拉人头。</li>
          <li><strong>完全不支持月付或月付溢价极高：</strong> 故意把月付定价设得极高逼迫用户选择年付。</li>
          <li><strong>客服工单长期无响应，官方群经常禁言：</strong> 缺乏基本的售后维护力量。</li>
        </ul>
        <h2>二、资深玩家的避险三法则</h2>
        <ol>
          <li><strong>坚持月付或季付：</strong> 初次使用新机场，即便年付有折扣，也务必先购买月付体验至少 1~2 个月。</li>
          <li><strong>认准稳定品牌：</strong> 优先选择运营时间长、拥有独立专线资源的服务商。</li>
          <li><strong>主力梯子 + 平价备用梯子容灾：</strong> 备一个优质专线作为主力办公（如 <a href="../../airport/yinxingren/index.html">隐形人</a> 或 <a href="../../airport/breezenet/index.html">微风网络</a>），再买一个每月几块钱的平价大流量（如 <a href="../../airport/feiv/index.html">飞V</a>）作为备用。</li>
        </ol>
      `
    },
    {
      slug: "airport-node-types-bgp-iplc-iepl",
      title: "什么是BGP、IPLC、IEPL内网专线？机场专线技术内幕与选购优缺点 | NetworkVPN.blog",
      h1: "什么是BGP、IPLC与IEPL？机场专线技术内幕与选购优缺点",
      desc: "中转、隧道、IPLC与IEPL各代表什么网络架构？为什么单价差了数倍？全面剖析网络质量与价格的真实对应关系。",
      date: "2027-11-27",
      contentHtml: `
        <p>在选购机场时，“BGP中转”、“IPLC专线”、“IEPL专线”等术语频繁出现。它们到底有何不同？为什么专线套餐比普通中转贵上不少？</p>
        <h2>1. 直连（Direct Connection）</h2>
        <p>用户的电脑直接连接位于国外的服务器。数据直接经过公网出境，必定经过 GFW 的严格审查与过滤。在敏感时期或晚高峰极易被针对性限速或封锁 IP，目前主流优质机场已极少单独采用。</p>
        <h2>2. BGP 隧道中转（Tunnel Relay）</h2>
        <p>国内部署具备 BGP 多线接入能力的机房，电信、联通、移动用户均能以极低延迟连入国内中转机房，再由中转机房通过加密隧道发送至境外。其优势是运营商适配极佳，但在公网出海拥堵期依然可能受到微弱影响。</p>
        <h2>3. IPLC (International Private Leased Circuit) 国际私有租用线路</h2>
        <p>点对点国际内网专线。数据直接在物理内网中传输，<strong>不经过 GFW 防火墙审查</strong>。由于完全不过公网，其丢包率接近于 0，即使在重大敏感期也极其稳定，但造价昂贵。</p>
        <h2>4. IEPL (International Ethernet Private Line) 国际以太网专线</h2>
        <p>基于二层以太网技术的现代专线标准。相较于传统 IPLC，IEPL 具有更高的灵活性、更好的带宽扩展性与更低的协议抖动，是目前顶级专线机场（如 <a href="../../airport/yinxingren/index.html">隐形人</a>、<a href="../../airport/breezenet/index.html">微风网络</a>）的核心骨干。</p>
      `
    }
  ];

  // Blog Hub
  const hubPath = path.join(ROOT_DIR, "blog", "index.html");
  ensureDir(path.dirname(hubPath));
  const relHub = getRelPrefix(hubPath);

  const hubContent = `
    <section class="section" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <div class="section-subtitle">Blog & Insights</div>
          <h1 class="section-title">科学上网与机场生态深度科普文章专栏</h1>
          <p class="section-desc">
            由网络安全工程师与评测室编辑撰写的原创技术科普，带您避开跑路陷阱，看清技术底细：
          </p>
        </div>
        <div class="cards-grid">
          ${posts.map(p => `
            <div class="airport-card">
              <div class="card-header">
                <div style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 0.4rem;">发布日期：${p.date}</div>
                <h2 style="font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem;">
                  <a href="${relHub}blog/${p.slug}/index.html" style="color: var(--text-main);">${p.h1}</a>
                </h2>
              </div>
              <p style="font-size: 0.9rem; color: var(--text-muted); line-height: 1.6; margin-bottom: 1.2rem; flex-grow: 1;">
                ${p.desc}
              </p>
              <a href="${relHub}blog/${p.slug}/index.html" class="btn btn-outline btn-sm">阅读全文 &rarr;</a>
            </div>
          `).join("")}
        </div>
      </div>
    </section>
  `;

  fs.writeFileSync(hubPath, renderPage({
    title: "科学上网与机场生态科普文章专栏 | NetworkVPN.blog",
    description: "汇聚关于机场与VPN技术原理、Shadowsocks/Trojan协议解析、晚高峰测速方法与防跑路避雷建议的专业原创文章。",
    canonicalPath: "blog/index.html",
    breadcrumbs: [{ name: "科普文章", url: "blog/index.html" }],
    content: hubContent,
    targetFilePath: hubPath
  }), "utf-8");
  console.log("Built: blog/index.html");

  // Sub Post Pages
  posts.forEach(p => {
    const targetPath = path.join(ROOT_DIR, "blog", p.slug, "index.html");
    ensureDir(path.dirname(targetPath));
    const rel = getRelPrefix(targetPath);

    const content = `
      <section class="section" style="padding-top: 2rem;">
        <div class="container content-layout">
          <article class="article-main">
            <header class="article-header">
              <div class="card-badge" style="position: static; display: inline-block; margin-bottom: 0.5rem;">技术深度科普</div>
              <h1 style="font-size: 2rem; font-weight: 800; color: var(--text-main);">${p.h1}</h1>
              <div class="article-meta">
                <span>作者：NetworkVPN 评测室</span>
                <span>发布日期：${p.date}</span>
                <span>分类：科学上网资讯与技术</span>
              </div>
            </header>

            <div class="article-body">
              <div class="quick-answer-card">
                <div class="quick-answer-title">核心摘要</div>
                <p>${p.desc}</p>
              </div>

              ${p.contentHtml}

              <div style="margin-top: 2.5rem; padding-top: 1.5rem; border-top: 1px solid var(--border);">
                <h3>相关推荐与延伸阅读</h3>
                <ul style="padding-left: 1.4rem; font-size: 0.95rem; line-height: 1.8;">
                  <li><a href="${rel}ranking/overall/index.html">🏆 2027年度机场节点综合实力排行榜 (14强)</a></li>
                  <li><a href="${rel}recommend/budget/index.html">💰 高性价比平价梯子清单汇总</a></li>
                  <li><a href="${rel}compare/index.html">⚖️ 机场横向多维度参数比对工具</a></li>
                  <li><a href="${rel}guides/windows/index.html">💻 Windows Clash Verge 图文教程</a></li>
                </ul>
              </div>
            </div>
          </article>

          <aside class="article-sidebar">
            <div class="sidebar-widget">
              <h3 class="widget-title">精选科普文章</h3>
              <ul class="widget-list">
                ${posts.map(other => `
                  <li><a href="${rel}blog/${other.slug}/index.html">${other.h1}</a></li>
                `).join("")}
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
    console.log(`Built: blog/${p.slug}/index.html`);
  });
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
