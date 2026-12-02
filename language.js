(() => {
    const chinese = {
        name: '周阳',
        degree: '软件工程硕士研究生',
        university: '浙江大学',
        email: '邮箱：',
        scholar: '[学术主页]',
        biographyTitle: '个人简介',
        biography: '我是浙江大学 ACES 实验室的软件工程硕士研究生，导师为 <a href="https://caiyuxiang.github.io/" target="_blank">蔡钰祥</a> 和 <a href="https://liushunyu.github.io/" target="_blank">刘顺宇</a>。2024 年，我于浙江工业大学获得通信工程学士学位。',
        interests: '我的研究方向包括<strong>强化学习</strong>、<strong>大语言模型智能体</strong>和<strong>具身智能</strong>。',
        contact: '如果你对我的研究感兴趣，欢迎联系交流 :)',
        experienceTitle: '工作经历',
        zhuoyu: '卓驭科技',
        bytedance: '字节跳动 Seed',
        liAuto: '理想汽车',
        intern: '研究实习生',
        zhuoyuTime: '2026 年 4 月 — 至今',
        bytedanceTime: '2025 年 11 月 — 2026 年 4 月',
        liAutoTime: '2025 年 5 月 — 2025 年 11 月',
        zhuoyuDescription: '从事机器人智能体（RUA）的探索性研究，以及通用多模态具身基座模型的预训练。',
        bytedanceDescription: '从事奖励建模、长程 Agentic RL、上下文管理与信用分配等研究，并提升豆包联网搜索与 DeepResearch 的能力。',
        liAutoDescription: '从事基于 Rubric 的大语言模型评估与强化学习训练研究。',
        publicationsTitle: '论文发表'
    };
    const elements = Array.from(document.querySelectorAll('[data-i18n]'));
    const english = new Map(elements.map(element => [element, element.innerHTML]));
    const buttons = Array.from(document.querySelectorAll('[data-language]'));
    const preferenceKey = 'homepage-language';

    function setLanguage(language) {
        const isChinese = language === 'zh';
        document.documentElement.lang = isChinese ? 'zh-CN' : 'en';
        document.title = isChinese ? '周阳的个人主页' : "Yang Zhou's Homepage";
        document.querySelector('meta[name="description"]').content = document.title;
        elements.forEach(element => {
            element.innerHTML = isChinese ? chinese[element.dataset.i18n] : english.get(element);
        });
        buttons.forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.language === language));
        });
        try {
            localStorage.setItem(preferenceKey, language);
        } catch {
            // Switching still works when browser storage is unavailable.
        }
    }

    buttons.forEach(button => {
        button.addEventListener('click', () => setLanguage(button.dataset.language));
    });

    let savedLanguage;
    try {
        savedLanguage = localStorage.getItem(preferenceKey);
    } catch {
        // Keep the existing English default when storage is unavailable.
    }
    setLanguage(savedLanguage === 'zh' ? 'zh' : 'en');
})();
