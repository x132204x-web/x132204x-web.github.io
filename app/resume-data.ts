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
  status: string;
  summary: string;
  role: string;
  highlights: readonly string[];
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
  title: string;
  summary: string;
  location: string;
  education: readonly ResumeEducation[];
  projects: readonly ResumeProject[];
  experiences: readonly ResumeExperience[];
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

// Both resume pages and their print views use this module. Facts come from the
// existing home/profile pages, project-data.ts, and Ashley’s confirmed internship;
// no impact metrics are added.
const contact: ResumeData["contact"] = {
  email: "Ashleyx17@proton.me",
  phone: "13725293628",
  wechat: "13725293628",
  github: "https://github.com/x132204x-web",
  githubLabel: "x132204x-web",
  linkedin: "https://www.linkedin.com/in/ashley-xia17/",
};

const universityPeriod = "2024 — 2028";
const finalAceUrl = "https://finalace.online";

export const resumeData: Record<ResumeLocale, ResumeData> = {
  zh: {
    name: "夏诗淇",
    alternateName: "Ashley Xia",
    title: "AI 产品设计与开发 · 中英双语",
    summary:
      "我独立设计并上线了 AI 复习工具 FinalACE，也参与了云品册和校园 3D 打印平台的产品设计。正在寻找 AI 产品或商务方向的实习机会。",
    location: "北京，中国",
    education: [
      {
        school: "加州大学圣迭戈分校（UC San Diego）",
        degree: "国际商务 · 交换生",
        period: "2026.09 — 2026.12",
        location: "美国圣迭戈",
        notes: [],
      },
      {
        school: "中国农业大学",
        degree: "本科 · 地理信息科学",
        period: universityPeriod,
        location: "北京",
        notes: ["GPA 3.56 / 4.0", "IELTS 6.5 · 大学英语四、六级 600+"],
      },
    ],
    projects: [
      {
        slug: "finalace",
        name: "FinalACE",
        category: "大学生 AI 复习工作台",
        status: "已上线，持续迭代",
        summary: "将分散的课程资料转化为知识整理、练习和错题复盘的学习流程。",
        role: "产品定位与需求分析 · PRD 与交互流程 · AI Workflow · 全栈开发",
        highlights: [
          "从自己的复习习惯出发，编写需求文档，设计并开发了从上传课件到练习、复盘错题的完整流程。",
          "邀请朋友试用，观察他们在哪一步停下来，继续改进注册、文件解析和答题反馈。",
        ],
        publicUrl: finalAceUrl,
      },
      {
        slug: "cloud-catalog",
        name: "云品册",
        category: "中小商家产品资料与协作工具",
        status: "持续迭代",
        summary: "集中管理商品图片、SKU、价格和规格，支持团队维护与客户只读分享。",
        role: "需求与体验梳理 · 商品表单设计 · 批量导入与企业协作流程",
        highlights: [
          "参与梳理小程序的商品表单、保存操作、批量导入、企业入驻和成员邀请流程。",
          "产品已完成商品目录、批量导入、成员协作与客户只读分享等主要流程，持续优化录入和协作体验。",
        ],
      },
    ],
    experiences: [
      {
        id: "zhijian-internship",
        organization: "智健启能科技有限公司",
        role: "技术实习生 · AI 健康方向",
        period: "2026.07 — 2026.09",
        highlights: ["参与 AI 健康方向的小程序和 App 设计与搭建。"],
      },
      {
        id: "campus-3d-printing",
        organization: "校园 3D 打印平台",
        role: "产品与开发",
        period: "2026.06 — 至今",
        highlights: [
          "参与微信小程序的需求分析和产品设计，协调开发与测试，梳理自有 STL 模型审核报价和社区模型直接下单两条流程。",
        ],
      },
      {
        id: "career-office",
        organization: "中国农业大学就业创新办公室",
        role: "学生助管",
        period: "2025.09 — 至今",
        highlights: [
          "负责企业信息审核、招聘会策划执行与数据整理，对接企业、师生和校内部门。",
        ],
      },
      {
        id: "summer-camp",
        organization: "种太阳公益夏令营",
        role: "课程导师 · 队记总负责人",
        period: "2025.04 — 2025.07",
        highlights: [
          "设计并教授地理、烹饪和科学课程，统筹活动记录与结项报告，组织每日团队复盘。",
        ],
      },
    ],
    skills: [
      {
        category: "产品与设计",
        items: ["需求分析", "PRD", "用户流程与信息架构", "交互设计与原型"],
      },
      {
        category: "开发与 AI",
        items: ["Next.js", "前端组件化", "Cursor / Codex", "Prompt Engineering / AI Workflow"],
      },
      {
        category: "数据与协作",
        items: ["Python（基础）/ SQL", "Excel", "空间数据", "结构化信息管理"],
      },
    ],
    contact,
  },
  en: {
    name: "Ashley Xia",
    alternateName: "夏诗淇",
    title: "AI product builder · Mandarin and English",
    summary:
      "I built FinalACE for exam prep and helped design a shared catalog for merchants. I am seeking internships in AI product or business.",
    location: "Beijing, China",
    education: [
      {
        school: "UC San Diego",
        degree: "International Business · Exchange student",
        period: "Sep 2026 — Dec 2026",
        location: "San Diego, CA",
        notes: [],
      },
      {
        school: "China Agricultural University",
        degree: "Undergraduate · Geographic Information Science",
        period: universityPeriod,
        location: "Beijing, China",
        notes: ["GPA 3.56 / 4.0", "IELTS 6.5 · CET-4 / CET-6: 600+"],
      },
    ],
    projects: [
      {
        slug: "finalace",
        name: "FinalACE",
        category: "AI study workspace for university students",
        status: "Live · Iterating",
        summary: "Turns scattered course materials into a study flow for organizing knowledge, practicing, and reviewing mistakes.",
        role: "Product definition · PRDs and user flows · AI workflows · Full-stack development",
        highlights: [
          "Designed, built, and launched a tool that turns lecture files into practice questions and saves mistakes.",
          "Watched friends try the beta to identify friction in sign-up and answer feedback.",
        ],
        publicUrl: finalAceUrl,
      },
      {
        slug: "cloud-catalog",
        name: "Cloud Catalog",
        category: "Product catalog and collaboration tool for small merchants",
        status: "Iterating",
        summary: "Centralizes product images, SKUs, prices, and specifications for team maintenance and read-only customer sharing.",
        role: "Requirements and experience mapping · Product forms · Bulk import and team collaboration flows",
        highlights: [
          "Mapped product forms, saving, bulk imports, onboarding, and team invitations for a WeChat mini program.",
          "The team can update product records and share a read-only catalog with customers.",
        ],
      },
    ],
    experiences: [
      {
        id: "zhijian-internship",
        organization: "Zhijian Qineng Technology Co., Ltd.",
        role: "Technology Intern · AI Health",
        period: "Jul 2026 — Sep 2026",
        highlights: ["Helped design and build mini programs and apps for AI health products."],
      },
      {
        id: "campus-3d-printing",
        organization: "Campus 3D Printing Platform",
        role: "Product & Development",
        period: "Jun 2026 — Present",
        highlights: [
          "Help design and test a WeChat mini program for campus 3D printing. Coordinate development for custom STL uploads and direct orders from the model library.",
        ],
      },
      {
        id: "career-office",
        organization: "Career & Innovation Office, China Agricultural University",
        role: "Student Assistant",
        period: "Sep 2025 — Present",
        highlights: [
          "Review employer information and coordinate career fairs with companies and campus teams.",
        ],
      },
      {
        id: "summer-camp",
        organization: "Zhong Taiyang Volunteer Summer Camp",
        role: "Volunteer Teacher · Documentation Lead",
        period: "Apr 2025 — Jul 2025",
        highlights: [
          "Taught geography, cooking, and science. Led daily team reflections and prepared the final report.",
        ],
      },
    ],
    skills: [
      {
        category: "Product & Design",
        items: ["Requirements analysis", "PRDs", "User flows and information architecture", "Interaction design and prototyping"],
      },
      {
        category: "Development & AI",
        items: ["Next.js", "Frontend components", "Cursor / Codex", "Prompt engineering / AI workflows"],
      },
      {
        category: "Data & Collaboration",
        items: ["Python (basic) / SQL", "Excel", "Spatial data", "Structured information management"],
      },
    ],
    contact,
  },
};
