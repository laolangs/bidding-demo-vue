// ============================================================
// 模拟数据 — 在此文件中填写你的投标项目数据
// AI 会读取这些数据生成页面内容
// ============================================================

// 公司信息
export const companyInfo = {
  name: "", // 公司名称
  logo: "", // Logo 文字
  slogan: "", // 公司定位/口号
  phone: "", // 联系电话
  email: "", // 商务邮箱
  address: "", // 公司地址
};

// 导航菜单
export const navLinks = [
  { path: "/", label: "首页" },
  { path: "/solutions", label: "解决方案" },
  { path: "/architecture", label: "产品架构" },
  { path: "/advantages", label: "核心优势" },
  { path: "/cases", label: "成功案例" },
  { path: "/contact", label: "联系我们" },
];

// 首屏 Hero
export const heroData = {
  title: "", // 大标题
  subtitle: "", // 副标题
  ctaText: "", // 按钮文字
  ctaPath: "", // 按钮跳转路径
};

// 解决方案（每个方案包含简述和详细描述）
export const solutionsData = [
  // {
  //   id: 1,
  //   title: '方案名称',
  //   icon: 'search',        // 图标名: search/bolt/chart/people
  //   desc: '一句话简述',
  //   detail: '详细描述（展示在解决方案详情页）',
  // },
];

// 产品架构（三层）
export const architectureData = {
  title: "产品功能架构",
  subtitle: "",
  layers: [
    // {
    //   name: '应用层',
    //   color: 'app',       // app/platform/sense
    //   items: ['模块1', '模块2', '模块3'],
    // },
  ],
};

// 核心优势
export const advantagesData = [
  // {
  //   number: '99.9%',     // 大数字
  //   label: '指标名称',
  //   desc: '补充说明',
  // },
];

// 成功案例
export const casesData = [
  // {
  //   id: 1,
  //   client: '客户名称',
  //   project: '项目名称',
  //   stats: [
  //     { label: '指标', value: '数据' },
  //   ],
  //   desc: '案例描述',
  // },
];
