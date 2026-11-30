# Bing Webmaster Tools (必应站长平台) 操作与配置完整指南

为了让 `https://networkvpn.blog` 在 Bing 搜索引擎中获得最高效的收录和最佳排名，请在完成代码部署后，按照本指南完成必应站长平台的配置。

---

## 一、添加网站并完成所有权验证

1. 打开 [Bing Webmaster Tools 官方控制台](https://www.bing.com/webmasters/) 并登录您的微软账号。
2. 在左上角点击 **“添加网站 (Add a site)”**。
3. 输入您的网站正式域名：`https://networkvpn.blog`。
4. **验证所有权（推荐以下两种方式之一）：**
   - **方式 A（DNS CNAME / TXT 记录 - 最稳妥）：** 根据控制台提示，在您的域名 DNS 解析商（如 Cloudflare / 腾讯云 / 阿里云）中添加对应的 TXT 或 CNAME 记录。
   - **方式 B（HTML 文件验证）：** 控制台会提供一个如 `BingSiteAuth.xml` 的文件，将其放置在网站根目录下重新部署即可。
   - **方式 C（通过 Google Search Console 导入）：** 如果您已经在 GSC 完成了验证，可点击“一键从 GSC 导入”，秒级完成验证。

---

## 二、提交 XML 网站地图 (Sitemap)

1. 在 Bing Webmaster Tools 左侧导航菜单中，点击 **“网站地图 (Sitemaps)”**。
2. 点击右上角 **“提交网站地图 (Submit sitemap)”**。
3. 输入完整的 Sitemap 地址：
   ```text
   https://networkvpn.blog/sitemap.xml
   ```
4. 点击 **提交**。Bing 会在几分钟到几小时内抓取该地图并显示解析出的 URL 数量（当前为 48 个有效网页）。

---

## 三、IndexNow 实时推送验证

本项目已为您内置了标准的 IndexNow API 验证配置：

- **验证 Key**：`eb78f24b58e744d0a512702a466488d5`
- **Key 验证文件**：`https://networkvpn.blog/eb78f24b58e744d0a512702a466488d5.txt`
- **配置文件**：`indexnow.json`
- **推送命令**：
  ```bash
  npm run indexnow
  ```

### 验证步骤：
1. 网站上线后，在浏览器直接访问：`https://networkvpn.blog/eb78f24b58e744d0a512702a466488d5.txt`，确认能够正常输出 Key 字符串（无重定向报错）。
2. 在 Bing 站长后台点击 **“IndexNow”** 标签页，您将看到通过 IndexNow 协议自动推送的 URL 历史记录与抓取状态。
3. **重要提示**：IndexNow 成功推送代表搜索引擎已获知内容变更，实际在搜索结果中呈现仍取决于 Bing 整体的爬取周期与网站权重建立过程。

---

## 四、URL 检查 (URL Inspection)

在您发布新文章或对核心页面进行重要更新后：
1. 在顶部搜索框中输入特定页面的完整 URL（例如：`https://networkvpn.blog/` 或 `https://networkvpn.blog/ranking/overall/index.html`）。
2. 点击 **“实时测试 (Live Test)”**：
   - 检查 HTTP 状态码是否为 `200 OK`。
   - 检查 HTML 源码与渲染快照是否能正常读取正文文字。
   - 检查 Canonical 是否正确解析为 `https://networkvpn.blog/...`。
3. 点击 **“请求编入索引 (Request Indexing)”**，加快首批页面的抓取。

---

## 五、日常监控与日常维护

| 功能模块 | 监控重点 | 优化动作 |
| :--- | :--- | :--- |
| **搜索表现 (Search Performance)** | 展示量、点击量、平均排名、主攻关键词转化 | 分析哪些关键词开始产生排名，针对性丰富对应主题的内链 |
| **索引覆盖率 (Index Coverage)** | 已编入索引的页面数量、被排除页面 | 检查是否有被误判为“发现但未索引”的优质长尾文章 |
| **抓取问题 (Crawl Issues)** | 404 错误、服务器 5xx 错误、连接超时 | 若出现 404，使用 `check-links.js` 检查站内是否存在死链并进行修复 |

---

## 六、需要您手动完成的事项清单

- [ ] 在域名服务商处将 `networkvpn.blog` DNS 解析绑定到 Cloudflare Pages。
- [ ] 登录 Bing Webmaster Tools 添加 `https://networkvpn.blog` 并完成所有权验证。
- [ ] 提交 `https://networkvpn.blog/sitemap.xml`。
- [ ] 在项目本地或 CI/CD 中执行一次 `npm run indexnow`，进行首批 URL 推送。
- [ ] 在“URL 检查”中抽检首页及 2 个核心排行榜，手动提交索引请求。
