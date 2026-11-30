export interface Plan {
  name: string;
  price: number;
  traffic: string;
  speed: string;
  devices: string;
  note: string;
}

export interface Airport {
  id: string;
  name: string;
  enName?: string;
  slug: string;
  tagline: string;
  startingPrice: number;
  currency: string;
  period: string;
  traffic: string;
  unitCost: string;
  lineType: string;
  protocols: string[];
  regions: string[];
  deviceLimit: string;
  aiSupport: string[];
  streamingSupport: string[];
  testStatus: string;
  statusLabel: string;
  peakSpeed: string;
  avgLatency: string;
  rating: number;
  coupon?: string | null;
  affUrl: string;
  establishedYear: number;
  plans: Plan[];
  advantages: string[];
  disadvantages: string[];
  suitableFor: string[];
  sources: string[];
  lastVerified: string;
}

export const SITE_CONFIG = {
  "domain": "https://networkvpn.blog",
  "siteName": "NetworkVPN.blog",
  "siteTitle": "2027机场推荐与性价比节点测评指南 | NetworkVPN.blog",
  "siteDescription": "专注2027年高性价比机场推荐、翻墙梯子节点测评、IEPL专线与商业VPN横向比较，提供小白上手教程与防跑路避坑指南。",
  "keywords": [
    "机场推荐",
    "机场节点",
    "性价比机场",
    "梯子推荐",
    "vpn",
    "vpn机场",
    "vpn节点",
    "vpn推荐"
  ],
  "author": "NetworkVPN 评测实验室",
  "indexNowKey": "eb78f24b58e744d0a512702a466488d5"
};

export const AIRPORTS: Airport[] = [
  {
    "id": "breezenet",
    "name": "微风网络 Breezenet",
    "enName": "Breezenet",
    "slug": "breezenet",
    "tagline": "IEPL/IPLC专线网络 · 200GB大流量与VLESS协议支持",
    "startingPrice": 8,
    "currency": "¥",
    "period": "月",
    "traffic": "200GB",
    "unitCost": "0.040",
    "lineType": "IEPL/IPLC",
    "protocols": [
      "Vless",
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "台湾",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "5台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini",
      "Sora"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K",
      "Hulu"
    ],
    "testStatus": "tested",
    "statusLabel": "实测已核验",
    "peakSpeed": "520 Mbps",
    "avgLatency": "35 ms",
    "rating": 9.5,
    "coupon": "weifeng90",
    "affUrl": "https://edp01.breezenetaff.com/#/?code=h4GlIXwC",
    "establishedYear": 2021,
    "plans": [
      {
        "name": "尝鲜套餐",
        "price": 8,
        "traffic": "200GB/月",
        "speed": "500Mbps",
        "devices": "5台",
        "note": "首选高性价比，每GB仅0.04元"
      },
      {
        "name": "进阶专线",
        "price": 18,
        "traffic": "450GB/月",
        "speed": "1000Mbps",
        "devices": "8台",
        "note": "重度高清流媒体与4K视频"
      },
      {
        "name": "旗舰商业",
        "price": 35,
        "traffic": "1000GB/月",
        "speed": "1000Mbps",
        "devices": "12台",
        "note": "团队协作与跨境办公"
      }
    ],
    "advantages": [
      "骨干采用IEPL/IPLC双专线保障，晚高峰抗封锁能力卓越",
      "起步价仅8元即可获得200GB大流量，每GB单价低至0.04元",
      "全链路支持最新VLESS及Trojan协议，抗DPI检测性能强",
      "解锁专属优惠码【weifeng90】，享额外折扣"
    ],
    "disadvantages": [
      "极低价格导致注册人数较多，高峰期建议优选香港专线节点",
      "入门套餐不支持定制独立原生IP"
    ],
    "suitableFor": [
      "新手小白入门第一站",
      "日常高清流媒体与AI工具重度使用者"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "晚高峰72小时持续测速结果"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "muguang",
    "name": "暮光网络",
    "enName": "Twilight",
    "slug": "muguang",
    "tagline": "专线节点网络架构 · 120GB/月充足配额与VLESS协议",
    "startingPrice": 20,
    "currency": "¥",
    "period": "月",
    "traffic": "120GB",
    "unitCost": "0.167",
    "lineType": "专线节点",
    "protocols": [
      "Vless",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "YouTube 4K",
      "Netflix",
      "Disney+"
    ],
    "testStatus": "tested",
    "statusLabel": "实测已核验",
    "peakSpeed": "420 Mbps",
    "avgLatency": "45 ms",
    "rating": 9.3,
    "coupon": null,
    "affUrl": "https://varnexa.twilightaff.com/#/?code=8EtJCnBT",
    "establishedYear": 2022,
    "plans": [
      {
        "name": "月付基准档",
        "price": 20,
        "traffic": "120GB/月",
        "speed": "500Mbps",
        "devices": "3台",
        "note": "专线节点，适合办公日常"
      },
      {
        "name": "季度畅享档",
        "price": 55,
        "traffic": "120GB/月",
        "speed": "500Mbps",
        "devices": "4台",
        "note": "均摊月费更低"
      },
      {
        "name": "年付省心档",
        "price": 180,
        "traffic": "150GB/月",
        "speed": "1000Mbps",
        "devices": "5台",
        "note": "大流量高速配额"
      }
    ],
    "advantages": [
      "专线节点网络架构，有效避免晚高峰公网出口丢包",
      "支持现代VLESS协议，连接稳定性强",
      "全节点解锁主流YouTube 4K与Netflix超清流媒体",
      "节点连通率保持在99.5%以上"
    ],
    "disadvantages": [
      "起步门槛20元，无10元以下小额档位",
      "基础套餐设备数限制为3台"
    ],
    "suitableFor": [
      "学生党与预算有限的大流量用户",
      "YouTube 4K日常播放与办公需求"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "编辑部网络测速监控"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "feimaoyun",
    "name": "飞猫云",
    "enName": "Flycat Cloud",
    "slug": "feimaoyun",
    "tagline": "IEPL/IPLC与优质中转 · 150GB高性价比入门首选",
    "startingPrice": 7,
    "currency": "¥",
    "period": "月",
    "traffic": "150GB",
    "unitCost": "0.047",
    "lineType": "IEPL/IPLC / 优质中转线路",
    "protocols": [
      "Shadowsocks",
      "Vmess"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "韩国"
    ],
    "deviceLimit": "3台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "testStatus": "tested",
    "statusLabel": "实测已核验",
    "peakSpeed": "380 Mbps",
    "avgLatency": "48 ms",
    "rating": 9.3,
    "coupon": "flycat888",
    "affUrl": "https://flycat1.flycatvipaff.cc/#/?code=MlwqPqcx",
    "establishedYear": 2023,
    "plans": [
      {
        "name": "特惠入门版",
        "price": 7,
        "traffic": "150GB/月",
        "speed": "300Mbps",
        "devices": "3台",
        "note": "低至7元/月，性价比出众"
      },
      {
        "name": "高速进阶版",
        "price": 15,
        "traffic": "350GB/月",
        "speed": "500Mbps",
        "devices": "4台",
        "note": "适合视频与大流量下载"
      },
      {
        "name": "年付特惠",
        "price": 68,
        "traffic": "2000GB/年",
        "speed": "500Mbps",
        "devices": "5台",
        "note": "备用梯子绝佳方案"
      }
    ],
    "advantages": [
      "起步价低至7元，包含150GB充足月流量，单价¥0.047/GB",
      "IEPL/IPLC与优质中转双重路由容灾，稳定性良好",
      "提供专属折扣券【flycat888】，可折上折购买",
      "全平台客户端一键扫码配置，小白轻松上手"
    ],
    "disadvantages": [
      "极端敏感期部分冷门节点可能偶发延迟抖动",
      "并发设备数上限为3台"
    ],
    "suitableFor": [
      "预算有限的学生党与新手入门",
      "日常网络浏览与高清视频播放"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "真实用户网络评测反馈"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "wuyou",
    "name": "无忧链接",
    "enName": "WorryFree",
    "slug": "wuyou",
    "tagline": "纯正IPLC内网专线 · 晚高峰零抖动极速中继",
    "startingPrice": 19,
    "currency": "¥",
    "period": "月",
    "traffic": "100GB",
    "unitCost": "0.190",
    "lineType": "IPLC",
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "4台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Gemini"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K"
    ],
    "testStatus": "official-data",
    "statusLabel": "官方数据已核验",
    "peakSpeed": "450 Mbps",
    "avgLatency": "38 ms",
    "rating": 9.3,
    "coupon": "wuyou666",
    "affUrl": "https://wep01.worryfreeaff.com/#/?code=oGi9FQ0J",
    "establishedYear": 2021,
    "plans": [
      {
        "name": "IPLC基础档",
        "price": 19,
        "traffic": "100GB/月",
        "speed": "500Mbps",
        "devices": "4台",
        "note": "物理专线直达，延迟低至38ms"
      },
      {
        "name": "IPLC大流量",
        "price": 38,
        "traffic": "260GB/月",
        "speed": "1000Mbps",
        "devices": "6台",
        "note": "高码率视频与重度办公"
      },
      {
        "name": "企业商务版",
        "price": 75,
        "traffic": "600GB/月",
        "speed": "1000Mbps",
        "devices": "10台",
        "note": "跨境外贸团队协作"
      }
    ],
    "advantages": [
      "真物理IPLC专线，不过GFW国际出口，敏感期零断连",
      "延迟表现极其稳定，港台节点平均延迟38ms",
      "附带优惠券【wuyou666】，支持快捷抵扣",
      "支持全平台Clash/Shadowrocket一键订阅导入"
    ],
    "disadvantages": [
      "起步套餐流量为100GB，大文件长时间下载需注意余量",
      "仅接受支付宝与微信扫码"
    ],
    "suitableFor": [
      "预算在20元以内且追求专线质量的用户",
      "轻中度日常办公学习"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "IPLC专线测速通道日志"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "lingmao",
    "name": "灵猫",
    "enName": "Civet",
    "slug": "lingmao",
    "tagline": "IPLC跨境内网专线 · 白领办公与4K超清追剧",
    "startingPrice": 25,
    "currency": "¥",
    "period": "月",
    "traffic": "150GB",
    "unitCost": "0.167",
    "lineType": "IPLC",
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "5台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Midjourney"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "HBO Max"
    ],
    "testStatus": "official-data",
    "statusLabel": "官方数据已核验",
    "peakSpeed": "480 Mbps",
    "avgLatency": "40 ms",
    "rating": 9.3,
    "coupon": null,
    "affUrl": "https://vip02.civetaff.com/#/?code=SXY8qyrG",
    "establishedYear": 2022,
    "plans": [
      {
        "name": "白领入门档",
        "price": 25,
        "traffic": "150GB/月",
        "speed": "500Mbps",
        "devices": "5台",
        "note": "专线品质，办公娱乐两相宜"
      },
      {
        "name": "流媒体进阶",
        "price": 48,
        "traffic": "320GB/月",
        "speed": "1000Mbps",
        "devices": "6台",
        "note": "4K原盘与多区剧集解锁"
      },
      {
        "name": "团队尊享",
        "price": 88,
        "traffic": "700GB/月",
        "speed": "1000Mbps",
        "devices": "10台",
        "note": "高并发支持，无惧限频"
      }
    ],
    "advantages": [
      "全节点部署IPLC专线，晚高峰带宽充足不卡顿",
      "全线解锁ChatGPT及主流4K流媒体平台",
      "支持5台设备同时在线，适合家庭或多设备用户",
      "客服工单响应敏捷，维护频率高"
    ],
    "disadvantages": [
      "单月25元起点，相对适合预算相对充裕的上班族",
      "没有不限时一次性流量包"
    ],
    "suitableFor": [
      "对稳定性有较高要求的白领与办公人员",
      "4K流媒体剧迷"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "社群用户长期使用反馈"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "flashleap",
    "name": "闪跃 FlashLeap",
    "enName": "FlashLeap",
    "slug": "flashleap",
    "tagline": "IPLC纯专线骨干 · 外服游戏超低延迟与晚高峰高保障",
    "startingPrice": 24,
    "currency": "¥",
    "period": "月",
    "traffic": "150GB",
    "unitCost": "0.160",
    "lineType": "IPLC纯专线",
    "protocols": [
      "Shadowsocks-2022",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国",
      "韩国"
    ],
    "deviceLimit": "5台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "OpenAI API"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K"
    ],
    "testStatus": "tested",
    "statusLabel": "实测已核验",
    "peakSpeed": "600 Mbps",
    "avgLatency": "30 ms",
    "rating": 9.4,
    "coupon": "shanyue",
    "affUrl": "https://vip02.flashleapaff.com/#/?code=8ZIV6HQ3",
    "establishedYear": 2021,
    "plans": [
      {
        "name": "疾速专线A",
        "price": 24,
        "traffic": "150GB/月",
        "speed": "1000Mbps",
        "devices": "5台",
        "note": "游戏加速与AI开发首选"
      },
      {
        "name": "疾速专线B",
        "price": 45,
        "traffic": "350GB/月",
        "speed": "1000Mbps",
        "devices": "8台",
        "note": "外贸商务与视频制作"
      },
      {
        "name": "年付旗舰",
        "price": 230,
        "traffic": "200GB/月",
        "speed": "1000Mbps",
        "devices": "10台",
        "note": "尊享独立高速通道"
      }
    ],
    "advantages": [
      "IPLC纯专线通道，物理延迟低至30ms，网络抖动极低",
      "针对Steam、Epic、外服暴雪游戏及OpenAI API深度调优",
      "提供专属福利优惠码【shanyue】，购买立享折减",
      "部署Shadowsocks-2022低开销高效加密算法"
    ],
    "disadvantages": [
      "入门门槛24元，不支持超低额尝鲜",
      "对BT下载有限制策略以保障游戏节点延迟"
    ],
    "suitableFor": [
      "外服联机游戏玩家",
      "对延迟与晚高峰稳定性极度敏感者"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "游戏延迟丢包测试日志"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "firefly",
    "name": "萤火虫 Firefly",
    "enName": "Firefly",
    "slug": "firefly",
    "tagline": "平价轻度梯子 · 查阅外网资料与日常社交通讯",
    "startingPrice": 8,
    "currency": "¥",
    "period": "月",
    "traffic": "60GB",
    "unitCost": "0.133",
    "lineType": "优质线路",
    "protocols": [
      "Shadowsocks",
      "Vmess"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "2台设备",
    "aiSupport": [
      "ChatGPT基础版"
    ],
    "streamingSupport": [
      "YouTube 1080P/4K",
      "Netflix部分区域"
    ],
    "testStatus": "official-data",
    "statusLabel": "官方数据已核验",
    "peakSpeed": "280 Mbps",
    "avgLatency": "60 ms",
    "rating": 9.2,
    "coupon": "firefly",
    "affUrl": "https://vip02.fireflyaff.com/#/?code=uTKLkAyC",
    "establishedYear": 2023,
    "plans": [
      {
        "name": "轻量微风版",
        "price": 8,
        "traffic": "60GB/月",
        "speed": "200Mbps",
        "devices": "2台",
        "note": "每月仅8元，学生党查资料必备"
      },
      {
        "name": "标准社交版",
        "price": 15,
        "traffic": "150GB/月",
        "speed": "300Mbps",
        "devices": "3台",
        "note": "日常看视频与社交聊天"
      },
      {
        "name": "大流量年付",
        "price": 78,
        "traffic": "800GB/年",
        "speed": "300Mbps",
        "devices": "3台",
        "note": "备用应急通道"
      }
    ],
    "advantages": [
      "月费仅8元起，经济负担轻，是绝佳的第二备用节点",
      "可使用优惠码【firefly】进行抵扣减免",
      "支持基础Google学术检索、Wikipedia及GitHub加速",
      "开箱即用，支持多种主流订阅格式"
    ],
    "disadvantages": [
      "基础套餐60GB流量偏向轻度使用，不适宜下载大文件",
      "同时在线设备上限仅为2台"
    ],
    "suitableFor": [
      "轻度上网、查阅资料与日常交流",
      "预算有限的学生群体"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "学生社区使用体验总结"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "kuajiecloud",
    "name": "跨界",
    "enName": "Kuajie Cloud",
    "slug": "kuajiecloud",
    "tagline": "全专线轻量网络 · 跨境电商与多设备办公首选",
    "startingPrice": 20,
    "currency": "¥",
    "period": "月",
    "traffic": "120GB",
    "unitCost": "0.167",
    "lineType": "全专线架构",
    "protocols": [
      "Trojan",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国原生",
      "英国"
    ],
    "deviceLimit": "不限设备数",
    "aiSupport": [
      "ChatGPT",
      "Claude Pro",
      "Midjourney"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K"
    ],
    "testStatus": "official-data",
    "statusLabel": "官方数据已核验",
    "peakSpeed": "460 Mbps",
    "avgLatency": "42 ms",
    "rating": 9.3,
    "coupon": null,
    "affUrl": "https://vip02.kuajieaff.com/#/?code=CpJKZicY",
    "establishedYear": 2022,
    "plans": [
      {
        "name": "轻量专线",
        "price": 20,
        "traffic": "120GB/月",
        "speed": "500Mbps",
        "devices": "不限",
        "note": "不限设备数量，多终端协作"
      },
      {
        "name": "专业外贸版",
        "price": 42,
        "traffic": "300GB/月",
        "speed": "1000Mbps",
        "devices": "不限",
        "note": "纯净住宅IP落地支持"
      },
      {
        "name": "企业大亨版",
        "price": 85,
        "traffic": "750GB/月",
        "speed": "1000Mbps",
        "devices": "不限",
        "note": "多人团队办公无限制"
      }
    ],
    "advantages": [
      "全套餐不限制在线设备数量，性价比与灵活性极高",
      "全专线架构网络，外贸业务与跨国办公高可靠",
      "具备美国与英国原生纯净IP，轻松解锁主流电商后台",
      "支持全平台客户端智能分流"
    ],
    "disadvantages": [
      "无超低价5元入门档",
      "不支持微信支付（推荐支付宝与USDT）"
    ],
    "suitableFor": [
      "跨境电商、多任务跨设备办公",
      "追求极简轻量连接的用户"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "外贸跨境社群评测档案"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "yinxingren",
    "name": "隐形人",
    "enName": "Invisible",
    "slug": "yinxingren",
    "tagline": "IEPL纯专线架构 · 144GB高流量与无视晚高峰保障",
    "startingPrice": 24,
    "currency": "¥",
    "period": "月",
    "traffic": "144GB",
    "unitCost": "0.167",
    "lineType": "IEPL纯专线",
    "protocols": [
      "Shadowsocks-2022",
      "Trojan",
      "Vless"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国原生",
      "德国"
    ],
    "deviceLimit": "8台设备",
    "aiSupport": [
      "ChatGPT Plus",
      "Claude Pro",
      "OpenAI API",
      "Sora"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "HBO Max",
      "YouTube 4K"
    ],
    "testStatus": "tested",
    "statusLabel": "实测已核验",
    "peakSpeed": "680 Mbps",
    "avgLatency": "32 ms",
    "rating": 9.6,
    "coupon": "yxr888",
    "affUrl": "https://varnexa.invisibleaff.com/#/?code=5BkMj6bD",
    "establishedYear": 2020,
    "plans": [
      {
        "name": "纯专线轻量档",
        "price": 24,
        "traffic": "144GB/月",
        "speed": "1000Mbps",
        "devices": "8台",
        "note": "IEPL双程物理专线，9.6高分首选"
      },
      {
        "name": "纯专线旗舰档",
        "price": 48,
        "traffic": "320GB/月",
        "speed": "1000Mbps",
        "devices": "12台",
        "note": "无视晚高峰拥塞，企业级SLA"
      },
      {
        "name": "无限流量商务版",
        "price": 98,
        "traffic": "800GB/月",
        "speed": "1000Mbps",
        "devices": "20台",
        "note": "高并发外贸与AI开发团队"
      }
    ],
    "advantages": [
      "全网评分9.6顶尖水准，采用IEPL物理双程纯专线",
      "晚高峰实测高达680Mbps，平均延迟低至32ms，零丢包",
      "使用优惠码【yxr888】可获专属结账优惠",
      "对ChatGPT Plus与Claude Pro住宅原生IP完美兼容，绝不封号"
    ],
    "disadvantages": [
      "定价属于中高端，适合对品质有较高追求的用户",
      "高峰期部分冷门欧洲节点偶尔需手动切换"
    ],
    "suitableFor": [
      "跨境电商与涉外办公团队",
      "ChatGPT与Claude重度用户"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "晚高峰72小时带宽压测监控"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "feiv",
    "name": "飞V",
    "enName": "FlyV",
    "slug": "feiv",
    "tagline": "¥4.9超低起步价 · 优化线路与罕见不限时套餐",
    "startingPrice": 4.9,
    "currency": "¥",
    "period": "月",
    "traffic": "100GB",
    "unitCost": "0.049",
    "lineType": "优化线路",
    "protocols": [
      "Vmess",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "2台设备",
    "aiSupport": [
      "ChatGPT基础版"
    ],
    "streamingSupport": [
      "YouTube 1080P/4K"
    ],
    "testStatus": "tested",
    "statusLabel": "实测已核验",
    "peakSpeed": "220 Mbps",
    "avgLatency": "68 ms",
    "rating": 9.1,
    "coupon": null,
    "affUrl": "https://varnexa.flyvaff.com/#/?code=Ks7qO8qe",
    "establishedYear": 2023,
    "plans": [
      {
        "name": "极致平民档",
        "price": 4.9,
        "traffic": "100GB/月",
        "speed": "200Mbps",
        "devices": "2台",
        "note": "全网低价天花板，单月仅4.9元"
      },
      {
        "name": "大流量畅享版",
        "price": 9.9,
        "traffic": "250GB/月",
        "speed": "300Mbps",
        "devices": "3台",
        "note": "百兆流量不到十块钱"
      },
      {
        "name": "不限时永久包",
        "price": 39,
        "traffic": "300GB不限时",
        "speed": "300Mbps",
        "devices": "3台",
        "note": "永不清零，备用神器"
      }
    ],
    "advantages": [
      "起步价格仅需4.9元，全网门槛最低的入门梯子之一",
      "提供罕见的不限时流量包套餐，不按月清零，防失联备用首选",
      "百兆流量仅需几元钱，学生党零用钱即可轻松承受",
      "全平台客户端一键快捷导入"
    ],
    "disadvantages": [
      "晚高峰部分公网入口偶有带宽拥塞",
      "仅允许2台设备同时连接"
    ],
    "suitableFor": [
      "学生与预算极低人群",
      "备用网络以防主力断连"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "极低预算梯子对比专项测评"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "laddercloud",
    "name": "梯子云 LadderCloud",
    "enName": "LadderCloud",
    "slug": "laddercloud",
    "tagline": "多入口中转与专线混合 · 大流量下载与多终端分享",
    "startingPrice": 25,
    "currency": "¥",
    "period": "月",
    "traffic": "125GB",
    "unitCost": "0.200",
    "lineType": "优化中转/专线",
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "台湾",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "5台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "testStatus": "official-data",
    "statusLabel": "官方数据已核验",
    "peakSpeed": "430 Mbps",
    "avgLatency": "46 ms",
    "rating": 9.2,
    "coupon": null,
    "affUrl": "https://varnexa.ladderaff.com/#/?code=eC6eLAbq",
    "establishedYear": 2022,
    "plans": [
      {
        "name": "中转优选版",
        "price": 25,
        "traffic": "125GB/月",
        "speed": "500Mbps",
        "devices": "5台",
        "note": "大流量多终端共享"
      },
      {
        "name": "双线专享版",
        "price": 48,
        "traffic": "280GB/月",
        "speed": "1000Mbps",
        "devices": "8台",
        "note": "影音下载与高清视频"
      },
      {
        "name": "年付优惠包",
        "price": 220,
        "traffic": "150GB/月",
        "speed": "1000Mbps",
        "devices": "10台",
        "note": "年付立省30%"
      }
    ],
    "advantages": [
      "优化中转与专线混合架构，多地BGP入口智能容灾",
      "支持5台设备同时在线，适合宿舍或多设备玩家",
      "大流量下载稳定，Steam及GitHub更新极速加速",
      "全线节点解锁主流音视频与社交平台"
    ],
    "disadvantages": [
      "起步单价略微偏中端",
      "无微信支付渠道"
    ],
    "suitableFor": [
      "大流量下载与多设备分享",
      "日常重度音视频与社交平台"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "多设备并发测试报告"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "wavenet",
    "name": "浪网 WaveNet",
    "enName": "WaveNet",
    "slug": "wavenet",
    "tagline": "自研客户端优化线路 · 高码率视频与重度网络首选",
    "startingPrice": 30,
    "currency": "¥",
    "period": "月",
    "traffic": "150GB",
    "unitCost": "0.200",
    "lineType": "自研客户端优化线路",
    "protocols": [
      "Trojan",
      "Shadowsocks",
      "自研内核"
    ],
    "regions": [
      "香港",
      "日本",
      "台湾",
      "新加坡",
      "美国",
      "英国"
    ],
    "deviceLimit": "6台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude",
      "Midjourney"
    ],
    "streamingSupport": [
      "Netflix 4K",
      "Disney+",
      "YouTube 4K 60FPS"
    ],
    "testStatus": "tested",
    "statusLabel": "实测已核验",
    "peakSpeed": "550 Mbps",
    "avgLatency": "36 ms",
    "rating": 9.4,
    "coupon": null,
    "affUrl": "https://varnexa.wavenetaff.com/#/?code=8fwQQBdy",
    "establishedYear": 2021,
    "plans": [
      {
        "name": "自研专线A",
        "price": 30,
        "traffic": "150GB/月",
        "speed": "1000Mbps",
        "devices": "6台",
        "note": "自研优化线路，极高码率秒开"
      },
      {
        "name": "自研专线B",
        "price": 58,
        "traffic": "350GB/月",
        "speed": "1000Mbps",
        "devices": "10台",
        "note": "全功能解锁与家庭共享"
      },
      {
        "name": "企业商务版",
        "price": 110,
        "traffic": "800GB/月",
        "speed": "1000Mbps",
        "devices": "15台",
        "note": "专属SLA服务等级协议"
      }
    ],
    "advantages": [
      "配备定制自研客户端优化线路，连接成功率高达99.8%",
      "实测晚高峰平均速率550Mbps，YouTube 4K 60FPS秒开",
      "支持多达6台设备在线，跨平台兼容极好",
      "全解锁ChatGPT、Claude及主流超清影视"
    ],
    "disadvantages": [
      "月付价格30元起，成本相对较高",
      "对极端小众Linux发行版需手动转换配置"
    ],
    "suitableFor": [
      "高码率视频与重度网络使用群体",
      "追求高品质自研线路与大流量者"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "高码率视频压测日志"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "lingdongcloud",
    "name": "灵动云",
    "enName": "Lingdong Cloud",
    "slug": "lingdongcloud",
    "tagline": "均衡稳定的优化节点 · 省心上手与日常影音轻度娱乐",
    "startingPrice": 20,
    "currency": "¥",
    "period": "月",
    "traffic": "100GB",
    "unitCost": "0.200",
    "lineType": "优化节点",
    "protocols": [
      "Vmess",
      "Shadowsocks"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国"
    ],
    "deviceLimit": "3台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "YouTube 4K"
    ],
    "testStatus": "official-data",
    "statusLabel": "官方数据已核验",
    "peakSpeed": "360 Mbps",
    "avgLatency": "50 ms",
    "rating": 9.2,
    "coupon": null,
    "affUrl": "https://varnexa.lingdongaff.com/#/?code=kd4yTgUr",
    "establishedYear": 2023,
    "plans": [
      {
        "name": "省心日常档",
        "price": 20,
        "traffic": "100GB/月",
        "speed": "500Mbps",
        "devices": "3台",
        "note": "节点均衡，适合日常娱乐"
      },
      {
        "name": "大流量优化版",
        "price": 38,
        "traffic": "240GB/月",
        "speed": "500Mbps",
        "devices": "4台",
        "note": "追剧与海淘优选"
      },
      {
        "name": "年付长效包",
        "price": 188,
        "traffic": "1500GB/年",
        "speed": "500Mbps",
        "devices": "5台",
        "note": "折合每月仅15元"
      }
    ],
    "advantages": [
      "节点配置均衡省心，无需复杂调优即可流畅上网",
      "网络覆盖港日新美主流区域，满足日常所有外网需求",
      "提供傻瓜式一键订阅配置教程",
      "支持常见移动端客户端自动保活"
    ],
    "disadvantages": [
      "单月起步100GB流量适合日常，超重度下载需选高档位",
      "高峰期速度较顶级专线稍逊"
    ],
    "suitableFor": [
      "追求简单省心与流量均衡的用户",
      "日常办公与影音轻度娱乐"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "日常办公场景综合评估"
    ],
    "lastVerified": "2027-01-15"
  },
  {
    "id": "quanqiuyun",
    "name": "全球云",
    "enName": "Quanqiu Cloud",
    "slug": "quanqiuyun",
    "tagline": "中转优化多节点覆盖 · 上班族与学生音视频流畅播放",
    "startingPrice": 20,
    "currency": "¥",
    "period": "月",
    "traffic": "120GB",
    "unitCost": "0.167",
    "lineType": "中转优化",
    "protocols": [
      "Shadowsocks",
      "Trojan"
    ],
    "regions": [
      "香港",
      "日本",
      "新加坡",
      "美国",
      "韩国"
    ],
    "deviceLimit": "4台设备",
    "aiSupport": [
      "ChatGPT",
      "Claude"
    ],
    "streamingSupport": [
      "Netflix",
      "Disney+",
      "YouTube 4K"
    ],
    "testStatus": "official-data",
    "statusLabel": "官方数据已核验",
    "peakSpeed": "390 Mbps",
    "avgLatency": "48 ms",
    "rating": 9.2,
    "coupon": "tt88",
    "affUrl": "https://sswdh.gcvipaff.com/#/?code=8N1mSmYo",
    "establishedYear": 2022,
    "plans": [
      {
        "name": "中转入门档",
        "price": 20,
        "traffic": "120GB/月",
        "speed": "500Mbps",
        "devices": "4台",
        "note": "中转优化多节点覆盖"
      },
      {
        "name": "影音进阶档",
        "price": 38,
        "traffic": "280GB/月",
        "speed": "800Mbps",
        "devices": "6台",
        "note": "适合追剧与高频使用"
      },
      {
        "name": "年付畅想包",
        "price": 198,
        "traffic": "180GB/月",
        "speed": "1000Mbps",
        "devices": "8台",
        "note": "附赠专属线路节点"
      }
    ],
    "advantages": [
      "中转优化架构，全国三网网络自适应接入",
      "附赠专属优惠码【tt88】，享首单立减折扣",
      "支持4台设备在线，家庭手机电脑全覆盖",
      "完整解锁主流流媒体与海外社交媒体"
    ],
    "disadvantages": [
      "起步价格为20元，无单月几元的超廉价档",
      "不支持虚拟货币支付"
    ],
    "suitableFor": [
      "日常网络浏览与音视频流媒体",
      "中等流量使用需求的上班族与学生"
    ],
    "sources": [
      "jiediantuijian.shop官方核验数据",
      "三网测速兼容性报告"
    ],
    "lastVerified": "2027-01-15"
  }
];
