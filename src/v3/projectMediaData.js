/** Local project & certificate previews, shared by the gallery and modal views. */
const asset = (name) => new URL(`./assets/projects/${name}`, import.meta.url).href;
const awardAsset = (name) => new URL(`./assets/awards/${name}`, import.meta.url).href;
const experienceAsset = (name) => new URL(`./assets/experience/${name}`, import.meta.url).href;

export const AWARD_MEDIA = {
  "shenzhen-tech-youth": [
    {
      src: awardAsset("shenzhen-tech-youth.png"),
      alt: "2021–2022 学年度深圳市中等学校特区模范少年之“科技少年”荣誉证书（深圳市教育局）",
      type: "image",
      width: 1200,
      height: 1697,
      caption: "深圳市教育局 · 2021–2022 学年度“特区模范少年”之“科技少年”荣誉证书",
    },
  ],
  "immc-2nd": [
    {
      src: awardAsset("immc-2022.jpg"),
      alt: "2022 第八届国际数学建模挑战赛国际赛（中华区）二等奖（Honorable Mention）嘉奖证书",
      type: "image",
      width: 1440,
      height: 1080,
      caption: "2022 第八届国际数学建模挑战赛 (IMMC) 国际赛（中华区）二等奖证书",
    },
  ],
  "robotics-sz-gd-2019": [
    {
      src: awardAsset("robotics-2019-sz.jpg"),
      alt: "第十八届深圳市青少年机器人竞赛创意赛项目初中组一等奖荣誉证书（作品：自动切菜机器人）",
      type: "image",
      width: 1200,
      height: 1600,
      caption: "2019.05 · 第十八届深圳市青少年机器人竞赛创意赛初中组一等奖（自动切菜机器人）",
    },
    {
      src: awardAsset("robotics-2019-gd.jpg"),
      alt: "第十九届广东省青少年机器人竞赛机器人创意比赛初中组三等奖获奖证书",
      type: "image",
      width: 1200,
      height: 1600,
      caption: "2019.05.27 · 第十九届广东省青少年机器人竞赛机器人创意比赛初中组三等奖",
    },
  ],
  "ftc-2018": [
    {
      src: awardAsset("ftc-2018-sz.jpg"),
      alt: "2018 FIRST 科技挑战赛深圳选拔赛亚军联盟获奖证书",
      type: "image",
      width: 1600,
      height: 1120,
      caption: "2018.04.22 · 2018 FIRST® 科技挑战赛深圳选拔赛 · 亚军联盟",
    },
    {
      src: awardAsset("ftc-2018-gz.jpg"),
      alt: "2018 FIRST 科技挑战赛广州站选拔赛二等奖获奖证书",
      type: "image",
      width: 1600,
      height: 1040,
      caption: "2018.04.28 · 2018 FIRST® 科技挑战赛广州站选拔赛 · 二等奖",
    },
  ],
  "cmu-robotics-2018": [
    {
      src: awardAsset("cmu-2018.jpg"),
      alt: "Carnegie Mellon University Robotics Feiyue Program Certificate of Completion (July 23 to August 4, 2018)",
      type: "image",
      width: 1600,
      height: 1200,
      caption: "2018.07 – 2018.08 · Carnegie Mellon University · Robotics Feiyue Program 结业证书",
    },
  ],
};

export const AWARD_MEDIA_EN = {
  "shenzhen-tech-youth": [
    {
      src: awardAsset("shenzhen-tech-youth.png"),
      alt: "2021–2022 Shenzhen Municipal Model Youth 'Tech Youth' Honor Certificate (Shenzhen Education Bureau)",
      type: "image",
      width: 1200,
      height: 1697,
      caption: "Shenzhen Education Bureau · 2021–2022 'Model Youth — Tech Youth' Honor Certificate",
    },
  ],
  "immc-2nd": [
    {
      src: awardAsset("immc-2022.jpg"),
      alt: "2022 8th International Mathematical Modeling Challenge (IMMC Greater China) 2nd Prize / Honorable Mention Certificate",
      type: "image",
      width: 1440,
      height: 1080,
      caption: "2022 8th International Mathematical Modeling Challenge (IMMC Greater China) · 2nd Prize",
    },
  ],
  "robotics-sz-gd-2019": [
    {
      src: awardAsset("robotics-2019-sz.jpg"),
      alt: "18th Shenzhen Youth Robotics Competition Creative Category 1st Prize Certificate (Automatic Vegetable-Cutting Robot)",
      type: "image",
      width: 1200,
      height: 1600,
      caption: "2019.05 · 18th Shenzhen Youth Robotics Competition Creative Category · 1st Prize (Automatic Vegetable-Cutting Robot)",
    },
    {
      src: awardAsset("robotics-2019-gd.jpg"),
      alt: "19th Guangdong Youth Robotics Competition Creative Category 3rd Prize Certificate",
      type: "image",
      width: 1200,
      height: 1600,
      caption: "2019.05.27 · 19th Guangdong Youth Robotics Competition Creative Category · 3rd Prize",
    },
  ],
  "ftc-2018": [
    {
      src: awardAsset("ftc-2018-sz.jpg"),
      alt: "2018 FIRST Tech Challenge Shenzhen Qualifier Finalist Alliance Certificate",
      type: "image",
      width: 1600,
      height: 1120,
      caption: "2018.04.22 · 2018 FIRST® Tech Challenge Shenzhen Qualifier · Finalist Alliance",
    },
    {
      src: awardAsset("ftc-2018-gz.jpg"),
      alt: "2018 FIRST Tech Challenge Guangzhou Qualifier 2nd Prize Certificate",
      type: "image",
      width: 1600,
      height: 1040,
      caption: "2018.04.28 · 2018 FIRST® Tech Challenge Guangzhou Qualifier · 2nd Prize",
    },
  ],
  "cmu-robotics-2018": [
    {
      src: awardAsset("cmu-2018.jpg"),
      alt: "Carnegie Mellon University Robotics Feiyue Program Certificate of Completion (July 23 to August 4, 2018)",
      type: "image",
      width: 1600,
      height: 1200,
      caption: "2018.07 – 2018.08 · Carnegie Mellon University · Robotics Feiyue Program Certificate of Completion",
    },
  ],
};

export const PROJECT_MEDIA = {
  constellation: [
    {
      src: asset("constellation-hub.svg"),
      alt: "群星 Constellation (Starry Hub) 跨系统无缝共享中台架构，覆盖 Windows、macOS、Android 手机与平板。",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "零依赖 Node.js 中台 · 跨系统防环回剪贴板、通知代回与全端文件互传",
    },
    {
      src: asset("constellation-mcp.svg"),
      alt: "群星 Constellation 内置 14 项原生 AI MCP 工具与三级自动降级控端通路。",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "14 项原生 AI MCP 控端工具 · 星链 TLS → UID 套接字 → ADB 三级降级",
    },
  ],
  airbrb: [
    {
      src: asset("airbrb-dashboard.svg"),
      alt: "AirBrB 全栈短租预订平台：30 天收益图表、DeepSeek AI 房东洞察与类型安全 API。",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "AirBrB · 30 天收益分析、DeepSeek AI 房东洞察与服务端行锁防超订",
    },
    {
      src: asset("airbrb-security.svg"),
      alt: "AirBrB AI 提示词安全治理管道与基于 PGlite 的 40 项 API 集成测试。",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "防提示词注入隔离、指纹缓存限流与 40 项 PGlite / Cypress 自动化测试",
    },
  ],
  "atlassian-jira": [
    {
      src: asset("atlassian-jira.svg"),
      alt: "UNSW × Atlassian Jira 仪表盘标签组件：临时视图态筛选器、自然语言转 JQL 原型与 98.8% CI 测试覆盖率。",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "UNSW × Atlassian · Forge 标签筛选器、自然语言转 JQL 与 98.8% 测试覆盖率",
    },
  ],
  "water-trimaran": [
    {
      src: asset("buildathon-trimaran.svg"),
      alt: "自主水质监测三体船（UNSW Buildathon 第三名）：船端太阳能 Arduino 传感器经 10 米蓝牙链路回传至岸端实时可视化。",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "UNSW Buildathon 第三名 · 双 Arduino 10 米蓝牙稳定链路与岸端流式可视化",
    },
    {
      src: asset("buildathon-3rd-email.jpg"),
      alt: "UNSW Mechatronics Society Buildathon 竞赛第三名获奖通知邮件截图（2024 年 10 月 28 日，Team 14）",
      type: "image",
      width: 1144,
      height: 1986,
      caption: "2024.10.28 · UNSW Mechatronics Society Buildathon 第三名获奖通知邮件（Team 14）",
    },
  ],
};

export const PROJECT_MEDIA_EN = {
  constellation: [
    {
      src: asset("constellation-hub-en.svg"),
      alt: "Constellation (Starry Hub) cross-platform sharing architecture connecting Windows, macOS, Android phone, and tablet.",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "Zero-dep Node.js hub · loop-free clipboard, desktop chat replies & cross-device file transfer",
    },
    {
      src: asset("constellation-mcp-en.svg"),
      alt: "Constellation 14 native AI MCP tools with a 3-tier auto-fallback device control pipeline.",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "14 native AI MCP tools · TLS direct → UID-auth socket → ADB 3-tier fallback",
    },
  ],
  airbrb: [
    {
      src: asset("airbrb-dashboard-en.svg"),
      alt: "AirBrB full-stack short-term rental platform featuring 30-day revenue charts, DeepSeek AI host insights, and type-safe APIs.",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "AirBrB · 30-day revenue analytics, DeepSeek AI host insights & DB row locks against overbooking",
    },
    {
      src: asset("airbrb-security-en.svg"),
      alt: "AirBrB AI prompt security governance pipeline and 40 PGlite API integration tests.",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "Prompt-injection isolation, fingerprint cache rate-limiting & 40 PGlite / Cypress automated tests",
    },
  ],
  "atlassian-jira": [
    {
      src: asset("atlassian-jira-en.svg"),
      alt: "UNSW × Atlassian Jira Dashboard Labels Gadget: ephemeral view-state filter, NL-to-JQL prototype, and 98.8% CI line coverage.",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "UNSW × Atlassian · Forge label filter, NL-to-JQL prototype & 98.8% CI test coverage",
    },
  ],
  "water-trimaran": [
    {
      src: asset("buildathon-trimaran-en.svg"),
      alt: "Autonomous Water-Quality Trimaran (UNSW Buildathon 3rd Place): solar-powered onboard Arduino sensors streaming over a 10m Bluetooth link to a shore dashboard.",
      type: "image",
      width: 1440,
      height: 1000,
      caption: "UNSW Buildathon 3rd Place · dual-Arduino 10 m Bluetooth telemetry & real-time shore visualization",
    },
    {
      src: asset("buildathon-3rd-email.jpg"),
      alt: "UNSW Mechatronics Society Buildathon 3rd Place award notification email (28 Oct 2024, Team 14)",
      type: "image",
      width: 1144,
      height: 1986,
      caption: "2024.10.28 · UNSW Mechatronics Society Buildathon 3rd Place Award Email (Team 14)",
    },
  ],
};

export const EXPERIENCE_MEDIA = {
  "aussie-hybrid-solar": [
    {
      src: experienceAsset("aussie-hybrid-solar-offer.jpg"),
      alt: "Aussie Hybrid Solar 全栈软件工程师实习录用邮件截图（2026年12月7日，邀请于2027年3月1日入职）",
      type: "image",
      width: 1178,
      height: 1522,
      caption: "2026.12.07 · Aussie Hybrid Solar 全栈软件工程师实习录用邮件（预计 2027.03.01 入职）",
    },
  ],
};

export const EXPERIENCE_MEDIA_EN = {
  "aussie-hybrid-solar": [
    {
      src: experienceAsset("aussie-hybrid-solar-offer.jpg"),
      alt: "Aussie Hybrid Solar Full Stack Software Engineer internship acceptance email (7 Dec 2026, commencing 1 March 2027)",
      type: "image",
      width: 1178,
      height: 1522,
      caption: "2026.12.07 · Aussie Hybrid Solar Full Stack Software Engineer Internship Offer Email (Commencing 1 Mar 2027)",
    },
  ],
};

export const getAwardMedia = (lang = "zh") => (lang === "en" ? AWARD_MEDIA_EN : AWARD_MEDIA);
export const getProjectMedia = (lang = "zh") => (lang === "en" ? PROJECT_MEDIA_EN : PROJECT_MEDIA);
export const getExperienceMedia = (lang = "zh") => (lang === "en" ? EXPERIENCE_MEDIA_EN : EXPERIENCE_MEDIA);
