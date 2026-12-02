// 付浩杰个人主页结构化内容数据（中英双语唯一事实源）
// 更新实习、作品、简历 PDF 或开源项目，只需修改本文件即可。

window.SITE_DATA = {
  profile: {
    email: '23307090032@m.fudan.edu.cn',
    githubHandle: 'Fanghj256',
    githubUrl: 'https://github.com/Fanghj256',
    feishuPortfolioUrl: 'https://lcncdi1rsk7y.feishu.cn/docx/VsqidTpInojAlxxDD62cbp5Dnoh',
    resumes: {
      gr: 'assets/付浩杰_公共事务简历.pdf',
      ai: 'assets/付浩杰_AI产品简历.pdf'
    }
  },

  locales: {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: '付浩杰 — 公共事务与 AI 工作流实践',
      ui: {
        brand: '付浩杰',
        nav: { overview: '概览', experience: '实习经历', works: '代表作', campus: '校园与关于', contact: '联系' },
        ghRepos: '5 公开库',
        copyEmailBtn: '复制邮箱',
        langSwitchLabel: 'EN',
        langSwitchTitle: 'Switch to English',
        themeTitle: '切换亮/暗主题',
        heroCtaWorks: '浏览代表作',
        heroCtaCopyUrl: '复制当前视角链接',
        heroCtaResumeGr: '下载 GR 简历 PDF',
        heroCtaResumeAi: '下载 AI 产品简历 PDF',
        profileName: '付浩杰',
        profileEn: 'Fu Haojie',
        profileSchool: '复旦大学 · 国际关系与公共事务学院',
        profileEduMeta: '国际政治 · 2027 届 · GPA 3.52 / 4.00',
        badges: ['GR / PR', 'AI 产品', '上海 · CET-6'],
        miniCampusLabel: '校园实践',
        miniCampusItems: ['阜小复核心成员', '复旦电竞社社长'],
        miniLifeLabel: '日常与兴趣',
        miniLifeItems: ['长跑 · 游泳', '旅游 · 策略攻略'],
        chartTitle: '项目与归档产出',
        chartSub: '可核查的文档、政策与工具交付记录',
        metric1Kicker: '政策研究作品集',
        metric1Val: '42 页',
        metric1Note: '57 来源 · 3 处纠偏',
        metric2Kicker: 'GitHub 开源',
        metric2Val: '5 个仓库',
        metric2Note: 'Python / Workflow',
        chartCta: '查看完整 4 段实习详情',
        worksMiniTitle: '精选代表作',
        worksMiniSub: '点击任意一项，展开背景、方法与踩坑复盘。',
        worksMiniCta: '查看全部作品与开源仓库',
        qrTitle: '扫码查看 42 页公开作品集',
        qrDesc: '飞书公开文档直达，含 32 页研究报告、3 期政策简报与公开数据核实记录。',
        qrCopyEmail: '复制复旦邮箱',
        qrOpenFeishu: '在线打开飞书作品集 ↗',
        fuxiaofuMiniTitle: '阜小复校地实践（团队）',
        fuxiaofuMiniDesc: '核心成员 · 团队获光华杯三等奖、6 次校级优秀结项，累计服务 8,000+ 学生。',
        secExpEyebrow: '01 / EXPERIENCE',
        secExpTitle: '实习经历',
        secWorksEyebrow: '02 / SELECTED WORKS & OPEN SOURCE',
        secWorksTitle: '代表作与开源项目',
        workExpandLabel: '展开背景、方法与踩坑复盘 →',
        moreReposTitle: '更多 GitHub 公开仓库（点击可看设计与实验复盘）',
        secCampusEyebrow: '03 / CAMPUS & BEYOND',
        secCampusTitle: '校园实践与个人侧面',
        secCampusDesc: '校地实践、社团组织与田野调研记录；团队荣誉均按团队口径如实标注。',
        toolsTitle: '常用工具与工作栈',
        eduTitle: '教育背景与日常兴趣',
        eduLine1: '<strong>复旦大学</strong> · 国际关系与公共事务学院 · 国际政治（2023.09 – 2027.06）',
        eduLine2: 'GPA 3.52 / 4.00 · CET-6（可独立研读英文政策与技术文献）· 《国际法》《外交学》《当代中国对外关系》等核心课程获 A-',
        contactTitle: '欢迎交流 GR、PR 或 AI 产品机会',
        contactDesc: '现居上海，可随时沟通 2027 届实习与校招机会。下方可直接下载脱敏版单页简历 PDF（已隐藏手机号），如需完整联系方式欢迎直接发邮件。',
        contactCopyEmail: '复制邮箱：23307090032@m.fudan.edu.cn',
        contactResumeGr: 'GR 简历 PDF ↓',
        contactResumeAi: 'AI 产品简历 PDF ↓',
        contactFeishu: '飞书作品集 ↗',
        footerLeft: '© 2026 付浩杰 · 所有经历数字与口径均可核查',
        footerEmail: '复旦邮箱',
        footerTop: '回到顶部 ↑',
        dialogBg: '问题背景',
        dialogActions: '具体做法与交付',
        dialogPitfalls: '踩坑复盘与核实细节',
        dialogClose: '关闭',
        toastEmail: '已复制邮箱：23307090032@m.fudan.edu.cn',
        toastUrlPrefix: '已复制链接：'
      },
      tools: [
        '飞书开放平台 / 多维表格 / lark-cli',
        'Obsidian 知识库架构',
        'Python + Windows 计划任务',
        'AI 编程工作流（Codex / Claude Code / Cursor / WorkBuddy）',
        '检索评测与 BadCase 归因（Exa / Playwright）',
        '公文与制度文本排版（Word / Excel / PPT）',
        '公众号排版与内容检索'
      ],
      interests: ['长跑', '游泳', '旅游', '策略游戏攻略'],
      modes: {
        all: {
          label: '综合',
          pill: '上海眸深智能 · 运营部实习中（项目申报与政策监测） →',
          title: '公共事务与 AI 工作流实践',
          subtitle: '付浩杰，复旦大学国际政治 2027 届。4 段政务机关、金融基础设施平台与具身智能初创实习，擅长梳理政策口径与业务流程，并借助 AI 编程将高频工作沉淀为开源工具。',
          expHint: '按时间倒序呈现 4 段实习（最新进行中置顶），覆盖硬科技初创、监管平台、内容运营与政务机关。',
          workHint: '所有开源工具均遵循同一口径：问题定义、流程标准与验收由本人完成，代码以 AI 编程实现。',
          expOrder: ['moushen', 'sire', 'maimen', 'fuyang'],
          workOrder: ['reinsurance-report', 'policy-monitor', 'inkstone', 'resume-polish']
        },
        gr: {
          label: 'GR / PR',
          pill: 'GR / PR 视角 · 聚焦政策研究、政府事务与公共沟通 →',
          title: '政策研究与政府事务实践',
          subtitle: '付浩杰，复旦大学国际政治 2027 届。在眸深智能、上海国际再保险登记交易中心与阜阳市人社局参与项目申报、舆情监测、制度起草与来访接待，独立完成 42 页研究作品集。',
          expHint: '已按 GR / PR 相关性重排：突出政府资质申报、政策舆情监测、监管制度起草、来访接待与政务公文经历。',
          workHint: '优先呈现 42 页上海国际再保险政策研究与政策监测工作流，点击卡片可展开数据核实与踩坑复盘。',
          expOrder: ['moushen', 'sire', 'fuyang', 'maimen'],
          workOrder: ['reinsurance-report', 'policy-monitor', 'resume-polish', 'inkstone']
        },
        ai: {
          label: 'AI 产品',
          pill: 'AI 产品视角 · 聚焦痛点拆解、检索评测与开源工具落地 →',
          title: '业务工作流与 AI 工具构建',
          subtitle: '付浩杰，复旦大学国际政治 2027 届。擅长从一线办公痛点出发，定义清晰的输入输出标准、成本实验与人工验收边界，并借助 AI 编程开源 5 个工作流项目。',
          expHint: '已高亮各段实习中的工具化与评测动作：飞书工作台与 CLI 选型、政策降噪监测、AI Skill 沉淀及内容评测闭环。',
          workHint: '优先呈现 GitHub 开源产品与检索实验项目，点击任意卡片（含底部扩展库）可看完整设计复盘。',
          expOrder: ['moushen', 'sire', 'maimen', 'fuyang'],
          workOrder: ['inkstone', 'resume-polish', 'policy-monitor', 'reinsurance-report']
        }
      },
      chartBars: [
        { label: '档案', value: '200', height: 48, shade: '#D4D4D8', darkShade: '#3F3F46', note: '阜阳人社局归档' },
        { label: '脚注', value: '135', height: 38, shade: '#A1A1AA', darkShade: '#52525B', note: '研究报告引注' },
        { label: '监测流', value: '265', height: 64, shade: '#71717A', darkShade: '#71717A', note: '眸深 23 信源动态' },
        { label: '政策库', value: '410', height: 92, shade: '#3F3F46', darkShade: '#A1A1AA', note: '工作台历史采集' },
        { label: '台账', value: '73', height: 32, shade: '#18181B', darkShade: '#E4E4E7', note: '眸深申报工作台' }
      ],
      internships: [
        {
          id: 'moushen',
          org: '上海眸深智能科技有限公司',
          orgShort: '上海眸深智能',
          orgNote: '具身智能端侧原生「大脑」初创公司 · 上海',
          role: '运营部实习生（项目申报与政策监测）',
          period: '2026.10 – 至今',
          shortPeriod: '2026.10–今',
          shortRole: '政府事务 · 申报/监测',
          tracks: ['gr', 'ai'],
          summary: '从 0 搭建初创公司政府资质申报体系与政策舆情监测台，并完成招聘面试排期的工具选型与落地。',
          tags: ['飞书申报工作台', '23 信源政策监测台', 'lark-cli 选型', '跨部门拉齐'],
          bullets: [
            {
              track: 'gr',
              text: '项目申报台账从 0 搭建：按「机会线 / 资格线 / 证据线 / 节奏线」拆分结构，落地飞书「眸深申报工作台」（4 表 11 视图、73 条记录），将 27 项申报机会（至 O-027）与 17 项区/市/国家级资质纳入台账并逐项核验文号与窗口，与本地 Obsidian 保持双轨镜像。'
            },
            {
              track: 'gr',
              text: '政策舆情监测台落地：针对人工刷网低效、原文散落，独立搭建政策监测台与 34 篇本地政策库，配置 46 个信源（部委、市区与同行等 23 个启用），累计汇总 265 条动态，按政策/官方动态/舆情三管道输出 Top 10 日/周报，并用标题+正文双层关键词降低误收，将日常监测压至每天 20–30 分钟。'
            },
            {
              track: 'ai',
              text: '面试排期与工具选型：将飞书面试官空闲表按「日期 × 时段」铺至年底（393 行）；评估「网页自助勾选 + 云函数」后因鉴权复杂度果断放弃过度工程，改走「截图 → AI 读表 → lark-cli 写回」并实测跑通。'
            }
          ],
          boundary: '口径说明：台账中科小入库、高企、专精特新等申报事项当前仍处于筹备/未开始阶段，以上仅记录已完成的体系搭建、情报监测与工具选型。'
        },
        {
          id: 'sire',
          org: '上海国际再保险登记交易中心',
          orgShort: '上海国际再保险登记交易中心',
          orgNote: '上海保险交易所体系 · 国家级金融基础设施平台 · 上海',
          role: '综合管理岗实习生',
          period: '2026.08 – 2026.10',
          shortPeriod: '2026.08–10',
          shortRole: '综合管理 · 政策/公文/AI',
          tracks: ['gr', 'ai'],
          summary: '在强监管金融基础设施平台承担知识库搭建、公文与制度起草、来访接待、接口实测自动化及实习生招聘辅助。',
          tags: ['知识库从 0 搭建', '制度初稿起草', '来访接待会务', '接口实测与 5 个 AI Skill'],
          bullets: [
            {
              track: 'gr',
              text: '知识库与档案专项：从 0 设计 14 类分类目录、术语表与归档规范，整理归档监管政策与会议资料 200 余份，导入飞书形成 88 份文档、1,240 条索引；按评估指标重编 977 份文明单位创建材料，对照 DA/T 42—2009 完成 41 条大事记差集核查（约 34 条候选清单）。'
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
              text: '接口实测与 AI Skill 沉淀：实测金融监管总局（pageSize=18）、上海市政府（POST 固定 5 条）、临港（详情页 id 拼接）等接口隐性约束；用飞书自建应用 + Python 定时任务实现 3 个台账（10 表）与 2 个工作群每日 09:00 自动同步；把周报审校等高频任务沉淀为 5 个可复用 AI Skill（含 45 条易错规则清单）。'
            }
          ],
          boundary: '口径说明：制度与规范为本人独立起草初稿、口径经带教与部门确认；敏感台账与内部条款仅限本机留存，不对外披露。'
        },
        {
          id: 'maimen',
          org: '四川麦门国际教育咨询有限公司',
          orgShort: '四川麦门国际教育',
          orgNote: '教育赛道高中英语 IP 运营方 · 线上 / 上海',
          role: 'IP 运营实习生',
          period: '2026.05 – 2026.07',
          shortPeriod: '2026.05–07',
          shortRole: 'IP 运营 · AI 内容评测',
          tracks: ['ai', 'gr'],
          summary: '用 AI 工作流串联讲义与选题生产、多工具实测评测与账号首份数据复盘，固化内容质量自检标准。',
          tags: ['AI 内容流水线', '9 平台 + 4 Skill 实测', 'Prompt 迭代', '数据快照复盘'],
          bullets: [
            {
              track: 'ai',
              text: 'AI 内容流水线与评测闭环：结合 Codex 与飞书 CLI/API 串联内容生产与核验，针对“AI 味重”做结构级提示词迭代并沉淀自检清单；协助产出并逐份核验 27 讲录播讲义与 58 篇 SOP 文档（含 20 条英文引用，虚构案例 3→0、表格 10→1）。'
            },
            {
              track: 'ai',
              text: '工具评测与选题调研：登录实测蝉妈妈、飞瓜、新榜等 9 家第三方数据平台与 4 个开源 Agent Skill，输出 36 张界面指示图与速查文档；并行调研抖音、小红书、B 站 80 余条高赞内容筛出 23 条可复用选题。'
            },
            {
              track: 'gr',
              text: '账号数据快照：搭建账号首个数据快照（含 20 条投稿，粉丝 7,674、单条最高播放 5.8 万），按播放分层与选题主题归因并提出数据补采方案。'
            }
          ],
          boundary: '口径说明：讲义与 SOP 正文大量由 AI 辅助生成，本人负责需求拆解、结构判断、提示词迭代与人工合规核验。'
        },
        {
          id: 'fuyang',
          org: '安徽省阜阳市人力资源与社会保障局',
          orgShort: '安徽省阜阳市人社局',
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
            '设计 7 步自动化链路：多源采集 → 关键词初筛 → 去重 → 正文与文号抓取 → 按发布日期成稿 → 大模型摘要与影响判断 → 推送飞书云文档；并脱敏抽象出零依赖 Python 开源模板 policy-monitor-workflow（11 个示例信源、一行命令跑通 8 条离线 Demo）。',
            '制定三层收录口径：核心（监管规则变化）/ 参考（市场背景）/ 不收录（纯人事任命与无关零售资讯），按 content_hash 去重并输出抽取置信度与 warnings。',
            '严守人工核校边界：每条强制保留原始 HTML 快照与原文链接，review.required 恒为 true，AI 摘要显式标注“须人工核校”。'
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
          fullTitle: 'Inkstone — 个人知识库自托管收件箱与多模态抓取管线',
          category: '个人效率工具 · AI 编程开源',
          tag: 'GitHub · 2★',
          period: '2026.11',
          tracks: ['ai'],
          oneLiner: '手机发一条链接，自动抓成完整原文落进本地 Markdown 并 git 存档，支持 10+ 平台与视频证据包提取，打通飞书与 Telegram。',
          shortDesc: '10+ 来源抓原文落本地 Markdown 并 git 存档，含视频多模态管线。',
          metrics: [
            { label: 'GitHub Stars', value: '2 ★' },
            { label: '支持平台', value: '10+ 类' },
            { label: '消息通道', value: '飞书 / TG' },
            { label: '存储方式', value: '本地 Git' }
          ],
          background: '大多数个人知识库不是死于懒惰，而是死于记录摩擦：收藏太容易、分类规矩太多，导致灵感和好文章在收藏夹里吃灰。我想做一只“砚台”——只负责把捕获阻力降到最低，且不让云端平台或模型篡改原文。',
          actions: [
            '设计极简零摩擦链路：手机端发一条链接给飞书或 Telegram 机器人 → 后台自动识别平台抓取完整正文 → 保存为结构化本地 Markdown → 自动 git commit 归档并回复“已入库”。',
            '多源与视频多模态管线：覆盖 X / GitHub / 知乎 / 公众号 / B站 / YouTube / arXiv 等 10+ 来源；针对视频内容设计「字幕提取 → Whisper 转写 → OCR 选帧 → dHash 去重」流程产出可检索证据包。',
            '坚持“原文归原文、判断归判断”原则：抓取层不做 AI 改写压缩，避免信息失真；可选叠加语义检索层方便后续全局检索。'
          ],
          pitfalls: [
            '解决国内网络与离线痛点：专门补齐飞书通道替代纯 Telegram 依赖，并针对电脑关机期间的离线消息队列给出补抓方案。',
            '明确产品边界：在 README 中专门写清“它不是什么”，避免做成臃肿的全能笔记软件，并提供完整中英双语文档。'
          ],
          boundary: '产品理念、反摩擦流程设计、视频证据管线方案与测试验收由本人负责，具体抓取脚本与适配代码以 AI 编程实现。',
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
          id: 'layered-web-search',
          name: 'layered-web-search',
          fullTitle: 'layered-web-search — AI Agent 分层联网检索策略与成本对照实验',
          category: '检索评测与 Agent 规则 · 开源',
          lang: 'Python',
          updated: '2026.11',
          desc: '设计「Exa 粗搜 → 全文抓取 → 浏览器兜底 → 站点 API」四层降级检索与轻/重两档核实策略，并以对照实验量化软/硬触发成本差异。',
          url: 'https://github.com/Fanghj256/layered-web-search',
          metrics: [
            { label: '降级检索层级', value: '4 层' },
            { label: '轻核实单次成本', value: '~$0.007' },
            { label: '完整调研成本', value: '$0.03–0.10' },
            { label: '触发成本对比', value: '+24% vs +43%' }
          ],
          background: 'Agent 联网搜索常见问题是“轻活重做、重活轻做”——查一个简单文号疯狂开浏览器烧 token，做复杂调研却只扫一眼搜索摘要就开始编造。',
          actions: [
            '设计四层降级链路：Exa 粗搜 → 全文抽取 → 浏览器兜底（ego / Playwright）→ 站点专用通道（gh / 官方 API），并封装为 AGENTS.md 规则 + web-research skill + Exa MCP。',
            '按任务拆分「轻核实 / 完整调研」两档预算与人机分工（确定性事实交 AI，主观评价与探索交人），强制所有结论附原始来源并标注「已证实 / 未证实 / 时效未知」。',
            '完成小样本对照实验：同模型同任务各测 4 次对比软触发与硬触发策略，验证二者输出质量打平而硬触发额外开销显著更高（+43% vs +24%），据此将软触发定为默认配置。'
          ],
          pitfalls: [
            '如实界定实验外推边界：小样本对照实验（各 4 次）足以指导个人工作流默认配置，但不夸大为通用统计显著结论。'
          ],
          boundary: '检索分层逻辑、成本分档、实验设计与验收由本人完成，配套脚本与规则文件以 AI 编程协作完成。'
        },
        {
          id: 'agent-workbench-template',
          name: 'agent-workbench-template',
          fullTitle: 'agent-workbench-template — 零构建多宿主 Agent 侧栏工作台模板',
          category: 'Agent 交互模板 · 开源',
          lang: 'JavaScript',
          updated: '2026.11',
          desc: '零构建依赖的轻量侧栏工作台，提供今日/资料库/详情与批注/报告四视图，将只读原文与人工批注解耦，适配 420px 窄栏与多宿主。',
          url: 'https://github.com/Fanghj256/agent-workbench-template',
          metrics: [
            { label: '核心视图', value: '4 个' },
            { label: '窄栏兼容宽度', value: '420px' },
            { label: '构建依赖', value: '零构建' },
            { label: '适配宿主', value: '4 类' }
          ],
          background: '很多 Agent 工作流跑完后只剩一堆散落的 JSON 和 Markdown，人类要审阅、筛选和加批注非常别扭；但为了看列表去配一套重型前端构建链又过于沉重。',
          actions: [
            '规划四视图信息架构：「今日」（近 14 天新增与待研判提醒）、「资料库」（双行标签组合筛选与全宽列表）、「详情与批注」、「报告与设置」。',
            '设计只读原文（content.md）与人工批注（annotations.json）分离存储机制：即使上游数据源重新导入覆盖，自己记录的判断与状态也不会丢失。',
            '针对 OpenChamber 420px 侧栏、独立 Web、DSH 与 OpenCode 提供宿主适配器结构，窄屏下筛选条支持横向滑动不撑乱版面。'
          ],
          pitfalls: [
            '坚持“零编译、静态可起”的约束，避免引入复杂打包链导致非前端使用者无法二次修改。'
          ],
          boundary: '信息架构、数据拆分原则与窄栏交互标准由本人定义，前端模板与适配器代码以 AI 编程实现。'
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
    },

    en: {
      htmlLang: 'en',
      pageTitle: 'Fu Haojie — Public Affairs & AI Workflow Practice',
      ui: {
        brand: 'Fu Haojie',
        nav: { overview: 'Overview', experience: 'Experience', works: 'Selected Works', campus: 'Campus & About', contact: 'Contact' },
        ghRepos: '5 Public Repos',
        copyEmailBtn: 'Copy Email',
        langSwitchLabel: '中文',
        langSwitchTitle: '切换为中文',
        themeTitle: 'Toggle light / dark theme',
        heroCtaWorks: 'Selected Works',
        heroCtaCopyUrl: 'Copy Current View Link',
        heroCtaResumeGr: 'GR Resume PDF',
        heroCtaResumeAi: 'AI Product Resume PDF',
        profileName: 'Fu Haojie',
        profileEn: '付浩杰',
        profileSchool: 'Fudan University · SIRPA',
        profileEduMeta: 'International Politics · Class of 2027 · GPA 3.52/4.00',
        badges: ['GR / PR', 'AI Product', 'Shanghai · CET-6'],
        miniCampusLabel: 'Campus',
        miniCampusItems: ['Fuxiaofu Core Member', 'Fudan Esports President'],
        miniLifeLabel: 'Interests',
        miniLifeItems: ['Running · Swimming', 'Travel · Game Strategy'],
        chartTitle: 'Verifiable Outputs',
        chartSub: 'Auditable archives, policy entries & workflow artifacts',
        metric1Kicker: 'Policy Portfolio',
        metric1Val: '42 Pages',
        metric1Note: '57 sources · 3 fact-checks',
        metric2Kicker: 'Open Source',
        metric2Val: '5 Repos',
        metric2Note: 'Python / Workflow',
        chartCta: 'View All 4 Internships',
        worksMiniTitle: 'Selected Works',
        worksMiniSub: 'Click any item to inspect background, trade-offs & pitfalls.',
        worksMiniCta: 'All Works & Repositories',
        qrTitle: 'Scan for 42-Page Policy Portfolio',
        qrDesc: 'Public Feishu document featuring a 32-page research report, 3 policy briefs & source verification logs.',
        qrCopyEmail: 'Copy Fudan Email',
        qrOpenFeishu: 'Open Feishu Portfolio ↗',
        fuxiaofuMiniTitle: 'Fuxiaofu Civic Program (Team)',
        fuxiaofuMiniDesc: 'Core member · Team reached 8,000+ students, 6× Fudan excellence awards & Guanghua Cup 3rd Prize.',
        secExpEyebrow: '01 / EXPERIENCE',
        secExpTitle: 'Internship Experience',
        secWorksEyebrow: '02 / SELECTED WORKS & OPEN SOURCE',
        secWorksTitle: 'Selected Works & Open Source',
        workExpandLabel: 'Read case study & pitfalls →',
        moreReposTitle: 'More Public GitHub Repositories (click for design notes)',
        secCampusEyebrow: '03 / CAMPUS & BEYOND',
        secCampusTitle: 'Campus Practice & About',
        secCampusDesc: 'Civic initiatives, student organizations, and field research. All team honors are explicitly credited as team outcomes.',
        toolsTitle: 'Tools & Working Stack',
        eduTitle: 'Education & Interests',
        eduLine1: '<strong>Fudan University</strong> · School of International Relations and Public Affairs · B.A. in International Politics (2023.09 – 2027.06)',
        eduLine2: 'GPA 3.52 / 4.00 · CET-6 (proficient in reading English policy & technical docs) · A- in International Law, Diplomacy & Contemporary Chinese Foreign Relations',
        contactTitle: 'Open to GR, PR & AI Product Opportunities',
        contactDesc: 'Based in Shanghai and open to 2027 internships or graduate roles. Desensitized single-page resumes (phone omitted for public privacy) are ready below; email anytime for full details.',
        contactCopyEmail: 'Copy Email: 23307090032@m.fudan.edu.cn',
        contactResumeGr: 'GR Resume PDF ↓',
        contactResumeAi: 'AI Product Resume PDF ↓',
        contactFeishu: 'Feishu Portfolio ↗',
        footerLeft: '© 2026 Fu Haojie · All metrics and scopes are fact-checked',
        footerEmail: 'Fudan Email',
        footerTop: 'Back to top ↑',
        dialogBg: 'Context & Problem',
        dialogActions: 'Approach & Deliverables',
        dialogPitfalls: 'Pitfalls & Fact-Checking Notes',
        dialogClose: 'Close',
        toastEmail: 'Copied email: 23307090032@m.fudan.edu.cn',
        toastUrlPrefix: 'Copied view link: '
      },
      tools: [
        'Feishu Open Platform / Base / lark-cli',
        'Obsidian Knowledge Architecture',
        'Python + Windows Task Scheduler',
        'AI-Assisted Building (Codex / Claude Code / Cursor / WorkBuddy)',
        'Search Evaluation & BadCase Analysis (Exa / Playwright)',
        'Policy Brief & Formal Document Formatting',
        'WeChat Official Account Publishing'
      ],
      interests: ['Long-distance Running', 'Swimming', 'Travel', 'Strategy Game Guides'],
      modes: {
        all: {
          label: 'All',
          pill: 'Moushen Intelligence · Operations Intern (Grants & Policy Radar) →',
          title: 'Public Affairs & AI Workflows',
          subtitle: 'Fu Haojie, Fudan University Class of 2027 (International Politics). Four internships across government, financial infrastructure, and embodied AI—turning policy rules and repetitive workflows into open-source tools.',
          expHint: 'Reverse-chronological view of all 4 internships across embodied AI, regulatory infrastructure, education IP, and local government.',
          workHint: 'Honest scope across all AI tools: I own problem framing, workflow rules, evaluation standards & QA; code is implemented with AI coding tools.',
          expOrder: ['moushen', 'sire', 'maimen', 'fuyang'],
          workOrder: ['reinsurance-report', 'policy-monitor', 'inkstone', 'resume-polish']
        },
        gr: {
          label: 'GR / PR',
          pill: 'GR / PR View · Policy Research, Government Relations & Public Comms →',
          title: 'Policy Research & Government Relations',
          subtitle: 'Fu Haojie, Fudan International Politics ’27. Hands-on experience in government grant tracking, policy monitoring, formal drafting, and official reception across Moushen AI, SIRE, and Fuyang HRSS.',
          expHint: 'Reordered for GR / PR relevance: highlighting grant pipelines, policy monitoring, regulatory drafting, official reception, and civic archives.',
          workHint: 'Leading with the 42-page Shanghai International Reinsurance policy study and the 17-source policy monitoring workflow.',
          expOrder: ['moushen', 'sire', 'fuyang', 'maimen'],
          workOrder: ['reinsurance-report', 'policy-monitor', 'resume-polish', 'inkstone']
        },
        ai: {
          label: 'AI Product',
          pill: 'AI Product View · Workflow Framing, Search Eval & Open-Source Shipping →',
          title: 'Workflow Design & AI Tool Building',
          subtitle: 'Fu Haojie, Fudan ’27. Starting from frontline operational friction to define clear schemas, cost-quality experiments, and human-in-the-loop review gates—shipped across 5 public GitHub repos.',
          expHint: 'Highlighting tooling and evaluation work across internships: Feishu Base + CLI trade-offs, noise-filtered policy feeds, reusable AI skills, and content QA.',
          workHint: 'Leading with open-source AI tools and layered search experiments. Click any card—including the extra repos below—for full design notes.',
          expOrder: ['moushen', 'sire', 'maimen', 'fuyang'],
          workOrder: ['inkstone', 'resume-polish', 'policy-monitor', 'reinsurance-report']
        }
      },
      chartBars: [
        { label: 'Archives', value: '200', height: 48, shade: '#D4D4D8', darkShade: '#3F3F46', note: 'Fuyang HRSS archives' },
        { label: 'Footnotes', value: '135', height: 38, shade: '#A1A1AA', darkShade: '#52525B', note: 'Research report citations' },
        { label: 'Signals', value: '265', height: 64, shade: '#71717A', darkShade: '#71717A', note: 'Moushen 23-source radar' },
        { label: 'Policies', value: '410', height: 92, shade: '#3F3F46', darkShade: '#A1A1AA', note: 'Workbench historical run' },
        { label: 'Ledger', value: '73', height: 32, shade: '#18181B', darkShade: '#E4E4E7', note: 'Moushen grant ledger' }
      ],
      internships: [
        {
          id: 'moushen',
          org: 'Shanghai Moushen Intelligence Technology',
          orgShort: 'Moushen Intelligence',
          orgNote: 'Embodied AI edge-native "brain" startup · Shanghai',
          role: 'Operations Intern (Government Grants & Policy Radar)',
          period: '2026.10 – Present',
          shortPeriod: '2026.10–Now',
          shortRole: 'GR · Grants & Radar',
          tracks: ['gr', 'ai'],
          summary: 'Built the startup’s government grant tracking system and policy radar from scratch, alongside pragmatic tooling for interview scheduling.',
          tags: ['Feishu Grant Workbench', '23-Source Policy Radar', 'lark-cli Trade-off', 'Cross-team Alignment'],
          bullets: [
            {
              track: 'gr',
              text: 'Grant & qualification ledger from 0 to 1: Structured 4 Feishu Base tables, 11 views, and 73 records tracking 27 grant opportunities (up to O-027) and 17 district/municipal/national qualification tracks with verified document IDs, mirrored cleanly in Obsidian.'
            },
            {
              track: 'gr',
              text: 'Policy & public-sentiment radar: Built a 34-doc local policy base and automated radar across 46 configured sources (23 active across ministries, districts, and peers), collecting 265 updates with dual title+body keyword filters and Top-10 daily/weekly briefs—cutting daily scanning to 20–30 minutes.'
            },
            {
              track: 'ai',
              text: 'Pragmatic tooling for scheduling: Mapped 393 interviewer time-slot rows through year-end; evaluated and deliberately abandoned an over-engineered web-form + cloud-function approach due to auth overhead, shipping a verified "screenshot → AI parse → lark-cli writeback" flow instead.'
            }
          ],
          boundary: 'Scope note: Grant applications listed in the ledger (e.g., SME Tech Registry, High-Tech Enterprise) remain in preparation / not yet submitted; metrics reflect completed system architecture, intelligence tracking, and tooling only.'
        },
        {
          id: 'sire',
          org: 'Shanghai International Reinsurance Exchange (SIRE)',
          orgShort: 'Shanghai Int’l Reinsurance Exchange',
          orgNote: 'National financial infrastructure under Shanghai Insurance Exchange · Shanghai',
          role: 'General Management Intern',
          period: '2026.08 – 2026.10',
          shortPeriod: '2026.08–10',
          shortRole: 'General Mgmt · Policy/AI',
          tracks: ['gr', 'ai'],
          summary: 'Owned knowledge-base architecture, formal policy/rule drafting, daily official reception, API-backed Feishu sync automation, and intern recruiting support.',
          tags: ['0-to-1 Knowledge Base', 'Policy & Rule Drafting', 'Official Reception', '5 Reusable AI Skills'],
          bullets: [
            {
              track: 'gr',
              text: 'Knowledge base & archive governance: Designed a 14-category taxonomy, glossary, and filing standard for 200+ regulatory and meeting documents (88 Feishu docs, 1,240 index entries); reclassified 977 institutional evaluation files and audited 41 chronicle records against national standard DA/T 42—2009.'
            },
            {
              track: 'gr',
              text: 'Formal drafting & editing: Reviewed 40 weekly/biweekly reports and 6 monthly briefs; independently drafted initial versions of the Chronicle Guidelines (5 chapters, 17 articles), Workplace Safety Policy (4 chapters), and Staff Code of Conduct (final wording confirmed by mentors).'
            },
            {
              track: 'gr',
              text: 'Official reception & intern recruiting: Managed daily Feishu reception schedules and co-hosted peer institutions and leadership visits; screened 14 candidate resumes on Liepin, coordinated 8 interviews, and maintained attendance/status records for 21 interns.'
            },
            {
              track: 'ai',
              text: 'API discovery & AI skills: Documented undocumented official endpoint quirks (NFRA pageSize=18, Shanghai Gov fixed POST=5, Lingang ID URL assembly); shipped daily 09:00 Feishu sync for 3 ledgers (10 tables) & 2 chat groups via Python, and packaged 5 reusable AI review skills (45-rule checklist).'
            }
          ],
          boundary: 'Scope note: Internal policy drafts were authored independently with final sign-off by mentors; all confidential tables and internal clauses remain strictly local and undisclosed.'
        },
        {
          id: 'maimen',
          org: 'Sichuan Maimen International Education',
          orgShort: 'Sichuan Maimen Education',
          orgNote: 'High-school English creator IP operator · Remote / Shanghai',
          role: 'IP Operations Intern',
          period: '2026.05 – 2026.07',
          shortPeriod: '2026.05–07',
          shortRole: 'IP Ops · AI Content QA',
          tracks: ['ai', 'gr'],
          summary: 'Built AI-assisted content QA workflows, benchmarked third-party analytics and Agent skills, and delivered the account’s first structured performance snapshot.',
          tags: ['AI Content QA', '9 Platforms + 4 Skills Benchmarked', 'Prompt Iteration', 'Data Snapshot'],
          bullets: [
            {
              track: 'ai',
              text: 'AI content pipeline & QA: Connected Codex + Feishu CLI/API for course script & SOP production; iterated prompts and checklists to reduce "AI tone" across 27 lesson scripts and 58 SOP docs, verifying 20 English citations (fabricated examples 3→0, bloated tables 10→1).'
            },
            {
              track: 'ai',
              text: 'Tool benchmarking & topic research: Hands-on benchmarked 9 third-party creator analytics tools and 4 open-source Agent skills (producing 36 annotated walkthroughs); analyzed 80+ high-performing posts across Douyin, Xiaohongshu, and Bilibili into 23 reusable topic templates.'
            },
            {
              track: 'gr',
              text: 'First account data snapshot: Structured a 20-post baseline snapshot (7,674 followers, 58k top views) with tiered topic attribution and a gap-filling collection plan.'
            }
          ],
          boundary: 'Scope note: Drafts were heavily AI-assisted via Codex; my ownership covered task framing, structural judgment, prompt iteration, and human fact/compliance verification.'
        },
        {
          id: 'fuyang',
          org: 'Fuyang Municipal Bureau of Human Resources & Social Security',
          orgShort: 'Fuyang HRSS Bureau',
          orgNote: 'Municipal government agency · Fuyang, Anhui',
          role: 'Director’s Office Intern',
          period: '2025.07 – 2025.09',
          shortPeriod: '2025.07–09',
          shortRole: 'Director’s Office Intern',
          tracks: ['gr'],
          summary: 'Gained frontline municipal government exposure in public-service archiving, cross-division weekly reporting, and briefing materials.',
          tags: ['Public-Sector Protocols', 'Civic Archiving', 'Weekly Data Roll-ups', 'Briefing Materials'],
          bullets: [
            {
              track: 'gr',
              text: 'Classified and indexed ~200 public-service files covering employment subsidies and social insurance enrollment.'
            },
            {
              track: 'gr',
              text: 'Consolidated and verified weekly metrics across 3 bureau divisions to support monthly administrative briefs and policy document proofreading.'
            }
          ]
        }
      ],
      works: [
        {
          id: 'reinsurance-report',
          title: 'Shanghai Int’l Reinsurance Hub Study',
          fullTitle: 'Building Shanghai into an International Reinsurance Hub: Policy Trajectory, Global Benchmarks & Key Variables',
          category: 'Independent Policy Research · Public Portfolio',
          tag: '42-Page PDF',
          period: '2026.09 – 2026.10',
          tracks: ['gr'],
          oneLiner: '32-page research report + 3 policy briefs comparing Shanghai, Singapore, Hong Kong & London toolkits across 57 public sources and 135 footnotes.',
          shortDesc: '4-hub policy benchmark, 57 public sources, 135 footnotes & 3 fact-checks.',
          metrics: [
            { label: 'Public Portfolio', value: '42 pp' },
            { label: 'Core Report', value: '32 pp' },
            { label: 'Public Sources', value: '57' },
            { label: 'Footnotes', value: '135' }
          ],
          background: 'China accounts for ~10% of global primary insurance premiums yet only ~4% of global reinsurance. Public commentary on Shanghai’s national reinsurance initiative often repeats high-level slogans without checking exact policy numbers or cross-jurisdiction regulatory mechanics.',
          actions: [
            'Traced 6 foundational policy documents (2021–2026), verifying exact document titles, official serial numbers, and effective dates.',
            'Benchmarked Singapore (IBD tax incentives & up to 70% ILS grant), Hong Kong (8.25% concessionary tax), and London against Shanghai’s toolkit—arguing offshore hubs compete by lowering tax cost while Shanghai’s current priority is clearing structural bottlenecks (K4 solvency factor, cross-border data negative lists, and fund flows).',
            'Engineered a reproducible publishing chain (md2spec.py → build_docx.js → PDF) passing 9/9 automated pre-delivery checks and a 5-dimension terminology audit.'
          ],
          pitfalls: [
            'Corrected 3 widely circulated inaccuracies: "118 countries/regions" was actually 118 registered institutions; "1,000+ data fields" officially spans 4 sectors / 109 items; and June 2023 marked the international board launch while SIRE formally unveiled in Oct 2024.',
            'Disclosed data limitations transparently in Appendix B (point-in-time disclosures rather than time series; no official domestic reinsurance sub-breakdown).'
          ],
          boundary: 'Every lead encountered during internship was independently re-verified against official public government sources before inclusion in the 42-page public portfolio.',
          links: [
            { label: 'Read Public Feishu Portfolio ↗', url: 'https://lcncdi1rsk7y.feishu.cn/docx/VsqidTpInojAlxxDD62cbp5Dnoh', primary: true }
          ]
        },
        {
          id: 'policy-monitor',
          title: 'Policy Monitor Workflow',
          fullTitle: 'Policy Monitor Workflow (policy-monitor-workflow) & Workbench Case Study',
          category: 'GR × AI Automation Pipeline',
          tag: '17 Sources · OSS',
          period: '2026.09 – 2026.11',
          tracks: ['gr', 'ai'],
          oneLiner: 'Turns manual regulatory website checks into a snapshot-first pipeline—fetch, archive raw HTML, track diffs, draft weekly briefs, keep human judgment in control.',
          shortDesc: 'Fetch sources, archive raw HTML, track diffs & draft briefs with human review.',
          metrics: [
            { label: 'Historical Sources', value: '17' },
            { label: 'Logged Items', value: '410' },
            { label: 'Archived Bodies', value: '394' },
            { label: 'OSS Offline Demo', value: 'Zero-dep' }
          ],
          background: 'Policy teams spend hours checking regulatory sites daily, only to lose auditability weeks later when government URLs expire or silently change.',
          actions: [
            'Designed a 7-step pipeline (collect → filter → dedupe → fetch body & doc ID → compile by date → LLM summary → publish to Feishu) and extracted a sanitized, zero-dependency Python template (policy-monitor-workflow) with 11 sample sources and an 8-item reproducible offline demo.',
            'Defined a 3-tier inclusion rubric (Core rule changes / Reference market context / Excluded noise), content_hash deduplication, and structured confidence/warnings fields.',
            'Enforced human-in-the-loop governance: raw HTML snapshots are always preserved, review.required is hardcoded true, and AI summaries explicitly flag mandatory human sign-off.'
          ],
          pitfalls: [
            'Solved real government site quirks: NFRA API strictly requires pageSize=18 (else 404); Lingang detail pages require ID assembly instead of broken file_url metadata; truncated list titles auto-backfill from full-text fetches.',
            'Reliability & honesty: Fixed LLM batch truncation via 3-item batches + automatic split-retry; when a weekly summary API returned HTTP 403, logs honestly recorded 0 tokens and left "[Pending]" rather than hallucinating prose.',
            'Documented 2 known hard boundaries: HKIA Cloudflare JS challenge and Shanghai Gov session-bound pagination.'
          ],
          boundary: 'Problem framing, source selection, rubrics, and debugging were owned by me; code was implemented with AI coding tools. The original internship runner was retired in Nov 2026 (410 items / 394 bodies as of Oct 31); the public repo is a sanitized reusable template.',
          links: [
            { label: 'View GitHub Repo (policy-monitor-workflow) ↗', url: 'https://github.com/Fanghj256/policy-monitor-workflow', primary: true }
          ]
        },
        {
          id: 'inkstone',
          title: 'Inkstone Knowledge Inbox',
          fullTitle: 'Inkstone — Self-Hosted Personal Knowledge Inbox & Multimodal Pipeline',
          category: 'Personal Tooling · Open Source',
          tag: 'GitHub · 2★',
          period: '2026.11',
          tracks: ['ai'],
          oneLiner: 'Share any link from your phone to capture clean original text as local Markdown with automatic git versioning across 10+ platforms + video evidence extraction.',
          shortDesc: '10+ sources to local Markdown + git via Feishu/TG, with video OCR/Whisper flow.',
          metrics: [
            { label: 'GitHub Stars', value: '2 ★' },
            { label: 'Sources', value: '10+' },
            { label: 'Channels', value: 'Feishu / TG' },
            { label: 'Storage', value: 'Local Git' }
          ],
          background: 'Most personal knowledge bases fail from capture friction—saving takes one tap, while tagging, folder rules, and cloud lock-in make notes rot unread.',
          actions: [
            'Designed a zero-friction capture loop: share a URL via Feishu or Telegram bot → auto-detect source & fetch full original content → save clean local Markdown → auto git commit → reply "Archived".',
            'Built multi-source & video multimodal support covering X, GitHub, Zhihu, WeChat, Bilibili, YouTube, and arXiv; video links run a "subtitles → Whisper → OCR frame selection → dHash dedupe" evidence-pack pipeline.',
            'Protected raw fidelity: no cloud accounts and no LLM rewriting of primary sources; optional semantic search layer stays decoupled.'
          ],
          pitfalls: [
            'Built native Feishu bot support for mainland China workflows alongside Telegram, plus catch-up handling for when the local machine is powered off.',
            'Explicitly defined "What Inkstone is NOT" in bilingual READMEs to prevent scope creep into a bloated note app.'
          ],
          boundary: 'Product philosophy, anti-friction workflow, multimodal evidence design, and QA were led by me; ingestion scripts were implemented via AI coding.',
          links: [
            { label: 'View GitHub Repo (Inkstone) ↗', url: 'https://github.com/Fanghj256/Inkstone', primary: true }
          ]
        },
        {
          id: 'resume-polish',
          title: 'resume-polish Skill',
          fullTitle: 'resume-polish — Single-Page Chinese Resume Workflow Skill',
          category: 'Agent Skill · Open-Source Fork & Redesign',
          tag: 'GitHub · 3★',
          period: '2026.09 – 2026.11',
          tracks: ['ai', 'gr'],
          oneLiner: 'Built atop open-source resume-builder: turns one-off resume chats into a 5-step asset pipeline with in-browser editing, millimeter page-fit gauge, and QA scripts.',
          shortDesc: '5-step resume asset workflow with browser WYSIWYG editing & single-page gauge.',
          metrics: [
            { label: 'GitHub Stars', value: '3 ★' },
            { label: 'Scripts', value: '7' },
            { label: 'Prompt Templates', value: '5' },
            { label: 'License', value: 'MIT' }
          ],
          background: 'Ad-hoc "paste JD + resume" prompts invent claims, break version consistency across applications, and constantly overflow A4 single-page PDFs.',
          actions: [
            'Redesigned into a 5-step asset workflow: Master Experience Ledger → JD Breakdown → Fit Scoring → Targeted Drafting → Pre-submission QA, separating private personal data from the public Skill repo.',
            'Embedded a zero-interference browser editing layer (live text edit, millimeter page-fit meter, one-click PII masking, write-back) verified via smoke tests to keep PDF rendering pixel-identical.',
            'Shipped 7 utility scripts (Playwright PDF, Word/Excel exports, QA checks) plus rigorous ATTRIBUTION.md & NOTICE.md crediting upstream work.'
          ],
          pitfalls: [
            'Replaced guesswork on page overflow with a real millimeter remainder indicator calibrated to 210×297mm A4 geometry.',
            'Added Word & dropdown-enabled Excel scoring exports to fit real-world corporate portals.'
          ],
          boundary: 'Explicitly documented as a secondary development atop resume-builder (upstream credit in ATTRIBUTION.md); workflow architecture, QA standards & testing owned by me, scripts built with AI coding.',
          links: [
            { label: 'View GitHub Repo (resume-polish) ↗', url: 'https://github.com/Fanghj256/resume-polish', primary: true }
          ]
        }
      ],
      moreRepos: [
        {
          id: 'layered-web-search',
          name: 'layered-web-search',
          fullTitle: 'layered-web-search — Tiered Web Search Strategy & Cost Benchmark for AI Agents',
          category: 'Search Eval & Agent Rules · Open Source',
          lang: 'Python',
          updated: '2026.11',
          desc: '4-tier fallback search (Exa → full-text → browser → site API), light/deep verification tiers, and controlled cost benchmarks (+24% vs +43%).',
          url: 'https://github.com/Fanghj256/layered-web-search',
          metrics: [
            { label: 'Fallback Tiers', value: '4' },
            { label: 'Light Check Cost', value: '~$0.007' },
            { label: 'Deep Research', value: '$0.03–0.10' },
            { label: 'Soft vs Hard Cost', value: '+24% vs +43%' }
          ],
          background: 'AI agents routinely over-spend tokens opening browsers for trivial lookups while under-verifying complex research questions.',
          actions: [
            'Defined a 4-tier escalation stack (Exa coarse search → full-page fetch → browser fallback via ego/Playwright → dedicated site APIs/gh) packaged as AGENTS.md rules + web-research skill + Exa MCP.',
            'Split tasks into Light Check (~$0.007) vs Deep Research ($0.03–0.10) with explicit human/AI division and mandatory source labels ("Verified / Unverified / Recency Unknown").',
            'Ran small-sample controlled trials (4 runs each, same model & task): soft vs hard triggering tied on quality while costing +24% vs +43%, setting soft-trigger as the default.'
          ],
          pitfalls: [
            'Clearly noted sample-size limits (n=4 per arm): sufficient for personal workflow defaults, not overstated as universal statistical proof.'
          ],
          boundary: 'Tiered logic, cost framing, and experimental design led by me; supporting scripts and rules written with AI coding assistance.'
        },
        {
          id: 'agent-workbench-template',
          name: 'agent-workbench-template',
          fullTitle: 'agent-workbench-template — Zero-Build Host-Agnostic Agent Sidebar Workbench',
          category: 'Agent UI Template · Open Source',
          lang: 'JavaScript',
          updated: '2026.11',
          desc: 'Zero-build 4-view sidebar starter kit (Today / Library / Detail+Notes / Reports) separating read-only source text from annotations, tuned down to 420px width.',
          url: 'https://github.com/Fanghj256/agent-workbench-template',
          metrics: [
            { label: 'Core Views', value: '4' },
            { label: 'Narrow Sidebar', value: '420px' },
            { label: 'Build Step', value: 'Zero-build' },
            { label: 'Host Adapters', value: '4' }
          ],
          background: 'Agent pipelines often dump raw JSON/Markdown files that are painful for humans to triage and annotate, yet introducing a heavy bundler raises maintenance friction.',
          actions: [
            'Structured 4 focused views: Today (14-day delta & upcoming deadlines), Library (2-row filter tags + full-width list), Detail & Annotations, and Reports & Settings.',
            'Decoupled read-only source documents (content.md) from user judgments (annotations.json) so re-importing upstream data never overwrites human notes.',
            'Designed adapters for OpenChamber (420px narrow rail), standalone Web, DSH, and OpenCode with horizontal-scroll filter pills.'
          ],
          pitfalls: [
            'Held strict zero-compile constraints so non-frontend practitioners can run and tweak it with a plain static server.'
          ],
          boundary: 'Information architecture, data separation rules, and narrow-viewport specs defined by me; HTML/JS templates built with AI coding.'
        }
      ],
      campus: [
        {
          org: 'Fuxiaofu University-Locality Civic Program',
          role: 'Core Member (Education Track & Platform Ops)',
          period: '2024.07 – Present',
          badge: 'Team Outcome',
          desc: 'Multi-year civic program in Fuyang spanning rural revitalization and education outreach. Coordinated teaching lesson plans, schedules, and local school liaison; contributed WeChat layout editing and cross-university recruitment.',
          stats: 'Team totals: 6× Fudan Social Practice Excellence · 2026 Fudan Guanghua Cup 3rd Prize · Fuyang CYL Thank-You Letter · 47 articles (25k+ reads) · 8,000+ students reached'
        },
        {
          org: 'Fudan University Esports Club (TFT / Golden Spatula)',
          role: 'Club President',
          period: '2025.08 – Present',
          badge: 'Leadership',
          desc: 'Led club operations and tournament architecture: owned end-to-end rules, promotion, player coordination, and execution for the campus Freshman Cup; managed recruitment and university tournament selection.',
          stats: '80+ tournament participants · 50+ new members recruited (+30% club growth)'
        },
        {
          org: '“Digital Villages & Grassroots Governance” Research Project',
          role: 'Field Research Lead',
          period: '2024.09 – 2024.12',
          badge: 'Field Research',
          desc: 'Led field visits to 2 demonstration agricultural bases, synthesizing 3,000+ words of interview transcripts and policy literature into a thematic report.',
          stats: 'Proposed "Governance–Technology" interaction model adopted as a core chapter'
        }
      ]
    }
  }
};
