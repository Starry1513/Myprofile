import {
  AWARD_MEDIA,
  AWARD_MEDIA_EN,
  EXPERIENCE_MEDIA,
  EXPERIENCE_MEDIA_EN,
  PROJECT_MEDIA,
  PROJECT_MEDIA_EN,
} from "./projectMediaData.js";

/**
 * Content for the Day & Night portfolio world (蒋昱 / Yu Jiang).
 *
 * All Awards (including CMU Robotics Feiyue) and Projects are ordered
 * strictly chronologically from left to right (2018.04 -> 2026.09)
 * along one unified interactive timeline.
 */

export const SECTION_ORDER = ["home", "awards", "projects", "experience"];

export const palettes = {
  day: {
    id: "day",
    label: "Day",
    background: "#ffffff",
    ink: "#181817",
    muted: "#77736c",
    surface: "#ffffff",
    line: "#aaa69e",
    cat: "#111111",
  },
  night: {
    id: "night",
    label: "Night",
    background: "#3d3d3d",
    ink: "#eeeeea",
    muted: "#aaa9a4",
    surface: "#3d3d3d",
    line: "#777773",
    cat: "#f2f2ee",
  },
};

export const sections = [
  {
    id: "home",
    label: "Home",
    hash: "#home",
    anchor: 0,
    eyebrow: "Gallery / 01",
    description: "关于蒋昱（Yu Jiang）的简介、教育背景与联系方式。",
  },
  {
    id: "awards",
    label: "Awards",
    hash: "#awards",
    anchor: 46,
    eyebrow: "Gallery / 02",
    description: "按时间顺序排列的竞赛获奖、CMU 机器人项目与荣誉证书。",
  },
  {
    id: "projects",
    label: "Projects",
    hash: "#projects",
    anchor: 84,
    eyebrow: "Gallery / 03",
    description: "按时间轴展示的 4 个核心工程项目。",
  },
  {
    id: "experience",
    label: "Experience",
    hash: "#experience",
    anchor: 184,
    eyebrow: "Gallery / 04",
    description: "实习录用与工程实践经历。",
  },
];

const sectionsEn = [
  {
    id: "home",
    label: "Home",
    hash: "#home",
    anchor: 0,
    eyebrow: "Gallery / 01",
    description: "Introduction, education, core stack, and contact links for Yu Jiang.",
  },
  {
    id: "awards",
    label: "Awards",
    hash: "#awards",
    anchor: 46,
    eyebrow: "Gallery / 02",
    description: "Chronological competition awards, CMU Robotics program, and honors.",
  },
  {
    id: "projects",
    label: "Projects",
    hash: "#projects",
    anchor: 84,
    eyebrow: "Gallery / 03",
    description: "Four core engineering projects arranged along the interactive timeline.",
  },
  {
    id: "experience",
    label: "Experience",
    hash: "#experience",
    anchor: 184,
    eyebrow: "Gallery / 04",
    description: "Upcoming software engineering internship and industry experience.",
  },
];

const sharedLinks = [
  {
    id: "email",
    label: "Email",
    value: "jiangyu1513@gmail.com",
    href: "mailto:jiangyu1513@gmail.com",
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/yujiang1513",
    href: "https://github.com/yujiang1513",
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "yu-jiang-130635332",
    href: "https://linkedin.com/in/yu-jiang-130635332/",
    external: true,
  },
];

export const profile = {
  name: "蒋昱 (Yu Jiang)",
  alias: "or Starry · 蒋昱",
  pronouns: "he/him",
  headline: "软件开发 / 全栈开发 / 客户端与 AI 应用工程师",
  introduction:
    "就读于新南威尔士大学（UNSW）计算机科学专业，专注打破系统壁垒的跨端工程、类型安全全栈产品与高可靠 AI 应用。",
  location: "Sydney, Australia",
  education: [
    {
      institution: "University of New South Wales (UNSW)",
      program: "计算机科学学士（Bachelor of Computer Science）",
      period: "2024 – 2027",
      detail: "WAM 78 / 100 · Distinction（优异成绩）",
    },
    {
      institution: "核心技术栈",
      program: "TypeScript · React · Node.js · Hono · Java · Swift · C/C++ · Python",
      period: "全栈 & 跨端 & AI",
      detail: "MCP · Android · PostgreSQL · Drizzle · Playwright · Docker",
    },
  ],
  skills: {
    programming: ["C/C++", "Java", "Python", "JavaScript", "TypeScript", "Swift", "SQL", "HTML/CSS"],
    systems: ["React", "Next.js", "Node.js", "Hono", "Tailwind CSS", "TanStack Query", "Drizzle ORM", "Atlassian Forge"],
    mlAndLlm: ["Model Context Protocol (MCP)", "Android (无障碍/ADB)", "TLS/FTP/DLNA", "Tailscale", "LLM 应用与提示词安全"],
  },
  links: sharedLinks,
};

const profileEn = {
  name: "Yu Jiang",
  alias: "or Starry",
  pronouns: "he/him",
  headline: "Software / Full-Stack / Client & AI Application Engineer",
  introduction:
    "Computer Science student at UNSW Sydney, focused on cross-platform engineering that breaks OS silos, type-safe full-stack products, and reliable AI applications.",
  location: "Sydney, Australia",
  education: [
    {
      institution: "University of New South Wales (UNSW)",
      program: "Bachelor of Computer Science",
      period: "2024 – 2027 (Expected)",
      detail: "WAM 78 / 100 · Distinction (75–84 Tier)",
    },
    {
      institution: "Core Tech Stack",
      program: "TypeScript · React · Node.js · Hono · Java · Swift · C/C++ · Python",
      period: "Full-Stack · Cross-Platform · AI",
      detail: "MCP · Android · PostgreSQL · Drizzle · Playwright · Docker",
    },
  ],
  skills: {
    programming: ["C/C++", "Java", "Python", "JavaScript", "TypeScript", "Swift", "SQL", "HTML/CSS"],
    systems: ["React", "Next.js", "Node.js", "Hono", "Tailwind CSS", "TanStack Query", "Drizzle ORM", "Atlassian Forge"],
    mlAndLlm: ["Model Context Protocol (MCP)", "Android (Accessibility / ADB)", "TLS / FTP / DLNA", "Tailscale", "LLM Apps & Prompt Security"],
  },
  links: sharedLinks,
};

// Awards & Honors sorted strictly chronologically (2018.04 -> 2025.02)
export const awards = [
  {
    id: "ftc-2018",
    timelineDate: "2018.04",
    timelineLabel: "FTC 机器人",
    placement: "亚军联盟 / 二等奖",
    title: "2018 FIRST® 科技挑战赛 (FTC) 深圳 & 广州赛",
    organization: "中国 FIRST 机器人竞赛协会 · FIRST RELIC RECOVERY",
    date: "2018.04",
    detail:
      "参与 2018 FIRST® Tech Challenge (FTC) 机器人竞赛，连续斩获深圳选拔赛亚军联盟（2018.04.22）及广州站选拔赛二等奖（2018.04.28）。",
    details: [
      "2018 FIRST® 科技挑战赛深圳选拔赛 · 亚军联盟（中国 FIRST 机器人竞赛协会，2018.04.22）。",
      "2018 FIRST® 科技挑战赛广州站选拔赛 · 二等奖（中国 FIRST 机器人竞赛协会，2018.04.28）。",
    ],
    media: AWARD_MEDIA["ftc-2018"],
    exhibit: "route-map",
  },
  {
    id: "cmu-robotics-2018",
    timelineDate: "2018.07",
    timelineLabel: "CMU 机器人",
    placement: "CMU",
    title: "Carnegie Mellon University · Robotics Feiyue",
    organization: "CMU Field Robotics Center · FIRST® Robotics Summer Boot Camp",
    date: "2018.07 – 2018.08",
    detail:
      "完成卡内基梅隆大学 Robotics Feiyue FIRST® 机器人竞赛夏令营全部课程并获结业证书，系统完成竞赛机器人的机械结构设计、电子电路装配与编程控制。",
    details: [
      "由卡内基梅隆大学 Field Robotics Center（George Kantor 教授任项目主任，Thomas Pope 任指导教师）联合举办。",
      "系统完成竞赛机器人的机械设计（mechanical design）、电子装配（electronics assembly）与机器人编程控制（programming control）。",
    ],
    media: AWARD_MEDIA["cmu-robotics-2018"],
    exhibit: "laurel",
  },
  {
    id: "robotics-sz-gd-2019",
    timelineDate: "2019.05",
    timelineLabel: "机器人创意赛",
    placement: "1st / 3rd",
    title: "深圳一等奖 & 广东省三等奖（机器人创意赛）",
    organization: "作品：自动切菜机器人 · 深圳市教育局 / 广东省青少年科技中心",
    date: "2019.05",
    detail:
      "凭借作品《自动切菜机器人》，先后斩获第十八届深圳市青少年机器人竞赛创意赛项目初中组一等奖（2019.05）及第十九届广东省青少年机器人竞赛机器人创意比赛初中组三等奖（2019.05.27）。",
    details: [
      "第十八届深圳市青少年机器人竞赛创意赛项目初中组一等奖（深圳市教育局、深圳市科协、共青团深圳市委，2019.05）。",
      "第十九届广东省青少年机器人竞赛机器人创意比赛初中组三等奖（广东省青少年科技中心 / CARC，2019.05.27）。",
    ],
    media: AWARD_MEDIA["robotics-sz-gd-2019"],
    exhibit: "code-grid",
  },
  {
    id: "immc-2nd",
    timelineDate: "2022",
    timelineLabel: "IMMC 数模",
    placement: "2nd Prize",
    posterRank: "2",
    posterSup: "nd",
    posterCaption: "第八届国际数学建模挑战赛国际赛（中华区）二等奖（Honorable Mention）。",
    title: "国际数学建模挑战赛 (IMMC) 二等奖",
    organization: "IMMC 中华区国际赛 · Honorable Mention",
    date: "2022",
    detail:
      "获第八届国际数学建模挑战赛国际赛（中华区 / The 8th Annual International Mathematical Modeling Challenge, Greater China）二等奖（Honorable Mention），由中华国际数学建模挑战赛委员会与儒莲教科文机构颁发。",
    media: AWARD_MEDIA["immc-2nd"],
    exhibit: "trading-board",
  },
  {
    id: "shenzhen-tech-youth",
    timelineDate: "2022.12",
    timelineLabel: "科技少年",
    placement: "科技少年",
    title: "深圳市“特区模范少年”之“科技少年”",
    organization: "深圳市教育局 · 2021–2022 学年度",
    date: "2022.12",
    detail:
      "因在探寻科技发展、积极自主创新方面取得优异成绩，获深圳市教育局授予 2021–2022 学年度深圳市中等学校“特区模范少年”之“科技少年”荣誉称号。",
    media: AWARD_MEDIA["shenzhen-tech-youth"],
    exhibit: "signal-stack",
  },
  {
    id: "buildathon-3rd",
    timelineDate: "2025.02",
    timelineLabel: "Buildathon",
    placement: "3rd Place",
    posterRank: "3",
    posterSup: "rd",
    posterCaption: "UNSW Buildathon 竞赛第三名 · 太阳能自主水质监测三体船（数据与通信负责人）。",
    title: "UNSW Buildathon 竞赛第三名",
    organization: "UNSW Sydney · 自主水质监测三体船",
    date: "2025.02",
    detail:
      "在 UNSW Buildathon 竞赛中担任数据与通信负责人，打造太阳能驱动水质监测三体船，负责船载 Arduino 传感器数据采集、约 10 米双端蓝牙稳定通信链路及岸端流式可视化与持久化存储，斩获竞赛第三名。",
    exhibit: "route-map",
  },
];

const awardsEn = [
  {
    id: "ftc-2018",
    timelineDate: "2018.04",
    timelineLabel: "FTC Robotics",
    placement: "Finalist / 2nd",
    title: "2018 FIRST® Tech Challenge (FTC) Shenzhen & Guangzhou",
    organization: "FIRST Robotics China · FIRST RELIC RECOVERY",
    date: "2018.04",
    detail:
      "Competed in the 2018 FIRST® Tech Challenge (FTC), earning Finalist Alliance at the Shenzhen Qualifier (2018.04.22) and 2nd Prize at the Guangzhou Qualifier (2018.04.28).",
    details: [
      "2018 FIRST® Tech Challenge Shenzhen Qualifier · Finalist Alliance (FIRST Robotics China, 2018.04.22).",
      "2018 FIRST® Tech Challenge Guangzhou Qualifier · 2nd Prize (FIRST Robotics China, 2018.04.28).",
    ],
    media: AWARD_MEDIA_EN["ftc-2018"],
    exhibit: "route-map",
  },
  {
    id: "cmu-robotics-2018",
    timelineDate: "2018.07",
    timelineLabel: "CMU Robotics",
    placement: "CMU",
    title: "Carnegie Mellon University · Robotics Feiyue",
    organization: "CMU Field Robotics Center · FIRST® Robotics Summer Boot Camp",
    date: "2018.07 – 2018.08",
    detail:
      "Completed the Carnegie Mellon University Robotics Feiyue FIRST® Robotics Summer Boot Camp, covering mechanical design, electronics assembly, and robotics programming control.",
    details: [
      "Co-hosted by the CMU Field Robotics Center (Program Director: Prof. George Kantor; Instructor: Thomas Pope).",
      "Completed hands-on mechanical design, electronics assembly, and programming control for competition robots.",
    ],
    media: AWARD_MEDIA_EN["cmu-robotics-2018"],
    exhibit: "laurel",
  },
  {
    id: "robotics-sz-gd-2019",
    timelineDate: "2019.05",
    timelineLabel: "Robotics Creative",
    placement: "1st / 3rd",
    title: "Shenzhen 1st Prize & Guangdong 3rd Prize (Robotics Creative)",
    organization: "Entry: Automatic Vegetable-Cutting Robot · Shenzhen Education Bureau / Guangdong Youth Sci-Tech Center",
    date: "2019.05",
    detail:
      "Built the 'Automatic Vegetable-Cutting Robot', winning 1st Prize in the 18th Shenzhen Youth Robotics Competition Creative Category (2019.05) and 3rd Prize in the 19th Guangdong Youth Robotics Competition (2019.05.27).",
    details: [
      "18th Shenzhen Youth Robotics Competition Creative Category (Junior Division) · 1st Prize (Shenzhen Education Bureau & SAST, 2019.05).",
      "19th Guangdong Youth Robotics Competition Creative Category (Junior Division) · 3rd Prize (Guangdong Youth Sci-Tech Center / CARC, 2019.05.27).",
    ],
    media: AWARD_MEDIA_EN["robotics-sz-gd-2019"],
    exhibit: "code-grid",
  },
  {
    id: "immc-2nd",
    timelineDate: "2022",
    timelineLabel: "IMMC",
    placement: "2nd Prize",
    posterRank: "2",
    posterSup: "nd",
    posterCaption: "8th International Mathematical Modeling Challenge (Greater China) · 2nd Prize (Honorable Mention).",
    title: "International Mathematical Modeling Challenge (IMMC) 2nd Prize",
    organization: "IMMC Greater China · Honorable Mention",
    date: "2022",
    detail:
      "Awarded 2nd Prize (Honorable Mention) in the 8th Annual International Mathematical Modeling Challenge (Greater China), conferred by the IMMC Greater China Committee and NeoUnion ESC Organization.",
    media: AWARD_MEDIA_EN["immc-2nd"],
    exhibit: "trading-board",
  },
  {
    id: "shenzhen-tech-youth",
    timelineDate: "2022.12",
    timelineLabel: "Tech Youth",
    placement: "Tech Youth",
    title: "Shenzhen 'Model Youth — Tech Youth' Honor",
    organization: "Shenzhen Municipal Education Bureau · 2021–2022 Academic Year",
    date: "2022.12",
    detail:
      "Recognized by the Shenzhen Municipal Education Bureau as a 2021–2022 'Model Youth — Tech Youth' for outstanding achievements in technological exploration and independent innovation.",
    media: AWARD_MEDIA_EN["shenzhen-tech-youth"],
    exhibit: "signal-stack",
  },
  {
    id: "buildathon-3rd",
    timelineDate: "2025.02",
    timelineLabel: "Buildathon",
    placement: "3rd Place",
    posterRank: "3",
    posterSup: "rd",
    posterCaption: "UNSW Buildathon 3rd Place · Solar-Powered Autonomous Water-Quality Trimaran (Data & Comms Lead).",
    title: "UNSW Buildathon · 3rd Place",
    organization: "UNSW Sydney · Autonomous Water-Quality Trimaran",
    date: "2025.02",
    detail:
      "Served as Data & Communications Lead in the UNSW Buildathon, building a solar-powered water-quality monitoring trimaran with onboard Arduino telemetry, a stable ~10 m dual-Arduino Bluetooth link, and real-time shore streaming visualization and persistence.",
    exhibit: "route-map",
  },
];

// Projects sorted chronologically along the walk track (2025.02 -> 2025.10 -> 2026.08 -> 2026.09)
export const projects = [
  {
    id: "water-trimaran",
    timelineDate: "2025.02",
    timelineLabel: "三体船",
    eyebrow: "团队项目 · Buildathon 第三名 · 2025.02",
    title: "自主水质监测三体船",
    summary:
      "太阳能驱动水质监测三体船（Buildathon 竞赛第三名），担任数据与通信负责人，搭建双 Arduino 10 米蓝牙稳定链路与岸端流式可视化。",
    detail:
      "端到端打通船载 Arduino 水质传感器采集、蓝牙无线回传、岸端流式管道可视化与持久化存储。",
    details: [
      "打造太阳能驱动水质监测三体船，负责船载 Arduino 传感器数据采集并接入流式管道，在岸端实现实时可视化与持久化存储。",
      "在船端与岸端两块 Arduino 间搭建蓝牙通信链路，在约 10 米距离内保持实时数据稳定回传。",
    ],
    tags: ["Arduino", "蓝牙通信", "流式数据管道", "实时可视化", "太阳能硬件"],
    art: "water-trimaran",
    media: PROJECT_MEDIA["water-trimaran"],
    links: [],
  },
  {
    id: "airbrb",
    timelineDate: "2025.10",
    timelineLabel: "AirBrB",
    eyebrow: "个人项目 · 2025.10 – 2025.11",
    title: "AirBrB · AI 短租预订平台",
    summary:
      "集成 DeepSeek AI 房东洞察的全栈短租预订平台，基于 Hono + Drizzle ORM + PostgreSQL 构建，具备行锁防超订与 40 项 PGlite 集成测试。",
    detail:
      "独立实现房源发布、30 天收益图表、多条件检索预订与评价，并以 SQL 聚合数据接入 DeepSeek 生成定价建议与反馈主题。",
    details: [
      "全栈闭环与类型安全 API：基于 Hono + Drizzle ORM + PostgreSQL 构建 Vercel Serverless REST API，全接口 Zod 校验并支持 JSONB 服务端检索与分页。",
      "AI 房源洞察与成本治理：以 SQL 聚合入住率、营收、评分分布及同类均价，接入 DeepSeek 生成定价建议与反馈主题；通过非信任评论隔离防提示词注入、输出 Schema 校验、数据指纹缓存与刷新限流保障可靠性。",
      "服务端事务与安全：服务端统一计价，采用数据库行锁事务防超订，结合 bcrypt 密码哈希与可撤销、带过期时间的 JWT 鉴权。",
      "自动化测试与 CI：基于内存 Postgres（PGlite）编写 40 项 API 集成测试（含大模型 Mock），覆盖组件测试、Cypress 端到端测试与 GitHub Actions CI。",
    ],
    tags: ["React", "TypeScript", "Hono", "Drizzle ORM", "PostgreSQL", "DeepSeek API"],
    art: "airbrb",
    media: PROJECT_MEDIA["airbrb"],
    links: [
      {
        label: "在线演示",
        href: "https://z5564122-airbrb.vercel.app",
        external: true,
      },
      {
        label: "GitHub 源码",
        href: "https://github.com/Starry1513/airbnb",
        external: true,
      },
    ],
  },
  {
    id: "constellation",
    timelineDate: "2026.08",
    timelineLabel: "群星",
    eyebrow: "个人项目 · 2026.08 – 至今",
    title: "群星 Constellation (Starry Hub)",
    summary:
      "打破系统壁垒的个人跨设备共享中台：零依赖 Node.js 中台 + Swift macOS + 自研 Android 客户端，集成 14 项原生 AI MCP 控端工具。",
    detail:
      "在 LAN / Tailscale 自动选路之上打通 Windows、Mac、手机与平板，兼顾防环回共享剪贴板、通知代回、文件互传、群星音乐与 AI 控端能力。",
    details: [
      "跨系统无缝共享：零第三方依赖 Node.js 中台 + Swift 原生菜单栏 App + 自研 Android 客户端（零 Gradle 构建），实现防环回共享剪贴板、共享通知与电脑代回（分辨微信/小红书/抖音私信）、短信验证码自动提取复制、全端文件互传（自定义保存路径）。",
      "AI MCP 控端能力：内置 14 项原生 MCP 工具（Streamable HTTP & Stdio 桥接），让 AI 经三级自动降级通路（星链 TLS 免 ADB → UID 鉴权套接字 → ADB）直接读写手机控件树与输入中文，具备双端无障碍免 Root 自愈。",
      "插件化功能生态：扩展群星音乐（同 Wi-Fi 下 DLNA 遥控播放器、同步歌词与 FTP 无线传歌）、智能学习/摸鱼时间统计（基于浏览器标题自动识别每日学习与摸鱼时长，刷 B 站时细粒度按 UP 主区分学习/娱乐归属，离座久返后自动弹窗回溯自由标记去别处学习、摸鱼或吃饭等活动）与 scrcpy 投屏，并搭建部署于 GitHub Pages 的三端 1:1 交互演示页。",
    ],
    tags: ["Node.js (零依赖)", "Java (Android)", "Swift (macOS)", "TLS / FTP / DLNA", "MCP"],
    art: "constellation",
    media: PROJECT_MEDIA["constellation"],
    links: [
      {
        label: "在线演示",
        href: "https://starry1513.github.io/constellation/",
        external: true,
      },
      {
        label: "GitHub 源码",
        href: "https://github.com/Starry1513/constellation",
        external: true,
      },
    ],
  },
  {
    id: "atlassian-jira",
    timelineDate: "2026.09",
    timelineLabel: "Atlassian",
    eyebrow: "团队项目 · 2026.09 – 2026.11",
    title: "UNSW × Atlassian Jira 标签组件",
    summary:
      "与 Atlassian 工程师协作开发的 Jira 仪表盘标签组件，端到端负责临时视图态筛选器、自然语言转 JQL 原型与 98.8% 高覆盖率测试。",
    detail:
      "支持展示项目标签、按标签实时筛选并集成 Atlassian 内置 AI，针对筛选命中的结构化标签生成精准摘要。",
    details: [
      "与 Atlassian 工程师协作交付：共同开发 Jira 仪表盘标签组件，支持展示项目标签、按标签实时筛选并集成 Atlassian 内置 AI，针对筛选命中的结构化标签生成精准摘要。",
      "自然语言查 Jira 原型：实现自然语言转 JQL 查询原型，将用户输入转换为 Jira 查询语句并在执行前完成合法性校验。",
      "端到端负责筛选器：实现等于 / 包含 / 不包含匹配逻辑，并采用临时视图态设计，保证访客自由筛选时不修改共享仪表盘配置。",
      "高覆盖率测试体系：编写单元测试与 Playwright 端到端测试并接入 GitLab CI（每次 MR 自动触发），代码行覆盖率达 98.8%。",
    ],
    tags: ["React", "Atlassian Forge", "Jira REST API", "Playwright", "GitLab CI"],
    art: "atlassian-jira",
    media: PROJECT_MEDIA["atlassian-jira"],
    links: [],
  },
];

const projectsEn = [
  {
    id: "water-trimaran",
    timelineDate: "2025.02",
    timelineLabel: "Trimaran",
    eyebrow: "Team Project · Buildathon 3rd Place · 2025.02",
    title: "Autonomous Water-Quality Trimaran",
    summary:
      "Solar-powered water-quality monitoring trimaran (UNSW Buildathon 3rd Place). Led data & communications with a ~10 m dual-Arduino Bluetooth link and live shore visualization.",
    detail:
      "End-to-end telemetry from onboard Arduino water sensors over Bluetooth to a shore streaming pipeline with live charts and persistent storage.",
    details: [
      "Built a solar-powered autonomous water-quality monitoring trimaran; engineered onboard Arduino sensor sampling into a shore streaming pipeline for real-time visualization and persistent storage.",
      "Established a dual-Arduino Bluetooth telemetry link maintaining reliable real-time transmission across ~10 meters during live water trials.",
    ],
    tags: ["Arduino", "Bluetooth Telemetry", "Streaming Pipeline", "Live Visualization", "Solar Hardware"],
    art: "water-trimaran",
    media: PROJECT_MEDIA_EN["water-trimaran"],
    links: [],
  },
  {
    id: "airbrb",
    timelineDate: "2025.10",
    timelineLabel: "AirBrB",
    eyebrow: "Solo Project · 2025.10 – 2025.11",
    title: "AirBrB · AI Short-Term Rental Platform",
    summary:
      "Full-stack short-term rental platform with DeepSeek AI host insights, built on Hono + Drizzle ORM + PostgreSQL with row-locked booking transactions and 40 PGlite integration tests.",
    detail:
      "Built end-to-end listing management, 30-day revenue charts, multi-criteria search & reviews, and SQL-aggregated DeepSeek AI pricing and feedback insights.",
    details: [
      "Type-Safe Full-Stack API: Built a Vercel Serverless REST API with Hono, Drizzle ORM, and PostgreSQL, featuring full Zod validation plus JSONB server-side filtering and pagination.",
      "AI Host Insights & Cost Control: Aggregated occupancy, revenue, rating distributions, and peer averages via SQL for DeepSeek pricing and feedback insights; guarded with untrusted review isolation against prompt injection, Zod output validation, data-fingerprint caching, and refresh rate-limiting.",
      "Server Transactions & Security: Enforced server-side pricing with database row-lock transactions to prevent overbooking, paired with bcrypt password hashing and revocable, expiring JWT authentication.",
      "Automated Testing & CI: Authored 40 API integration tests on in-memory Postgres (PGlite) with LLM mocks, alongside component tests, Cypress E2E tests, and GitHub Actions CI.",
    ],
    tags: ["React", "TypeScript", "Hono", "Drizzle ORM", "PostgreSQL", "DeepSeek API"],
    art: "airbrb",
    media: PROJECT_MEDIA_EN["airbrb"],
    links: [
      {
        label: "Live Demo",
        href: "https://z5564122-airbrb.vercel.app",
        external: true,
      },
      {
        label: "GitHub Source",
        href: "https://github.com/Starry1513/airbnb",
        external: true,
      },
    ],
  },
  {
    id: "constellation",
    timelineDate: "2026.08",
    timelineLabel: "Constellation",
    eyebrow: "Solo Project · 2026.08 – Present",
    title: "Constellation (Starry Hub)",
    summary:
      "Personal cross-device sharing hub breaking OS barriers: zero-dependency Node.js core + native Swift macOS + custom Android client, with 14 native AI MCP device-control tools.",
    detail:
      "Connects Windows, Mac, phone, and tablet over auto-routed LAN / Tailscale with loop-free clipboard sync, desktop chat replies, file transfer, Starry Music, and AI device control.",
    details: [
      "Seamless Cross-OS Sharing: Zero-dependency Node.js hub + native Swift macOS menu-bar app + custom zero-Gradle Android client supporting loop-free shared clipboard, desktop notification replies (distinguishing WeChat/RedNote/Douyin DMs), automatic SMS OTP extraction, and custom-path file transfer.",
      "AI MCP Device Control: 14 built-in native MCP tools (Streamable HTTP & Stdio bridge) letting AI read Android UI trees and type CJK text over a 3-tier auto-fallback pipeline (TLS Direct → UID-Auth Socket → ADB) with rootless accessibility self-healing.",
      "Plugin Ecosystem: Includes Starry Music (LAN DLNA remote player, synced lyrics, wireless FTP transfer), smart study/idle time tracking (browser-title classification with per-creator Bilibili rules and retroactive away-time tagging), scrcpy mirroring, and a 1:1 three-device interactive demo on GitHub Pages.",
    ],
    tags: ["Node.js (Zero-Dep)", "Java (Android)", "Swift (macOS)", "TLS / FTP / DLNA", "MCP"],
    art: "constellation",
    media: PROJECT_MEDIA_EN["constellation"],
    links: [
      {
        label: "Live Demo",
        href: "https://starry1513.github.io/constellation/",
        external: true,
      },
      {
        label: "GitHub Source",
        href: "https://github.com/Starry1513/constellation",
        external: true,
      },
    ],
  },
  {
    id: "atlassian-jira",
    timelineDate: "2026.09",
    timelineLabel: "Atlassian",
    eyebrow: "Team Project · 2026.09 – 2026.11",
    title: "UNSW × Atlassian Jira Labels Gadget",
    summary:
      "Jira dashboard labels gadget co-developed with Atlassian engineers, owning the ephemeral view-state filter, NL-to-JQL prototype, and a 98.8% line-coverage test suite.",
    detail:
      "Displays project labels with real-time filtering and integrates built-in Atlassian AI to generate structured summaries for matched issues.",
    details: [
      "Co-Delivered with Atlassian Engineers: Built a Jira dashboard labels gadget supporting project label display, real-time filtering, and built-in Atlassian AI structured summaries for matched issues.",
      "Natural Language to JQL Prototype: Translated plain-language user queries into Jira JQL with pre-execution syntax validation.",
      "End-to-End Filter Ownership: Implemented Equals / Contains / Not Contains matching using ephemeral view state so viewers can filter freely without mutating shared dashboard configurations.",
      "High-Coverage Testing: Authored unit and Playwright E2E tests integrated into GitLab CI (triggered on every MR), achieving 98.8% line coverage.",
    ],
    tags: ["React", "Atlassian Forge", "Jira REST API", "Playwright", "GitLab CI"],
    art: "atlassian-jira",
    media: PROJECT_MEDIA_EN["atlassian-jira"],
    links: [],
  },
];

export const experiences = [
  {
    id: "aussie-hybrid-solar",
    timelineDate: "2027.03",
    timelineLabel: "实习 Offer",
    title: "全栈软件工程师实习生（已接受 Offer）",
    organization: "Aussie Hybrid Solar",
    location: "Sydney, Australia",
    date: "2027.03 入职（2026.12 已接受）",
    summary:
      "通过悉尼现场技术面试获录用，负责混合太阳能能源管理系统的 React / TypeScript 网页与移动端应用及后端 REST API 开发与测试。",
    detail:
      "2026 年 12 月通过悉尼现场技术面试并获 Aussie Hybrid Solar 录用，将于 2027 年 3 月 1 日正式入职。",
    details: [
      "在悉尼完成现场技术面试后获选全栈软件工程师实习岗位（2026 年 12 月已接受录用邮件，计划 2027 年 3 月 1 日入职）。",
      "负责混合太阳能能源管理业务流程的 React / TypeScript 网页与移动端应用及后端 REST API 的开发与测试。",
    ],
    tags: ["React", "TypeScript", "REST APIs", "Web & Mobile Platforms"],
    media: EXPERIENCE_MEDIA["aussie-hybrid-solar"],
    links: [
      {
        label: "公司官网",
        href: "https://www.aussiehybridsolar.com.au",
        external: true,
      },
    ],
  },
];

const experiencesEn = [
  {
    id: "aussie-hybrid-solar",
    timelineDate: "2027.03",
    timelineLabel: "AHS Intern",
    title: "Incoming Full Stack Software Engineer Intern (Offer Accepted)",
    organization: "Aussie Hybrid Solar",
    location: "Sydney, Australia",
    date: "Commencing Mar 2027",
    summary:
      "Selected following on-site technical interviews in Sydney (offer accepted Dec 2026); tasked with building and testing React/TypeScript web & mobile apps and backend REST APIs.",
    detail:
      "Accepted the Full Stack Software Engineer internship offer from Aussie Hybrid Solar in December 2026, scheduled to commence on 1 March 2027.",
    details: [
      "Selected for the Full Stack Software Engineer internship following on-site technical interviews in Sydney (offer accepted Dec 2026; scheduled to commence 1 March 2027).",
      "Tasked with developing and testing React/TypeScript web and mobile applications and backend REST APIs supporting hybrid solar energy management workflows.",
    ],
    tags: ["React", "TypeScript", "REST APIs", "Web & Mobile Platforms"],
    media: EXPERIENCE_MEDIA_EN["aussie-hybrid-solar"],
    links: [
      {
        label: "Company Website",
        href: "https://www.aussiehybridsolar.com.au",
        external: true,
      },
    ],
  },
];

export const contentByLang = {
  zh: {
    lang: "zh",
    htmlLang: "zh-CN",
    documentTitle: "蒋昱 · Yu Jiang",
    sectionOrder: SECTION_ORDER,
    palettes,
    sections,
    profile,
    awards,
    projects,
    experiences,
    ui: {
      creditsDetail:
        "Portfolio for 蒋昱 (Yu Jiang). Gallery design, 3D models and ink rendering adapted from Suzuran555 / MyProfile v3 & PenguinDevs / Jason Yi (MIT). Toon Cat FREE by Omabuarts Studio (CC BY 4.0), adapted with monochrome palettes and animation blending. Just Another Hand by Astigmatic (AOETI) (Apache 2.0); Patrick Hand by Patrick Wagesreiter (OFL 1.1); LXGW WenKai (OFL 1.1).",
    },
  },
  en: {
    lang: "en",
    htmlLang: "en",
    documentTitle: "Yu Jiang · Portfolio",
    sectionOrder: SECTION_ORDER,
    palettes,
    sections: sectionsEn,
    profile: profileEn,
    awards: awardsEn,
    projects: projectsEn,
    experiences: experiencesEn,
    ui: {
      creditsDetail:
        "Portfolio for Yu Jiang. Gallery design, 3D models and ink rendering adapted from Suzuran555 / MyProfile v3 & PenguinDevs / Jason Yi (MIT). Toon Cat FREE by Omabuarts Studio (CC BY 4.0), adapted with monochrome palettes and animation blending. Just Another Hand by Astigmatic (AOETI) (Apache 2.0); Patrick Hand by Patrick Wagesreiter (OFL 1.1); LXGW WenKai (OFL 1.1).",
    },
  },
};

export const getContent = (lang = "zh") => contentByLang[lang] ?? contentByLang.zh;

export const content = contentByLang.zh;

export default content;
