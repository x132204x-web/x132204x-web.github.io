import type { Article } from "./article-data";
import type { Project } from "./project-data";

export type FullLocale = "zh" | "en";
export type FullProject = Project & { decisions: { title: string; body: string }[] };
export type TravelEntry = { id: string; image: string; alt: string; place: string; date: string; note: string; position?: string };
export type ReadingEntry = { id: string; title: string; author?: string; note: string };
export type FieldNote = { id: string; label: string; title: string; body: string };

export const finalaceCover = {
  src: "/finalace-home.png",
  width: 2412,
  height: 1634,
};

export const finalaceCaption = {
  en: "FinalACE turns a calculus handout into a practice question about definite integrals.",
  zh: "FinalACE 根据高数讲义生成的定积分练习题。",
};

export const portfolioTitle = {
  en: "Ashley Xia | AI Product Builder",
  zh: "夏诗淇｜AI 产品设计与开发",
};

export const personalSummary: Record<FullLocale, string> = {
  zh: "夏诗淇，中国农业大学地理信息科学本科生。独立设计开发 FinalACE 和云品册，参与 AI 健康产品和校园 3D 打印平台的迭代。看我如何从试用反馈改进产品。",
  en: "Ashley Xia studies GIS and builds AI products. Explore how student feedback shaped FinalACE and how she designed Cloud Catalog for small businesses.",
};

// Project facts follow the shared résumé and existing project records.
export const fullProjects: Record<FullLocale, FullProject[]> = {
  zh: [
    {
      slug: "finalace",
      name: "FinalACE",
      type: "AI 课程复习助手",
      status: "已上线",
      tone: "blue",
      question: "基于课程资料生成练习题与错题解析",
      summary: "FinalACE 利用 AI 从课件中提炼考点，按章节生成练习题和分步解析。答错后可以再练一道类似题。",
      solution: "我在五天内独立设计并开发了首版，将课件解析、考点提取、出题和错题复习串联起来。首轮内测重点观察学生能否独立完成登录、答题和查看解析。",
      role: ["需求分析与产品定位", "需求文档与交互设计", "AI 工作流设计", "全栈开发", "用户测试与迭代"],
      progress: "第二轮内测增加了反馈入口，并调整了课程页、学习看板和 AI 助手。访客无需登录即可体验高数例题及分步解析。",
      features: ["多文件上传与管理", "按章节整理考点", "根据课件生成练习题", "查看解析，重练错题"],
      learning: "约 5 人愿意付费，是一个早期信号。我更想知道，看完解析的学生，换一道题还会不会漏掉同一步？下一轮测试，我会把第一次出错的位置和重练时的解题过程放在一起看。",
      images: ["/finalace-upload.png", "/finalace-history/2026-12-21-course.png"],
      publicUrl: "https://finalace.online",
      decisions: [
        { title: "以课程资料限定出题范围", body: "按课程和章节整理上传的资料，使练习内容与授课范围保持一致。" },
        { title: "分步呈现解题过程", body: "以定积分例题为例，解析先标出被积表达式的变号点，再分别列出两段积分的结果，方便学生核对计算过程。" },
        { title: "根据试用反馈安排迭代", body: "我邀请朋友试用首版，记录文件解析、登录和答题过程中的问题，作为后续调整的依据。" },
      ],
    },
    {
      slug: "cloud-catalog",
      name: "云品册",
      type: "中小商家产品资料与协作工具",
      status: "项目演示",
      tone: "wheat",
      question: "业务员和客户看同一款商品，各自应该看到什么？",
      summary: "业务员在相册里找图，又要去表格里核对报价。我把两份资料合到一本微信画册里，团队可以共同编辑，客户打开链接就能查看商品。",
      solution: "以定制保温杯为例，业务员可在小程序中查询款式、材质、价格及印标选项。客户收到的画册仅展示对外信息，供应商资料和内部备注由团队保留。",
      role: ["需求梳理", "商品表单设计", "商品信息保存", "批量导入", "成员邀请与权限设计"],
      progress: "云品册尚未推广，已有约 8 名用户。下一步我想观察一次完整的报价过程，看看业务员从客户发来询价到分享画册，中途还需要几次切回相册和表格。",
      features: ["商品资料集中管理", "相册与表格批量导入", "企业成员协作", "客户只读分享"],
      learning: "只读链接解决了「谁能改」，还得解决「谁能看」。客户可以看到材质和报价，供应商名称和内部备注则只对团队开放。我逐项核对了每个字段的查看和编辑权限。",
      decisions: [
        { title: "统一商品信息", body: "在同一条记录中关联图片、名称、SKU、材质、颜色和价格，便于业务员按名称或 SKU 检索。" },
        { title: "支持批量导入", body: "将相册图片与表格中的规格信息关联，方便商家复用现有商品资料。" },
        { title: "区分内部协作与客户浏览", body: "商家完成企业入驻后可邀请成员共同维护目录。客户通过只读链接浏览商品，无需加入企业。" },
      ],
    },
  ],
  en: [
    {
      slug: "finalace",
      name: "FinalACE",
      type: "AI study companion for university students",
      status: "Live",
      tone: "blue",
      question: "Turning course materials into chapter quizzes and guided review",
      summary: "FinalACE uses AI to identify key topics in lecture notes and generates practice questions and step-by-step explanations. Students can retry missed concepts with a new question.",
      solution: "I independently designed and built the first version in five days. During the first round of testing, I observed how participants signed in, completed a quiz and interpreted the explanations.",
      role: ["Product idea and requirements", "User flows and interface design", "AI workflow", "Full-stack development", "Testing and iteration"],
      progress: "For the second beta, I added a way to send feedback and revised the course page, dashboard and AI assistant. You can now try the calculus question and read the explanation without signing in.",
      features: ["Upload course files", "Review a chapter outline", "Try questions based on the material", "Read explanations and retry missed questions"],
      learning: "About 5 people paid for FinalACE. That was an early sign of interest. My next question is whether a student who reads an explanation makes the same mistake on a new problem. I’d compare the steps in both attempts.",
      images: ["/finalace-upload.png", "/finalace-history/2026-12-21-course.png"],
      publicUrl: "https://finalace.online",
      decisions: [
        { title: "Course-specific practice", body: "I organized files by course and chapter so the generated questions reflect the material students need to review." },
        { title: "Step-by-step explanations", body: "In the calculus example, the expression inside the absolute value changes sign at zero. The explanation shows each part of the integral separately so students can identify a missed step." },
        { title: "Usability testing", body: "I invited friends to test the first version and recorded issues with file processing, sign-in and quiz feedback to guide the next release." },
      ],
    },
    {
      slug: "cloud-catalog",
      name: "Cloud Catalog",
      type: "Product catalog and collaboration tool for small merchants",
      status: "Product demo",
      tone: "wheat",
      question: "What should a sales rep and a customer each see for the same product?",
      summary: "Sales teams kept photos in albums and prices in spreadsheets. I brought both into a WeChat catalog that colleagues can edit together and customers can browse through a read-only link.",
      solution: "For a custom tumbler order, a sales representative can confirm the material, price and branding options in WeChat. The customer receives a read-only catalog that excludes supplier details and internal notes.",
      role: ["Product requirements", "Product forms", "Saving product records", "Bulk imports", "Team access and invitations"],
      progress: "About 8 people have used Cloud Catalog so far, all before I’ve done any marketing. Next I’d like to watch a sales rep handle a quote from the first inquiry to sharing the catalog, counting how often they still need to switch back to a photo album or spreadsheet.",
      features: ["Centralized product information", "Photo and spreadsheet import", "Team collaboration", "Read-only customer sharing"],
      learning: "Read-only access answers the question of who can edit the catalog. I also had to decide who could see each field. Customers see materials and prices. Supplier names and internal notes stay with the team.",
      decisions: [
        { title: "Product records", body: "Each record links photographs with a product name, SKU, material, color and price. Sales staff can search by name or SKU." },
        { title: "Bulk imports", body: "The import process links product photos with specifications from spreadsheets so merchants can reuse existing records." },
        { title: "Access permissions", body: "Merchants can invite colleagues to maintain the catalog. Customers can view approved product details without joining the team or gaining editing access." },
      ],
    },
  ],
};

// Edited from the existing five personal essays. Unverified travel totals are omitted.
export const fullArticles: Record<FullLocale, Article[]> = {
  zh: [
    {
      slug: "finalace-from-zero-to-one", category: "项目复盘", date: "2026.05",
      title: "FinalACE 从首版开发到用户测试",
      excerpt: "我用五天完成了首版。邀请朋友试用后，我重新审视了注册、文件解析和答题反馈的设计。",
      cover: finalaceCover.src, coverAlt: finalaceCaption.zh, coverPosition: "center top",
      paragraphs: [
        "期末复习时，我习惯先按章节整理重点，再找对应的练习题。整理完一章之后，往往还要花时间查找与授课范围相符的题目。这是我开发 FinalACE 的起点。",
        "我将首版的功能限定在一轮复习所需的几个步骤。学生上传课件，系统提取考点并生成练习，答题后可以查阅解析并保留错题。五天内，我借助 AI 编程工具完成了页面开发、数据连接和调试。",
        "我熟悉自己设计的每一步，容易低估新用户理解界面的难度。邀请朋友试用后，我记录了他们在注册、登录和答题时的停顿，也开始检查文件解析失败时的提示，以及解析能否帮助学生定位出错的步骤。",
        "期末复习的需求集中在较短的时间内。要判断产品的长期价值，我还需要了解学生在学期中的使用频率，以及他们愿意为哪些功能付费。",
      ],
    },
    {
      slug: "my-ai-workflow", category: "工作方法", date: "2026.07",
      title: "如何在产品开发中评估 AI 工具",
      excerpt: "从理解需求到定位代码错误，我通过具体开发任务判断 AI 工具的适用范围。",
      cover: "/finalace-upload.png", coverAlt: "FinalACE 的文件上传与课程创建界面", coverPosition: "center top",
      paragraphs: [
        "评估一款新的 AI 工具时，我会从项目中选取一个具体任务，例如根据需求说明搭建页面，或定位文件上传失败的原因。使用自己的材料和约束条件，更容易判断演示中的能力能否用于实际开发。",
        "我先明确预期结果，再把任务拆分为需求梳理、界面实现、数据连接和代码检查等环节。每完成一步，我都会对照需求检查结果，决定哪些部分可以保留、哪些需要修改。",
        "当输出与预期不一致时，我会检查工具获得的上下文、提示词中的约束和实际结果之间的差异。描述清楚具体偏差，通常比重复同一条指令更有帮助。",
        "我主要依据两点决定是否长期使用一款工具。它能否减少重复劳动，以及我能否在交付前可靠地验证结果。",
      ],
    },
    {
      slug: "ai-and-encounter", category: "个人随笔", date: "2025.07",
      title: "志愿教学中的倾听与沟通",
      excerpt: "夏令营里，和孩子们聊家乡与未来的经历让我更加关注面对面交流中的语气和表情。",
      cover: "/teaching-class.jpg", coverAlt: "公益夏令营中的课堂交流", coverPosition: "center center",
      paragraphs: [
        "在种太阳公益夏令营，课前的几分钟往往是我了解学生的好机会。我坐在教室里等孩子们陆续到来，听他们介绍自己的家乡，谈起过去的经历和对未来的想象。",
        "谈到感兴趣的话题时，孩子们会扬起眉毛，语调也会变化。遇到需要思考的问题，有人会先停顿片刻。留意这些细节，让我更愿意给对方时间把想法说完整。",
        "在日常学习和产品开发中，我经常借助 AI 整理资料。支教经历让我同样重视面对面交流，尤其是听一个人用自己的方式讲述经历、表达需求的过程。",
      ],
    },
    {
      slug: "cities-and-choices", category: "城市观察", date: "2026.06",
      title: "去深圳见朋友，也重新看自己的选择",
      excerpt: "朋友手上的项目、身边的生意、街上的节奏，让一些原本遥远的选择变得具体。",
      cover: "/travel-window.jpg", coverAlt: "旅行中留下的城市与空间观察", coverPosition: "center center",
      paragraphs: [
        "去深圳见朋友时，我听他们聊正在做的项目。有人跟着学长学姐实践，有人在校外或家里的生意里参与具体工作。听着这些事情，我感到“自己也可以开始做点什么”离我近了一些。",
        "在北京、广州和深圳生活与行走，我对几座城市留下了不同印象。北京让我更多想到秩序和路径，广州与深圳给我的感受更外向，也更愿意尝试。这只是我的片面观察，和当时见到的人、走过的地方有关。",
        "环境会影响人怎样想象风险。身边已经有人在做项目，很多问题就可以直接问：第一步怎么开始，客户从哪里来，哪件事没有想象中顺利。一个抽象选择因此变成了几件可以尝试的小事。",
        "我也见过项目停在宣布开始的时候。拍照、发帖、租办公室都能让开始显得很明确，之后怎么持续推进，却需要另一种耐心。",
        "这趟见面让我更留意自己所处的环境，也提醒我把兴奋落实到下一步。城市和朋友能带来新的可能，接下来做哪件具体的事，还是要自己决定。",
      ],
    },
    {
      slug: "xinjiang-solo-drive", category: "旅行记录", date: "2026.04",
      title: "一个人开车去新疆，计划一路在变",
      excerpt: "从乌鲁木齐出发，沿着天山走。没赶上的日出、阴天的湖和陌生人的帮助，都留在了旅途中。",
      cover: "/portrait-xinjiang.jpg", coverAlt: "夏诗淇在新疆山地旅行", coverPosition: "center 62%",
      paragraphs: [
        "一个人，背着一个包，开着一辆车，从乌鲁木齐出发。一路经常能看见天山，它像一个留在远处的路标。原本准备了不同路线，最后还是走到了计划以外的地方。",
        "我记得路边停着的大货车，司机坐在车影里做饭；也记得雪山、草原、湖边拍婚纱照的人，以及傍晚回家的小马、小羊和小牛。独自开车的时候，我有很多时间看这些很小的场景。",
        "到了赛里木湖，我没有继续赶日出。连续开车已经累了，就让行程慢下来。阴天的湖雾蒙蒙的，坐在湖边发呆也很好，不必每一站都赶上最适合拍照的时刻。",
        "售票口的保安帮我买学生票，又担心我跟着导航找不到入口，让我加微信，迷路时可以打视频。路线和入口有点混乱，但这份具体的善意让我记得很清楚。",
        "一个人走也需要不断判断路况、时间和自己的状态。临时改变路线之后，要重新安排接下来怎么走。我喜欢其中的自在，也接受这些决定要由自己负责。最后带回来的，是照片、几段相遇，还有一些只有自己知道的安静时刻。",
      ],
    },
  ],
  en: [
    {
      slug: "finalace-from-zero-to-one", category: "Project reflection", date: "2026.05",
      title: "Building and testing the first version of FinalACE",
      excerpt: "I built the first version in five days. Early testing revealed issues with sign-up, file processing and the clarity of quiz feedback.",
      cover: finalaceCover.src, coverAlt: finalaceCaption.en, coverPosition: "center top",
      paragraphs: [
        "To prepare for finals, I usually outline each chapter and then work through practice problems. Finding questions that matched the material covered in class took time, even after I had organized my notes. That gap led me to build FinalACE.",
        "I limited the first version to one study session. Students could upload course files, review key topics, answer questions and save mistakes for another attempt. I built it in five days, using AI coding tools to implement the interface, connect the data and debug the application.",
        "Because I knew where every control was, I underestimated how much a new user had to interpret. I invited friends to try the product and noted where they paused during sign-up and practice. I also reviewed what students saw when a file failed to load and whether each explanation helped them identify a missed step.",
        "Demand for exam preparation peaks during a short part of the semester. To assess the product’s longer-term value, I still need to understand how often students would use it between exams and which features they would pay for.",
      ],
    },
    {
      slug: "my-ai-workflow", category: "Working methods", date: "2026.07",
      title: "How I evaluate AI tools in product development",
      excerpt: "I use tasks from my own projects to assess where AI can help, from clarifying requirements to debugging code.",
      cover: "/finalace-upload.png", coverAlt: "File upload and course creation in FinalACE", coverPosition: "center top",
      paragraphs: [
        "I start with a task from an existing project, such as building a page from a requirements document or investigating a failed file upload. Working with my own files and constraints helps me judge whether a tool can handle the conditions I encounter in development.",
        "I define the expected outcome and separate the work into requirements, interface design, data integration and code review. After each step, I compare the output with the requirements and decide what needs revision.",
        "When the result differs from what I expected, I check what context the tool received and which constraints I made explicit. Describing the discrepancy usually gives me a better result than repeating the original request.",
        "Two considerations guide my decision to keep using a tool. It should reduce repetitive work, and I need a reliable way to verify the result before release.",
      ],
    },
    {
      slug: "ai-and-encounter", category: "Personal essay", date: "2025.07",
      title: "What volunteer teaching taught me about listening",
      excerpt: "Conversations with students at summer camp taught me to pay closer attention to tone, expression and the pauses between words.",
      cover: "/teaching-class.jpg", coverAlt: "A classroom conversation at the volunteer summer camp", coverPosition: "center center",
      paragraphs: [
        "At Zhong Taiyang Volunteer Summer Camp, the minutes before class gave me a chance to get to know the students. As they arrived, we talked about our hometowns, our experiences and what we hoped to do in the future.",
        "I noticed how a student’s voice changed when a subject caught their interest. A raised eyebrow or a pause before answering could tell me when to give someone more time to finish a thought.",
        "I often use AI to organize information for my studies and product work. Teaching reminded me why I also value time spent listening to people describe their experiences in their own words.",
      ],
    },
    {
      slug: "cities-and-choices", category: "City notes", date: "2026.06",
      title: "Visiting friends in Shenzhen, reconsidering my own choices",
      excerpt: "Friends’ projects, nearby businesses, and the pace of the streets made some distant possibilities feel concrete.",
      cover: "/travel-window.jpg", coverAlt: "An observation of a city space during a trip", coverPosition: "center center",
      paragraphs: [
        "On a visit to friends in Shenzhen, I listened to them talk about their projects. Some were learning alongside older students; others were helping with work outside university or in their families’ businesses. Hearing these details made the thought of starting something myself feel a little closer.",
        "Living and walking in Beijing, Guangzhou, and Shenzhen has left me with different impressions of each. Beijing makes me think more of structure and established paths; Guangzhou and Shenzhen have felt more outward-looking and willing to try things. These are partial, personal impressions, shaped by the people I met and the places I happened to go.",
        "An environment can change how we imagine risk. If someone nearby is already building a project, you can ask specific questions: how did you start, where did the customers come from, and what turned out to be difficult? An abstract choice becomes a few things you might actually try.",
        "I have also seen projects stop at the announcement. Taking photos, posting, and renting an office can make the beginning feel definite. Continuing after that takes another kind of patience.",
        "The visit made me more attentive to my surroundings, and reminded me to turn excitement into a next step. A city and its people can reveal new possibilities. I still have to choose the concrete thing I will do next.",
      ],
    },
    {
      slug: "xinjiang-solo-drive", category: "Travel journal", date: "2026.04",
      title: "Driving through Xinjiang alone, changing the plan as I went",
      excerpt: "Leaving Urumqi with the Tian Shan in view. A missed sunrise, a cloudy lake, and help from strangers became part of the trip.",
      cover: "/portrait-xinjiang.jpg", coverAlt: "Ashley traveling in the mountains of Xinjiang", coverPosition: "center 62%",
      paragraphs: [
        "I left Urumqi on my own, with a bag and a car. The Tian Shan often remained in sight, like a distant landmark. I had prepared different routes, but still ended up in places outside the plan.",
        "I remember trucks parked by the road, their drivers cooking in the shade of the vehicles. I remember snowy mountains, grasslands, people taking wedding photos by a lake, and horses, sheep, and calves heading home in the evening. Driving alone gave me time to notice these small scenes.",
        "At Sayram Lake, I stopped trying to catch the sunrise. I was tired from driving and let the day slow down. The lake was cloudy and misty. Sitting beside it, doing very little, was lovely too. I didn’t need every stop to happen at its most photogenic moment.",
        "A security guard at the ticket office helped me buy a student ticket. Worried that the navigation might lead me to the wrong entrance, he suggested adding him on WeChat so I could video-call if I got lost. The routes and entrances were confusing, but I remember that very practical kindness clearly.",
        "Traveling alone also meant keeping track of the road, time, and my own energy. Each change of route needed a new plan for what followed. I liked the freedom and accepted responsibility for the decisions. I came home with photographs, a few encounters, and quiet moments that belonged just to me.",
      ],
    },
  ],
};

// Captions retain the locations already associated with these personal photos.
export const travelEntries: Record<FullLocale, TravelEntry[]> = {
  zh: [
    { id: "skydive", image: "/travel-skydive.webp", alt: "夏诗淇在夏威夷双人跳伞时用手比心", place: "夏威夷跳伞", date: "", note: "在夏威夷体验双人跳伞。" },
    { id: "river-bend", image: "/travel-river-bend.webp", alt: "夏诗淇坐在马蹄湾的峡谷边回望，身后是蜿蜒的河道", place: "马蹄湾", date: "", note: "从峡谷边缘观察河道的弯曲形态，与平时在地图上看到的河曲相对照。" },
    { id: "dinner", image: "/travel-dinner.webp", alt: "夏诗淇在圣地亚哥的厨房里端着一盘饭菜", place: "圣地亚哥", date: "", note: "与同行的人在厨房里分享晚餐。" },
    { id: "boat", image: "/travel-boat.webp", alt: "夏诗淇在卡特莱娜岛附近倚着船栏，身后是蓝色海面和白色浪花", place: "洛杉矶 · 卡特莱娜岛", date: "", note: "船尾的白色航迹延伸至远处的海面。" },
    { id: "ice", image: "/travel-ice.webp", alt: "夏诗淇站在 Zion 国家公园的冰雪和峡谷岩壁前", place: "Zion 国家公园", date: "", note: "树枝上挂满了冰，抬头看，岩壁还是红的。" },
    { id: "sandstone", image: "/travel-sandstone.webp", alt: "夏诗淇躺在暖光下的红色砂岩上", place: "红砂岩地貌", date: "", note: "暖色的光线勾勒出红砂岩表面的层理。" },
    { id: "mestia", image: "/travel-georgia-mestia.jpg", alt: "夏诗淇在格鲁吉亚梅斯蒂亚徒步", place: "格鲁吉亚 · 梅斯蒂亚", date: "", note: "在梅斯蒂亚徒步，留下一张山里的照片。" },
    { id: "batumi", image: "/travel-georgia-batumi.jpg", alt: "夏诗淇在巴统的黑海边", place: "格鲁吉亚 · 巴统", date: "", note: "走到巴统，去黑海边看一看。" },
    { id: "xinjiang", image: "/portrait-xinjiang-stage.jpg", alt: "夏诗淇在新疆伊犁的山地旅行", place: "新疆 · 伊犁", date: "2026.04", note: "一个人开车出发，路线在变，天山经常留在远处。", position: "center 60%" },
    { id: "hermitage", image: "/portrait-st-petersburg.jpg", alt: "夏诗淇在圣彼得堡冬宫参观", place: "圣彼得堡 · 冬宫", date: "", note: "走进冬宫，在展厅里慢慢看。" },
    { id: "murmansk", image: "/travel-murmansk.jpg", alt: "俄罗斯摩尔曼斯克的冬日旅行照片", place: "俄罗斯 · 摩尔曼斯克", date: "", note: "关于北方、冬天与极夜的一页。" },
    { id: "izu", image: "/travel-sea.jpg", alt: "日本伊豆海边的旅行照片", place: "日本 · 伊豆", date: "", note: "沿着伊豆的海边走一走。" },
  ],
  en: [
    { id: "skydive", image: "/travel-skydive.webp", alt: "Ashley making a heart with her hands during a tandem skydive in Hawaii", place: "Skydiving in Hawaii", date: "", note: "A tandem skydive over Hawaii." },
    { id: "river-bend", image: "/travel-river-bend.webp", alt: "Ashley looking back from the canyon rim at Horseshoe Bend", place: "Horseshoe Bend", date: "", note: "The canyon rim offered a perspective on the river’s course that I usually see on a map." },
    { id: "dinner", image: "/travel-dinner.webp", alt: "Ashley holding a plate of rice and vegetables in a San Diego kitchen", place: "San Diego", date: "", note: "A plate of rice and vegetables, and a kitchen full of people." },
    { id: "boat", image: "/travel-boat.webp", alt: "Ashley leaning on a boat rail near Catalina Island, with white foam in the wake", place: "Catalina Island, Los Angeles", date: "", note: "The wake of the boat against the open sea." },
    { id: "ice", image: "/travel-ice.webp", alt: "Ashley in front of snow and ice below the canyon walls in Zion National Park", place: "Zion National Park", date: "", note: "Ice on the trees, red rock overhead." },
    { id: "sandstone", image: "/travel-sandstone.webp", alt: "Ashley lying on a wide expanse of red sandstone in warm light", place: "Sandstone formations", date: "", note: "Warm light highlights the layered texture of the red sandstone." },
    { id: "mestia", image: "/travel-georgia-mestia.jpg", alt: "Ashley hiking in Mestia, Georgia", place: "Mestia, Georgia", date: "", note: "A photograph from a hike in the mountains around Mestia." },
    { id: "batumi", image: "/travel-georgia-batumi.jpg", alt: "Ashley beside the Black Sea in Batumi", place: "Batumi, Georgia", date: "", note: "In Batumi, a walk down to the Black Sea." },
    { id: "xinjiang", image: "/portrait-xinjiang-stage.jpg", alt: "Ashley traveling in the mountains of Ili, Xinjiang", place: "Ili, Xinjiang", date: "2026.04", note: "A drive on my own. The route changed; the Tian Shan often stayed in view.", position: "center 60%" },
    { id: "hermitage", image: "/portrait-st-petersburg.jpg", alt: "Ashley visiting the Hermitage in St Petersburg", place: "The Hermitage, St Petersburg", date: "", note: "Taking my time in the galleries of the Winter Palace." },
    { id: "murmansk", image: "/travel-murmansk.jpg", alt: "A winter travel photograph from Murmansk, Russia", place: "Murmansk, Russia", date: "", note: "A page from the north: winter and the polar night." },
    { id: "izu", image: "/travel-sea.jpg", alt: "The coast of Izu, Japan", place: "Izu, Japan", date: "", note: "A walk along the coast of Izu." },
  ],
};

// Personal “thoughts” fields and the opening of the reading summary; no generated analyses.
export const readingEntries: Record<FullLocale, ReadingEntry[]> = {
  zh: [
    { id: "give-and-take", title: "Give and Take", author: "Adam Grant", note: "多问一句“你需要什么帮助？”，然后去做。帮助也可以是把合适的人和资源联系起来。我需要别人的帮助，也总有能帮上别人的地方。" },
    { id: "negotiation", title: "哈佛谈判课", note: "我最关注谈判前的准备、如何寻找双方的共同利益，以及情绪对决策的影响。" },
    { id: "ergun", title: "额尔古纳河右岸", author: "迟子建", note: "读完很震惊，也很平静。我喜欢迟子建的文风。这是我合上书后，最先想记下来的感受。" },
  ],
  en: [
    { id: "give-and-take", title: "Give and Take", author: "Adam Grant", note: "Ask “What do you need help with?” more often, then act on it. Helping can also mean connecting someone to the right people or resources. I need help from others, and there are things I can offer too." },
    { id: "negotiation", title: "Negotiation Genius", note: "I took away a practical approach to negotiation. Prepare in advance, identify what both sides can gain and consider how emotions affect the discussion." },
    { id: "ergun", title: "The Last Quarter of the Moon", author: "Chi Zijian", note: "I finished it feeling shaken and calm at once. I like the way Chi Zijian writes. That was the first feeling I wanted to keep after closing the book." },
  ],
};

// Selected personal records: workplace reflection (Feb 13), problem selection (Aug 19), travel (Apr 23).
export const fieldNotes: Record<FullLocale, FieldNote[]> = {
  zh: [
    { id: "basket", label: "工作中的观察", title: "什么时候递一个购物篮", body: "顾客手上已经拿着商品时，递篮子更容易被接受；还在观望时，往往会拒绝。有些人喜欢自己逛，有些人希望有人讲解。我开始先观察，再决定什么时候靠近。" },
    { id: "worth-solving", label: "8 月 19 日 · 记录", title: "先判断，这个问题值得做吗", body: "开始之前，问清多少人遇到、多久遇到一次、愿意付出什么。判断之后就尽快动手，让现实告诉我对不对。FinalACE 也让我继续想：集中在期末的需要，能怎样被满足？" },
    { id: "cloudy-lake", label: "4 月 · 新疆", title: "阴天的赛里木湖也很好", body: "连续开车累了，就不赶日出。湖面雾蒙蒙的，坐在旁边发呆也很好。售票口保安担心我找不到入口，让我迷路时打视频给他；我把这份善意也记下来了。" },
  ],
  en: [
    { id: "basket", label: "An observation at work", title: "When to offer a shopping basket", body: "People were more likely to take a basket once they were already holding products, and often declined while still browsing. Some wanted space; others wanted an explanation. I began watching first, then deciding when to approach." },
    { id: "worth-solving", label: "August 19 · A note", title: "First, is this problem worth solving?", body: "Before starting, ask how many people face it, how often, and what they would give to solve it. Then act quickly enough for reality to test the judgment. FinalACE keeps me thinking about a need concentrated around exams." },
    { id: "cloudy-lake", label: "April · Xinjiang", title: "Sayram Lake was lovely under clouds, too", body: "Tired from driving, I let the sunrise go. Sitting beside the misty lake was enough. A guard at the ticket office worried I might miss the entrance and offered to take a video call if I got lost. I kept a note of that kindness too." },
  ],
};

// Explorations supplied by Ashley; no launch, traction, or implementation claims.
export type Experiment = { id: string; name: string; area: string; question: string; status: string; note: string; href?: string };
export const experiments: Record<FullLocale, Experiment[]> = {
  en: [
    { id: "ai-visibility", name: "AI visibility", area: "AI / brand analysis", question: "How do AI answers describe a brand?", status: "Exploration", note: "I am examining how AI tools describe brands in response to user questions." },
    { id: "browser-tools", name: "Browser tools", area: "Everyday utilities", question: "Which small browser tasks could be easier?", status: "Exploration", note: "I am exploring which repetitive browser tasks could be simplified with lightweight utilities." },
    { id: "mac-notch", name: "Mac Notch", area: "macOS", question: "What can fit around the Mac notch?", status: "Desktop tool", note: "A macOS utility designed around the display notch. A preview is available in the Featured section of my LinkedIn profile." },
  ],
  zh: [
    { id: "ai-visibility", name: "AI 可见度", area: "AI / 品牌分析", question: "AI 的回答会怎样描述一个品牌？", status: "探索中", note: "关注 AI 工具在回答用户问题时如何呈现品牌及其产品信息。" },
    { id: "browser-tools", name: "浏览器小工具", area: "日常小问题", question: "浏览器里的哪些重复操作可以省下来？", status: "探索中", note: "梳理浏览器中的重复操作，评估通过轻量工具简化操作流程的可行性。" },
    { id: "mac-notch", name: "Mac Notch", area: "macOS", question: "屏幕刘海附近能放些什么？", status: "桌面工具", note: "围绕 Mac 屏幕顶部凹口设计的桌面工具，演示见领英个人主页的精选内容。" },
  ],
};
