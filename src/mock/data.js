export const companyInfo = {
  name: "XX科技",
  logo: "XX科技",
  slogan: "智慧城市解决方案提供商",
  phone: "400-888-6666",
  email: "bid@xxtech.com",
  address: "北京市海淀区中关村科技园A座18层",
};

export const navLinks = [
  { path: "/", label: "首页" },
  { path: "/solutions", label: "解决方案" },
  { path: "/architecture", label: "产品架构" },
  { path: "/advantages", label: "核心优势" },
  { path: "/cases", label: "成功案例" },
  { path: "/contact", label: "联系我们" },
];

export const heroData = {
  title: "智慧城管平台",
  subtitle: "AI 赋能城市治理现代化",
  ctaText: "了解解决方案",
  ctaPath: "/solutions",
};

export const solutionsData = [
  {
    id: 1,
    title: "智能巡查",
    icon: "search",
    desc: "利用 AI 视觉识别技术，自动发现占道经营、违法建设、暴露垃圾等城市问题，实现 7×24 小时不间断智能巡查。",
    detail:
      "基于深度学习模型，支持 50+ 类城市问题自动识别，覆盖视频巡查、无人机巡查、移动终端巡查等多种方式。识别准确率达 99.9%，大幅减少人工巡查成本。",
  },
  {
    id: 2,
    title: "事件调度",
    icon: "bolt",
    desc: '构建"发现-派遣-处置-反馈"闭环流程，实现事件自动分派、智能调度、实时跟踪。',
    detail:
      "智能派遣引擎根据事件类型、地理位置、责任部门等信息，自动将事件分派至对应处置单位。支持多级调度、跨部门协同，处置效率提升 300%。",
  },
  {
    id: 3,
    title: "数据分析",
    icon: "chart",
    desc: "汇聚多源数据，通过可视化大屏和智能分析模型，为城市治理决策提供数据支撑。",
    detail:
      "整合 12345 热线、视频巡查、网格员上报、IoT 传感器等多渠道数据，构建城市治理数据中台。提供热力图、趋势分析、预警模型等分析工具。",
  },
  {
    id: 4,
    title: "公众服务",
    icon: "people",
    desc: "打通 12345 热线、微信小程序、APP 等多渠道，构建市民参与城市治理的桥梁。",
    detail:
      "市民可通过微信小程序、APP、网站等多渠道上报城市问题，实时查看处置进度。支持积分激励、评价反馈机制，构建共建共治共享格局。",
  },
];

export const architectureData = {
  title: "产品功能架构",
  subtitle: "感知层 - 平台层 - 应用层 三层架构",
  layers: [
    {
      name: "应用层",
      color: "app",
      items: ["智能巡查", "事件调度", "数据分析", "公众服务", "指挥大屏"],
    },
    {
      name: "平台层",
      color: "platform",
      items: ["AI 算法引擎", "数据中台", "业务中台", "消息中心"],
    },
    {
      name: "感知层",
      color: "sense",
      items: ["视频监控", "无人机巡查", "IoT 传感器", "移动终端"],
    },
  ],
};

export const advantagesData = [
  {
    number: "99.9%",
    label: "识别准确率",
    desc: "深度学习算法，城市问题精准识别",
  },
  {
    number: "3 min",
    label: "事件响应",
    desc: "从发现到派遣，全程自动化处理",
  },
  {
    number: "50+",
    label: "城市覆盖",
    desc: "全国 50+ 城市成功落地经验",
  },
  {
    number: "7×24h",
    label: "运维保障",
    desc: "全天候技术团队驻场支持",
  },
  {
    number: "0",
    label: "安全事故",
    desc: "等保三级认证，数据安全保障",
  },
  {
    number: "100万+",
    label: "事件处理",
    desc: "累计处理城市管理事件超百万",
  },
];

export const casesData = [
  {
    id: 1,
    client: "北京市城管局",
    project: "市级智慧城管平台建设",
    stats: [
      { label: "覆盖区域", value: "16 个区" },
      { label: "处置效率提升", value: "320%" },
      { label: "年处理事件", value: "45 万件" },
    ],
    desc: "为北京市搭建了覆盖全市 16 个区的智慧城管综合平台，实现城市问题智能发现、快速派遣、高效处置，年处理事件超 45 万件，处置效率提升 320%。",
  },
  {
    id: 2,
    client: "上海市浦东新区",
    project: "区城管智能巡查系统",
    stats: [
      { label: "接入摄像头", value: "2,800+ 路" },
      { label: "自动发现率", value: "87%" },
      { label: "人工成本降低", value: "60%" },
    ],
    desc: "为浦东新区部署了 2,800+ 路视频 AI 巡查系统，实现城市问题自动发现率达 87%，大幅降低人工巡查成本 60%。",
  },
  {
    id: 3,
    client: "广州市天河区",
    project: "数字城管升级改造项目",
    stats: [
      { label: "系统上线时间", value: "45 天" },
      { label: "市民满意度", value: "96.5%" },
      { label: "获评等级", value: "省级优秀" },
    ],
    desc: "为天河区完成数字城管系统升级改造，仅 45 天即完成上线，市民满意度达 96.5%，获评省级优秀项目。",
  },
];
