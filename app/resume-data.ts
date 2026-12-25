export type ResumeLocale = "zh" | "en";

export type ResumeEducation = {
  school: string;
  degree: string;
  period: string;
  location: string;
  notes: readonly string[];
};

export type ResumeProject = {
  slug: string;
  name: string;
  category: string;
  period?: string;
  role: string;
  highlights: readonly string[];
  publicUrl?: string;
  demo?: { href: string; label: string };
};

export type ResumeExperience = {
  id: string;
  organization: string;
  role: string;
  period: string;
  highlights: readonly string[];
};

export type ResumeData = {
  name: string;
  alternateName: string;
  downloadName: string;
  title: string;
  summary: string;
  location: string;
  education: readonly ResumeEducation[];
  projects: readonly ResumeProject[];
  internships: readonly ResumeExperience[];
  activities: readonly ResumeExperience[];
  skills: readonly { category: string; items: readonly string[] }[];
  contact: {
    email: string;
    phone: string;
    wechat: string;
    github: string;
    githubLabel: string;
    linkedin: string;
  };
};

// The homepage, online résumés and both downloads share these records.
const contact: ResumeData["contact"] = {
  email: "Ashleyx17@proton.me",
  phone: "13725293628",
  wechat: "13725293628",
  github: "https://github.com/x132204x-web",
  githubLabel: "x132204x-web",
  linkedin: "https://www.linkedin.com/in/ashley-xia17/",
};

const finalAceUrl = "https://finalace.online";

export const resumeData: Record<ResumeLocale, ResumeData> = {
  zh: {
    name: "夏诗淇",
    alternateName: "Ashley Xia",
    downloadName: "夏诗淇-中国农业大学-2028届-AI与商业.pdf",
    title: "求职意向 · AI 与商业相关岗位",
    summary: "中国农业大学地理信息科学本科生，曾在智健启能参与 AI 健康应用开发。独立设计并开发了 AI 备考工具 FinalACE 和面向中小商家的微信小程序云品册，参与校园 3D 打印平台的产品设计与上线测试。",
    location: "北京",
    education: [
      {
        school: "中国农业大学",
        degree: "地理信息科学 · 本科",
        period: "2024 — 2028（预计毕业）",
        location: "北京",
        notes: ["GPA 3.56 / 4.0"],
      },
      {
        school: "加州大学圣迭戈分校（UC San Diego）",
        degree: "交换生",
        period: "2026.09 — 2026.12",
        location: "美国圣迭戈",
        notes: [
          "全球化｜分析国际贸易和资本流动如何影响产业布局与居民收入。",
          "GIS II 空间分析｜使用 ArcGIS Pro 进行图层叠加分析，识别洪水风险区域。",
          "心智与大脑（Minds and Brains）｜结合注意力与记忆机制，分析 AI 学习工具的反馈方式。",
        ],
      },
    ],
    internships: [
      {
        id: "zhijian-internship",
        organization: "智健启能科技有限公司",
        role: "技术实习生 · AI 健康方向",
        period: "2026.07 — 2026.09",
        highlights: [
          "借助 AI 工具开发和改进 Express 等应用的功能，参与 AI 健康应用的界面设计与开发。",
          "参与微信小程序界面开发，通过多轮改版优化网站的页面布局和视觉层次。",
          "协助团队完成网站和应用项目中的数据库相关任务。",
        ],
      },
    ],
    projects: [
      {
        slug: "finalace",
        name: "FinalACE",
        category: "AI 备考工具",
        role: "独立设计与开发",
        highlights: [
          "从自身备考时缺少配套练习的需求出发，独立撰写 PRD，借助 AI 编程工具在 5 天内完成首版。",
          "围绕主动回忆设计复习流程。AI 按章节提炼课件考点并出题，学生先作答，再看分步解析、重练错题。",
          "组织两轮内测，记录登录和答题环节的问题，根据用户反馈改版课程页和学习看板，增设反馈入口。",
        ],
        demo: { href: "/zh/full/projects/finalace/?from=zh#demo", label: "38 秒演示" },
        publicUrl: finalAceUrl,
      },
      {
        slug: "cloud-catalog",
        name: "云品册",
        category: "中小商家商品画册小程序",
        role: "独立设计与开发",
        highlights: [
          "将分散在相册和表格中的图片、规格与报价整合为商品画册，方便商家按名称或 SKU 查找商品。",
          "开发批量导入功能，商家可直接关联相册图片与表格中的规格，省去逐件录入的步骤。",
          "区分团队编辑和客户只读权限。商家可邀请同事共同维护画册，客户无需加入团队即可在微信查看。",
        ],
      },
      {
        slug: "campus-3d-printing",
        name: "校园 3D 打印平台",
        category: "校园服务小程序 · 已正式上线",
        role: "团队项目 · 产品设计与测试",
        period: "2026.06 — 至今",
        highlights: [
          "为学生提供校内 3D 打印服务，支持在微信中预览模型、下单、跟踪进度并选择自提或配送。",
          "参与设计两种下单流程。自带 STL 文件需由管理员核价，已审核的社区模型可直接选色下单。",
          "协调开发并测试从报价到下单的完整流程，核对费用和打印耗时预估。",
        ],
      },
    ],
    activities: [
      {
        id: "career-office",
        organization: "中国农业大学就业创新办公室",
        role: "学生助管",
        period: "2025.09 — 至今",
        highlights: [
          "审核企业信息和招聘公告，使用 Excel 等办公工具核对、分类并汇总招聘数据。",
          "参与筹划百余家企业到场的校园招聘会，对接企业和校内部门，协助现场签到、答疑与学生引导。",
        ],
      },
      {
        id: "summer-camp",
        organization: "种太阳公益夏令营",
        role: "课程导师 · 队记总负责人",
        period: "2025.04 — 2025.08",
        highlights: [
          "为乡村学生设计并讲授地理、美育和科学课程，根据团队试讲反馈修订教案。",
          "统筹会议记录与团队材料收集，跟进提交进度，整理项目档案并撰写结项报告。",
          "主持每日团队复盘，根据现场需求调整活动安排与人员分工。",
        ],
      },
    ],
    skills: [
      { category: "产品与开发", items: ["需求分析与 PRD", "原型设计", "用户测试", "Cursor、Codex 辅助开发", "Next.js、TypeScript"] },
      { category: "AI 工具评估", items: ["对照产品需求检查生成的代码，分析偏差并调整提示词和上下文"] },
      { category: "数据与空间分析", items: ["Excel 数据核对与统计", "SQL", "Python（基础）", "ArcGIS Pro", "QGIS"] },
      { category: "语言能力", items: ["普通话", "粤语", "英语（雅思 6.5，大学英语四、六级均 600 分以上）"] },
    ],
    contact,
  },
  en: {
    name: "Ashley Xia",
    alternateName: "夏诗淇",
    downloadName: "Ashley-Xia-AI-and-Business.pdf",
    title: "Open to opportunities in AI and business",
    summary: "Geographic Information Science undergraduate with experience developing AI health applications. Independently designed and built FinalACE for students and Cloud Catalog for small businesses. Helped design and test a campus 3D printing service.",
    location: "Beijing, China",
    education: [
      {
        school: "China Agricultural University",
        degree: "Undergraduate · Geographic Information Science",
        period: "2024 — 2028 (expected)",
        location: "Beijing, China",
        notes: ["GPA 3.56 / 4.0"],
      },
      {
        school: "UC San Diego",
        degree: "Exchange student",
        period: "Sep 2026 — Dec 2026",
        location: "San Diego, CA",
        notes: [
          "Globalization — Examined how trade and capital flows affect industry location and incomes.",
          "GIS II: Spatial Analysis — Used overlays in ArcGIS Pro to map flood risk.",
          "Minds and Brains — Studying attention and memory led me to consider how AI tutors give feedback.",
        ],
      },
    ],
    internships: [
      {
        id: "zhijian-internship",
        organization: "Zhijian Qineng Technology Co., Ltd.",
        role: "Technology Intern · AI Health",
        period: "Jul 2026 — Sep 2026",
        highlights: [
          "Used AI tools to build and refine features for Express and other AI applications.",
          "Helped design and build WeChat mini program interfaces and revised website layouts.",
          "Assisted the development team with database work for websites and apps.",
        ],
      },
    ],
    projects: [
      {
        slug: "finalace",
        name: "FinalACE",
        category: "AI study tool",
        role: "Independent design and development",
        highlights: [
          "Wrote the product requirements and built the first version in five days to create quizzes from my notes.",
          "Designed an active recall exercise using AI-generated quizzes, step-by-step solutions and repeat practice.",
          "Ran two rounds of testing, revised course pages and added a feedback form after observing login issues.",
        ],
        demo: { href: "/en/full/projects/finalace/?from=en#demo", label: "38s demo" },
        publicUrl: finalAceUrl,
      },
      {
        slug: "cloud-catalog",
        name: "Cloud Catalog",
        category: "WeChat catalog for merchants",
        role: "Independent design and development",
        highlights: [
          "Built a catalog that lets merchants find photos, specifications and prices by product name or SKU.",
          "Linked photos to spreadsheet rows during bulk import so sellers could reuse existing records.",
          "Added editing permissions for staff and read-only links for customers to view the catalog in WeChat.",
        ],
      },
      {
        slug: "campus-3d-printing",
        name: "Campus 3D Printing Platform",
        category: "Live on WeChat",
        role: "Team · Design and testing",
        period: "Jun 2026 — Present",
        highlights: [
          "Students preview models, track print orders and choose campus pickup or delivery in WeChat.",
          "Helped design checkout for custom STL files with time and cost estimates and price approval.",
          "Coordinated development and tested custom orders and fixed-price checkout for approved models.",
        ],
      },
    ],
    activities: [
      {
        id: "career-office",
        organization: "China Agricultural University",
        role: "Student Assistant · Employment and Innovation Office",
        period: "Sep 2025 — Present",
        highlights: [
          "Verify employer listings and compile recruiting statistics in Excel.",
          "Help plan career fairs for 100+ employers, coordinate check-in and answer questions on site.",
        ],
      },
      {
        id: "summer-camp",
        organization: "Zhong Taiyang Volunteer Summer Camp",
        role: "Lead Course Instructor · Documentation Lead",
        period: "Apr 2025 — Aug 2025",
        highlights: [
          "Taught geography, art and science to rural students. Refined lesson plans after team rehearsals.",
          "Coordinated meeting notes, team submissions and deadlines. Compiled project archives and the final report.",
          "Led daily team reviews and adjusted activity plans and responsibilities to meet on-site needs.",
        ],
      },
    ],
    skills: [
      { category: "Product development", items: ["PRDs", "Prototyping", "Usability testing", "Cursor", "Codex", "Next.js", "TypeScript"] },
      { category: "AI tool evaluation", items: ["Comparing generated code with requirements and refining prompts"] },
      { category: "Data analysis & GIS", items: ["Excel", "SQL", "Basic Python", "ArcGIS Pro", "QGIS"] },
      { category: "Languages", items: ["Mandarin", "Cantonese", "English (IELTS 6.5)"] },
    ],
    contact,
  },
};
