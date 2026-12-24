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
    summary: "地理信息科学专业本科生，曾参与 AI 健康应用的界面设计与开发。独立设计并开发 AI 复习工具 FinalACE，参与云品册的产品设计以及校园 3D 打印小程序的设计与测试。",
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
          "GIS II 空间分析｜运用图层叠加分析识别洪水风险区域。",
          "心智与大脑（Minds and Brains）｜学习注意力与记忆机制，思考 AI 学习工具如何提供有效反馈。",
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
          "参与 AI 健康类应用和微信小程序的界面设计与开发，调整网站页面布局，协助处理数据库相关任务。",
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
          "为帮助学生发现复习盲区，撰写产品需求文档（PRD），借助 AI 编程工具在 5 天内完成首版。",
          "设计课件复习流程，利用 AI 提炼章节考点、生成练习题和解析，支持学生重练错题。",
          "记录首轮试用中出现的登录和答题问题，第二轮内测新增反馈入口，调整课程页、学习看板和 AI 助手。",
        ],
        publicUrl: finalAceUrl,
      },
      {
        slug: "cloud-catalog",
        name: "云品册",
        category: "中小商家商品画册小程序",
        role: "团队项目 · 产品设计",
        highlights: [
          "参与设计商品表单和批量导入流程，将相册图片与表格中的规格关联，支持按名称或 SKU 检索。",
          "梳理企业入驻和成员邀请流程，区分团队可编辑信息与客户只读内容，避免在对外画册中展示供应商和内部备注。",
        ],
      },
      {
        slug: "campus-3d-printing",
        name: "校园 3D 打印平台",
        category: "校园服务小程序 · 已正式上线",
        role: "团队项目 · 产品设计与测试",
        period: "2026.06 — 至今",
        highlights: [
          "参与设计两种下单流程，协调开发并测试报价、审核和下单环节。",
          "自带 STL 文件时，用户可先查看费用和耗时预估，待管理员核价后下单。已审核的社区模型可直接选色下单。",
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
          "审核企业信息和招聘公告，使用 Excel 核对、分类并汇总招聘数据。",
          "参与百余家企业到场的校园招聘会，协助解答企业咨询、办理签到和引导学生。",
        ],
      },
      {
        id: "summer-camp",
        organization: "种太阳公益夏令营",
        role: "课程导师 · 队记总负责人",
        period: "2025.04 — 2025.07",
        highlights: [
          "为乡村学生设计并讲授地理、烹饪和科学课程，根据团队试讲反馈修订教案。",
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
    summary: "Geographic Information Science undergraduate with experience in AI health technology and product design. Independently developed FinalACE and contributed to WeChat mini programs for merchants and campus 3D printing.",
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
          "GIS II: Spatial Analysis — Used GIS overlays to map areas at risk of flooding.",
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
          "Helped design and build interfaces for AI health apps and WeChat mini programs, revised website layouts and assisted with database work.",
        ],
      },
    ],
    projects: [
      {
        slug: "finalace",
        name: "FinalACE",
        category: "AI study tool",
        role: "Independent product design and development",
        highlights: [
          "Wrote a product requirements document and built the first version in five days with AI coding tools.",
          "Designed an AI workflow that extracts key topics from course files and generates quizzes and explanations.",
          "Observed users during sign-in and practice sessions. Added a feedback channel and revised the course pages, dashboard and AI assistant for the second beta.",
        ],
        publicUrl: finalAceUrl,
      },
      {
        slug: "cloud-catalog",
        name: "Cloud Catalog",
        category: "WeChat catalog for merchants",
        role: "Team · Product design",
        highlights: [
          "Helped design forms and bulk imports linking photos to product data searchable by name or SKU.",
          "Mapped team onboarding and invitations. Customer views kept supplier details and internal notes private.",
        ],
      },
      {
        slug: "campus-3d-printing",
        name: "Campus 3D Printing Platform",
        category: "Live on WeChat",
        role: "Team · Design and testing",
        period: "Jun 2026 — Present",
        highlights: [
          "Helped design two ordering flows, coordinated development and tested pricing and checkout.",
          "Students can request a quote for an STL file or order a pre-approved model at a fixed price.",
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
          "Support employer check-in and guide students at career fairs with 100+ employers.",
        ],
      },
      {
        id: "summer-camp",
        organization: "Zhong Taiyang Volunteer Summer Camp",
        role: "Lead Course Instructor · Documentation Lead",
        period: "Apr 2025 — Jul 2025",
        highlights: [
          "Taught geography, cooking and science to rural students. Refined lesson plans after team rehearsals.",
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
