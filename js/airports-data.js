/**
 * Airport Database - NetworkVPN.blog
 * Standardized data source for comparison and filtering
 */
const AIRPORTS_DATA = [
  {
    id: "feiniao",
    name: "飞鸟云 (Feiniao Cloud)",
    slug: "feiniao",
    tagline: "全IEPL内网专线 · 晚高峰稳定 4K 秒开",
    startingPrice: 15.0,
    currency: "¥",
    period: "月",
    traffic: "100GB",
    unitCost: "0.15",
    lineType: "全IEPL内网专线",
    protocols: ["Shadowsocks", "Trojan"],
    regions: ["香港", "日本", "台湾", "新加坡", "美国", "英国"],
    deviceLimit: "5台设备",
    aiSupport: ["ChatGPT", "Claude", "Gemini", "Sora"],
    streamingSupport: ["Netflix 4K", "Disney+", "YouTube Premium", "Hulu"],
    testStatus: "tested",
    statusLabel: "实测已核验",
    peakSpeed: "480 Mbps",
    avgLatency: "38 ms",
    advantages: [
      "全节点采用优质IEPL物理内网专线，不过GFW防火墙",
      "晚高峰（20:00-23:00）速率稳定，零丢包率",
      "全解锁OpenAI/Claude等主流AI工具官方原生IP",
      "支持全平台客户端一键导入配置"
    ],
    disadvantages: [
      "起步价格较普通直连节点略高",
      "基础套餐设备限制为5台"
    ],
    suitableFor: ["跨境外贸商务", "AI开发与重度办公", "4K高清流媒体用户"],
    reviewUrl: "review/feiniao/index.html",
    airportUrl: "airport/feiniao/index.html"
  },
  {
    id: "jike",
    name: "极客云 (Jike Cloud)",
    slug: "jike",
    tagline: "老牌BGP多线中转 · 海量节点极速容灾",
    startingPrice: 12.0,
    currency: "¥",
    period: "月",
    traffic: "120GB",
    unitCost: "0.10",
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
    advantages: [
      "老牌稳定运营5年以上，信誉口碑优秀",
      "入口具备全国BGP多线智能容灾，电信/联通/移动适配好",
      "节点数量超过70+，覆盖冷门地区与主流国家",
      "月付门槛低，支持灵活升降级"
    ],
    disadvantages: [
      "极端敏感期部分冷门节点可能出现短暂抖动",
      "不提供不限时大流量包"
    ],
    suitableFor: ["日常网络冲浪", "海淘网购与社交媒体", "兼顾预算与稳定性的用户"],
    reviewUrl: "review/jike/index.html",
    airportUrl: "airport/jike/index.html"
  },
  {
    id: "kuadao",
    name: "跨岛云 (Kuadao Cloud)",
    slug: "kuadao",
    tagline: "针对 OpenAI/Claude 定制住宅级纯净IP专线",
    startingPrice: 22.0,
    currency: "¥",
    period: "月",
    traffic: "150GB",
    unitCost: "0.146",
    lineType: "企业级 IEPL 专线 + 纯净住宅IP落地",
    protocols: ["Trojan", "Vless", "Shadowsocks"],
    regions: ["香港", "台湾", "日本", "新加坡", "美国原生", "英国原生"],
    deviceLimit: "不限设备数",
    aiSupport: ["ChatGPT Plus", "Claude Pro", "Midjourney", "OpenAI API"],
    streamingSupport: ["Netflix 4K", "Disney+", "HBO Max", "BBC iPlayer"],
    testStatus: "tested",
    statusLabel: "实测已核验",
    peakSpeed: "520 Mbps",
    avgLatency: "42 ms",
    advantages: [
      "极高纯净度落地IP，完美解决ChatGPT 1020/Access Denied报错",
      "不限制在线设备数量，适合团队多设备协作",
      "全系Trojan及最新Vless协议支持，抗封锁能力强",
      "支持定制企业独享专线与固定IP出口"
    ],
    disadvantages: [
      "价格定位中高端，不支持单月10元以下套餐",
      "仅接受支付宝与USDT支付"
    ],
    suitableFor: ["AI研究员与程序员", "外贸跨境电商店铺管理", "多设备重度工作者"],
    reviewUrl: "review/kuadao/index.html",
    airportUrl: "airport/kuadao/index.html"
  },
  {
    id: "wuyun",
    name: "乌云网络 (Wuyun Network)",
    slug: "wuyun",
    tagline: "高性价比百兆大流量 · 学生党与下载党备选",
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
    advantages: [
      "每GB单价仅约0.048元，全网性价比前列",
      "起步价格不足10元，适合作为主力或紧急备用梯子",
      "大流量满足Steam下载、GitHub克隆及日常高清视频",
      "官网提供多端一键订阅包"
    ],
    disadvantages: [
      "晚高峰（21:00）偶有带宽挤占限速现象",
      "仅允许2台设备同时在线",
      "Claude网页端偶有风控提示"
    ],
    suitableFor: ["预算有限的学生党", "轻度偶尔查资料用户", "备用第二梯子"],
    reviewUrl: "review/wuyun/index.html",
    airportUrl: "airport/wuyun/index.html"
  },
  {
    id: "xingsu",
    name: "星速专线 (Xingsu Premium)",
    slug: "xingsu",
    tagline: "金融级双程IEPL专线 · 敏感期全天候零断联",
    startingPrice: 28.0,
    currency: "¥",
    period: "月",
    traffic: "200GB",
    unitCost: "0.14",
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
    advantages: [
      "专有物理光纤内网专线直达，物理延迟逼近理论极限",
      "重大节假日与敏感时期持续稳定，无惧国际出口波动",
      "全面部署最新SS-2022高加密低开销协议",
      "7×24小时专属技术工单与SLA 99.9%保障"
    ],
    disadvantages: [
      "套餐单价较高，无超廉价入门档",
      "没有退款保障政策（需先试用小周期）"
    ],
    suitableFor: ["跨境金融投资交易", "远程跨国视频会议", "追求极致稳定性的技术极客"],
    reviewUrl: "review/xingsu/index.html",
    airportUrl: "airport/xingsu/index.html"
  }
];
