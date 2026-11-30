export const GUIDES_DATA = [
  {
    "slug": "windows",
    "title": "Windows 电脑端科学上网教程 | Clash Verge Rev 与 v2rayN 配置指南",
    "h1": "Windows 电脑端科学上网客户端极速配置图文教程",
    "desc": "详细指导如何在 Windows 10/11 系统下安装与配置主流客户端 Clash Verge Rev 与 v2rayN，实现订阅导入与开机自动分流代理。",
    "clientName": "Clash Verge Rev / v2rayN",
    "category": "桌面电脑客户端",
    "date": "2027-01-15",
    "steps": [
      {
        "name": "第一步：下载正版客户端",
        "detail": "从官方 GitHub Releases 页面下载 Clash Verge Rev 或 v2rayN 最新 Release 安装包，注意避开搜索引擎假冒钓鱼网站。"
      },
      {
        "name": "第二步：获取机场订阅链接",
        "detail": "登录您购买的机场后台（如微风网络、暮光网络），在‘仪表盘’中找到‘Clash 一键导入’或复制‘订阅 URL’。"
      },
      {
        "name": "第三步：导入订阅并更新配置",
        "detail": "打开 Clash Verge Rev，进入‘订阅 (Profiles)’页面，粘贴订阅链接并点击‘下载/更新’，节点列表即刻下载完成。"
      },
      {
        "name": "第四步：开启系统代理与分流模式",
        "detail": "在‘代理’页面选择您需要的节点（如香港、新加坡），返回‘设置’打开‘系统代理 (System Proxy)’开关，此时浏览器即可流畅翻墙。"
      }
    ]
  },
  {
    "slug": "android",
    "title": "Android 安卓手机科学上网教程 | Clash Meta 与 v2rayNG 设置全攻略",
    "h1": "Android 安卓手机科学上网客户端配置与节点导入教程",
    "desc": "全面覆盖小米MIUI/澎湃OS、华为鸿蒙HarmonyOS、OPPO、vivo等主流安卓机型的翻墙客户端下载、后台保活与节点使用技巧。",
    "clientName": "Clash Meta for Android (CMFA) / v2rayNG",
    "category": "移动手机客户端",
    "date": "2027-01-15",
    "steps": [
      {
        "name": "第一步：安装 Clash Meta APK",
        "detail": "从正规渠道下载 Clash Meta for Android (CMFA) 安装包，安卓手机允许安装未知来源应用并完成安装。"
      },
      {
        "name": "第二步：导入机场节点配置",
        "detail": "打开 CMFA，点击‘配置’-> 点击右上角‘+’号 -> 选择‘从 URL 导入’，粘贴机场后台的订阅链接并保存。"
      },
      {
        "name": "第三步：启动代理并授权VPN连接",
        "detail": "回到主界面点击配置名称生效，随后点击‘启动’按钮。系统弹出‘网络连接请求’弹窗时点击‘确定’。"
      },
      {
        "name": "第四步：设置应用后台防杀保活",
        "detail": "在手机系统‘电池与性能’中，将 Clash 的后台省电策略设置为‘无限制’，并将应用在多任务界面上锁，防止息屏断连。"
      }
    ]
  },
  {
    "slug": "ios",
    "title": "iOS 苹果设备翻墙教程 | Shadowrocket 小火箭与 Loon 下载配置指南",
    "h1": "iPhone / iPad 苹果设备 Shadowrocket（小火箭）极速配置教程",
    "desc": "指导如何获取外区美区 Apple ID，下载 Shadowrocket（小火箭）以及快速扫码添加机场节点配置的完整指南。",
    "clientName": "Shadowrocket (小火箭) / Loon",
    "category": "移动手机客户端",
    "date": "2027-01-15",
    "steps": [
      {
        "name": "第一步：准备美区 Apple ID",
        "detail": "由于国内 App Store 下架了网络代理工具，您需要在 App Store 登录非国区（推荐美区或港区）账号搜索购买 Shadowrocket（售价约 $2.99）。"
      },
      {
        "name": "第二步：一键导入机场节点",
        "detail": "手机 Safari 浏览器登录机场后台，点击‘一键导入 Shadowrocket’，系统会自动唤起小火箭并导入全部节点。"
      },
      {
        "name": "第三步：开启全局路由配置",
        "detail": "全局路由建议选择‘配置 (Rule)’，此模式国内应用走直连省流量，被墙网站自动走代理。"
      },
      {
        "name": "第四步：启动并测试连通性",
        "detail": "勾选延迟最低的绿色节点，打开顶部‘未连接’主开关，首次开启需输入 iOS 锁屏密码允许添加 VPN 配置。"
      }
    ]
  },
  {
    "slug": "macos",
    "title": "macOS 苹果电脑科学上网教程 | Clash Verge Rev 与 Surge 配置指南",
    "h1": "macOS 苹果电脑科学上网客户端极速配置指南",
    "desc": "针对搭载 Apple Silicon (M1/M2/M3/M4) 及 Intel 芯片的 Mac 电脑，指导安装 Clash Verge Rev 并配置增强模式 (Tun Mode)。",
    "clientName": "Clash Verge Rev (macOS)",
    "category": "桌面电脑客户端",
    "date": "2027-01-15",
    "steps": [
      {
        "name": "第一步：下载对应芯片架构的 DMG",
        "detail": "M系列芯片下载 aarch64.dmg，Intel 芯片下载 x64.dmg，下载后拖入 Applications 应用程序文件夹。"
      },
      {
        "name": "第二步：订阅导入与规则选择",
        "detail": "启动 Clash Verge Rev，在 Profiles 中粘贴机场订阅 URL，保存后勾选该配置为激活状态。"
      },
      {
        "name": "第三步：开启系统代理与 Tun 虚拟网卡模式",
        "detail": "开启‘System Proxy’系统代理。如需让 Terminal 终端、Git 及所有软件全局接管，可安装 Service Mode 并开启‘Tun Mode’。"
      },
      {
        "name": "第四步：设置开机自启",
        "detail": "在软件偏好设置中勾选‘Auto Start (开机自启)’与‘Silent Start (静默启动)’，开机即用无需重复手动开启。"
      }
    ]
  },
  {
    "slug": "sing-box-windows",
    "title": "Sing-box Windows 客户端安装与极简图形界面配置教程 | NetworkVPN.blog",
    "h1": "Sing-box Windows 客户端安装与图形化使用教程",
    "desc": "详细介绍下一代通用代理核心 Sing-box 在 Windows 平台的安装、多协议订阅导入以及Tun虚拟网卡模式实战。",
    "clientName": "Sing-box GUI / Graphical Client",
    "category": "新一代核心工具",
    "date": "2027-01-16",
    "steps": [
      {
        "name": "第一步：获取 Sing-box 客户端",
        "detail": "前往官方 GitHub 仓库下载带图形界面的 Sing-box Windows 发行版，解压至非中文目录。"
      },
      {
        "name": "第二步：导入通用订阅链接",
        "detail": "在 Profiles 页面点击添加订阅，粘贴机场后台的 Sing-box 专属订阅或通用订阅链接。"
      },
      {
        "name": "第三步：选择出站分组与节点",
        "detail": "在 Dashboard 仪表盘选择节点分组，推荐选择延迟在 50ms 以下的香港或日本专线节点。"
      },
      {
        "name": "第四步：开启 Tun 模式与系统分流",
        "detail": "开启 Tun 虚拟网卡接管系统全量 UDP 与 TCP 流量，享受原生零开销代理体验。"
      }
    ]
  },
  {
    "slug": "sing-box-android",
    "title": "Sing-box Android 端官方客户端极速配置全攻略 | NetworkVPN.blog",
    "h1": "Sing-box Android 端图形化使用全指南",
    "desc": "针对安卓手机用户，指导从 Google Play 或 GitHub 获取官方 Sing-box 原生客户端并实现多协议节点导入。",
    "clientName": "Sing-box for Android (SFA)",
    "category": "移动手机客户端",
    "date": "2027-01-16",
    "steps": [
      {
        "name": "第一步：下载 SFA 官方客户端",
        "detail": "从 Google Play 商店或 GitHub Releases 下载适合你手机 CPU 架构的 arm64-v8a apk。"
      },
      {
        "name": "第二步：添加远程 Profiles 配置",
        "detail": "点击 Profiles -> New Profile -> Source 选择 Remote，输入配置名称并粘贴机场订阅 URL。"
      },
      {
        "name": "第三步：下载更新配置并切换",
        "detail": "点击下载按钮更新节点数据，返回主页面激活该配置档案。"
      },
      {
        "name": "第四步：授权 VPN 服务并启动",
        "detail": "点击 Dashboard 上的启动开关，授权系统创建 VPN 隧道连接即可畅快上网。"
      }
    ]
  },
  {
    "slug": "sing-box-ios",
    "title": "Sing-box iOS 苹果端使用教程 | 免费开源代理工具导入订阅 | NetworkVPN.blog",
    "h1": "Sing-box iOS (App Store) 免费客户端使用全指南",
    "desc": "讲解如何在非国区 App Store 免费下载 Sing-box 原生 iOS 客户端，无需付费购买小火箭即可享受极速分流代理。",
    "clientName": "Sing-box iOS",
    "category": "移动手机客户端",
    "date": "2027-01-17",
    "steps": [
      {
        "name": "第一步：美区/港区 App Store 搜索下载",
        "detail": "登录外区 Apple ID，在 App Store 免费搜索并安装 Sing-box 官方应用。"
      },
      {
        "name": "第二步：获取并转换 Sing-box 订阅",
        "detail": "在机场后台获取 Sing-box 专用 JSON 订阅，或者使用开源订阅转换工具生成兼容格式。"
      },
      {
        "name": "第三步：粘贴 URL 创建 Profile",
        "detail": "打开应用进入 Profiles -> 点击右上角‘+’号 -> 粘贴配置链接并保存。"
      },
      {
        "name": "第四步：开启系统 VPN 代理服务",
        "detail": "回到主界面开启开关，输入 iPhone 锁屏密码允许添加 VPN 配置，节点测试正常后即可使用。"
      }
    ]
  },
  {
    "slug": "clash-verge-rev-advanced",
    "title": "Clash Verge Rev 高级进阶教程：Tun模式、规则集与DNS防污染 | NetworkVPN.blog",
    "h1": "Clash Verge Rev 深度进阶调优与高级规则配置",
    "desc": "全面拆解 Clash Verge Rev 的服务模式 Service Mode 安装、全局 Tun 模式接管、Script 脚本扩展与 DoH 防 DNS 污染设置。",
    "clientName": "Clash Verge Rev Advanced",
    "category": "桌面电脑客户端",
    "date": "2027-01-17",
    "steps": [
      {
        "name": "第一步：安装 Service Mode 驱动",
        "detail": "在设置页面点击‘服务模式’旁的‘安装’按钮，授予管理员权限以启用底层网卡劫持功能。"
      },
      {
        "name": "第二步：激活 Tun 虚拟网卡模式",
        "detail": "开启 Tun Mode，此模式无需配置浏览器代理插件，可全面接管非标准端口软件、游戏与终端请求。"
      },
      {
        "name": "第三步：配置 Fake-IP 与 DoH 安全 DNS",
        "detail": "在 DNS 设置中选用 Cloudflare 1.1.1.1 与 Google 8.8.8.8 的 TLS/HTTPS 加密 DNS，杜绝国内运营商 DNS 劫持。"
      },
      {
        "name": "第四步：配置合并规则集 (Merge Rules)",
        "detail": "利用扩展脚本将自定义国内域名、局域网直连规则及广告过滤规则智能合并入机场订阅中。"
      }
    ]
  },
  {
    "slug": "v2rayn-core-setup",
    "title": "v2rayN 电脑端从零入门到精通：Xray核心更新与路由分流配置 | NetworkVPN.blog",
    "h1": "v2rayN 电脑端从零入门到精通全流程实操",
    "desc": "针对习惯使用经典 v2rayN 客户端的用户，详解核心组件升级、多协议混淆、PAC模式与自定义路由高级规则编写。",
    "clientName": "v2rayN Core",
    "category": "桌面电脑客户端",
    "date": "2027-01-18",
    "steps": [
      {
        "name": "第一步：下载带有完整核心的解压包",
        "detail": "从 GitHub 官方 Release 页面下载 v2rayN-with-dependencies.zip，解压后包含 Xray、Sing-box 双核心。"
      },
      {
        "name": "第二步：添加订阅并执行真连接延迟测试",
        "detail": "在‘订阅分组’中添加机场提供的 v2rayN 订阅，按 Ctrl+A 全选节点后按 Ctrl+R 进行批量 Real Ping 测速。"
      },
      {
        "name": "第三步：路由模式选择‘绕过大陆’",
        "detail": "在底部路由选项中选择‘绕过大陆 (Whitelist)’，确保访问国内百度淘宝直连，访问外网自动分流。"
      },
      {
        "name": "第四步：开启系统代理自动配置",
        "detail": "任务栏托盘右键点击 v2rayN 图标，勾选‘自动配置系统代理’，图标变红代表代理生效。"
      }
    ]
  },
  {
    "slug": "shadowrocket-rule-import",
    "title": "Shadowrocket 小火箭自定义分流规则与去广告过滤导入教程 | NetworkVPN.blog",
    "h1": "Shadowrocket 小火箭自定义分流与广告拦截进阶教程",
    "desc": "教会小火箭用户导入 ACL4SSR 精细化分流规则集，实现国内流量直连、流媒体分流解锁、屏蔽视频片头广告。",
    "clientName": "Shadowrocket Advanced",
    "category": "移动手机客户端",
    "date": "2027-01-18",
    "steps": [
      {
        "name": "第一步：获取精简版 ACL4SSR 规则文件",
        "detail": "复制开源社区维护的 ACL4SSR_Online_Full.conf 远程规则配置链接。"
      },
      {
        "name": "第二步：在小火箭中添加远程配置",
        "detail": "点击底部‘配置’-> 右上角‘+’号 -> 粘贴远程 conf 链接并点击下载。"
      },
      {
        "name": "第三步：应用并生效规则分流",
        "detail": "在配置文件列表中轻触刚下载的规则文件，选择‘使用配置’，小火箭将自动按域名分类走不同节点。"
      },
      {
        "name": "第四步：开启 HTTPS 解密与证书安装",
        "detail": "如需去除部分主流 App 广告，开启‘HTTPS解密’并生成 CA 证书，在 iOS 设置中完全信任根证书。"
      }
    ]
  },
  {
    "slug": "quantumult-x-beginner",
    "title": "Quantumult X (圈X) 零基础图文入门：重写、分流策略与节点导入 | NetworkVPN.blog",
    "h1": "Quantumult X (圈X) 零基础新手图文快速入门全解",
    "desc": "针对 iOS 平台高阶玩家的神器 Quantumult X，图文演示 UI 操作、资源解析器配置、策略组建立与分流规则导入。",
    "clientName": "Quantumult X",
    "category": "移动手机客户端",
    "date": "2027-01-19",
    "steps": [
      {
        "name": "第一步：在节点分栏添加服务器资源",
        "detail": "轻触右下角风车图标，在‘节点’一栏点击‘引用 (资源)’，粘贴机场提供的 SS/Vmess 订阅。"
      },
      {
        "name": "第二步：配置资源解析器 (Resource Parser)",
        "detail": "勾选资源解析器，圈X将自动把机场订阅转换成标准兼容节点格式。"
      },
      {
        "name": "第三步：构建策略组 (Policy Group)",
        "detail": "新建‘流媒体’、‘AI服务’与‘日常代理’策略组，分别绑定对应地区的专线节点。"
      },
      {
        "name": "第四步：开启 MitM 证书并启动代理",
        "detail": "开启 MitM 开关，在系统设置中信任证书，随后启动圈X主开关即可实现智能极速分流。"
      }
    ]
  },
  {
    "slug": "loon-client-setup",
    "title": "Loon 苹果全功能代理客户端配置与插件安装进阶教程 | NetworkVPN.blog",
    "h1": "Loon 客户端配置与一键插件中心上手指南",
    "desc": "详细解读 iOS 现代代理工具 Loon 的节点订阅、自动化策略组、Plugin 插件市场与极简 UI 使用技巧。",
    "clientName": "Loon (iOS)",
    "category": "移动手机客户端",
    "date": "2027-01-19",
    "steps": [
      {
        "name": "第一步：从外区 App Store 下载 Loon",
        "detail": "登录美区或港区 Apple ID 购买并安装 Loon 官方正版应用。"
      },
      {
        "name": "第二步：订阅管理中添加节点",
        "detail": "点击‘配置’->‘订阅’-> 点击右上角‘+’号，粘贴机场订阅并开启‘自动更新’。"
      },
      {
        "name": "第三步：安装社区实用插件 (Plugins)",
        "detail": "在‘插件’面板点击右上角‘+’号，导入 Netflix 解锁检测、YouTube 去广告等一键脚本插件。"
      },
      {
        "name": "第四步：启动全局路由分流",
        "detail": "返回主界面选择‘规则分流’模式，点击顶部连接开关完成环境配置。"
      }
    ]
  },
  {
    "slug": "surge-mac-ios",
    "title": "Surge 5 (Mac & iOS) 高端网络调试与规则分流实操教程 | NetworkVPN.blog",
    "h1": "Surge 5 高端网络调试与跨设备托管配置全书",
    "desc": "面向高端商务人士与开发者的专业网络工具 Surge 5 使用教程，涵盖增强模式、云端托管配置与全量网络监控。",
    "clientName": "Surge 5 (Mac / iOS)",
    "category": "高端专业工具",
    "date": "2027-01-20",
    "steps": [
      {
        "name": "第一步：安装 Surge 并配置主配置文件",
        "detail": "启动 Surge，选择导入或新建标准 Surge 配置档案，设定好通用端口与分流策略。"
      },
      {
        "name": "第二步：添加外部 Proxy Group 代理集合",
        "detail": "在 [Proxy Group] 中添加 policy-path 远程订阅链接，实现机场节点列表自动同步。"
      },
      {
        "name": "第三步：开启 Enhanced Mode 增强网卡模式",
        "detail": "开启 Mac 端增强模式，全局底层虚拟网卡直接接管所有系统网络栈，零延迟穿透。"
      },
      {
        "name": "第四步：开启云端 iCloud 多端同步",
        "detail": "将配置文件存储在 iCloud 云盘，实现 Mac 电脑与 iPhone 手机配置无缝自动同步。"
      }
    ]
  },
  {
    "slug": "openwrt-router-clash",
    "title": "OpenWrt 软路由安装 OpenClash 全屋局域网透明网关翻墙教程 | NetworkVPN.blog",
    "h1": "OpenWrt 软路由部署 OpenClash 全屋透明网关教程",
    "desc": "让家中电视、PS5/Xbox游戏机、iPad及全家人手机无需安装任何软件自动翻墙的软路由终极解决方案。",
    "clientName": "OpenClash for OpenWrt",
    "category": "路由器与网关",
    "date": "2027-01-20",
    "steps": [
      {
        "name": "第一步：在软路由后台安装 OpenClash ipk",
        "detail": "登录 LuCI 后台，上传 luci-app-openclash 插件及所有依赖库并完成安装。"
      },
      {
        "name": "第二步：下载对应 CPU 架构的内核 Core",
        "detail": "在 OpenClash 插件设置中，根据软路由芯片架构（x86-64 或 aarch64）在线下载最新 Meta 内核。"
      },
      {
        "name": "第三步：新建配置文件并粘贴订阅",
        "detail": "在‘配置订阅’中添加机场订阅 URL，运行模式推荐选择‘Fake-IP (TUN模式)’。"
      },
      {
        "name": "第四步：启动 OpenClash 透明代理",
        "detail": "保存并应用配置，此时局域网内所有连接该 WiFi 的设备均已具备无感科学上网能力。"
      }
    ]
  },
  {
    "slug": "passwall-openwrt-setup",
    "title": "OpenWrt 路由器 PassWall2 节点订阅与智能分流配置指南 | NetworkVPN.blog",
    "h1": "OpenWrt 路由器 PassWall2 节点订阅与极速分流配置",
    "desc": "解析轻量高效的 PassWall2 插件配置，通过 Xray/Sing-box 核心实现全屋路由器层面的节点负载均衡与防断流。",
    "clientName": "PassWall2 for OpenWrt",
    "category": "路由器与网关",
    "date": "2027-01-21",
    "steps": [
      {
        "name": "第一步：更新节点订阅列表",
        "detail": "进入 PassWall2‘节点订阅’，添加机场订阅地址并设置每天凌晨自动定时更新。"
      },
      {
        "name": "第二步：设置主分流节点与备用节点",
        "detail": "在‘基本设置’中设置 TCP 节点为优质专线，UDP 节点为低延迟游戏节点，开启故障自动转移。"
      },
      {
        "name": "第三步：DNS 模式选择 ChinaDNS-NG",
        "detail": "开启 ChinaDNS-NG 进行国内外分流防污染，国内域名由本地运营商解析，国外走远程安全代理。"
      },
      {
        "name": "第四步：保存并开启运行状态监控",
        "detail": "点击保存应用，在状态面板检查 Baidu 与 Google 连通性测试是否均为绿色延迟。"
      }
    ]
  },
  {
    "slug": "shadowsocks-windows-manual",
    "title": "Shadowsocks-Windows 原生客户端节点手动添加与PAC模式配置 | NetworkVPN.blog",
    "h1": "Shadowsocks-Windows 原生客户端极简使用指南",
    "desc": "传统经典 Shadowsocks-Windows 客户端的配置教程，适合仅需极简系统代理、不喜欢复杂规则界面的用户。",
    "clientName": "Shadowsocks-Windows",
    "category": "桌面电脑客户端",
    "date": "2027-01-21",
    "steps": [
      {
        "name": "第一步：下载原生绿色便携包",
        "detail": "从 GitHub 官方仓库下载 Shadowsocks-4.4.x.zip 便携包，解压即可运行无须安装。"
      },
      {
        "name": "第二步：扫描二维码或手动输入节点",
        "detail": "右键任务栏小飞机图标 -> 服务器 -> 添加服务器，输入节点 IP、端口、密码及加密算法。"
      },
      {
        "name": "第三步：系统代理模式切换为 PAC 模式",
        "detail": "右键选择‘系统代理模式’ -> ‘PAC 模式’，并点击‘PAC’ -> ‘从 GFWList 更新本地 PAC’。"
      },
      {
        "name": "第四步：开启代理与浏览器验证",
        "detail": "勾选‘启用系统代理’，打开 Chrome 访问 Google 即可畅快访问。"
      }
    ]
  },
  {
    "slug": "nekoray-windows-linux",
    "title": "NekoRay (Windows/Linux) 基于 Xray/Sing-box 跨平台客户端配置 | NetworkVPN.blog",
    "h1": "NekoRay 跨平台桌面客户端安装与系统配置指南",
    "desc": "为 Windows 与 Linux 用户打造的功能强大的现代客户端 NekoRay，支持全协议、Tun模式与多核心切换。",
    "clientName": "NekoRay (Windows & Linux)",
    "category": "桌面电脑客户端",
    "date": "2027-01-22",
    "steps": [
      {
        "name": "第一步：解压并初次启动选择核心",
        "detail": "下载 nekoray-windows64.zip，首次启动提示选择核心时，推荐选择 Sing-box 核心以获取更好性能。"
      },
      {
        "name": "第二步：分组中添加机场订阅",
        "detail": "点击‘分组’ -> ‘新建分组’，类型选择‘订阅’，粘贴机场订阅 URL 并点击更新。"
      },
      {
        "name": "第三步：右键激活节点并启动",
        "detail": "在节点列表中右键点击任意节点选择‘设为活动服务器’。"
      },
      {
        "name": "第四步：开启系统代理或 Tun 模式",
        "detail": "勾选软件顶部‘系统代理’开关，或开启‘Tun 模式’实现全系统无死角透明转发。"
      }
    ]
  },
  {
    "slug": "v2rayng-battery-optimization",
    "title": "v2rayNG 手机端后台息屏防杀保活与分应用代理技巧 | NetworkVPN.blog",
    "h1": "v2rayNG 安卓后台防杀保活与分应用代理实操",
    "desc": "彻底解决国产安卓手机（MIUI/ColorOS/OriginOS）在息屏几分钟后代理自动断连的问题，并指导按应用选择分流。",
    "clientName": "v2rayNG Advanced",
    "category": "移动手机客户端",
    "date": "2027-01-22",
    "steps": [
      {
        "name": "第一步：在系统设置中解除电池优化",
        "detail": "长按 v2rayNG 图标进入应用信息 ->‘省电策略’选择‘无限制’，允许自启动与关联启动。"
      },
      {
        "name": "第二步：多任务后台上锁",
        "detail": "呼出安卓最近任务列表，长按或向下拉动 v2rayNG 卡片，点击锁定小锁图标。"
      },
      {
        "name": "第三步：配置‘分应用代理 (Per-App Proxy)’",
        "detail": "在 v2rayNG 左侧菜单进入‘设置’，勾选‘分应用代理’，仅勾选浏览器、YouTube、Twitter，其他国内 App 走直连。"
      },
      {
        "name": "第四步：开启常驻通知栏",
        "detail": "开启常驻通知，保证安卓前台服务始终处于高优先级状态，彻底告别息屏掉线。"
      }
    ]
  },
  {
    "slug": "clash-meta-alpha-android",
    "title": "Clash Meta for Android (CMFA) 深入调优与覆写配置教程 | NetworkVPN.blog",
    "h1": "Clash Meta for Android 深度调优与配置覆写全景",
    "desc": "指导手机端高级玩家利用覆写规则 (Override) 定制专属节点排序、自定义延迟测试间隔与 DNS 缓存优化。",
    "clientName": "CMFA Alpha",
    "category": "移动手机客户端",
    "date": "2027-01-23",
    "steps": [
      {
        "name": "第一步：更新至最新 Meta 内核版本",
        "detail": "在 CMFA 设置关于中确认内核为 Mihomo / Clash.Meta 最新稳定版。"
      },
      {
        "name": "第二步：开启‘追加配置覆写’功能",
        "detail": "进入配置页面，点击右上角设置，开启‘覆写’功能以注入自定义参数。"
      },
      {
        "name": "第三步：优化自动测速与容灾间隔",
        "detail": "将 auto-test 自动测试间隔由默认 300 秒调至 600 秒，减少后台电量消耗与多余流量开销。"
      },
      {
        "name": "第四步：开启 IPv6 入站拦截保护",
        "detail": "勾选拦截 IPv6 泄漏开关，防止运营商原生 IPv6 暴露真实地理位置。"
      }
    ]
  },
  {
    "slug": "linux-ubuntu-clash-terminal",
    "title": "Ubuntu / Debian Linux 终端环境命令行代理配置全攻略 | NetworkVPN.blog",
    "h1": "Linux (Ubuntu/Debian) 终端命令行代理极速配置指南",
    "desc": "专为程序员与服务器运维打造的 Linux 命令行代理教程，让 apt-get、curl、wget 与 git 在终端极速翻墙。",
    "clientName": "Linux Terminal Proxy",
    "category": "开发者与终端",
    "date": "2027-01-23",
    "steps": [
      {
        "name": "第一步：部署命令行轻量级 Mihomo/Clash",
        "detail": "在 Linux 服务器或虚拟机下载 mihomo linux-amd64 二进制文件赋予执行权限并放入 /usr/local/bin。"
      },
      {
        "name": "第二步：下载机场 YAML 配置文件",
        "detail": "使用 curl -L -o ~/.config/mihomo/config.yaml \"你的订阅链接\" 下载配置文件。"
      },
      {
        "name": "第三步：使用 systemd 守护进程运行",
        "detail": "编写 mihomo.service 文件并执行 systemctl enable --now mihomo，实现开机后台自动静默启动。"
      },
      {
        "name": "第四步：在 .bashrc 中配置 export http_proxy",
        "detail": "在 ~/.bashrc 末尾添加 export http_proxy=\"http://127.0.0.1:7890\"，source 生效后 curl ipinfo.io 验证出海 IP。"
      }
    ]
  },
  {
    "slug": "docker-clash-headless",
    "title": "Docker 容器环境下部署 Headless 无头 Clash 代理服务 | NetworkVPN.blog",
    "h1": "Docker 容器环境无头部署 Clash 与 Web 仪表盘教程",
    "desc": "在 NAS、软路由或家庭内网 Linux 主机上使用 Docker 一键运行 Clash 容器并挂载 Yacd 可视化网页控制台。",
    "clientName": "Docker Clash Headless",
    "category": "开发者与终端",
    "date": "2027-01-24",
    "steps": [
      {
        "name": "第一步：编写 docker-compose.yml 文件",
        "detail": "创建包含 mihomo 镜像与 yacd-meta 网页前端的 docker-compose 配置文件并映射 7890 与 9090 端口。"
      },
      {
        "name": "第二步：挂载本地 config.yaml 订阅",
        "detail": "将机场生成的配置文件存放在 ./config/config.yaml 并通过卷挂载至容器内对应路径。"
      },
      {
        "name": "第三步：执行 docker compose up -d 启动",
        "detail": "执行拉取镜像并在后台启动容器，检查容器日志确保核心正常加载所有专线节点。"
      },
      {
        "name": "第四步：访问本地网页控制台切换节点",
        "detail": "浏览器打开 http://内网IP:9090 即可在优雅的 Web 界面上查看流量、测试延迟与随心切换节点。"
      }
    ]
  },
  {
    "slug": "apple-tv-clash-setup",
    "title": "Apple TV 配合小火箭/Surge/Loon 实现大屏 4K 电视翻墙教程 | NetworkVPN.blog",
    "h1": "Apple TV 大屏 4K 电视科学上网与家庭影院全攻略",
    "desc": "针对 tvOS 17 新增的第三方 VPN 原生支持，教会用户在 Apple TV 上直接运行小火箭或配合旁路网关享受 Netflix 4K。",
    "clientName": "Apple TV (tvOS)",
    "category": "大屏与家庭影音",
    "date": "2027-01-24",
    "steps": [
      {
        "name": "第一步：在 Apple TV App Store 登录外区账号",
        "detail": "切换 tvOS 账号为美区 Apple ID，在 App Store 直接搜索下载已支持 tvOS 的 Shadowrocket 或 Loon。"
      },
      {
        "name": "第二步：通过隔空投送或扫码导入订阅",
        "detail": "打开 Apple TV 上的客户端，使用同局域网 iPhone 打开 Safari 扫描屏幕二维码一键推送机场订阅。"
      },
      {
        "name": "第三步：选定优质解锁流媒体节点",
        "detail": "在节点列表中挑选支持 Netflix 跨区与 YouTube 4K 的低延迟专线节点（如微风网络或隐形人专线）。"
      },
      {
        "name": "第四步：开启代理并畅享家庭影院",
        "detail": "连接成功后，直接打开 Apple TV 内置的 YouTube、Netflix 或 Disney+，4K 超高清秒开无卡顿。"
      }
    ]
  },
  {
    "slug": "switch-ps5-game-proxy",
    "title": "PS5 / Nintendo Switch 主机联机加速与代理热点共享教程 | NetworkVPN.blog",
    "h1": "PS5 / Switch 游戏主机联机加速与热点代理共享教程",
    "desc": "解决主机游戏下载慢、商店打不开、联机 NAT 类型为 Strict (严格) 报错的问题，电脑/手机一键共享代理给主机。",
    "clientName": "Console Gaming Proxy",
    "category": "游戏主机联机",
    "date": "2027-01-25",
    "steps": [
      {
        "name": "第一步：在电脑端 Clash 开启‘允许局域网连接’",
        "detail": "打开 Clash Verge，在设置中勾选‘Allow LAN (允许局域网连接)’，并记录电脑本机的局域网 IP（如 192.168.1.100）及端口 7890。"
      },
      {
        "name": "第二步：让电脑与游戏主机处于同一 WiFi 下",
        "detail": "确保 PS5 或 Switch 连接与电脑相同的家庭无线路由器 5G 频段 WiFi。"
      },
      {
        "name": "第三步：修改主机网络高级设置中的代理服务器",
        "detail": "在 PS5/Switch 网络连接设置中，将‘Proxy 服务器’从‘不使用’改为‘使用’，填入电脑 IP 及端口 7890。"
      },
      {
        "name": "第四步：测试网络连接与商店下载",
        "detail": "在主机上执行网络测试，PS Store 与 Nintendo eShop 秒加载，数字版游戏满速全带宽下载。"
      }
    ]
  },
  {
    "slug": "git-command-proxy",
    "title": "Git 命令行通过代理加速 GitHub Clone 与 Push 的终极配置 | NetworkVPN.blog",
    "h1": "Git 命令行通过代理加速 GitHub 代码拉取终极指南",
    "desc": "手把手指导程序员为 Git 设置 Socks5/HTTP 本地代理，彻底告别 Failed to connect to github.com 报错与克隆龟速。",
    "clientName": "Git CLI Accelerator",
    "category": "开发者与终端",
    "date": "2027-01-25",
    "steps": [
      {
        "name": "第一步：确定本地代理客户端端口",
        "detail": "确认你本地运行的 Clash 默认监听端口（通常 HTTP 为 7890，Socks5 为 7890 或 7891）。"
      },
      {
        "name": "第二步：配置仅对 github.com 生效的精准代理",
        "detail": "运行命令：git config --global http.https://github.com.proxy \"http://127.0.0.1:7890\"，避免影响国内 Gitee 代码托管。"
      },
      {
        "name": "第三步：配置 SSH 协议的 ProxyCommand (可选)",
        "detail": "如使用 git@github.com SSH 克隆，在 ~/.ssh/config 中加入 ProxyCommand connect -H 127.0.0.1:7890 %h %p。"
      },
      {
        "name": "第四步：测试 clone 速度",
        "detail": "执行 git clone 大型开源仓库测试，下载速率从几 KB/s 跃升至数十 MB/s。"
      }
    ]
  },
  {
    "slug": "pip-conda-npm-proxy",
    "title": "Python pip、Conda 与 Node.js npm 开发者命令行代理加速设置 | NetworkVPN.blog",
    "h1": "Python pip、Conda 与 npm 命令行包管理器代理配置全解",
    "desc": "程序员开发必备：为 pip、conda、npm、yarn 及 pnpm 配置本地代理，解决境外依赖包安装超时失联痛点。",
    "clientName": "Dev Package Managers Proxy",
    "category": "开发者与终端",
    "date": "2027-01-26",
    "steps": [
      {
        "name": "第一步：为 Python pip 设置全局代理",
        "detail": "修改 ~/.pip/pip.conf，加入 [global] proxy = http://127.0.0.1:7890，pip install 极速下载海外大模型库。"
      },
      {
        "name": "第二步：为 Anaconda / Miniconda 设置代理",
        "detail": "编辑 ~/.condarc 文件，配置 proxy_servers 字段指向本地 7890 端口。"
      },
      {
        "name": "第三步：为 npm / pnpm / yarn 配置网络代理",
        "detail": "执行 npm config set proxy http://127.0.0.1:7890 与 npm config set https-proxy http://127.0.0.1:7890。"
      },
      {
        "name": "第四步：在终端验证安装速度",
        "detail": "尝试安装 PyTorch 或 Node 大型依赖，网络连接稳定，再无 Connection Reset 报错。"
      }
    ]
  },
  {
    "slug": "telegram-mtproto-proxy",
    "title": "Telegram 电报内置 Socks5 / MTProto 代理设置与直连技巧 | NetworkVPN.blog",
    "h1": "Telegram 电报内置 Socks5 与直连代理设置全攻略",
    "desc": "教会用户在手机与电脑电报客户端内配置独立 Socks5 代理，实现即使关闭系统全局代理，Telegram 依然全天候后台实时接收推送消息。",
    "clientName": "Telegram MTProto / Socks5",
    "category": "独立应用代理",
    "date": "2027-01-26",
    "steps": [
      {
        "name": "第一步：打开 Telegram 数据与存储设置",
        "detail": "进入 Telegram 设置 ->‘数据与存储 (Data and Storage)’-> 滑到底部点击‘代理设置 (Proxy Settings)’。"
      },
      {
        "name": "第二步：添加 SOCKS5 代理参数",
        "detail": "点击‘添加代理’，类型选择 SOCKS5，服务器填 127.0.0.1，端口填 7890（对应 Clash 本地端口）。"
      },
      {
        "name": "第三步：开启‘用于通话’并保持连接",
        "detail": "勾选开启代理开关，连接状态变为‘已连接 (Connected)’且显示微小延迟。"
      },
      {
        "name": "第四步：后台独立收发消息体验",
        "detail": "此时即使系统代理开关处于关闭状态，Telegram 仍可独立通过本地代理端口收发聊天与视频媒体。"
      }
    ]
  },
  {
    "slug": "subconverter-self-host",
    "title": "Subconverter 订阅转换工具本地部署与节点转换实战教程 | NetworkVPN.blog",
    "h1": "Subconverter 订阅转换工具私有化本地部署教程",
    "desc": "揭开公共订阅转换网站泄露机场节点密码的黑幕，教您使用 Docker 在本地安全部署属于自己的开源订阅转换服务。",
    "clientName": "Subconverter Self-hosted",
    "category": "高级网络工具",
    "date": "2027-01-27",
    "steps": [
      {
        "name": "第一步：了解公共转换站的盗用风险",
        "detail": "公共在线转换站站长能够完全截获你的订阅 URL 与所有节点密钥，私有化部署是保护账号唯一途径。"
      },
      {
        "name": "第二步：拉取 subconverter 官方 Docker 镜像",
        "detail": "运行命令：docker run -d --name subconverter -p 25500:25500 tindy2013/subconverter:latest 启动本地转换引擎。"
      },
      {
        "name": "第三步：通过本地 API 进行转换调用",
        "detail": "在浏览器访问 http://127.0.0.1:25500/sub?target=clash&url=你的订阅链接，生成本地安全转换结果。"
      },
      {
        "name": "第四步：导入客户端并设置定时自动更新",
        "detail": "将该本地链接放入 Clash，节点既享精细化分流，又 100% 杜绝密码泄漏给第三方。"
      }
    ]
  },
  {
    "slug": "chrome-switchyomega",
    "title": "Chrome / Edge 浏览器配合 Proxy SwitchyOmega 插件精准分流设置 | NetworkVPN.blog",
    "h1": "Chrome 浏览器 SwitchyOmega 扩展插件精准分流实操",
    "desc": "指导 PC 用户利用浏览器扩展仅在指定网页开启代理，无需开启操作系统全局代理，工作娱乐互不干扰。",
    "clientName": "Proxy SwitchyOmega",
    "category": "桌面电脑客户端",
    "date": "2027-01-27",
    "steps": [
      {
        "name": "第一步：在扩展商店安装 SwitchyOmega",
        "detail": "从 Chrome 网上应用店或 Edge 扩展商店安装 Proxy SwitchyOmega 插件。"
      },
      {
        "name": "第二步：新建本地代理情景模式",
        "detail": "新建情景模式命名为‘LocalProxy’，协议选 HTTP/SOCKS5，服务器填 127.0.0.1，端口填 7890。"
      },
      {
        "name": "第三步：配置‘自动切换’与 GFWList 规则",
        "detail": "新建自动切换规则，导入 AutoProxy 在线规则列表，实现仅访问被墙名单时才启用代理。"
      },
      {
        "name": "第四步：点击插件图标切换为‘自动切换’",
        "detail": "浏览器右上角圆圈图标变为蓝色，国内网页直连秒开，国外被封网站自动借道代理。"
      }
    ]
  },
  {
    "slug": "udp-nat-type-gaming",
    "title": "机场节点 UDP FullCone NAT 测试与外服射击游戏延迟优化教程 | NetworkVPN.blog",
    "h1": "机场节点 UDP FullCone NAT 深度测试与联机优化教程",
    "desc": "详解 Apex 英雄、使命召唤、瓦罗兰特等外服射击游戏对 NAT 类型的严苛要求，如何测试机场是否支持 UDP FullCone。",
    "clientName": "UDP NAT Optimization",
    "category": "游戏主机联机",
    "date": "2027-01-28",
    "steps": [
      {
        "name": "第一步：理解 FullCone NAT 对联机的重要性",
        "detail": "Strict 严格型 NAT 会导致无法加入好友房间或开麦无声，FullCone NAT (NAT 1/2) 能够保证端对端顺畅直连。"
      },
      {
        "name": "第二步：使用 NatTypeTester 工具压测节点",
        "detail": "在 Windows 下载开源 NatTypeTester 工具，代理软件开启 Tun 模式测试 UDP 响应类型。"
      },
      {
        "name": "第三步：在客户端中开启 UDP 代理支持",
        "detail": "在 Clash 配置中确认 udp: true 处于开启状态，优选具备专线 IPLC 架构的低丢包节点（如闪跃 FlashLeap）。"
      },
      {
        "name": "第四步：进入游戏验证延迟与连通状态",
        "detail": "启动游戏排位赛，Ping 值稳定在 30-40ms 且游戏内开麦通话无延迟回音。"
      }
    ]
  },
  {
    "slug": "bypass-company-school-firewall",
    "title": "校园网与企业内网环境代理穿透与端口复用实战技巧 | NetworkVPN.blog",
    "h1": "校园网与企业深层内网环境代理穿透与防拦截实操",
    "desc": "针对高校教育网深层认证及企业深信服防火墙阻断翻墙协议的场景，教您利用 TLS 443 伪装与 WebSocket 穿透防火墙。",
    "clientName": "Intranet Penetration & Bypass",
    "category": "高级网络工具",
    "date": "2027-01-28",
    "steps": [
      {
        "name": "第一步：分析内网阻断原理与封锁端口",
        "detail": "企业与高校防火墙通常直接阻断非 80/443 的非常规出站端口，且对明文 SS 握手特征直接 RST 拦截。"
      },
      {
        "name": "第二步：选择标准 443 端口的 Trojan 或 VLESS 节点",
        "detail": "在机场后台挑选端口为 443 的 Trojan/VLESS+XTLS 节点，流量特征与正常网购 HTTPS 访问完全一致。"
      },
      {
        "name": "第三步：开启客户端 TLS 证书指纹伪装 (uTLS)",
        "detail": "在客户端配置中将 client-fingerprint 设置为 chrome，完全模仿真实 Chrome 浏览器的 TLS Client Hello 握手。"
      },
      {
        "name": "第四步：开启本地 Fake-IP 模式绕过内网 DNS 劫持",
        "detail": "利用 Clash Tun 模式将 DNS 查询劫持至内置虚拟 Fake-IP 栈，绕过校园网本地 DNS 污染，顺利穿透连通外网。"
      }
    ]
  }
];
