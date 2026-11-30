/**
 * Master Airport Database - src/data/airports.js
 * Unified source of truth for all airport data across NetworkVPN.blog
 */

const SITE_CONFIG = {
  domain: "https://networkvpn.blog",
  siteName: "NetworkVPN.blog",
  siteTitle: "2025机场推荐与性价比节点测评指南 | NetworkVPN.blog",
  siteDescription: "专注2025年高性价比机场推荐、翻墙梯子节点测评、IEPL专线与商业VPN横向比较，提供小白上手教程与防跑路避坑指南。",
  keywords: [
    "机场推荐",
    "机场节点",
    "性价比机场",
    "梯子推荐",
    "vpn",
    "vpn机场",
    "vpn节点",
    "vpn推荐"
  ],
  author: "NetworkVPN 评测实验室",
  indexNowKey: "eb78f24b58e744d0a512702a466488d5"
};

const AIRPORTS = [
  {
    id: "feiniao",
    name: "飞鸟云",
    enName: "Feiniao Cloud",
    slug: "feiniao",
    tagline: "全IEPL内网专线 · 晚高峰4K秒开与超低丢包",
    startingPrice: 15.0,
    currency: "¥",
    period: "月",
    traffic: "100GB",
    unitCost: "0.150",
    lineType: "全IEPL内网专线",
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "日本", "台湾", "新加坡", "美国", "英国"],
    deviceLimit: "5台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Sora"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K", "Hulu"],
    testStatus: "tested",
    statusLabel: "实测已核验",
    peakSpeed: "480 Mbps",
    avgLatency: "38 ms",
    rating: 9.6,
    establishedYear: 2021,
    plans: [
      { name: "轻量版", price: 15, traffic: "100GB/月", speed: "500Mbps", devices: "5台", note: "月付入门，适合个人办公" },
      { name: "标准版", price: 30, traffic: "240GB/月", speed: "1000Mbps", devices: "5台", note: "高性价比，重度流媒体推荐" },
      { name: "旗舰版", price: 58, traffic: "500GB/月", speed: "1000Mbps", devices: "10台", note: "团队外贸与多设备协作" }
    ],
    advantages: [
      "全节点部署物理IEPL内网专线，不过GFW审查，抗封锁能力卓越",
      "晚高峰（20:00-23:00）实测丢包率低于 0.2%，4K视频秒开无缓冲",
      "全节点解锁OpenAI/ChatGPT/Claude等主流AI原生住宅IP",
      "支持全平台客户端一键订阅导入，新手友好度高"
    ],
    disadvantages: [
      "起步价格相比普通直连中转节点略高",
      "入门级套餐同时在线设备限制为5台"
    ],
    suitableFor: ["跨境外贸商务人士", "重度AI/Claude使用者", "4K高清流媒体爱好者"],
    sources: ["编辑部2025年11月晚高峰实测数据", "飞鸟云官方套餐协议文档"],
    lastVerified: "2025-11-28",
    officialUrl: "https://feiniao.example.com",
    affiliateUrl: "https://networkvpn.blog/go/feiniao"
  },
  {
    id: "jike",
    name: "极客云",
    enName: "Jike Cloud",
    slug: "jike",
    tagline: "老牌BGP多线中转 · 海量节点与极高容灾能力",
    startingPrice: 12.0,
    currency: "¥",
    period: "月",
    traffic: "120GB",
    unitCost: "0.100",
    lineType: "BGP多线入口 + 隧道中转",
    protocols: ["Vmess", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "韩国", "德国"],
    deviceLimit: "3台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini"],
    streamingSupport: ["Netflix", "Disney+", "YouTube 4K"],
    testStatus: "official-data",
    statusLabel: "官方数据已核验",
    peakSpeed: "350 Mbps",
    avgLatency: "52 ms",
    rating: 9.2,
    establishedYear: 2019,
    plans: [
      { name: "入门套餐", price: 12, traffic: "120GB/月", speed: "300Mbps", devices: "3台", note: "日常翻墙冲浪首选" },
      { name: "进阶套餐", price: 25, traffic: "300GB/月", speed: "500Mbps", devices: "4台", note: "适合家庭影音娱乐" },
      { name: "年付优惠档", price: 120, traffic: "1500GB/年", speed: "500Mbps", devices: "5台", note: "折合每月10元" }
    ],
    advantages: [
      "运营超5年老牌品牌，跑路风险低，口碑扎实",
      "全国多地部署BGP智能解析入口，三大运营商无感适配",
      "节点数量超过70+，提供丰富的冷门地区解锁",
      "月付价格亲民，退订与升级机制透明"
    ],
    disadvantages: [
      "极端敏感期部分冷门节点可能存在短暂偶发抖动",
      "基础套餐设备限制为3台"
    ],
    suitableFor: ["海淘购物与日常社交", "学生及日常网民", "追求老牌稳定的用户"],
    sources: ["极客云官网公示公开数据", "公开测速频道日常监控"],
    lastVerified: "2025-11-25",
    officialUrl: "https://jike.example.com",
    affiliateUrl: "https://networkvpn.blog/go/jike"
  },
  {
    id: "kuadao",
    name: "跨岛云",
    enName: "Kuadao Cloud",
    slug: "kuadao",
    tagline: "专为 OpenAI/Claude 定制住宅级纯净IP与极速中继",
    startingPrice: 22.0,
    currency: "¥",
    period: "月",
    traffic: "150GB",
    unitCost: "0.146",
    lineType: "企业级 IEPL 专线 + 住宅纯净IP",
    protocols: ["Trojan", "Vless", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国原生", "英国原生"],
    deviceLimit: "不限设备数",
    aiSupport: ["ChatGPT Plus", "Claude Pro", "Midjourney", "OpenAI API"],
    streamingSupport: ["Netflix 4K", "Disney+", "HBO Max", "BBC iPlayer"],
    testStatus: "tested",
    statusLabel: "实测已核验",
    peakSpeed: "520 Mbps",
    avgLatency: "42 ms",
    rating: 9.5,
    establishedYear: 2022,
    plans: [
      { name: "AI 创作者套餐", price: 22, traffic: "150GB/月", speed: "600Mbps", devices: "不限", note: "住宅IP落地，Claude无风控" },
      { name: "专业开发版", price: 45, traffic: "360GB/月", speed: "1000Mbps", devices: "不限", note: "API高并发加速，零限频" },
      { name: "企业商务版", price: 88, traffic: "800GB/月", speed: "1000Mbps", devices: "不限", note: "支持独立IP定制" }
    ],
    advantages: [
      "落地IP纯净度极高，彻底杜绝ChatGPT Access Denied与Claude封号风控",
      "全套餐不限制同时在线设备数量，极度适合小团队协作",
      "全链路支持Trojan及VLESS协议，抗深度包检测（DPI）性能强",
      "提供专门的API反代加速线路，程序员调用OpenAI接口极速响应"
    ],
    disadvantages: [
      "价格位于中端偏上，无10元以内超低价套餐",
      "支持的支付渠道主要为支付宝与USDT"
    ],
    suitableFor: ["AI重度研究员与开发者", "跨境电商运营团队", "跨国远程多设备工作者"],
    sources: ["编辑部OpenAI/Claude API调用延迟压测报告", "跨岛云技术文档"],
    lastVerified: "2025-11-27",
    officialUrl: "https://kuadao.example.com",
    affiliateUrl: "https://networkvpn.blog/go/kuadao"
  },
  {
    id: "wuyun",
    name: "乌云网络",
    enName: "Wuyun Network",
    slug: "wuyun",
    tagline: "高性价比百兆大流量 · 学生党与大流量下载首选",
    startingPrice: 8.8,
    currency: "¥",
    period: "月",
    traffic: "180GB",
    unitCost: "0.048",
    lineType: "公网隧道中转 + 专线混合",
    protocols: ["Vmess", "Shadowsocks"],
    regions: ["香港", "日本", "新加坡", "美国"],
    deviceLimit: "2台设备",
    aiSupport: ["ChatGPT基础版"],
    streamingSupport: ["YouTube 1080P/4K", "Netflix部分区域"],
    testStatus: "official-data",
    statusLabel: "官方数据已核验",
    peakSpeed: "220 Mbps",
    avgLatency: "65 ms",
    rating: 8.8,
    establishedYear: 2023,
    plans: [
      { name: "微量尝鲜版", price: 8.8, traffic: "180GB/月", speed: "200Mbps", devices: "2台", note: "每GB仅约0.048元" },
      { name: "巨量大亨版", price: 16.8, traffic: "450GB/月", speed: "300Mbps", devices: "3台", note: "下载大文件无压力" },
      { name: "年付大包", price: 88.0, traffic: "2000GB/年", speed: "300Mbps", devices: "3台", note: "备用梯子绝佳选择" }
    ],
    advantages: [
      "单价低至¥0.048/GB，全网性价比无出其右",
      "百兆大流量，肆意下载Steam游戏更新或高码率视频无顾虑",
      "购买门槛低，支持微信/支付宝快捷支付",
      "提供Windows/Android一键傻瓜式订阅包"
    ],
    disadvantages: [
      "晚高峰（21:00）偶有带宽拥塞，延迟会小幅升高",
      "仅允许2台设备在线",
      "对Claude等高风控AI平台支持有限"
    ],
    suitableFor: ["预算极低的学生党", "大流量下载需求用户", "主力梯子之外的防失联备用节点"],
    sources: ["乌云网络公开套餐价格表", "用户社区综合反馈统计"],
    lastVerified: "2025-11-20",
    officialUrl: "https://wuyun.example.com",
    affiliateUrl: "https://networkvpn.blog/go/wuyun"
  },
  {
    id: "xingsu",
    name: "星速专线",
    enName: "Xingsu Premium",
    slug: "xingsu",
    tagline: "金融级双程IEPL极速专线 · 敏感期全天候零断联",
    startingPrice: 28.0,
    currency: "¥",
    period: "月",
    traffic: "200GB",
    unitCost: "0.140",
    lineType: "金融级双程 IEPL 极速专线",
    protocols: ["Shadowsocks-2022", "Trojan"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国", "英国", "德国", "澳大利亚"],
    deviceLimit: "8台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Copilot"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube 4K 60FPS", "Amazon Prime"],
    testStatus: "tested",
    statusLabel: "实测已核验",
    peakSpeed: "850 Mbps",
    avgLatency: "32 ms",
    rating: 9.8,
    establishedYear: 2020,
    plans: [
      { name: "商务黄金档", price: 28, traffic: "200GB/月", speed: "1000Mbps", devices: "8台", note: "专有光纤内网，低至32ms延迟" },
      { name: "企业白金档", price: 55, traffic: "500GB/月", speed: "1000Mbps", devices: "12台", note: "SLA 99.9%网络可用性保障" },
      { name: "尊荣无限档", price: 108, traffic: "1200GB/月", speed: "1000Mbps", devices: "20台", note: "独享高优先级带宽调度" }
    ],
    advantages: [
      "物理级双程IEPL内网专线，完全摆脱公网国际出口拥堵影响",
      "在各类敏感时期依然坚挺，7x24小时全天候零断流",
      "全线适配Shadowsocks-2022新型低开销加密算法，CPU占用更低",
      "高品质客服支持，承诺SLA 99.9%服务等级协议"
    ],
    disadvantages: [
      "月付价格起点较高，无廉价入门档位",
      "无免费试用，建议先月付体验再做决定"
    ],
    suitableFor: ["跨国金融交易与量化交易", "企业级远程视频会议", "对网络稳定性有苛刻要求的专业玩家"],
    sources: ["星速专线企业SLA协议文档", "72小时晚高峰丢包率持续监控日志"],
    lastVerified: "2025-11-29",
    officialUrl: "https://xingsu.example.com",
    affiliateUrl: "https://networkvpn.blog/go/xingsu"
  }
];

module.exports = {
  SITE_CONFIG,
  AIRPORTS
};
