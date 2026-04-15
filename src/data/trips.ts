import type { TripPlan } from '../types/trip'

const yichangDam = 'static/trips/yichang/three-gorges-dam.jpg'
const yichangWaterfall = 'static/trips/yichang/three-gorges-waterfall.jpg'
const yichangMuseum = 'static/trips/yichang/yichang-museum.png'
const yichangFood = 'static/trips/yichang/tieluba-foodstreet.jpg'
const tianzhuHero = 'static/trips/tianzhu/tianzhu-hero.png'
const tianzhuRoute = 'static/trips/tianzhu/tianzhu-route.png'
const xuehuliImage = 'static/trips/tianzhu/xuehuli.png'
const museumImage = 'static/trips/tianzhu/museum.jpg'

export const trips: TripPlan[] = [
  {
    id: 'yichang-weekend',
    city: '宜昌',
    heroTitle: '两天一夜宜昌自驾，主打顺路、充实、预算稳',
    heroSubtitle:
      '武汉出发，适合 4 位 30 岁左右朋友周末轻装走一趟。主线是三峡大坝、三峡大瀑布和宜昌城市烟火，尽量避开长距离绕路。',
    heroTags: ['武汉出发', '4 人', '2026 年 4 月 18 日至 4 月 19 日', '人均 500 元以内，不含油费 / 过路费 / 停车'],
    heroImage: yichangDam,
    accent: '#0f5968',
    stats: [
      { value: '约 720 km', label: '两天总里程，含武汉往返和宜昌市内串联' },
      { value: '约 4.5 h', label: '武汉到宜昌首段车程，建议周六 6:30 左右发车' },
      { value: '约 448 元', label: '按线上票价和两间标间测算的人均总花费' },
      { value: '3 个主点', label: '三峡大坝、三峡大瀑布、宜昌博物馆' }
    ],
    statusTitle: '执行提醒',
    statusText:
      '三峡大坝按最新公告仍执行实名预约，散客可通过“ 三峡大坝旅游 ”微信公众号预约并预付景区交通费。三游洞在公开旅游资讯里仍有提档升级闭园提示，因此本方案不把它放进主线。',
    routeCards: [
      {
        title: '周六主线',
        description:
          '武汉市区 → G42 沪蓉高速 → 三峡大坝旅游区游客换乘中心 → 宜昌万达 / 滨江片区住宿 → 陶珠路 / 铁路坝晚饭夜逛'
      },
      {
        title: '周日主线',
        description:
          '酒店 → 三峡大瀑布 → 宜昌博物馆 → G42 沪蓉高速 → 武汉'
      },
      {
        title: '为什么这样排',
        description:
          '第一天先打掉宜昌辨识度最高的大项目，第二天把自然景观和博物馆收尾，尽量避免再往清江或长阳方向拉大圈。'
      }
    ],
    reasonCards: [
      {
        title: '先大坝后住城里',
        description:
          '三峡大坝是宜昌周末最稳的头号目的地。第一天先上大项目，晚上回城区吃饭和休息，第二天不会太累。'
      },
      {
        title: '瀑布放回程侧',
        description:
          '三峡大瀑布在夷陵区黄花镇方向，和回武汉的大方向更顺。作为周日上午项目，比去更南或更西的景区更省路。'
      },
      {
        title: '博物馆作收束',
        description:
          '宜昌博物馆免费、室内、信息密度高，正好作为瀑布徒步后的节奏调节，也能补齐宜昌的人文背景。'
      }
    ],
    days: [
      {
        id: 'day-1',
        title: '周六：武汉出发，核心打卡三峡大坝',
        subtitle: '建议 6:20 至 6:40 之间发车，尽量绕开武汉上午出城磨蹭时段。',
        items: [
          {
            time: '06:30',
            title: '武汉出发',
            description:
              '4 人自驾从武汉上 G42 沪蓉高速西行。早餐尽量在武汉解决，车上备好咖啡、水和小食，别把第一顿正餐拖到宜昌再吃。',
            chips: ['司机轮流休息', '服务区只做短停']
          },
          {
            time: '11:00',
            title: '抵达三峡大坝旅游区游客换乘中心',
            description:
              '正常周末车程按 4.5 小时上下估算。到达后先整理装备、上洗手间，再完成安检和换乘。大坝本身门票免费，但按公开攻略和景区公告口径，预约时通常需要预付景区交通费。',
            chips: ['实名预约', '门票免费', '景区交通费常见 35 元 / 人'],
            actions: [
              {
                label: '高德导航',
                url: 'https://uri.amap.com/navigation?to=湖北省宜昌市夷陵区三峡大坝旅游区游客换乘中心&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '预约说明',
                url: 'https://m.yichangly.com/news/show-8277.html',
                variant: 'secondary'
              }
            ]
          },
          {
            time: '12:00',
            title: '坝区简午餐',
            description:
              '这里不建议安排复杂正餐，简餐即可，把主要游玩时段留给三峡大坝的观景平台。如果你们带了面包、水果和咖啡，效率反而更高。'
          },
          {
            time: '12:40',
            title: '按“坛子岭 → 185 平台 → 截流纪念园”顺序游玩',
            description:
              '整体安排 3 至 3.5 小时比较舒服。坛子岭适合看大坝全局和五级船闸，185 平台适合合照，截流纪念园更偏工程叙事和大设备展示。',
            chips: ['重点看五级船闸', '185 平台适合合照', '纪念园看工程尺度']
          },
          {
            time: '16:30',
            title: '离开坝区，前往宜昌城区酒店',
            description:
              '建议住万达滨江 / 三峡游客中心 / 夷陵广场一带，周六吃饭方便，周日去瀑布和回武汉都不算折腾。'
          },
          {
            time: '18:30',
            title: '陶珠路或铁路坝晚饭，饭后逛滨江',
            description:
              '晚餐适合吃宜昌鮰鱼、江鲜锅、红油包子、凉虾这一类地方风味。饭后可顺路去滨江公园、夷陵长江大桥桥头或二马路一带散步。',
            actions: [
              {
                label: '导航去陶珠路',
                url: 'https://uri.amap.com/navigation?to=湖北省宜昌市西陵区陶珠路美食街&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '看看二马路',
                url: 'https://uri.amap.com/search?keyword=湖北省宜昌市西陵区二马路&src=yichang_travel',
                variant: 'secondary'
              }
            ]
          }
        ]
      },
      {
        id: 'day-2',
        title: '周日：三峡大瀑布 + 博物馆，晚上回武汉',
        subtitle: '第二天以自然景观和室内文化点收尾，避免再上一个超重景区。',
        items: [
          {
            time: '08:00',
            title: '早餐尽量本地化，但别吃太重',
            description:
              '推荐红油包子、凉虾、豆浆、热干面这类组合。瀑布景区有步行和湿身段，吃太撑不舒服，吃太少也不够撑到午饭。'
          },
          {
            time: '09:00',
            title: '出发去三峡大瀑布',
            description:
              '宜昌旅游网给出的建议是 8:30 开园后尽早入园，游玩时长 3 至 4 小时，全程约 5 公里，适合步行和观光车搭配。',
            actions: [
              {
                label: '高德导航',
                url: 'https://uri.amap.com/navigation?to=湖北省宜昌市夷陵区黄花镇三峡大瀑布景区&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '票价玩法',
                url: 'https://m.yichangly.com/news/show-7745.html',
                variant: 'secondary'
              }
            ]
          },
          {
            time: '09:45',
            title: '瀑布主线游玩：晃晃桥 → 桃花湖 → 主瀑 → 穿瀑 → 观瀑台',
            description:
              '主瀑高 102 米、宽 80 米，靠近时水雾压迫感很强。穿瀑体验是这里最有辨识度的一段，建议带防滑鞋、雨衣和手机防水袋。',
            chips: ['线上常见 58 元起', '挂牌价 115 元', '往返电瓶车 20 元可选']
          },
          {
            time: '13:10',
            title: '景区附近吃农家午饭',
            description:
              '午饭控制在 45 至 60 分钟，选炕土豆、腊猪蹄、榨广椒、土鸡汤这类地方农家菜即可，下午还要进城和返汉。'
          },
          {
            time: '14:40',
            title: '宜昌博物馆 1.5 小时快览',
            description:
              '官网显示每周二至周日 9:00 至 17:00 开放，16:00 停止入馆，周一闭馆。这里最适合看“古城记忆”和巴楚文化脉络。',
            chips: ['免费', '16:00 停止入馆', '停车相对方便'],
            actions: [
              {
                label: '导航去博物馆',
                url: 'https://uri.amap.com/navigation?to=湖北省宜昌市伍家岗区宜昌博物馆&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '查看官网',
                url: 'https://www.ycbwg.com/',
                variant: 'secondary'
              }
            ]
          },
          {
            time: '16:30',
            title: '返程回武汉',
            description:
              '直接走 G42 沪蓉高速回武汉，途中在服务区补一次咖啡和晚餐即可。顺利的话 21:00 左右回到武汉市区。',
            chips: ['周日晚返汉预留进城拥堵余量', '建议 18:30 左右短停一次']
          }
        ]
      }
    ],
    spots: [
      {
        name: '三峡大坝旅游区',
        image: yichangDam,
        tags: ['核心景区', '门票免费', '实名预约'],
        description:
          '这是整个宜昌周末行程里最不能省的一站。它的价值不只是“看一座坝”，而是把长江、峡谷、五级船闸、超级工程和观景平台浓缩在一起。',
        highlights: [
          '坛子岭适合俯瞰大坝全局和双线五级船闸。',
          '185 平台与坝顶海拔同高，最适合拍人像和合照。',
          '截流纪念园更偏工程叙事，能直观看出三峡工程的尺度。'
        ],
        actions: [
          {
            label: '高德导航',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市夷陵区三峡大坝旅游区游客换乘中心&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '景区公告',
            url: 'https://m.yichangly.com/news/show-8277.html',
            variant: 'secondary'
          }
        ]
      },
      {
        name: '三峡大瀑布',
        image: yichangWaterfall,
        tags: ['自然景观', '体验感强', '适合拍照'],
        description:
          '三峡大瀑布和前一天的大坝形成非常明显的反差。主瀑水量和体感都很直接，年轻人来这里通常比单纯“看景”更有参与感。',
        highlights: [
          '晃晃桥横跨峡谷，适合拍动态广角照。',
          '穿瀑体验是全国少见的“直接从水幕后走过去”。',
          '观瀑台和悬崖电梯让体力一般的人也能拍到不错的全景。'
        ],
        actions: [
          {
            label: '高德导航',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市夷陵区黄花镇三峡大瀑布景区&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '攻略来源',
            url: 'https://m.yichangly.com/news/show-7745.html',
            variant: 'secondary'
          }
        ]
      },
      {
        name: '宜昌博物馆',
        image: yichangMuseum,
        tags: ['免费', '室内收尾', '巴楚文化'],
        description:
          '宜昌博物馆适合作为返程前最后一站。信息密度高但不累，既能给这趟宜昌补上历史线，也能让第二天下午不过度赶路。',
        highlights: [
          '重点看“古城记忆”和巴楚文化相关内容。',
          '新馆体量大，适合快览 1 至 1.5 小时。',
          '免费、停车方便，是预算缓冲项。'
        ],
        actions: [
          {
            label: '导航去博物馆',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市伍家岗区宜昌博物馆&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '官网开放信息',
            url: 'https://www.ycbwg.com/',
            variant: 'secondary'
          }
        ]
      },
      {
        name: '陶珠路 / 铁路坝 / 二马路',
        image: yichangFood,
        tags: ['本地吃喝', '夜逛友好', '不费体力'],
        description:
          '周六晚上不建议再硬塞一个大景区，而应该把城市风味留出来。陶珠路是官方提到的“十大必打卡荆楚美食街”，铁路坝适合扫小吃，二马路和滨江适合散步。',
        highlights: [
          '更适合的玩法是“正餐 + 小吃 + 散步”，而不是只去商场随便吃一顿。',
          '宜昌鮰鱼、红油包子、凉虾、炕土豆、土家腊味都值得优先尝。',
          '如果时间晚了，保留一个街区即可，不必把三个点全打完。'
        ],
        actions: [
          {
            label: '导航去陶珠路',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市西陵区陶珠路美食街&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '铁路坝参考',
            url: 'https://m.yichangly.com/news/show-7507.html',
            variant: 'secondary'
          }
        ]
      }
    ],
    budget: {
      items: [
        {
          item: '三峡大坝景区交通费',
          cost: '35 元',
          note: '按公开攻略与景区预约口径估算，大坝本身门票免费。'
        },
        {
          item: '三峡大瀑布',
          cost: '58 元',
          note: '按线上团购起价测算；若只剩挂牌价 115 元，预算会明显抬高。'
        },
        {
          item: '三峡大瀑布观光车',
          cost: '20 元',
          note: '往返电瓶车可选，体力好可以省掉。'
        },
        {
          item: '住宿',
          cost: '110 元',
          note: '按两间标间合计约 440 元测算。'
        },
        {
          item: '餐饮',
          cost: '225 元',
          note: '含两天餐饮、夜间小吃和路上饮料零食。'
        },
        {
          item: '宜昌博物馆',
          cost: '0 元',
          note: '免费，是预算的缓冲项。'
        }
      ],
      title: '预算边界怎么控',
      description:
        '这套方案能稳住预算，关键在三点：一是大坝只付景区交通费，二是三峡大瀑布尽量提前在线买票，三是住宿守住两间标间 400 至 500 元总价带。',
      chips: ['推荐总预算：每人约 450 元', '预算上限：每人 500 元', '油费 / 过路费 / 停车另算'],
      alert:
        '如果三峡大瀑布当天只剩挂牌价 115 元，而你们又全部坐电瓶车，这一项会比当前测算多出接近 80 元 / 人。'
    },
    stayCards: [
      {
        title: '首选住宿片区：万达滨江 / 三峡游客中心附近',
        description:
          '这是整套路线最均衡的住宿点。周六从大坝回城不算太晚，周日去瀑布和博物馆都方便，晚饭和散步点也集中。'
      },
      {
        title: '备选住宿片区：CBD / 夷陵广场',
        description:
          '吃饭和夜生活更成熟，但第二天早上出发会比万达一带多一点市区通行时间。如果更看重晚上逛街和吃喝，这里也能住。'
      }
    ],
    foodCards: [
      {
        title: '周六正餐重点',
        description:
          '宜昌鮰鱼是官方提到的“十大必点楚菜”，红油包子是“十大必吃楚点”。如果只选一顿最有代表性的饭，建议周六晚饭吃鱼或江鲜锅。'
      },
      {
        title: '周日午饭重点',
        description:
          '三峡大瀑布附近适合吃朴素但出菜快的农家菜，推荐炕土豆、腊猪蹄、榨广椒、土鸡汤、农家时蔬。'
      }
    ],
    navCards: [
      {
        title: '三峡大坝游客换乘中心',
        description: '周六第一个目的地。建议直接导这里，不要只输“三峡大坝”。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市夷陵区三峡大坝旅游区游客换乘中心&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=湖北省宜昌市夷陵区三峡大坝旅游区游客换乘中心&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '宜昌万达广场',
        description: '周六晚上的住宿锚点。把酒店订在这一带最省心。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市伍家岗区宜昌万达广场&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=湖北省宜昌市伍家岗区宜昌万达广场&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '陶珠路美食街',
        description: '周六晚饭优先推荐点，官方报道提到的本地美食街。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市西陵区陶珠路美食街&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=湖北省宜昌市西陵区陶珠路美食街&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '三峡大瀑布',
        description: '周日上午主景区，建议 9:45 前后到达。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市夷陵区黄花镇三峡大瀑布景区&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=湖北省宜昌市夷陵区黄花镇三峡大瀑布景区&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '宜昌博物馆',
        description: '周日下午收尾点，免费且适合返程前轻松看。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市伍家岗区宜昌博物馆&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=湖北省宜昌市伍家岗区宜昌博物馆&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '二马路',
        description: '如果周六晚想看江边夜景或喝点东西，可以把这里当补充目的地。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=湖北省宜昌市西陵区二马路&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=湖北省宜昌市西陵区二马路&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      }
    ],
    notes: [
      {
        title: '一定提前确认',
        items: [
          '三峡大坝是否已经完成实名预约，同行 4 人证件信息是否都录入。',
          '三峡大瀑布线上票价是否还能买到 58 元附近的价格。',
          '酒店是否有停车场或附近停车位。',
          '宜昌博物馆周日正常开放，但临行前仍建议再看一次官网公告。'
        ]
      },
      {
        title: '随车装备建议',
        items: [
          '雨衣、防滑鞋、纸巾、备用袜子，给三峡大瀑布穿瀑准备。',
          '充电线、车载充电器、纸质湿巾和垃圾袋。',
          '一件轻薄外套，大坝观景平台和瀑布区风都不小。',
          '矿泉水、能量棒和水果，避免在高峰时段被景区配套餐饮拖节奏。'
        ]
      }
    ],
    sources: [
      {
        title: '景区与开放信息',
        links: [
          { label: '三峡大坝旅游区开闭园与预约公告', url: 'https://m.yichangly.com/news/show-8277.html' },
          { label: '三峡大瀑布 2026 玩法、票价和交通攻略', url: 'https://m.yichangly.com/news/show-7745.html' },
          { label: '宜昌博物馆官网', url: 'https://www.ycbwg.com/' },
          { label: '铁路坝小吃街参考页', url: 'https://m.yichangly.com/news/show-7507.html' },
          { label: '宜昌门户网站：鮰鱼、红油包子与陶珠路报道', url: 'https://gyjc.sc.yichang.gov.cn/article/6241ea3d7095446ca45144d998911fe2' }
        ]
      },
      {
        title: '游记与社区入口',
        links: [
          { label: '携程社区：宜昌景点与游记入口', url: 'https://you.ctrip.com/sight/yichang313/' },
          { label: '马蜂窝：宜昌攻略搜索页', url: 'https://www.mafengwo.cn/search/s.php?q=%E5%AE%9C%E6%98%8C' }
        ],
        note: '社区链接我放的是入口页而不是单篇笔记，避免引用一篇风格太个人化、且可能快速过时的游记。'
      }
    ],
    legacyArchivePath: '/Users/ltc/Documents/analysis/yichang-travel/archives/yichang-static-legacy.html'
  },
  {
    id: 'tianzhu-mountain-weekend',
    city: '天柱山',
    heroTitle: '两天一夜天柱山自驾，主打一场登山和一晚潜山烟火',
    heroSubtitle:
      '武汉出发，4 人周末挑战一座真正需要动腿的山。现在拆成两条可切换线路：一条留在潜山收尾，另一条下山后驱车去安庆主城区狠狠干饭，第二天再用城市烟火或轻景点收束。',
    heroTags: ['武汉出发', '4 人', '2026 年 4 月 18 日至 4 月 19 日', '人均 500 元以内，不含油费 / 过路费 / 停车'],
    heroImage: tianzhuHero,
    accent: '#43572d',
    stats: [
      { value: '约 560-650 km', label: '两天总里程，主线留潜山，支线多一段潜山到安庆转场' },
      { value: '约 3.5-4 h', label: '武汉到天柱山茶庄游客中心参考车程' },
      { value: '约 460-490 元', label: '按武汉游客活动票 + 单程索道 + 经济型住宿测算，不含开车费用' },
      { value: '2 条收尾线', label: '潜山烟火主线，或安庆美食绕行线' }
    ],
    statusTitle: '执行提醒',
    statusText:
      '天柱山景区官方在 2026 年 4 月的活动公告里明确提到：身份证号以“4201”开头的武汉游客，2026 年内购买“一次购票、终身免费”专属活动票并完成首次刷证入园后，可终身不限次免景区大门票和山谷流泉文化园门票。景区交通、索道和夜游项目不包含在权益内。',
    routeCards: [
      {
        title: '线路 A：潜山烟火主线',
        description:
          '武汉 → 茶庄游客中心 / 天柱山景区南大门 → 经典西关登山线 → 炼丹湖 → 单程索道下山 → 雪湖里历史文化街区晚饭 → 潜山市区住宿 → 次日山谷流泉 / 地质博物馆收尾'
      },
      {
        title: '线路 B：安庆美食绕行线',
        description:
          '武汉 → 天柱山主爬山 → 下山后再开约 77 km / 1 小时 15 分到安庆主城区 → 晚饭重点吃安庆味 → 次日大南门 / 人民路慢逛或补一处街区 → 午饭后返武汉'
      },
      {
        title: '怎么选',
        description:
          '想要最顺路、最稳、第一次去天柱山就选线路 A；想把“爬完山狠狠干饭”放到优先级第一，再接受一段夜间转场，就选线路 B。两条都不建议再往黄山屯溪方向拉长。'
      }
    ],
    reasonCards: [
      {
        title: '主线更像第一次去天柱山的标准答案',
        description:
          '登山、晚饭、住宿和第二天补点都围绕潜山展开，转场最少，节奏也最不容易崩。想守住体力和时间边界，这条线明显更稳。'
      },
      {
        title: '安庆支线适合把美食体验摆在更前面',
        description:
          '潜山到安庆主城区自驾约 77 公里，夜间多开一段并不算离谱。换来的好处是能把安庆炒面、牛肉包子、牛肉面、山粉圆子烧肉、鸡汤泡炒米这些更有辨识度的城市味道接进来。'
      },
      {
        title: '社媒门店适合做参考点，不适合当唯一答案',
        description:
          '你给到的店名很有价值，但营业时间、排队情况和临时休息都可能变。更合理的做法是把它们做成“社媒参考店 + 街区落点”，核心还是围绕安庆大南门、人民路这些区域吃和逛。'
      }
    ],
    days: [
      {
        id: 'day-1',
        title: '周六：武汉出发，天柱山主爬山',
        subtitle: '核心思路是中午前抵达、下午完成主爬线、傍晚下山吃顿好的。',
        items: [
          {
            time: '06:30',
            title: '武汉出发',
            description:
              '建议直接走高速往潜山方向，首段车程通常在 3.5 至 4 小时之间。出发前就在武汉解决早餐，车上备水、能量棒和一件薄冲锋衣。',
            chips: ['建议至少两位会开高速的人同行', '山区当天风大时体感会明显下降']
          },
          {
            time: '10:15',
            title: '抵达天柱山茶庄游客中心，完成票务和整备',
            description:
              '武汉身份证游客这次值得优先走官方活动票逻辑。按官方 2026 年公告，首次刷实体身份证入园后即可激活终身免费权益，但索道和景区交通仍需另算。',
            chips: ['带实体身份证', '活动票按全价票口径', '景区交通与索道另算'],
            actions: [
              {
                label: '高德导航',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山茶庄游客中心&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '官方活动公告',
                url: 'https://www.tzs.com.cn/site-ah-tzs/info/4970',
                variant: 'secondary'
              }
            ]
          },
          {
            time: '11:00',
            title: '景区附近简午餐',
            description:
              '尽量吃热食但不要过饱，控制在 30 至 40 分钟。真正的重头戏在山上，午饭太拖会压缩后面的登顶和下山时间。'
          },
          {
            time: '11:40',
            title: '进入天柱山，走经典西关登山线',
            description:
              '这次主推南大门方向进山的经典线：南大门 / 振衣岗 → 高奔台 → 神秘谷 → 天池峰 → 拜岳台 → 青龙背 → 莲花峰 → 炼丹湖。官方旧攻略里把这条线作为天柱山的经典登顶路径，强度不低，但看点够集中。',
            chips: ['主打奇石与狭谷', '高差明显', '适合 30 岁上下正常体能队伍']
          },
          {
            time: '15:30',
            title: '核心观景段：神秘谷、拜岳台、青龙背',
            description:
              '真正最值回票价的部分在这里。神秘谷是天柱山最有辨识度的石缝穿行路段，拜岳台视野开阔，青龙背则是那种会让你直观感到“这趟没白来”的高位脊线。天气好时，连拍照和停留都很容易超时。'
          },
          {
            time: '17:00',
            title: '从炼丹湖一带下撤，优先选择单程索道下山',
            description:
              '如果当天体力还行，也可以继续徒步下山；但为了把晚饭和休息时间留出来，建议保留一个单程索道预算。按公开票价口径，大龙窝索道单程约 80 元 / 人，这一步能省掉明显的膝盖负担。',
            chips: ['单程索道更适合控预算', '双索道会明显抬高总价', '索道票价以当日为准']
          },
          {
            time: '19:00',
            title: '去雪湖里历史文化街区晚饭和夜逛',
            description:
              '雪湖里是潜山更适合做晚饭和散步的点。官方春节活动报道里提到，这里集合了本地年货、非遗手作、木偶戏和本地文化灯会元素，平时去也更像潜山的城市客厅。登山结束后把烟火气放在这里最合适。',
            actions: [
              {
                label: '导航去雪湖里',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市雪湖里历史文化街区&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '官方街区活动参考',
                url: 'https://www.tzs.com.cn/site-ah-tzs/info/4882',
                variant: 'secondary'
              }
            ]
          }
        ]
      },
      {
        id: 'day-2',
        title: '周日：山谷流泉文化园 + 可选文化补点，傍晚回武汉',
        subtitle: '第二天不再追求第二次硬拉体力，而是把山下的人文和轻游补完整。',
        items: [
          {
            time: '08:30',
            title: '早餐和退房',
            description:
              '潜山市区或雪湖里附近找一家出餐快的早餐店即可，重点是让队伍恢复体力。今天主打轻松游，不需要再背太多装备。'
          },
          {
            time: '09:30',
            title: '山谷流泉文化园',
            description:
              '这是天柱山周边最适合跟主景区做组合的补充点。潜山官方资料里把这里概括为藏在山水之间的“历史博物馆”，重点是摩崖石刻和山水人文叠加的气质。对第一天爬完山的人来说，这里节奏更舒展，也更适合拍照和慢看。',
            chips: ['武汉终身票活动权益含山谷流泉文化园', '适合 1 至 1.5 小时', '比继续硬爬第二座山更合理'],
            actions: [
              {
                label: '导航去山谷流泉',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市山谷流泉文化园&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '周边景点总览',
                url: 'https://www.tzs.com.cn/site-ah-tzs/node/315',
                variant: 'secondary'
              }
            ]
          },
          {
            time: '11:20',
            title: '二选一补点：地质公园博物馆或三祖禅寺',
            description:
              '如果更想补知识和轻松看展，就去天柱山地质公园博物馆；如果更想看潜山的人文底色，就去三祖禅寺。两个点都适合作为第二天的“轻补位”，没必要全塞进来。',
            chips: ['博物馆更适合雨天或怕累', '三祖禅寺更偏人文线', '二选一更稳妥']
          },
          {
            time: '13:00',
            title: '潜山市区午饭',
            description:
              '午饭建议回到市区解决，优先找徽菜土菜馆或雪湖里一带的餐饮，点瓦罐土鸡汤、野生小河鱼、清炒地皮菇、农家腊鸭和板栗烧肉这种当地代表菜。'
          },
          {
            time: '14:30',
            title: '返程回武汉',
            description:
              '如果中午没有拖太久，下午 14:30 至 15:00 离开潜山比较稳，晚上 18:30 至 19:30 左右能回到武汉。这样第二天不会像宜昌线那样压到太晚。'
          }
        ]
      }
    ],
    spots: [
      {
        name: '天柱山主景区',
        image: tianzhuHero,
        tags: ['主爬山', '需要体力', '值得反复来'],
        description:
          '天柱山不是那种“走走看看”型山景，它更像一个周末硬核但可控的登山项目。官方线路介绍里把东进西出的大环和小环都列得很完整，说明这里最适合真正愿意走路的人。',
        highlights: [
          '神秘谷是石缝、奇石和穿行感最强的一段。',
          '拜岳台和青龙背是主观景高点，天气好时很容易出片。',
          '如果这次只是第一次来，建议先完成经典西关线或一条小环线，别一上来就把所有支线全塞满。'
        ],
        actions: [
          {
            label: '官方线路参考',
            url: 'https://www.tzs.com.cn/site-ah-tzs/info/4609',
            variant: 'primary'
          },
          {
            label: '大龙窝索道信息',
            url: 'https://www.tzs.com.cn/site-ah-tzs/info/1054',
            variant: 'secondary'
          }
        ]
      },
      {
        name: '东进西出线路视角',
        image: tianzhuRoute,
        tags: ['官方线路', '高空栈道', '适合第二次再来'],
        description:
          '天柱山官方的“东进西出”攻略里给了完整大环线和小环线，其中东关玻璃栈道、鹊桥、天狮峰、东关悬空栈道是这条线最吸睛的部分。第一次来如果预算允许、又想一次把东西关都看得更完整，可以把它当作进阶方案。',
        highlights: [
          '官方口径里，大环线正常游览时间约 5 至 6 小时，小环线约 4 至 5 小时。',
          '东关栈道全长 1352 米，其中玻璃栈道 231 米，观景刺激度很高。',
          '这条线通常需要两段索道协同，预算会比本次推荐方案更高。'
        ],
        actions: [
          {
            label: '查看官方线路',
            url: 'https://www.tzs.com.cn/site-ah-tzs/info/4609',
            variant: 'primary'
          }
        ]
      },
      {
        name: '雪湖里历史文化街区',
        image: xuehuliImage,
        tags: ['晚饭夜逛', '潜山烟火', '非遗氛围'],
        description:
          '雪湖里是这条线里最适合承接“爬完山之后干嘛”的地方。官方春节活动报道提到，这里既有本地年货和非遗手作，也有木偶戏、灯会和本地文化元素。哪怕不是节庆日，它也比你直接回酒店点外卖更像一个完整周末。',
        highlights: [
          '适合安排成“正餐 + 甜品 / 咖啡 + 散步”的节奏。',
          '可以把第一天没补够的能量和城市氛围都放在这里补上。',
          '如果你们想拍夜景、逛文创或看看小型演出活动，这里是比景区山门周边更合适的选择。'
        ],
        actions: [
          {
            label: '导航去雪湖里',
            url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市雪湖里历史文化街区&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '官方活动参考',
            url: 'https://www.tzs.com.cn/site-ah-tzs/info/4882',
            variant: 'secondary'
          }
        ]
      },
      {
        name: '山谷流泉文化园 / 地质公园博物馆',
        image: museumImage,
        tags: ['次日补点', '轻松线', '人文自然结合'],
        description:
          '山谷流泉文化园和地质公园博物馆都属于第二天极适合加入的轻量型补点。前者偏人文山水和摩崖石刻，后者偏地质科普和互动展陈。登完山后再用它们补一层内容，会比继续强行加一段重徒步更合理。',
        highlights: [
          '山谷流泉在潜山官方资料里被称作藏在山水间的“历史博物馆”。',
          '地质公园博物馆在官方活动报道里常与主景区、雪湖里并列为春节热门点。',
          '如果队伍里有人第二天腿酸，这一组是最稳的收尾方式。'
        ],
        actions: [
          {
            label: '周边景点总览',
            url: 'https://www.tzs.com.cn/site-ah-tzs/node/315',
            variant: 'primary'
          },
          {
            label: '导航去地质博物馆',
            url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山地质公园博物馆&mode=car&src=yichang_travel&callnative=1',
            variant: 'secondary'
          }
        ]
      }
    ],
    budget: {
      items: [
        {
          item: '天柱山活动票',
          cost: '150 元',
          note: '按公开平旺季全价口径估算；武汉游客 2026 活动票按全价票激活终身免费权益。'
        },
        {
          item: '景区交通',
          cost: '30 元',
          note: '按公开常见接驳口径预留，实际是否使用看当天进山方式。'
        },
        {
          item: '单程索道',
          cost: '80 元',
          note: '推荐只留一段索道预算，兼顾体力和总花费。'
        },
        {
          item: '住宿',
          cost: '90 元',
          note: '按两间标间合计 360 元测算。'
        },
        {
          item: '餐饮',
          cost: '110 元',
          note: '含两天餐饮和上山补给，周六晚饭预算稍微放宽。'
        }
      ],
      title: '预算边界怎么控',
      description:
        '天柱山这条线要守住人均 500 元，关键就在“只留单程索道”和“住宿不追高价”。如果武汉活动票仍按全价票激活终身权益，这次其实已经是把未来回本一起算进去了。',
      chips: ['推荐总预算：每人约 460 元', '含单程索道，不含油费 / 过路费 / 停车', '地质博物馆可做自选加项'],
      alert:
        '如果你们改成双索道或住更贵的度假酒店，总价很容易超过 500 元 / 人。地质公园博物馆也建议作为自选加项，而不是默认全员硬加。'
    },
    stayCards: [
      {
        title: '首选住宿片区：潜山市区 / 雪湖里附近',
        description:
          '第一天从山上下来后，住在潜山市区比继续住山门周边更平衡。晚饭、咖啡、补给和第二天午饭都更方便，回武汉也更直接。'
      },
      {
        title: '备选住宿片区：茶庄游客中心周边',
        description:
          '如果你们更想把周六上山前后的转场压到最低，可以住游客中心附近。但这里的夜生活和吃喝选择没有市区丰富。'
      }
    ],
    foodCards: [
      {
        title: '官方美食优先级',
        description:
          '天柱山官网“美食天地”里能直接查到瓦罐土鸡汤、野生小河鱼、清炒地皮菇、天柱农家腊鸭、板栗烧肉等代表菜，这些适合作为你们周六晚饭和周日午饭的主点菜方向。'
      },
      {
        title: '周六晚饭建议',
        description:
          '爬完山后优先吃汤菜、鱼和热菜，不建议再硬塞太多重油辣的夜宵。雪湖里更适合一顿完整正餐后再慢慢逛。'
      }
    ],
    navCards: [
      {
        title: '天柱山茶庄游客中心',
        description: '周六第一个落点，建议把票务、集合和上洗手间都放在这里。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山茶庄游客中心&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市天柱山茶庄游客中心&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '天柱山南大门',
        description: '周六如果走经典西关线，可把这里当进山锚点。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山风景区南大门&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市天柱山风景区南大门&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '雪湖里历史文化街区',
        description: '周六晚饭和夜逛推荐点，山下烟火气最适合放在这里。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市雪湖里历史文化街区&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市雪湖里历史文化街区&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '山谷流泉文化园',
        description: '周日最推荐的轻量型补点，也和官方终身票权益直接相关。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市山谷流泉文化园&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市山谷流泉文化园&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '天柱山地质公园博物馆',
        description: '如果第二天想更轻松一点，就把这里作为可选补点。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山地质公园博物馆&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市天柱山地质公园博物馆&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      },
      {
        title: '三祖禅寺',
        description: '如果第二天更想走人文线，而不是看展，可以把这里作为备选补点。',
        actions: [
          {
            label: '导航',
            url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市三祖禅寺&mode=car&src=yichang_travel&callnative=1',
            variant: 'primary'
          },
          {
            label: '搜索',
            url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市三祖禅寺&src=yichang_travel',
            variant: 'secondary'
          }
        ]
      }
    ],
    routeVariants: [
      {
        id: 'tianzhu-mainline-qianshan',
        title: '线路 A · 潜山烟火主线',
        summary:
          '把第一天体力消耗留在山上，晚上和第二天都围绕潜山市区展开，最顺路，也最适合第一次去天柱山的周末队伍。',
        chips: ['最顺路', '预算最稳', '适合第一次去'],
        routeCards: [
          {
            title: '周六主线',
            description:
              '武汉 → 茶庄游客中心 / 天柱山景区南大门 → 经典西关登山线 → 炼丹湖 → 单程索道下山 → 雪湖里历史文化街区晚饭 → 潜山市区住宿'
          },
          {
            title: '周日主线',
            description:
              '酒店 → 山谷流泉文化园 → 可选天柱山地质公园博物馆或三祖禅寺 → 潜山市区午饭 → 武汉'
          },
          {
            title: '这条线的优点',
            description:
              '不额外拉开夜间车程，第二天还有余力做轻补点。对想把风景和节奏都守住的一组人来说，这条线最不容易后悔。'
          }
        ],
        reasonCards: [
          {
            title: '潜山收尾更稳',
            description:
              '爬完山后直接在潜山市区吃饭休息，省掉夜间转场，尤其适合第一次来天柱山、对下山时间不太有把握的队伍。'
          },
          {
            title: '预算更容易卡住 500 以内',
            description:
              '只保留单程索道、住宿不追高价、第二天以山谷流泉这类轻补点收尾，整体最容易把总花费稳定在目标内。'
          },
          {
            title: '第二天仍有内容',
            description:
              '山谷流泉、地质公园博物馆、三祖禅寺都属于补内容而不继续加体力压力的点，适合作为周末尾声。'
          }
        ],
        days: [
          {
            id: 'route-a-day-1',
            title: '线路 A 周六：武汉出发，天柱山主爬山',
            subtitle: '核心思路是中午前抵达、下午完成主爬线、傍晚下山吃顿好的。',
            items: [
              {
                time: '06:30',
                title: '武汉出发',
                description:
                  '建议直接走高速往潜山方向，首段车程通常在 3.5 至 4 小时之间。出发前就在武汉解决早餐，车上备水、能量棒和一件薄冲锋衣。',
                chips: ['建议至少两位会开高速的人同行', '山区当天风大时体感会明显下降']
              },
              {
                time: '10:15',
                title: '抵达天柱山茶庄游客中心，完成票务和整备',
                description:
                  '武汉身份证游客这次值得优先走官方活动票逻辑。按官方 2026 年公告，首次刷实体身份证入园后即可激活终身免费权益，但索道和景区交通仍需另算。',
                chips: ['带实体身份证', '活动票按全价票口径', '景区交通与索道另算'],
                actions: [
                  {
                    label: '高德导航',
                    url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山茶庄游客中心&mode=car&src=yichang_travel&callnative=1',
                    variant: 'primary'
                  },
                  {
                    label: '官方活动公告',
                    url: 'https://www.tzs.com.cn/site-ah-tzs/info/4970',
                    variant: 'secondary'
                  }
                ]
              },
              {
                time: '11:00',
                title: '景区附近简午餐',
                description:
                  '尽量吃热食但不要过饱，控制在 30 至 40 分钟。真正的重头戏在山上，午饭太拖会压缩后面的登顶和下山时间。'
              },
              {
                time: '11:40',
                title: '进入天柱山，走经典西关登山线',
                description:
                  '这次主推南大门方向进山的经典线：南大门 / 振衣岗 → 高奔台 → 神秘谷 → 天池峰 → 拜岳台 → 青龙背 → 莲花峰 → 炼丹湖。官方旧攻略里把这条线作为天柱山的经典登顶路径，强度不低，但看点够集中。',
                chips: ['主打奇石与狭谷', '高差明显', '适合 30 岁上下正常体能队伍']
              },
              {
                time: '15:30',
                title: '核心观景段：神秘谷、拜岳台、青龙背',
                description:
                  '真正最值回票价的部分在这里。神秘谷是天柱山最有辨识度的石缝穿行路段，拜岳台视野开阔，青龙背则是那种会让你直观感到“这趟没白来”的高位脊线。天气好时，连拍照和停留都很容易超时。'
              },
              {
                time: '17:00',
                title: '从炼丹湖一带下撤，优先选择单程索道下山',
                description:
                  '如果当天体力还行，也可以继续徒步下山；但为了把晚饭和休息时间留出来，建议保留一个单程索道预算。按公开票价口径，大龙窝索道单程约 80 元 / 人，这一步能省掉明显的膝盖负担。',
                chips: ['单程索道更适合控预算', '双索道会明显抬高总价', '索道票价以当日为准']
              },
              {
                time: '19:00',
                title: '去雪湖里历史文化街区晚饭和夜逛',
                description:
                  '雪湖里是潜山更适合做晚饭和散步的点。官方春节活动报道里提到，这里集合了本地年货、非遗手作、木偶戏和本地文化灯会元素，平时去也更像潜山的城市客厅。登山结束后把烟火气放在这里最合适。',
                actions: [
                  {
                    label: '导航去雪湖里',
                    url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市雪湖里历史文化街区&mode=car&src=yichang_travel&callnative=1',
                    variant: 'primary'
                  },
                  {
                    label: '官方街区活动参考',
                    url: 'https://www.tzs.com.cn/site-ah-tzs/info/4882',
                    variant: 'secondary'
                  }
                ]
              }
            ]
          },
          {
            id: 'route-a-day-2',
            title: '线路 A 周日：山谷流泉文化园 + 可选文化补点，傍晚回武汉',
            subtitle: '第二天不再追求第二次硬拉体力，而是把山下的人文和轻游补完整。',
            items: [
              {
                time: '08:30',
                title: '早餐和退房',
                description:
                  '潜山市区或雪湖里附近找一家出餐快的早餐店即可，重点是让队伍恢复体力。今天主打轻松游，不需要再背太多装备。'
              },
              {
                time: '09:30',
                title: '山谷流泉文化园',
                description:
                  '这是天柱山周边最适合跟主景区做组合的补充点。潜山官方资料里把这里概括为藏在山水之间的“历史博物馆”，重点是摩崖石刻和山水人文叠加的气质。对第一天爬完山的人来说，这里节奏更舒展，也更适合拍照和慢看。',
                chips: ['武汉终身票活动权益含山谷流泉文化园', '适合 1 至 1.5 小时', '比继续硬爬第二座山更合理'],
                actions: [
                  {
                    label: '导航去山谷流泉',
                    url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市山谷流泉文化园&mode=car&src=yichang_travel&callnative=1',
                    variant: 'primary'
                  },
                  {
                    label: '周边景点总览',
                    url: 'https://www.tzs.com.cn/site-ah-tzs/node/315',
                    variant: 'secondary'
                  }
                ]
              },
              {
                time: '11:20',
                title: '二选一补点：地质公园博物馆或三祖禅寺',
                description:
                  '如果更想补知识和轻松看展，就去天柱山地质公园博物馆；如果更想看潜山的人文底色，就去三祖禅寺。两个点都适合作为第二天的“轻补位”，没必要全塞进来。',
                chips: ['博物馆更适合雨天或怕累', '三祖禅寺更偏人文线', '二选一更稳妥']
              },
              {
                time: '13:00',
                title: '潜山市区午饭',
                description:
                  '午饭建议回到市区解决，优先找徽菜土菜馆或雪湖里一带的餐饮，点瓦罐土鸡汤、野生小河鱼、清炒地皮菇、农家腊鸭和板栗烧肉这种当地代表菜。'
              },
              {
                time: '14:30',
                title: '返程回武汉',
                description:
                  '如果中午没有拖太久，下午 14:30 至 15:00 离开潜山比较稳，晚上 18:30 至 19:30 左右能回到武汉。这样第二天不会像宜昌线那样压到太晚。'
              }
            ]
          }
        ],
        budget: {
          items: [
            {
              item: '天柱山活动票',
              cost: '150 元',
              note: '按公开平旺季全价口径估算；武汉游客 2026 活动票按全价票激活终身免费权益。'
            },
            {
              item: '景区交通',
              cost: '30 元',
              note: '按公开常见接驳口径预留，实际是否使用看当天进山方式。'
            },
            {
              item: '单程索道',
              cost: '80 元',
              note: '推荐只留一段索道预算，兼顾体力和总花费。'
            },
            {
              item: '住宿',
              cost: '90 元',
              note: '按两间标间合计 360 元测算。'
            },
            {
              item: '餐饮',
              cost: '110 元',
              note: '含两天餐饮和上山补给，周六晚饭预算稍微放宽。'
            }
          ],
          title: '预算边界怎么控',
          description:
            '线路 A 要守住人均 500 元，关键就在“只留单程索道”和“住宿不追高价”。潜山收尾不额外拉夜间转场，也最容易避免隐性消费。',
          chips: ['推荐总预算：每人约 460 元', '含单程索道，不含油费 / 过路费 / 停车', '地质博物馆可做自选加项'],
          alert:
            '如果你们改成双索道或住更贵的度假酒店，总价很容易超过 500 元 / 人。地质公园博物馆也建议作为自选加项，而不是默认全员硬加。'
        },
        stayCards: [
          {
            title: '首选住宿片区：潜山市区 / 雪湖里附近',
            description:
              '第一天从山上下来后，住在潜山市区比继续住山门周边更平衡。晚饭、咖啡、补给和第二天午饭都更方便，回武汉也更直接。'
          },
          {
            title: '备选住宿片区：茶庄游客中心周边',
            description:
              '如果你们更想把周六上山前后的转场压到最低，可以住游客中心附近。但这里的夜生活和吃喝选择没有市区丰富。'
          }
        ],
        foodCards: [
          {
            title: '官方美食优先级',
            description:
              '天柱山官网“美食天地”里能直接查到瓦罐土鸡汤、野生小河鱼、清炒地皮菇、天柱农家腊鸭、板栗烧肉等代表菜，这些适合作为你们周六晚饭和周日午饭的主点菜方向。'
          },
          {
            title: '周六晚饭建议',
            description:
              '爬完山后优先吃汤菜、鱼和热菜，不建议再硬塞太多重油辣的夜宵。雪湖里更适合一顿完整正餐后再慢慢逛。'
          }
        ],
        navCards: [
          {
            title: '天柱山茶庄游客中心',
            description: '周六第一个落点，建议把票务、集合和上洗手间都放在这里。',
            actions: [
              {
                label: '导航',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山茶庄游客中心&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市天柱山茶庄游客中心&src=yichang_travel',
                variant: 'secondary'
              }
            ]
          },
          {
            title: '天柱山南大门',
            description: '周六如果走经典西关线，可把这里当进山锚点。',
            actions: [
              {
                label: '导航',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山风景区南大门&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市天柱山风景区南大门&src=yichang_travel',
                variant: 'secondary'
              }
            ]
          },
          {
            title: '雪湖里历史文化街区',
            description: '周六晚饭和夜逛推荐点，山下烟火气最适合放在这里。',
            actions: [
              {
                label: '导航',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市雪湖里历史文化街区&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市雪湖里历史文化街区&src=yichang_travel',
                variant: 'secondary'
              }
            ]
          },
          {
            title: '山谷流泉文化园',
            description: '周日最推荐的轻量型补点，也和官方终身票权益直接相关。',
            actions: [
              {
                label: '导航',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市山谷流泉文化园&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市山谷流泉文化园&src=yichang_travel',
                variant: 'secondary'
              }
            ]
          },
          {
            title: '天柱山地质公园博物馆',
            description: '如果第二天想更轻松一点，就把这里作为可选补点。',
            actions: [
              {
                label: '导航',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山地质公园博物馆&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市天柱山地质公园博物馆&src=yichang_travel',
                variant: 'secondary'
              }
            ]
          },
          {
            title: '三祖禅寺',
            description: '如果第二天更想走人文线，而不是看展，可以把这里作为备选补点。',
            actions: [
              {
                label: '导航',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市三祖禅寺&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市三祖禅寺&src=yichang_travel',
                variant: 'secondary'
              }
            ]
          }
        ]
      },
      {
        id: 'tianzhu-anqing-detour',
        title: '线路 B · 安庆美食绕行线',
        summary:
          '第一天登山后继续开到安庆主城区，把安庆味密集接进周末行程。适合能接受一段夜间转场、又明确想把“吃”摆到第一优先级的队伍。',
        chips: ['更会吃', '夜间多一段车程', '仍可卡在 500 内'],
        routeCards: [
          {
            title: '周六主线',
            description:
              '武汉 → 茶庄游客中心 / 天柱山景区南大门 → 经典西关登山线 → 单程索道下山 → 简单冲澡换衣 → 驱车去安庆主城区 → 晚饭 + 夜逛'
          },
          {
            title: '周日主线',
            description:
              '安庆市区早餐吃炒面 / 牛肉包子 → 大南门特色文化街、人民路步行街或倒扒狮历史文化街区慢逛 → 午饭补牛肉面 / 地方炒菜 → 武汉'
          },
          {
            title: '这条线的优点',
            description:
              '它不是为了多看一个大景区，而是把“爬完山后狠狠干饭”这件事真正做完整。对于愿意为一顿地方味多开一段的人，这条线更有记忆点。'
          }
        ],
        reasonCards: [
          {
            title: '安庆更适合承接“下山后吃什么”',
            description:
              '潜山更适合稳稳收尾，安庆则更适合把地方味密度拉满。炒面、牛肉包子、牛肉面和山粉圆子烧肉这一套，放在安庆主城区比放在景区山门附近更完整。'
          },
          {
            title: '用街区做锚点，比追单店更合理',
            description:
              '这条线真正的锚点应该是大南门特色文化街、人民路步行街这些区域。具体店铺可以参考你给的社媒口碑，但不建议把全队节奏押在某一家店是否排队、是否临时休息上。'
          },
          {
            title: '支线成立的前提是下山别太晚',
            description:
              '如果周六 18:30 以后还没真正离开山门，或者队伍里已经明显疲惫，这条线就该及时切回线路 A。线路 B 的价值在于吃得尽兴，不是强行赶场。'
          }
        ],
        days: [
          {
            id: 'route-b-day-1',
            title: '线路 B 周六：天柱山主爬山后，夜转安庆主城区',
            subtitle: '第一天前半段和线路 A 一样，但下山后的目标从潜山改成安庆市区。',
            items: [
              {
                time: '06:30',
                title: '武汉出发',
                description:
                  '建议早点出城，保证中午前后能开始登山。线路 B 晚上还要再开一段，白天时间控制比线路 A 更重要。',
                chips: ['司机轮换提前定好', '早餐在武汉解决更稳']
              },
              {
                time: '10:15',
                title: '抵达天柱山茶庄游客中心，完成票务和整备',
                description:
                  '武汉游客优先按官方活动票逻辑入园。带好实体身份证，景区交通和索道单独计算，这部分和线路 A 完全一致。',
                chips: ['带实体身份证', '活动票权益仍建议临行前再确认', '索道和接驳另算'],
                actions: [
                  {
                    label: '高德导航',
                    url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山茶庄游客中心&mode=car&src=yichang_travel&callnative=1',
                    variant: 'primary'
                  },
                  {
                    label: '官方活动公告',
                    url: 'https://www.tzs.com.cn/site-ah-tzs/info/4970',
                    variant: 'secondary'
                  }
                ]
              },
              {
                time: '11:00',
                title: '简午餐后进山，仍走经典西关线',
                description:
                  '路线仍建议用南大门 / 振衣岗 → 高奔台 → 神秘谷 → 拜岳台 → 青龙背 → 炼丹湖这一套。线路 B 不改变白天的主景区逻辑，只改变下山后的目的地。'
              },
              {
                time: '15:30',
                title: '重点看神秘谷、拜岳台、青龙背',
                description:
                  '这里还是天柱山最值的一段。要想把晚上安庆晚饭吃得从容，拍照和停留别拖得太散，尽量在 17:00 左右开始下撤。'
              },
              {
                time: '17:00',
                title: '单程索道下山，换衣补水，准备去安庆',
                description:
                  '线路 B 不建议再赌全程徒步下山。把单程索道这 80 元花掉，换来更完整的夜间城市行程是划算的。下山后简单洗把脸、换件干衣服再上车，人会舒服很多。',
                chips: ['线路 B 更建议保留单程索道', '下山后先补水和热量', '别把自己开到过累']
              },
              {
                time: '18:20',
                title: '驱车去安庆主城区',
                description:
                  '潜山到安庆主城区公开自驾参考约 76.98 公里、1 小时 15 分。实际晚高峰可能略慢一点，但整体仍在可接受范围内，属于“多开一段就能换来完整城市晚饭”的量级。',
                actions: [
                  {
                    label: '导航去大南门',
                    url: 'https://uri.amap.com/navigation?to=安徽省安庆市迎江区大南门特色文化街&mode=car&src=yichang_travel&callnative=1',
                    variant: 'primary'
                  },
                  {
                    label: '路线里程参考',
                    url: 'https://www.icauto.com.cn/route/1763_1760.html',
                    variant: 'secondary'
                  }
                ]
              },
              {
                time: '19:40',
                title: '安庆晚饭：山粉圆子烧肉、鸡汤泡炒米、地方炒菜优先',
                description:
                  '四个人最适合找一家能稳稳坐下来的土菜馆，主点山粉圆子烧肉、鸡汤泡炒米，再配芹菜芽子炒肉丝、白切肚片或小河鲜这一类下饭菜。你给的社媒线索里，“薄利小菜馆（东方丽景花园店）”可以作为参考落点，但不必只盯这一家。',
                chips: ['大菜放在晚饭吃', '优先选择离街区近、停车方便的店', '社媒店做参考，不做硬绑定'],
                actions: [
                  {
                    label: '社媒参考：薄利小菜馆',
                    url: 'https://uri.amap.com/search?keyword=安徽省安庆市迎江区棋盘山路90号薄利小菜馆东方丽景花园店&src=yichang_travel',
                    variant: 'primary'
                  },
                  {
                    label: '搜索大南门周边餐饮',
                    url: 'https://uri.amap.com/search?keyword=安徽省安庆市迎江区大南门特色文化街 美食&src=yichang_travel',
                    variant: 'secondary'
                  }
                ]
              },
              {
                time: '21:10',
                title: '饭后夜逛：大南门特色文化街或人民路步行街',
                description:
                  '如果晚饭在大南门片区，就顺势走一段老城和滨江氛围；如果想吃点夜宵或随手买小吃，再转人民路步行街。线路 B 的核心不是再塞景点，而是把这份城市烟火真正吃完、走完、消化完。',
                actions: [
                  {
                    label: '搜索人民路步行街',
                    url: 'https://uri.amap.com/search?keyword=安徽省安庆市迎江区人民路步行街&src=yichang_travel',
                    variant: 'primary'
                  },
                  {
                    label: '搜索倒扒狮历史文化街区',
                    url: 'https://uri.amap.com/search?keyword=安庆古城 倒扒狮历史文化街区&src=yichang_travel',
                    variant: 'secondary'
                  }
                ]
              }
            ]
          },
          {
            id: 'route-b-day-2',
            title: '线路 B 周日：安庆早餐 + 老城慢逛，午饭后返武汉',
            subtitle: '第二天不追大景区，而是把早餐和一小段老城 / 街区慢逛做完整。',
            items: [
              {
                time: '08:30',
                title: '早餐：安庆炒面 + 牛肉包子优先',
                description:
                  '这条线里，早餐本身就是一项体验。建议找炒面和牛肉包子作为第一顿，再看胃口补一碗绿豆圆子或汤。你给的社媒线索里，“正宗老杨面馆”可以当参考点，但本地人也普遍认为安庆炒面是“随便找店都能吃出差异”的东西。',
                chips: ['早餐别吃太拖', '炒面和包子优先级高于花哨网红店', '社媒参考店仅供落点'],
                actions: [
                  {
                    label: '社媒参考：老杨面馆',
                    url: 'https://uri.amap.com/search?keyword=安徽省安庆市大观区宽路31号正宗老杨面馆&src=yichang_travel',
                    variant: 'primary'
                  },
                  {
                    label: '搜索大南门牛肉包子',
                    url: 'https://uri.amap.com/search?keyword=安徽省安庆市迎江区大南门 牛肉包子&src=yichang_travel',
                    variant: 'secondary'
                  }
                ]
              },
              {
                time: '09:40',
                title: '大南门特色文化街 / 人民路步行街 / 倒扒狮三选一慢逛',
                description:
                  '早餐后别再拉太大圈，围绕老城核心区做 1 至 1.5 小时慢逛就够了。想要更偏老城气质就去大南门，想要更生活化的小吃街感就走人民路，想补一点历史街区氛围就加倒扒狮。',
                chips: ['三选一最合理', '停车尽量停一次后步行串联', '控制在中午前结束']
              },
              {
                time: '11:30',
                title: '午饭：牛肉面或补一顿安庆土菜',
                description:
                  '如果早餐吃得不算重，午饭可以补一碗带卤香底味的安庆牛肉面，再随手吃点人民路一带的小吃或油炸串；如果早餐已经很实在，午饭就简化成一顿轻土菜，把返程时间留出来。'
              },
              {
                time: '13:00',
                title: '返程回武汉',
                description:
                  '建议最晚 13:30 前离开安庆。这样即使中途只在服务区做一次短停，也能把回到武汉的时间控制在 18:00 至 19:30 左右，不至于把周日晚上拖得过晚。'
              }
            ]
          }
        ],
        budget: {
          items: [
            {
              item: '天柱山活动票',
              cost: '150 元',
              note: '和线路 A 一样，按武汉游客 2026 活动票首次激活口径估算。'
            },
            {
              item: '景区交通',
              cost: '30 元',
              note: '按公开常见接驳口径预留。'
            },
            {
              item: '单程索道',
              cost: '80 元',
              note: '线路 B 更建议保留单程索道，否则容易把晚饭时间压没。'
            },
            {
              item: '住宿',
              cost: '100 元',
              note: '按安庆主城区两间经济型标间合计 400 元上下测算。'
            },
            {
              item: '餐饮',
              cost: '130 元',
              note: '把安庆晚饭、早餐和午饭都算得更松一点。'
            }
          ],
          title: '线路 B 的预算边界',
          description:
            '线路 B 的门票成本和线路 A 基本一样，变化主要在餐饮和城市住宿。只要不追加双索道、也不追高价酒店，人均仍有机会压在 500 元以内，但这条线不包含多出来的油费和过路费。',
          chips: ['推荐总预算：每人约 490 元', '不含安庆支线增加的油费 / 过路费 / 停车', '适合明确想吃安庆风味的一组人'],
          alert:
            '如果周六晚饭临时升级成高消费餐厅、又叠加宵夜和更高房价，线路 B 很容易突破 500 元 / 人。它能成立，前提是把钱花在对的地方，而不是一路都加码。'
        },
        stayCards: [
          {
            title: '首选住宿片区：安庆大南门 / 人民路 / 老城核心区附近',
            description:
              '住在老城核心区，晚饭、夜逛和第二天早餐都能压缩在同一片区域里完成。对线路 B 来说，住宿不是为了风景，而是为了把吃和走路串得更顺。'
          },
          {
            title: '兜底原则：下山太晚就直接切回线路 A',
            description:
              '如果周六实际下山时间明显晚于预期，或者队伍状态不好，最理性的做法是放弃夜转安庆，直接回潜山市区收尾。线路 B 是“有余裕时更好玩”，不是“无论如何都要执行”。'
          }
        ],
        foodCards: [
          {
            title: '这条线最值得吃的安庆味',
            description:
              '优先级建议按“山粉圆子烧肉 / 鸡汤泡炒米 / 安庆炒面 / 牛肉包子 / 安庆牛肉面 / 人民路小吃”来排。四个人周六晚饭适合吃山粉圆子烧肉和鸡汤泡炒米这种大菜，周日再用炒面、包子和牛肉面补完整。'
          },
          {
            title: '社媒门店怎么加最合适',
            description:
              '“薄利小菜馆（东方丽景花园店）”和“正宗老杨面馆”可以保留在页面里当参考导航点，但文案上只把它们当作社媒口碑参考，不把营业时间和排队情况写死。这样既尊重你找到的线索，也避免页面把不稳定信息说得过满。'
          }
        ],
        navCards: [
          {
            title: '天柱山茶庄游客中心',
            description: '周六白天登山部分依旧从这里开始。',
            actions: [
              {
                label: '导航',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市潜山市天柱山茶庄游客中心&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市潜山市天柱山茶庄游客中心&src=yichang_travel',
                variant: 'secondary'
              }
            ]
          },
          {
            title: '安庆大南门特色文化街',
            description: '线路 B 最稳的晚饭与夜逛锚点，适合把晚饭和老城氛围放在一起。',
            actions: [
              {
                label: '导航',
                url: 'https://uri.amap.com/navigation?to=安徽省安庆市迎江区大南门特色文化街&mode=car&src=yichang_travel&callnative=1',
                variant: 'primary'
              },
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市迎江区大南门特色文化街&src=yichang_travel',
                variant: 'secondary'
              }
            ]
          },
          {
            title: '人民路步行街',
            description: '如果想把早餐后的慢逛和小吃放到一起，这里是更生活流的选择。',
            actions: [
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市迎江区人民路步行街&src=yichang_travel',
                variant: 'primary'
              }
            ]
          },
          {
            title: '倒扒狮历史文化街区',
            description: '周日上午可选的老城慢逛点，不想只吃也可以加一小段文化街区步行。',
            actions: [
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安庆古城 倒扒狮历史文化街区&src=yichang_travel',
                variant: 'primary'
              }
            ]
          },
          {
            title: '社媒参考：薄利小菜馆（东方丽景花园店）',
            description: '适合四个人坐下来吃一顿像样晚饭的社媒参考点。',
            actions: [
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市迎江区棋盘山路90号薄利小菜馆东方丽景花园店&src=yichang_travel',
                variant: 'primary'
              }
            ]
          },
          {
            title: '社媒参考：正宗老杨面馆',
            description: '适合做周日早餐或夜宵的参考落点，重点还是吃安庆炒面这件事本身。',
            actions: [
              {
                label: '搜索',
                url: 'https://uri.amap.com/search?keyword=安徽省安庆市大观区宽路31号正宗老杨面馆&src=yichang_travel',
                variant: 'primary'
              }
            ]
          }
        ]
      }
    ],
    notes: [
      {
        title: '一定提前确认',
        items: [
          '武汉游客活动票是否仍按官方 2026 公告执行，首次入园是否需要提前在线预约。',
          '当天是否准备保留单程索道，如果天气和体力都好，也可以把这部分当作机动预算。',
          '住宿是否带停车位，尤其是周六如果住雪湖里或市区核心区要提前问清。',
          '如果选安庆美食绕行线，周六下山时间和司机体力必须现实评估；如果状态不对，就直接退回潜山主线。',
          '如果第二天要去地质公园博物馆、三祖禅寺或安庆老城街区，建议临行前再确认开放安排。'
        ]
      },
      {
        title: '随车与登山装备',
        items: [
          '防滑徒步鞋、薄冲锋衣、登山杖或护膝，天柱山比宜昌那条线更吃腿。',
          '至少 1.5 升饮水和能量棒，山上补给别完全指望景区点位。',
          '帽子、墨镜和纸巾，春季大风和日照变化都比较明显。',
          '准备一套下山后更换的轻便衣服，晚饭和回酒店会舒服很多。'
        ]
      }
    ],
    sources: [
      {
        title: '官方与半官方信息',
        links: [
          { label: '天柱山 2026 武汉游客“一次购票、终身免费”公告', url: 'https://www.tzs.com.cn/site-ah-tzs/info/4970' },
          { label: '天柱山景区“东进西出”官方线路攻略', url: 'https://www.tzs.com.cn/site-ah-tzs/info/4609' },
          { label: '大龙窝索道官方页面', url: 'https://www.tzs.com.cn/site-ah-tzs/info/1054' },
          { label: '周边景点总览（山谷流泉、三祖寺等）', url: 'https://www.tzs.com.cn/site-ah-tzs/node/315' },
          { label: '雪湖里历史文化街区活动参考', url: 'https://www.tzs.com.cn/site-ah-tzs/info/4882' },
          { label: '天柱山官网“美食天地”', url: 'https://www.tzs.com.cn/site-ah-tzs/node/312' }
        ]
      },
      {
        title: '补充票价与交通参考',
        links: [
          { label: '武汉到天柱山与开放时间参考', url: 'https://ah.ifeng.com/c/8iM2Bgx6SZs' },
          { label: '天柱山门票和索道价格汇总参考', url: 'https://m.wenda.bendibao.com/mip/148162.shtm' }
        ],
        note: '票价和索道价格我同时参考了第三方信息页，因为天柱山官网的票务页抓取不稳定。临行前请以“天柱山旅游官方平台”当日价格为准。'
      },
      {
        title: '安庆美食绕行线补充参考',
        links: [
          { label: '潜山到安庆自驾距离参考', url: 'https://www.icauto.com.cn/route/1763_1760.html' },
          { label: '安庆大南门特色文化街开街报道', url: 'https://news.cjn.cn/zjjjdpd/yw_20048/202505/t5129794.htm' },
          { label: '安庆概况与城市气质参考', url: 'https://www.anqing.gov.cn/zjaq/aqgk/index.html' }
        ],
        note: '安庆支线里涉及的具体门店主要来自你提供的社媒线索，所以我把它们定位成“口碑参考店”，没有把营业时间和排队情况写死。临行前请以高德和现场信息为准。'
      }
    ]
  }
]

export const tripsById = trips.reduce<Record<string, TripPlan>>((result, trip) => {
  result[trip.id] = trip
  return result
}, {})
