# Cloudflare Pages 部署与自定义域名绑定完整指南

本项目采用纯静态原生 HTML + Native CSS 架构，天生具备全球边缘节点“秒开”优势，与 Cloudflare Pages 极其契合。

---

## 方式一：GitHub 仓库自动化持续集成部署（推荐）

每次您向 GitHub 仓库推流代码时，Cloudflare Pages 将自动拉取并发布最新页面。

### 操作步骤：
1. 登录 [Cloudflare 控制台](https://dash.cloudflare.com/)。
2. 在左侧菜单点击 **Workers 和 Pages (Workers & Pages)** -> 点击 **创建应用程序 (Create Application)** -> 选择 **Pages** -> 点击 **连接到 Git (Connect to Git)**。
3. 授权并选择您的 GitHub 仓库：`tangtang856/networkvpn.blog`。
4. **配置构建设置 (Build settings)：**
   - **项目名称 (Project name)**：`networkvpn-blog`（或自定义）
   - **生产分支 (Production branch)**：`main`
   - **框架预设 (Framework preset)**：选择 **None**
   - **构建命令 (Build command)**：
     ```bash
     npm run build
     ```
     *(因为所有页面已经在本地构建生成为纯 HTML，如果不想在云端重复执行构建，也可留空)*
   - **构建输出目录 (Build output directory)**：
     ```bash
     .
     ```
     *(直接填写英文句点 `.` 或根目录即可，所有 html、css、js 均在根目录下)*
5. 点击 **保存并部署 (Save and Deploy)**。
6. 等待 30 秒至 1 分钟，Cloudflare Pages 会生成一个默认二级域名（如 `networkvpn-blog.pages.dev`），即可看到网站已经成功上线。

---

## 方式二：绑定正式域名 networkvpn.blog

1. 在 Cloudflare Pages 项目详情页中，点击 **自定义域 (Custom domains)** 标签页。
2. 点击 **设置自定义域 (Set up a custom domain)**。
3. 输入您的域名：`networkvpn.blog`。
4. 如果您的域名本身已托管在 Cloudflare DNS：
   - 系统将自动为您添加 CNAME 解析记录，点击“激活域”即可秒级生效。
5. 如果域名托管在第三方（如阿里云、腾讯云、Namecheap）：
   - 根据提示在您的 DNS 提供商处添加一条 CNAME 记录：
     - 主机记录：`@`
     - 记录类型：`CNAME`
     - 记录值：`networkvpn-blog.pages.dev`
6. Cloudflare 将自动为您申请并续期免费的通用 SSL/TLS 证书。

---

## 三、Cloudflare 性能与安全推荐配置

1. **SSL/TLS 加密模式**：
   - 进入 SSL/TLS 页面，将加密模式设置为 **完全 (Full)** 或 **严格 (Strict)**。
   - 启用 **始终使用 HTTPS (Always Use HTTPS)** 开关。
2. **速度优化 (Speed)**：
   - 启用 **Brotli 压缩**。
   - 启用 **Early Hints** 提速。
3. **缓存配置**：
   - 纯静态 HTML、CSS 和图片会自动缓存在 Cloudflare 全球 300+ 边缘数据中心，达到全球低至几十毫秒的访问速度。

---

## 四、本地预览方式

由于全站所有资源均严格使用标准相对路径：
- 您可以直接在 Windows 资源管理器中双击 `index.html`（`file://` 协议）进行离线浏览与功能验收。
- 也可以通过本地静态服务器预览：
  ```bash
  npx serve .
  ```
