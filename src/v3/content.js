import { AWARD_MEDIA, PROJECT_MEDIA } from "./projectMediaData.js";

/**
 * Content for the Day & Night portfolio world (蒋昱 / Yu Jiang).
 *
 * This module intentionally contains no React or Three.js imports so the
 * canvas experience and the accessible DOM fallback always share one source
 * of truth.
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
    anchor: 44,
    eyebrow: "Gallery / 02",
    description: "按时间顺序排列的竞赛获奖与荣誉。",
  },
  {
    id: "projects",
    label: "Projects",
    hash: "#projects",
    anchor: 72,
    eyebrow: "Gallery / 03",
    description: "按时间轴展示的 4 个核心工程项目。",
  },
  {
    id: "experience",
    label: "Experience",
    hash: "#experience",
    anchor: 168,
    eyebrow: "Gallery / 04",
    description: "企业协作开发、竞赛带队与学术训练经历。",
  },
];

export const profile = {
  name: "蒋昱 (Yu Jiang)",
  pronouns: "he/him",
  headline: "软件开发 / 全栈开发 / 客户端与 AI 应用工程师",
  introduction:
    "就读于新南威尔士大学（UNSW）计算机科学专业，专注打破系统壁垒的跨端工程、类型安全全栈产品与高可靠 AI 应用。",
  location: "Sydney, Australia",
  education: [
    {
      institution: "University of New South Wales (UNSW)",
      program: "计算机科学学士（Bachelor of Computer Science）",
      period: "2025 – 2027",
      detail: "WAM 80 / 100 · Distinction（优异成绩）",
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
  links: [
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
  ],
};

// Awards sorted chronologically (newest -> oldest)
export const awards = [
  {
    id: "unsw-distinction",
    placement: "Distinction",
    title: "UNSW 计算机科学优异成绩",
    organization: "University of New South Wales · WAM 80 / 100",
    date: "2025 – 2027",
    detail:
      "就读于新南威尔士大学（UNSW）计算机科学学士（Bachelor of Computer Science），加权平均分（WAM）80 / 100，获 Distinction（优异成绩）。",
    exhibit: "laurel",
  },
  {
    id: "buildathon-3rd",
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
  {
    id: "shenzhen-tech-youth",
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
    id: "immc-2nd",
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
    id: "robotics-sz-gd-2019",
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
    id: "ftc-2018",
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
];

// Projects sorted chronologically along the walk track (2025.02 -> 2025.10 -> 2026.08 -> 2026.09)
export const projects = [
  {
    id: "water-trimaran",
    timelineDate: "2025.02",
    timelineLabel: "水质监测三体船",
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
    timelineLabel: "群星 Constellation",
    eyebrow: "个人项目 · 2026.08 – 至今",
    title: "群星 Constellation (Starry Hub)",
    summary:
      "打破系统壁垒的个人跨设备共享中台：零依赖 Node.js 中台 + Swift macOS + 自研 Android 客户端，集成 14 项原生 AI MCP 控端工具。",
    detail:
      "在 LAN / Tailscale 自动选路之上打通 Windows、Mac、手机与平板，兼顾防环回共享剪贴板、通知代回、文件互传、群星音乐与 AI 控端能力。",
    details: [
      "跨系统无缝共享：零第三方依赖 Node.js 中台 + Swift 原生菜单栏 App + 自研 Android 客户端（零 Gradle 构建），实现防环回共享剪贴板、共享通知与电脑代回（分辨微信/小红书/抖音私信）、短信验证码自动提取复制、全端文件互传（自定义保存路径）。",
      "AI MCP 控端能力：内置 14 项原生 MCP 工具（Streamable HTTP & Stdio 桥接），让 AI 经三级自动降级通路（星链 TLS 免 ADB → UID 鉴权套接字 → ADB）直接读写手机控件树与输入中文，具备双端无障碍免 Root 自愈。",
      "插件化功能生态：扩展群星音乐（同 Wi-Fi 下 DLNA 遥控播放器、同步歌词与 FTP 无线传歌）、跨端学习计时与 scrcpy 投屏，并搭建部署于 GitHub Pages 的三端 1:1 交互演示页。",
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
    timelineLabel: "UNSW × Atlassian",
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

// Experiences sorted chronologically (newest -> oldest)
export const experiences = [
  {
    id: "unsw-atlassian",
    title: "UNSW × Atlassian 联合开发",
    organization: "Jira 仪表盘标签组件 · 前端开发",
    location: "Sydney, Australia",
    date: "2026.09 – 2026.11",
    summary: "与 Atlassian 工程师协作交付 Jira Forge 标签组件，实现自然语言转 JQL 原型与 98.8% CI 测试覆盖率。",
    details: [
      "共同开发 Jira 仪表盘标签组件，支持项目标签实时筛选并集成 Atlassian 内置 AI 生成精准摘要。",
      "实现自然语言转 JQL 查询原型，在执行前完成合法性校验。",
      "端到端负责等于 / 包含 / 不包含筛选器与临时视图态设计，避免访客筛选污染共享配置。",
      "编写单元测试与 Playwright E2E 测试接入 GitLab CI，代码行覆盖率达 98.8%。",
    ],
    exhibit: "order-book",
  },
  {
    id: "unsw-cs",
    title: "University of New South Wales",
    organization: "计算机科学学士（Bachelor of Computer Science）",
    location: "Sydney, Australia",
    date: "2025 – 2027",
    summary: "加权平均分（WAM）80 / 100 · Distinction（优异成绩）。",
    details: [
      "独立打造群星 Constellation 跨端共享中台（含 14 项 AI MCP 工具）与 AirBrB AI 全栈短租平台。",
      "熟练掌握 C/C++、Java、Python、TypeScript、Swift、React、Node.js、PostgreSQL 与 Playwright/Cypress 自动化测试。",
    ],
    exhibit: "chalkboard",
  },
  {
    id: "cmu-robotics-2018",
    title: "Carnegie Mellon University · Robotics Feiyue",
    organization: "CMU Field Robotics Center · FIRST® Robotics Summer Boot Camp",
    location: "Carnegie Mellon University Program",
    date: "2018.07 – 2018.08",
    summary: "完成卡内基梅隆大学 Robotics Feiyue FIRST® 机器人竞赛夏令营全部课程并获结业证书。",
    details: [
      "由卡内基梅隆大学 Field Robotics Center（George Kantor 教授任项目主任，Thomas Pope 任指导教师）联合举办。",
      "系统完成竞赛机器人的机械结构设计（mechanical design）、电子电路装配（electronics assembly）与机器人编程控制（programming control）。",
    ],
    media: AWARD_MEDIA["cmu-robotics-2018"],
    exhibit: "alpine-window",
  },
];

export const content = {
  sectionOrder: SECTION_ORDER,
  palettes,
  sections,
  profile,
  awards,
  projects,
  experiences,
};

export default content;
