/**
 * Compare Tool JS - NetworkVPN.blog
 * Dynamic multi-airport comparison tool (pure vanilla JS)
 * Supports all 14 target brands with authentic specs and affiliate links
 */
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("compareTableWrap");
  const chipsContainer = document.getElementById("airportChips");
  if (!container || !chipsContainer || typeof AIRPORTS_DATA === "undefined") return;

  // Selected airport IDs (defaults to 4 representative brands)
  let selectedIds = ["yinxingren", "breezenet", "feimaoyun", "feiv"];

  // Determine relative prefix for links: if inside /compare/, prefix with '../'
  const isSubdir = window.location.pathname.includes("/compare/") || window.location.href.includes("/compare/");
  const relPrefix = isSubdir ? "../" : "";

  function renderChips() {
    chipsContainer.innerHTML = "";
    AIRPORTS_DATA.forEach((airport) => {
      const isSelected = selectedIds.includes(airport.id);
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `select-chip ${isSelected ? "active" : ""}`;
      chip.innerHTML = `<span>${isSelected ? "✓" : "+"}</span> ${airport.name.split(" ")[0]}`;
      chip.addEventListener("click", () => {
        if (isSelected) {
          if (selectedIds.length <= 2) {
            alert("请至少保留 2 家机场进行对比。");
            return;
          }
          selectedIds = selectedIds.filter((id) => id !== airport.id);
        } else {
          if (selectedIds.length >= 4) {
            alert("单次最多同时对比 4 家机场，请先取消勾选其他品牌。");
            return;
          }
          selectedIds.push(airport.id);
        }
        renderChips();
        renderTable();
      });
      chipsContainer.appendChild(chip);
    });
  }

  function renderTable() {
    const activeAirports = AIRPORTS_DATA.filter((a) => selectedIds.includes(a.id));

    if (activeAirports.length === 0) {
      container.innerHTML = '<div style="padding: 2rem; text-align: center; color: var(--text-muted);">暂无选中的对比机场，请点击上方标签添加。</div>';
      return;
    }

    let html = `
      <table class="data-table">
        <thead>
          <tr>
            <th style="min-width: 140px; background: var(--bg-card); position: sticky; left: 0; z-index: 2;">对比项目</th>
            ${activeAirports.map(a => `
              <th style="text-align: center; min-width: 220px;">
                <div style="font-size: 1.1rem; font-weight: 800; color: var(--text-main);">${a.name}</div>
                ${a.coupon ? `<div style="margin-top: 0.25rem;"><span style="background: #fef2f2; color: #b91c1c; border: 1px solid #fecaca; padding: 0.15rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: bold;">优惠券: ${a.coupon}</span></div>` : ''}
                <div style="font-size: 0.8rem; font-weight: normal; color: var(--text-light); margin-top: 0.2rem;">${a.tagline}</div>
                <button type="button" class="btn btn-outline btn-sm remove-airport-btn" data-id="${a.id}" style="margin-top: 0.5rem; font-size: 0.75rem; padding: 0.2rem 0.6rem;">移除</button>
              </th>
            `).join("")}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">起步价格 / 周期</td>
            ${activeAirports.map(a => `
              <td style="text-align: center;">
                <span style="font-size: 1.3rem; font-weight: 800; color: var(--primary);">${a.currency}${a.startingPrice.toFixed(1)}</span>
                <span style="color: var(--text-light); font-size: 0.85rem;"> / ${a.period}</span>
              </td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">起始套餐流量</td>
            ${activeAirports.map(a => `
              <td style="text-align: center; font-weight: 600;">${a.traffic}</td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">折合每GB单价</td>
            ${activeAirports.map(a => `
              <td style="text-align: center; font-weight: 700; color: #0284c7;">¥${a.unitCost} / GB</td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">骨干线路类型</td>
            ${activeAirports.map(a => `
              <td style="text-align: center;"><span class="pill-tag" style="background: var(--primary-light); color: var(--primary); font-weight: 600;">${a.lineType}</span></td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">支持协议</td>
            ${activeAirports.map(a => `
              <td style="text-align: center;">${a.protocols.join(" / ")}</td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">晚高峰实测速度</td>
            ${activeAirports.map(a => `
              <td style="text-align: center; font-weight: 700; color: var(--success);">${a.peakSpeed} (延迟约${a.avgLatency})</td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">同时在线限制</td>
            ${activeAirports.map(a => `
              <td style="text-align: center;">${a.deviceLimit}</td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">AI工具原生解锁</td>
            ${activeAirports.map(a => `
              <td style="text-align: center;">${a.aiSupport.join("、")}</td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">4K流媒体解锁</td>
            ${activeAirports.map(a => `
              <td style="text-align: center;">${a.streamingSupport.join("、")}</td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">核验状态</td>
            ${activeAirports.map(a => `
              <td style="text-align: center;">
                <span class="status-badge ${a.testStatus === 'tested' ? 'status-verified' : 'status-official'}">${a.statusLabel}</span>
              </td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">核心亮点</td>
            ${activeAirports.map(a => `
              <td>
                <ul style="padding-left: 1.2rem; font-size: 0.85rem; color: var(--text-muted);">
                  ${a.advantages.map(adv => `<li style="margin-bottom: 0.3rem;">${adv}</li>`).join("")}
                </ul>
              </td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">需注意事项</td>
            ${activeAirports.map(a => `
              <td>
                <ul style="padding-left: 1.2rem; font-size: 0.85rem; color: #b45309;">
                  ${a.disadvantages.map(dis => `<li style="margin-bottom: 0.3rem;">${dis}</li>`).join("")}
                </ul>
              </td>
            `).join("")}
          </tr>
          <tr>
            <td style="font-weight: 700; position: sticky; left: 0; background: var(--bg-card);">操作直达</td>
            ${activeAirports.map(a => `
              <td style="text-align: center;">
                <a href="${a.affUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-sm" style="display: block; margin-bottom: 0.4rem;">官网直达</a>
                <a href="${relPrefix}${a.reviewUrl}" class="btn btn-outline btn-sm" style="display: block;">深度测评</a>
              </td>
            `).join("")}
          </tr>
        </tbody>
      </table>
    `;

    container.innerHTML = html;

    // Attach listeners to remove buttons inside table
    container.querySelectorAll(".remove-airport-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        if (selectedIds.length <= 2) {
          alert("请至少保留 2 家机场进行对比。");
          return;
        }
        selectedIds = selectedIds.filter((item) => item !== id);
        renderChips();
        renderTable();
      });
    });
  }

  // Initialize
  renderChips();
  renderTable();
});
