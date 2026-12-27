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
  highlights: readonly (string | { before: string; result: string; after: string })[];
  publicUrl?: string;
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
    summary: "中国农业大学地理信息科学本科生，曾在智健启能参与 AI 健康应用开发。独立设计并开发了 AI 备考工具 FinalACE 和面向中小商家的微信小程序云品册，参与校园 3D 打印平台的产品设计与上线测试。",
    location: "北京",
    education: [
      {
        school: "中国农业大学",
        degree: "地理信息科学 · 本科",
        period: "2024 — 2028（预计毕业）",
        location: "北京",
        notes: ["GPA 3.56 / 4.0", "主要课程｜管理学基础、概率论与数理统计、Python 程序设计、地理信息系统原理"],
      },
      {
        school: "加州大学圣迭戈分校（UC San Diego）",
        degree: "交换生",
        period: "2026.09 — 2026.12",
        location: "美国圣迭戈",
        notes: ["主要课程｜全球化、GIS II 空间分析、心智与大脑（Minds and Brains）"],
      },
    ],
    internships: [
      {
        id: "zhijian-internship",
        organization: "智健启能科技有限公司",
        role: "技术实习生 · AI 健康方向",
        period: "2026.07 — 2026.09",
        highlights: [
          "直接与负责人沟通产品需求，参与微信小程序、App 和官网的设计与开发。",
          "负责优化「食探」的 AI 饮食记录流程和「启能教链」的线上教练匹配流程，精简操作步骤并调整界面。",
          "编写并维护需求文档，依据飞书缺陷记录跟进问题定位与修复，协助团队迭代已上线产品。",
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
          "从自身备考时缺少配套练习的需求出发，借助 AI 编程工具在 5 天内完成首版。",
          "围绕主动回忆设计复习流程。AI 按章节提炼课件考点并出题，学生先作答，再看分步解析、重练错题。",
          {
            before: "组织两轮内测，",
            result: "50–100 人参与，约 5 人付费",
            after: "。针对大型 PPT 解析慢的反馈，优化文件解析和 AI 处理流程。",
          },
        ],
        publicUrl: finalAceUrl,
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
      {
        slug: "cloud-catalog",
        name: "云品册",
        category: "中小商家商品画册小程序",
        role: "独立设计与开发",
        highlights: [
          "将分散在相册和表格中的图片、规格与报价整合为商品画册，方便商家按名称或 SKU 查找商品。",
          "开发批量导入功能，商家可直接关联相册图片与表格中的规格，省去逐件录入的步骤。",
          {
            before: "支持团队共同编辑，客户通过只读链接查看商品，供应商信息仅内部可见。尚未推广，已有",
            result: "约 8 名用户",
            after: "。",
          },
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
      { category: "AI 应用开发", items: ["提示词设计", "AI 工作流", "智能体应用探索", "Cursor", "Codex"] },
      { category: "产品设计", items: ["需求分析", "用户流程与信息架构", "交互原型", "用户测试与反馈分析"] },
      { category: "数据处理", items: ["结构化信息整理", "批量导入", "Excel", "SQL", "Python", "ArcGIS Pro", "QGIS"] },
      { category: "语言能力", items: ["普通话、粤语流利。英语可用于工作沟通与资料检索，雅思 6.5，四、六级均 600 分以上。"] },
    ],
    contact,
  },
  en: {
    name: "Ashley Xia",
    alternateName: "夏诗淇",
    downloadName: "Ashley-Xia-AI-and-Business.pdf",
    summary: "Geographic Information Science undergraduate with experience developing AI health applications. Independently designed and built FinalACE for students and Cloud Catalog for small businesses. Helped design and test a campus 3D printing service.",
    location: "Beijing, China",
    education: [
      {
        school: "China Agricultural University",
        degree: "Undergraduate · Geographic Information Science",
        period: "2024 — 2028 (expected)",
        location: "Beijing, China",
        notes: ["GPA 3.56 / 4.0", "Coursework: Management, Probability and Statistics, Python Programming, GIS Fundamentals"],
      },
      {
        school: "UC San Diego",
        degree: "Exchange student",
        period: "Sep 2026 — Dec 2026",
        location: "San Diego, CA",
        notes: ["Coursework: Globalization, GIS II: Spatial Analysis, Minds and Brains"],
      },
    ],
    internships: [
      {
        id: "zhijian-internship",
        organization: "Zhijian Qineng Technology Co., Ltd.",
        role: "Technology Intern · AI Health",
        period: "Jul 2026 — Sep 2026",
        highlights: [
          "Worked with the team lead to define requirements for a WeChat mini program, mobile app and website.",
          "Simplified the interfaces for AI meal logging in 食探 and online coach matching in 启能教链.",
          "Maintained requirements documents and tracked bugs in Feishu from investigation through resolution.",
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
          "Built the first version in five days to create quizzes from my notes.",
          "Designed an active recall exercise using AI-generated quizzes, step-by-step solutions and repeat practice.",
          {
            before: "Ran two beta rounds with ",
            result: "50–100 testers and about 5 paying users",
            after: ". Improved file parsing and AI processing after users reported slow loading of large PowerPoint files.",
          },
        ],
        publicUrl: finalAceUrl,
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
      {
        slug: "cloud-catalog",
        name: "Cloud Catalog",
        category: "WeChat catalog for merchants",
        role: "Independent design and development",
        highlights: [
          "Built a catalog that lets merchants find photos, specifications and prices by product name or SKU.",
          "Linked photos to spreadsheet rows during bulk import so sellers could reuse existing records.",
          {
            before: "Reached ",
            result: "about 8 users",
            after: " before promoting the app. Staff can edit the catalog together. Customers get a read-only link that hides supplier details.",
          },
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
      { category: "AI development", items: ["Prompt design", "AI workflows", "AI agent exploration", "Cursor", "Codex"] },
      { category: "Product design", items: ["Requirements", "User flows", "Information architecture", "Prototypes", "User testing and feedback"] },
      { category: "Data processing", items: ["Structured data", "Bulk imports", "Excel", "SQL", "Python", "ArcGIS Pro", "QGIS"] },
      { category: "Languages", items: ["Fluent Mandarin and Cantonese", "English for research and work (IELTS 6.5, CET-4 and CET-6 both 600+)"] },
    ],
    contact,
  },
};
