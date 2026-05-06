/* ===== Translations ===== */
const i18n = {
  zh: {
    // Nav
    'nav.about': '关于我',
    'nav.experience': '工作经历',
    'nav.skills': '技能',
    'nav.education': '教育背景',
    'nav.contact': '联系方式',

    // Hero
    'hero.title': '数据分析师',
    'hero.birth': '1992年出生于中国湖南',
    'hero.location': '现居德国威斯巴登',
    'hero.cta': '联系我',

    // About
    'about.title': '关于我',
    'about.p1': '拥有 6 年以上数据分析经验，专注于商业智能、数据集成与分析，服务过汽车、金融、医疗和消费品等多个行业。目前居住在德国威斯巴登。',
    'about.p2': '擅长构建端到端数据管道、设计仪表盘，与跨职能团队合作，将复杂业务问题转化为可量化的 KPI。热衷于数据质量、可扩展分析以及数据驱动决策。',

    // Experience
    'experience.title': '工作经历',

    'exp.0.role': '数据分析与集成专员',
    'exp.0.date': '2023年9月 - 至今',
    'exp.0.d1': '使用 SSIS 设计并实现端到端 ELT 数据管道，将 SAP ERP 和运营数据整合到结构化的分析就绪数据库中，用于供应计划、绩效跟踪和管理报告。',
    'exp.0.d2': '与跨职能团队合作，将模糊的业务问题转化为标准化的数据逻辑和可衡量的 KPI，记录数据模型和转换规则以确保可复用性和透明度。',
    'exp.0.d3': '通过根因分析调查数据质量问题，通过优化性能和在全球推广期间实施验证控制，确保数据的可靠性和可扩展性。',
    'exp.0.d4': '交付 Power BI 仪表盘和评分卡，使业务用户能够评估绩效并比较不同的规划方案。',

    'exp.1.role': '商业智能与数字分析实习生',
    'exp.1.date': '2023年4月 - 2023年8月',
    'exp.1.d1': '维护和扩展所有数字化忠诚度平台的跨渠道追踪，实时监控各触点的展示量和参与度。',
    'exp.1.d2': '识别客户行为模式，提供数据驱动的建议以提升数字忠诚度平台的用户参与度。',
    'exp.1.d3': '与业务部门合作，明确仪表盘需求，确定合适的 KPI 并设计报告方案。',

    'exp.2.role': '业务分析实习生 - 交易所上市',
    'exp.2.date': '2022年7月 - 2023年1月',
    'exp.2.d1': '在敏捷冲刺规划中积极参与证券上市数字化项目，分解 Epic 并沟通 Backlog 优先级。',
    'exp.2.d2': '将复杂的证券上市业务和监管规则转化为结构化功能需求，在敏捷交付框架下推进。',
    'exp.2.d3': '绘制金融工具上市的端到端工作流和用户旅程图，跨不同技术基础设施。创建系统模块测试用例并执行验收测试，确保功能、合规性和用户体验。',

    'exp.3.role': '商业智能学生工',
    'exp.3.date': '2022年1月 - 2022年6月',
    'exp.3.d1': '在 SAP Analytics Cloud (SAC) 中标准化和增强财务报告，遵循 IBCS 指南，并通过文档和博客文章为企业 BI 社区的知识共享做出贡献。',
    'exp.3.d2': '参与 SAC 规划环境权限管理方案的设计与实施，确保财务数据的安全和合规访问。',
    'exp.3.d3': '通过维护和协调 SAP BW Enterprise Glossary 中的业务定义，支持数据治理计划，提升报告层的数据透明度和一致性。',

    'exp.4.role': '精益生产与数字化工程师',
    'exp.4.date': '2018年4月 - 2021年6月',
    'exp.4.d1': '主导价值流项目，创建价值流图，并利用 Power BI 开发交付周期仪表盘，用于监控内部生产和物流的交付周期。',
    'exp.4.d2': '分析生产流程和库存数据，识别流程改进机会，成功将内部交付周期缩短 20% 并减少运营资金。',
    'exp.4.d3': '推动车间数字化转型项目，创建有影响力的车间 KPI 仪表盘，收集并整合 KPI 可视化系统的业务需求。',
    'exp.4.d4': '通过动态仿真建模优化并验证库存缓冲设计。',

    'exp.5.role': '生产总监助理',
    'exp.5.date': '2016年9月 - 2018年3月',
    'exp.5.d1': '作为总监与管理团队之间的联络人，与利益相关方合作组织战略研讨会和集团技术研讨会。',
    'exp.5.d2': '编制年度材料间接成本和人员预算，积极识别成本节约机会，并生成全面的成本分析报告。',
    'exp.5.d3': '成功完成各类行政任务，包括大量会议安排、紧急事务优先级处理和升级管理。',

    // Company names
    'exp.0.company': 'Brita (威斯巴登)',
    'exp.1.company': 'Miles & More (法兰克福)',
    'exp.2.company': '德意志交易所 (法兰克福)',
    'exp.3.company': '费森尤斯医疗 (法兰克福)',
    'exp.4.company': '大众汽车自动变速器天津有限公司',
    'exp.5.company': '大众汽车自动变速器天津有限公司',

    // Skills
    'skills.title': '技能',
    'skills.data.title': '数据处理',
    'skills.reporting.title': '报表与仪表盘',
    'skills.pipelines.title': '数据管道',
    'skills.tools.title': '工具',
    'skills.languages.title': '语言',
    'skills.languages.zh': '中文 (母语)',
    'skills.languages.en': '英语 (熟练)',
    'skills.languages.de': '德语 (熟练)',

    // Business Knowledge & Industry
    'business.title': '业务知识与行业经验',
    'business.domains.title': '业务领域',
    'business.domains.0': '供应链分析',
    'business.domains.1': '生产与精益',
    'business.domains.2': '财务报告',
    'business.domains.3': '数字分析',
    'business.domains.4': '数据治理',
    'business.industries.title': '行业经验',
    'business.industries.0': '🏭 汽车',
    'business.industries.1': '💧 消费品',
    'business.industries.2': '🏥 医疗',
    'business.industries.3': '📈 金融服务',
    'business.industries.4': '✈️ 会员与旅行',

    // Education
    'education.title': '教育背景',
    'edu.0.degree': '管理学硕士',
    'edu.0.date': '2021年9月 - 2023年8月',
    'edu.0.school': '法兰克福金融管理学院',
    'edu.0.major': '方向：数据与商业分析 (成绩 1.8)',
    'edu.0.note': '机器学习项目：信用卡违约用户分类；医药客户细分',
    'edu.1.degree': '德语语言文学学士',
    'edu.1.date': '2011年9月 - 2015年6月',
    'edu.1.school': '天津外国语大学',

    // Volunteer
    'volunteer.title': '志愿者经历',
    'volunteer.role': '中文教师',
    'volunteer.date': '2015年10月 - 2016年6月',
    'volunteer.org': '天文馆小学 (柏林)',

    // Interests
    'interests.title': '兴趣爱好',

    // Contact
    'contact.title': '联系方式',
    'contact.intro': '有合作意向吗？欢迎随时联系我。',

    // Footer
    'footer.copyright': '© 2025 李雅. 保留所有权利.'
  }
};

// Store English defaults from HTML on page load
const enDefaults = {};

function captureEnglishDefaults() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.children.length === 0) {
      enDefaults[key] = el.textContent;
    }
  });
}

captureEnglishDefaults();

/* ===== Language Management ===== */
let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = lang === 'zh' ? '李雅 - 数据分析师' : 'Li Ya - Data Analyst';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.children.length === 0) {
      if (lang === 'zh' && i18n.zh[key]) {
        el.textContent = i18n.zh[key];
      } else if (lang === 'en' && enDefaults[key]) {
        el.textContent = enDefaults[key];
      }
    }
  });

  updateInterestTags(lang);
  updateToggleButton(lang);
}

function updateInterestTags(lang) {
  const interestsEN = ['🥾 Hiking', '✈️ Traveling', '💃 Salsa', '🤿 Diving', '📚 Reading'];
  const interestsZH = ['🥾 徒步', '✈️ 旅行', '💃 Salsa', '🤿 潜水', '📚 阅读'];
  const target = lang === 'zh' ? interestsZH : interestsEN;

  const tags = document.querySelectorAll('.interest-tag');
  tags.forEach((tag, i) => {
    if (target[i]) tag.textContent = target[i];
  });
}

function updateToggleButton(lang) {
  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });
}

document.getElementById('langToggle').addEventListener('click', () => {
  setLanguage(currentLang === 'en' ? 'zh' : 'en');
});

if (currentLang === 'zh') {
  setLanguage('zh');
}

/* ===== Mobile Hamburger Menu ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

/* ===== Scroll to Top Button ===== */
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== Intersection Observer for Fade-in ===== */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.timeline-item, .edu-item, .skills-group, .volunteer-card').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});