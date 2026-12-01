// 付浩杰个人主页结构化内容数据（唯一事实源）
// 以后更新实习、作品或开源项目，只需修改本文件并刷新即可。

window.SITE_DATA = {
  profile: {
    name: '付浩杰',
    enName: 'Fu Haojie',
    school: '复旦大学 · 国际关系与公共事务学院',
    degree: '法学学士 · 国际政治（2023.09 – 2027.06）',
    gpa: 'GPA 3.52 / 4.00',
    english: 'CET-6（可独立阅读英文政策与专业文献）',
    courses: '《国际法》《外交学》《当代中国对外关系》《近现代中国对外关系》获 A-',
    location: '上海',
    email: '23307090032@m.fudan.edu.cn',
    githubHandle: 'Fanghj256',
    githubUrl: 'https://github.com/Fanghj256',
    feishuPortfolioUrl: 'https://lcncdi1rsk7y.feishu.cn/docx/VsqidTpInojAlxxDD62cbp5Dnoh',
    // 如后续想放脱敏版简历 PDF 或微信二维码，把路径填到这里即可自动显示按钮
    resumePdfUrl: '',
    wechatId: '',
    interests: ['长跑', '游泳', '旅游', '策略游戏攻略'],
    tools: [
      '飞书开放平台 / 多维表格 / lark-cli',
      'Obsidian 知识库架构',
      'Python + Windows 计划任务',
      'AI 编程工作流（Codex / Claude Code / Cursor / WorkBuddy）',
      '公文与制度文本排版（Word / Excel / PPT）',
      '公众号排版与内容检索'
    ]
  },

  modes: {
    all: {
      label: '综合',
      pill: '上海眸深智能 · 运营部实习中（主责项目申报线） →',
      title: '公共事务与 AI 工作流实践',
      subtitle: '付浩杰，复旦大学国际政治 2027 届。4 段政务机关、金融基础设施平台与具身智能初创实习，擅长梳理政策口径与业务流程，并借助 AI 编程将高频工作沉淀为开源工具。',
      expHint: '按时间倒序呈现 4 段实习（最新进行中置顶），覆盖政务、监管平台、内容运营与硬科技初创。',
      workHint: '所有开源工具均遵循同一口径：问题定义、流程标准与验收由本人完成，代码以 AI 编程实现。',
      expOrder: ['moushen', 'sire', 'maimen', 'fuyang'],
      workOrder: ['reinsurance-report', 'policy-monitor', 'inkstone', 'resume-polish']
    },
    gr: {
      label: 'GR / PR',
      pill: 'GR / PR 视角 · 聚焦政策研究、政府事务与公共沟通 →',
      title: '政策研究与政府事务实践',
      subtitle: '付浩杰，复旦大学国际政治 2027 届。在眸深智能、上海国际再保险登记交易中心与阜阳市人社局参与项目申报台账、制度起草、来访接待与政策监测，独立完成 42 页政策研究作品集。',
      expHint: '已按 GR / PR 相关性重排：突出政府资质申报、监管制度起草、来访接待与政务公文经历。',
      workHint: '优先呈现 42 页上海国际再保险政策研究与 17 信源政策监测工作流，点击可展开数据核实与踩坑复盘。',
      expOrder: ['moushen', 'sire', 'fuyang', 'maimen'],
      workOrder: ['reinsurance-report', 'policy-monitor', 'resume-polish', 'inkstone']
    },
    ai: {
      label: 'AI 产品',
      pill: 'AI 产品视角 · 聚焦痛点拆解、工作流设计与开源交付 →',
      title: '业务工作流与 AI 工具构建',
      subtitle: '付浩杰，复旦大学国际政治 2027 届。擅长从一线办公痛点出发，定义清晰的输入输出标准与人工验收边界，并借助 AI 编程开源 Inkstone、resume-polish 与政策监测流。',
      expHint: '已高亮各段实习中的工具化与自动化动作：飞书多维表格与 CLI 选型、AI Skill 沉淀及内容生产流水线。',
      workHint: '优先呈现 GitHub 公开工具与工作流项目，点击任意卡片查看场景定义、取舍与工程边界复盘。',
      expOrder: ['moushen', 'sire', 'maimen', 'fuyang'],
      workOrder: ['inkstone', 'resume-polish', 'policy-monitor', 'reinsurance-report']
    }
  },

  chartBars: [
    { label: '档案', value: '200', height: 50, shade: '#D4D4D8', darkShade: '#3F3F46', note: '阜阳人社局归档' },
    { label: '脚注', value: '135', height: 42, shade: '#A1A1AA', darkShade: '#52525B', note: '研究报告引注' },
    { label: '知识库', value: '200+', height: 66, shade: '#71717A', darkShade: '#71717A', note: '上再登资料归档' },
    { label: '政策库', value: '410', height: 92, shade: '#3F3F46', darkShade: '#A1A1AA', note: '工作台历史采集' },
    { label: '台账', value: '73', height: 34, shade: '#18181B', darkShade: '#E4E4E7', note: '眸深申报工作台' }
  ],

  internships: [
    {
      id: 'moushen',
      org: '上海眸深智能科技有限公司',
      orgNote: '具身智能端侧原生「大脑」初创公司 · 上海',
      role: '运营部实习生（主责项目申报工作线）',
      period: '2026.10 – 至今',
      shortPeriod: '2026.10–今',
      shortRole: '运营部 · 项目申报线',
      tracks: ['gr', 'ai'],
      summary: '从 0 搭建初创公司政府资质与补贴申报工作体系，同时推进招聘面试排期的工具化改造。',
      tags: ['政府资质申报台账', '飞书多维表格', 'lark-cli 选型', '跨部门拉齐'],
      bullets: [
        {
          track: 'gr',
          text: '从 0 搭建申报工作台账：按「机会线 / 资格线 / 证据线 / 节奏线」拆分结构，落地飞书「眸深申报工作台」（4 个数据表、11 个视图、73 条记录），并与本地 Obsidian 保持口径镜像。'
        },
        {
          track: 'gr',
          text: '政策检索与机会梳理：入表申报机会约 27 条（至 O-027），梳理 17 项区/市/国家级资质路线图（逐条附文号）、24 项资料母版库与 7 份官方原件，并起草 3 篇具身智能企业申报知识页草稿。'
        },
        {
          track: 'ai',
          text: '面试排期与工具选型：将飞书面试官空闲表按「日期 × 时段」铺至年底（393 行）；评估网页自助勾选 + 云函数方案后因鉴权复杂度果断放弃过度工程，改走「截图 → AI 读表 → lark-cli 写回」并实测跑通。'
        }
      ],
      boundary: '口径说明：台账中科小入库、高企、专精特新等申报事项当前仍处于筹备/未开始阶段，以上仅记录已完成的体系搭建、情报整理与排期工具选型。'
    },
    {
      id: 'sire',
      org: '上海国际再保险登记交易中心',
      orgNote: '上海保险交易所体系 · 国家级金融基础设施平台 · 上海',
      role: '综合管理岗实习生',
      period: '2026.08 – 2026.10',
      shortPeriod: '2026.08–10',
      shortRole: '综合管理 · 政策/公文/AI',
      tracks: ['gr', 'ai'],
      summary: '在强监管金融基础设施平台承担知识库搭建、公文与制度文本起草、来访接待、自动化脚本落地及实习生招聘辅助。',
      tags: ['知识库从 0 搭建', '制度初稿起草', '来访接待会务', '飞书自动化与 5 个 AI Skill'],
      bullets: [
        {
          track: 'gr',
          text: '知识库与档案专项：从 0 设计 14 类分类目录、术语表与归档规范，整理归档监管政策与会议资料 200 余份，导入飞书形成 88 份文档、1,240 条索引；按评估指标重编 977 份文明单位创建材料，对照国家档案标准完成 41 条大事记差集核查。'
        },
        {
          track: 'gr',
          text: '公文审校与制度起草：审校周报/双周报累计 40 份、月度动态 6 期；独立起草《大事记工作规范（建议稿）》（5 章 17 条）、《安全生产制度》正文（4 章）及员工职业操守与着装践行条款初稿（口径均经带教多轮确认）。'
        },
        {
          track: 'gr',
          text: '来访接待与实习生招聘：工作日日常排布维护飞书接待会议日程并随带教承担同业、领导调研等现场接待；在猎聘协助检索初筛实习生简历 14 份、协调面试 8 场，并维护 2026 年在册 21 名实习生台账与月度考勤核对。'
        },
        {
          track: 'ai',
          text: '内部自动化与 AI Skill 沉淀：基于飞书开放平台自建应用与机器人，通过 Python + Windows 定时任务实现 3 个台账、2 个工作群每日 09:00 自动增量同步；把周报审校等高频任务沉淀为 5 个可复用 AI Skill。'
        }
      ],
      boundary: '口径说明：制度与规范为本人独立起草初稿、口径经带教与部门确认；敏感台账与内部条款仅限本机留存，不对外披露。'
    },
    {
      id: 'maimen',
      org: '四川麦门国际教育咨询有限公司',
      orgNote: '教育赛道高中英语 IP 运营方 · 线上 / 上海',
      role: 'IP 运营实习生',
      period: '2026.05 – 2026.07',
      shortPeriod: '2026.05–07',
      shortRole: 'IP 运营 · AI 内容流水线',
      tracks: ['ai', 'gr'],
      summary: '用 AI 工作流串联讲义与选题生产、竞品调研与账号首份数据复盘，固化内容质量自检标准。',
      tags: ['AI 内容流水线', '竞品与工具实测', '提示词迭代', '数据快照复盘'],
      bullets: [
        {
          track: 'ai',
          text: 'AI 内容流水线与质检：结合 Codex 与飞书 CLI/API 串联内容生产与核验，针对“AI 味重”问题做结构级提示词迭代，沉淀自检清单；协助产出 27 讲录播讲义与 58 篇 SOP 文档，并逐份核验结构与 20 条英文引用（虚构案例 3→0）。'
        },
        {
          track: 'gr',
          text: '选题调研与工具评测：并行采集抖音、小红书、B 站 80 余条高赞内容提炼出 23 条可复用选题；登录实测蝉妈妈、飞瓜、新榜等 9 家第三方数据平台与 4 个开源 Agent Skill，产出 36 张界面速查文档。'
        },
        {
          track: 'ai',
          text: '账号数据快照：搭建账号首个数据快照（含 20 条投稿，粉丝 7,674、单条最高播放 5.8 万），按播放层级与选题主题归因并提出数据补采方案。'
        }
      ],
      boundary: '口径说明：讲义与 SOP 正文大量由 AI 辅助生成，本人负责需求拆解、结构判断、提示词迭代与人工合规核验。'
    },
    {
      id: 'fuyang',
      org: '安徽省阜阳市人力资源与社会保障局',
      orgNote: '地方政府政务机关 · 安徽阜阳',
      role: '局长办公室实习生',
      period: '2025.07 – 2025.09',
      shortPeriod: '2025.07–09',
      shortRole: '局长办公室实习生',
      tracks: ['gr'],
      summary: '深入地市级政务机关一线，接触民生政策档案归档、跨科室周度数据汇总与工作简报素材编制。',
      tags: ['政务流程与口径', '民生档案归档', '跨科室数据汇总', '简报素材撰写'],
      bullets: [
        {
          track: 'gr',
          text: '整理归档就业创业补贴、社保参保等民生业务档案约 200 份，按机关归档规范分类并建立索引。'
        },
        {
          track: 'gr',
          text: '对接并汇总核对 3 个业务科室周度数据，参与撰写月度工作简报素材与政策文稿校对，熟悉机关沟通方式与材料口径。'
        }
      ]
    }
  ],

  works: [
    {
      id: 'reinsurance-report',
      title: '上海国际再保险中心建设研究',
      fullTitle: '《上海国际再保险中心建设：政策脉络、国际对标与关键变量》',
      category: '独立政策研究 · 公开作品集',
      tag: '42 页 PDF',
      period: '2026.09 – 2026.10',
      tracks: ['gr'],
      oneLiner: '32 页主报告 + 3 期政策简报，对标上海、新加坡、香港、伦敦四地政策工具箱，57 项公开来源、135 处脚注引注。',
      shortDesc: '四地政策工具箱对标，57 来源 / 135 脚注与 3 处数据纠偏。',
      metrics: [
        { label: '公开作品集合集', value: '42 页' },
        { label: '主研究报告', value: '32 页' },
        { label: '公开来源', value: '57 项' },
        { label: '脚注引注', value: '135 处' }
      ],
      background: '中国已是全球第二大保险市场（占全球约 10%），但在全球再保险体系中份额仅约 4%。上海国际再保险登记交易中心正是这一国家战略落点，但公开讨论多停留在政策宣示层面，缺少基于原始文号与跨法域制度细节的系统比对。',
      actions: [
        '梳理 2021–2026 年六份核心政策文件的完整演进脉络，逐条核对文件名称、文号与生效日期。',
        '横向比对上海、新加坡（IBD 税收优惠与 ILS 补贴最高 70%）、香港（专业再保险人 8.25% 利得税）与伦敦四地工具箱，得出核心判断：境外中心侧重“降成本”，上海现阶段重点是“通堵点”（K4 偿付能力因子、数据出境负面清单与跨境资金便利化）。',
        '工程化交付与校验：搭建 md2spec.py → build_docx.js → 目录域修复 → PDF 导出链，完成 9/9 项强制交付校验与 5 维度术语一致性自查。'
      ],
      pitfalls: [
        '数据纠偏 3 处：核实公开流传的“118 个国家和地区”实为 118 家注册机构、“1000+ 数据字段”公开口径实为 4 大行业 109 个数据项、“2023.6 登记交易中心启动”实为国际板启动而中心于 2024.10 揭牌。',
        '主动披露数据局限：在附录 B 明确标出上海中心数据为离散点位非连续序列、国内无官方再保险分项统计等问题，不为了结论完整而粉饰数据。'
      ],
      boundary: '所有内部工作线索均已回到政府及官方公开网站二次核实出处，对外仅公开合规可验证的 42 页研究作品集。',
      links: [
        { label: '在线阅读飞书公开作品集 ↗', url: 'https://lcncdi1rsk7y.feishu.cn/docx/VsqidTpInojAlxxDD62cbp5Dnoh', primary: true }
      ]
    },
    {
      id: 'policy-monitor',
      title: '政策监测工作流',
      fullTitle: '政策监测工作流（policy-monitor-workflow）与工作台实战复盘',
      category: 'GR × AI 自动化流水线',
      tag: '17 信源 · 开源',
      period: '2026.09 – 2026.11',
      tracks: ['gr', 'ai'],
      oneLiner: '把每天手工刷监管站点变成“抓信源 → 存原文快照 → 记变更 → 出周报草稿”流水线，把最终口径判断边界留给人。',
      shortDesc: '抓信源、存快照、记变更、出草稿，把口径判断留给人。',
      metrics: [
        { label: '历史接入信源', value: '17 个' },
        { label: '历史累计条目', value: '410 条' },
        { label: '正文归档', value: '394 篇' },
        { label: '开源离线 Demo', value: '零依赖' }
      ],
      background: '实习期间观察到，政策研究岗每天需手工翻阅十几个监管网站追踪规则更新，不仅耗时，更麻烦的是过两周原文链接失效或网页改版，难以回溯“哪条发过、哪条改过”。',
      actions: [
        '设计 7 步自动化链路：多源采集 → 关键词初筛 → 去重 → 正文与文号抓取 → 按发布日期成稿 → 大模型摘要与影响判断 → 推送飞书云文档；并抽象提炼出零依赖 Python 开源模板 policy-monitor-workflow（支持一行命令跑通离线 Demo）。',
        '制定三层收录口径：核心（监管规则变化）/ 参考（市场背景）/ 不收录（纯人事任命与无关零售资讯），保证监测聚焦业务规则。',
        '严守人工核校边界：每条强制保留原文链接与原始 HTML 快照，AI 生成摘要显式标注“须人工核校”。'
      ],
      pitfalls: [
        '官方站点隐性规则排障：实测定位金融监管总局接口 pageSize 必须固定为 18（否则 404）、临港详情页必须用 id 拼接而非失效的 file_url 字段、标题截断条目在正文抓取阶段自动回填。',
        'AI 稳定性与诚信机制：修复长批次输出截断问题（改每批 3 条 + 失败自动拆半重试）；某期综述接口返回 403 时，日志如实记为 0 tokens、正文留「（待补）」，绝不编造内容。',
        '明确技术边界：如实记录香港保监局（Cloudflare JS 质询拦截）与上海市政府翻页会话限制两个待攻克难点。'
      ],
      boundary: '问题定义、信源取舍、收录口径与问题定位由本人负责，代码以 AI 编程实现。原实习期运行脚本已于 2026.11 停止运行（410 条 / 394 篇为截至 2026-10-31 历史实测值），GitHub 公开仓库为脱敏重构后的通用工作流版本。',
      links: [
        { label: '查看 GitHub 仓库（policy-monitor-workflow）↗', url: 'https://github.com/Fanghj256/policy-monitor-workflow', primary: true }
      ]
    },
    {
      id: 'inkstone',
      title: 'Inkstone 知识收件箱',
      fullTitle: 'Inkstone — 个人知识库自托管收件箱',
      category: '个人效率工具 · AI 编程开源',
      tag: 'GitHub · 2★',
      period: '2026.11',
      tracks: ['ai'],
      oneLiner: '手机发一条链接，自动抓成完整原文落进本地 Markdown 并 git 存档，支持 X / GitHub / 知乎 / 公众号 / 微博 / arXiv / 视频，打通飞书与 Telegram。',
      shortDesc: '手机发链接抓原文落本地 Markdown 并 git 存档，飞书/TG 双通道。',
      metrics: [
        { label: 'GitHub Stars', value: '2 ★' },
        { label: '支持平台', value: '7+ 类' },
        { label: '消息通道', value: '飞书 / TG' },
        { label: '存储方式', value: '本地 Git' }
      ],
      background: '大多数个人知识库不是死于懒惰，而是死于记录摩擦：收藏太容易、分类规矩太多，导致灵感和好文章在收藏夹里吃灰。我想做一只“砚台”——只负责把捕获阻力降到最低，且不让云端平台或模型篡改原文。',
      actions: [
        '设计极简零摩擦链路：手机端发一条链接给飞书或 Telegram 机器人 → 后台自动识别平台抓取完整正文 → 保存为结构化本地 Markdown → 自动 git commit 归档并回复“已入库”。',
        '坚持“原文归原文、判断归判断”原则：抓取层不做 AI 改写压缩，避免信息失真；可选叠加语义检索层方便后续全局检索。',
        '针对视频类链接与国内飞书生态做了专项适配与完整中英双语 README 文档。'
      ],
      pitfalls: [
        '解决国内网络与多端使用场景：专门补齐飞书通道替代纯 Telegram 依赖，并针对电脑关机期间的离线消息队列给出补抓方案。',
        '明确产品边界：在 README 中专门写清“它不是什么”，避免做成臃肿的全能笔记软件。'
      ],
      boundary: '产品理念、反摩擦流程设计、平台优先级取舍与测试验收由本人负责，具体抓取脚本与适配代码以 AI 编程实现。',
      links: [
        { label: '查看 GitHub 仓库（Inkstone）↗', url: 'https://github.com/Fanghj256/Inkstone', primary: true }
      ]
    },
    {
      id: 'resume-polish',
      title: 'resume-polish 简历 Skill',
      fullTitle: 'resume-polish — 中文单页简历资产化工作流 Skill',
      category: 'Agent Skill · 二次开发开源',
      tag: 'GitHub · 3★',
      period: '2026.09 – 2026.11',
      tracks: ['ai', 'gr'],
      oneLiner: '从开源 resume-builder 二次开发：把单次对话改简历变成“简历衣柜 → JD 拆解 → 匹配打分 → 浏览器微调 → 投递前质检”五步可复用资产。',
      shortDesc: '简历衣柜 → JD 拆解 → 匹配打分 → 浏览器编辑层与 PDF 导出。',
      metrics: [
        { label: 'GitHub Stars', value: '3 ★' },
        { label: '自动化脚本', value: '7 个' },
        { label: '环节提示词', value: '5 套' },
        { label: '开源许可', value: 'MIT' }
      ],
      background: '求职中每投一个岗位都要重改简历，传统“贴 JD + 经历让 AI 重写”容易编造事实、丢掉历史版本，而且 HTML 转 PDF 经常莫名其妙溢出到第二页。',
      actions: [
        '重构五步资产化流程：先沉淀唯一事实底稿「简历衣柜」，之后每投一个岗位只跑后四步（JD 拆解 → 匹配打分 → 条目改写 → 投递前质检），从机制上杜绝不同版本数字打架。',
        '内建浏览器实时编辑层：支持直接在页面改字、查看单页毫米余量、一键隐藏隐私信息并写回源文件，同时通过冒烟测试验证导出 PDF 逐像素不受编辑控件干扰。',
        '规范开源与隐私边界：将个人简历数据与公开 Skill 目录彻底解耦，并专门编写 ATTRIBUTION.md 与 NOTICE.md 逐项说明上游沿用与二次开发部分。'
      ],
      pitfalls: [
        '单页排版精准控制：借助 Playwright 编写单页量尺脚本，把“感觉快超页了”变成可量化的毫米余量指标。',
        '跨格式交付：补齐 md→Word 与带下拉选项的匹配打分 Excel 生成脚本，适配不同企业的网申与复盘习惯。'
      ],
      boundary: '本项目为基于开源 resume-builder 的二次开发（上游模板与导出基础在 ATTRIBUTION.md 中如实署名）；流程设计、质检规则与验收由本人完成，脚本代码以 AI 编程实现。',
      links: [
        { label: '查看 GitHub 仓库（resume-polish）↗', url: 'https://github.com/Fanghj256/resume-polish', primary: true }
      ]
    }
  ],

  moreRepos: [
    {
      name: 'layered-web-search',
      lang: 'Python',
      updated: '2026.11',
      desc: 'AI Agent 分层网页检索策略：整合 AGENTS.md 检索规则、web-research skill 与 Exa MCP，降低无效搜索与幻觉。',
      url: 'https://github.com/Fanghj256/layered-web-search'
    },
    {
      name: 'agent-workbench-template',
      lang: 'JavaScript',
      updated: '2026.11',
      desc: '宿主无关的开源 Agent 工作台启动模板，提供 OpenChamber、Web、DSH 与 OpenCode 多端适配器结构。',
      url: 'https://github.com/Fanghj256/agent-workbench-template'
    }
  ],

  campus: [
    {
      org: '「阜小复」校地实践系列',
      role: '核心成员（教育帮扶线组织 & 平台运营）',
      period: '2024.07 – 至今',
      badge: '团队成果',
      desc: '持续两年多的校地公益实践系列，覆盖乡村振兴、基层治理与教育帮扶。本人负责教育帮扶线支教教案准备、排期与学校对接，并参与联络站与公众号部分推送排版及全国高校学子招募。',
      stats: '团队累计：6 次校级优秀结项 · 2026 复旦大学「光华杯」三等奖 · 阜阳团市委书面感谢信 · 推送 47 篇（阅读 25,000+）· 服务 8,000+ 学生'
    },
    {
      org: '复旦大学电子竞技社（云顶之弈 & 金铲铲社）',
      role: '社长',
      period: '2025.08 – 至今',
      badge: '社团运营',
      desc: '主导社团日常运营与赛事体系搭建：全流程负责校内「新生杯」规则制定、宣传推广、选手协调与现场执行，主持招新并参与高校杯官方赛事选手选拔与外部资源对接。',
      stats: '赛事覆盖 80 余名选手 · 招新吸引 50 余名新成员 · 社团规模增长 30%'
    },
    {
      org: '“数字乡村与基层治理”思政课题',
      role: '调研组负责人',
      period: '2024.09 – 2024.12',
      badge: '田野调研',
      desc: '牵头 2 家示范农业基地实地调研，独立整理 3,000 余字访谈素材与政策文献并撰写专题报告。',
      stats: '所提「治理—技术」互动模型被课题组采纳为核心章节'
    }
  ]
};
