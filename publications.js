const publications = [
    {
        title: "ZYT-MoBoT-0.5: A Generalist Robot Mobility System",
        authors: "ZYT AI Team: Chuangxin Yuan, Fan Zhou, Guiyong Zheng, Guli Zhang, Hanpeng Zhao, Hao Jiang, Jiajun Fan, Jianyao Xu, Jinyi Shao, Kai Liang, Kunpeng Qiu, Lintao Liu, Sunzhu Li, Yang Zhou, Yifei Liao, Yingye Xin, Yujie Wu, Zekang Chen, Chengkun Yang, Di Xiu, Dunbo Ning, Fei Xu, Hongfei Li, Jiajing Su, Jianming Li, Jinan Kang, Jinxiang Qian, Jinyao Zhu, Ke Zhuang, Li Tang, Quan Chen, Tianlin Hui, Wansheng Yang, Wenping Chen, Yaonan Fei, Yongqiang He, Zhaoyuan Zou, Zheng Wang, Zhengyang Cai, Zhikai Zhuang, Zhimin Yang, Zixuan Huang, ChihChung Chou, Zichao Guo, Kaixuan Wang, Xiaozhi Chen",
        venue: "arXiv preprint arXiv:2612.50262, 2026",
        arxiv: "https://arxiv.org/abs/2612.50262",
        project: "https://zyt-aim.github.io/ZYT-MoBoT-0.5/",
        image: "assets/publications/zyt-mobot-0.5.webp"
    },
    {
        title: "LightDraft: Accelerating Masked Diffusion Image Editing with Look-Ahead Guidance",
        authors: "Feihong Yan, Weiyi Jiang, Shenkun Xu, Yun Qu, Shaoyu Liu, Qingyan Wei, Yicun Yang, Yang Zhou, Huiqi Li, Xiangyang Ji",
        venue: "International Conference on Learning Representations (<strong>ICLR</strong>), 2027",
        openreview: "https://openreview.net/forum?id=XzlNiYoA7t",
        image: "assets/publications/lightdraft.webp"
    },
    {
        title: "WorldWalker: Embodied Navigation as a Subtask for General-Purpose Agents",
        authors: "Yang Zhou, Zixuan Huang, Sunzhu Li, Guiyong Zheng, Zhimin Yang, Zhengyang Cai, Yongqiang He, Shunyu Liu, Peiliang Li, Kaixuan Wang, Xiaozhi Chen, Yuxiang Cai",
        venue: "arXiv preprint arXiv:2612.30215, 2026",
        arxiv: "https://arxiv.org/abs/2612.30215",
        code: "https://github.com/ZYT-AIM/WorldWalker",
        image: "assets/publications/worldwalker.webp"
    },
    {
        title: "ZeroVLN: Learning to Navigate without Supervised Fine-Tuning of the VLM Brain",
        authors: "Zixuan Huang, Yang Zhou, Guli Zhang, Sunzhu Li, Hongyan Xie, Zehao Chen, Fuzhen Zhuang, Kaixuan Wang, Xiaozhi Chen, Yikun Ban, Deqing Wang",
        venue: "arXiv preprint arXiv:2611.26414, 2026",
        arxiv: "https://arxiv.org/abs/2611.26414",
        code: "https://github.com/hzx122/ZeroVLN",
        image: "assets/publications/zerovln.webp"
    },
    {
        title: "NINJA: A Navigator–Inspector Joint Architecture for Context-Efficient Issue Localization",
        authors: "Wenkai Fang, Shunyu Liu, Wei Luo, Zihao Wu, Yang Zhou, Tongya Zheng, Wotao Yin, Jialie Shen, Leszek Rutkowski, Mingli Song, Dacheng Tao",
        venue: "Conference on Neural Information Processing Systems (<strong>NeurIPS</strong>), 2026",
        arxiv: "https://arxiv.org/abs/2611.10027",
        code: "https://github.com/wantbook-book/NINJA",
        image: "assets/publications/ninja.webp"
    },
    {
        title: "REVEAL: A Rubric-Guided Agent for Explicit Evidence Sufficiency Verification in Long-Video Question Answering",
        authors: "Caijun Yan, Yang Zhou, Meixing Shi, Haoran Sun, Yichen Li, Yuxiang Cai, Yankai Jiang",
        venue: "AAAI Conference on Artificial Intelligence (<strong>AAAI</strong>), 2027",
        arxiv: "https://arxiv.org/abs/2608.08612",
        image: "assets/publications/reveal.webp"
    },
    {
        title: "Deferred Exposure of Future Trajectories for Verifiable Reasoning in Autonomous Driving VLMs",
        authors: "Zixuan Huang, Yang Zhou, Kaixuan Wang, Guli Zhang, Hongyan Xie, Yakun Zhu, Hao Geng, Xiaozhi Chen, Yikun Ban, Deqing Wang",
        venue: "AAAI Conference on Artificial Intelligence (<strong>AAAI</strong>), 2027",
        arxiv: "https://arxiv.org/abs/2608.01755",
        code: "https://github.com/hzx122/DEFT-RLVR",
        data: "https://huggingface.co/datasets/hzxllll/AD-MCQ",
        image: "assets/publications/deft-rlvr.webp"
    },
    {
        title: "SpatialCLI: Learning to Reason With Spatial Tools, Then Without Them",
        authors: "Yang Zhou, Zixuan Huang, Sunzhu Li, Zhuo Yang, Chen Zhang, Shunian Chen, Caijun Yan, Jianyao Xu, Shunyu Liu, Weijie Fu, Peiliang Li, Xiaozhi Chen, Yuxiang Cai",
        venue: "AAAI Conference on Artificial Intelligence (<strong>AAAI</strong>), 2027",
        arxiv: "https://arxiv.org/abs/2607.27703",
        code: "https://github.com/IANNXANG/SpatialCLI",
        data: "https://huggingface.co/datasets/ZYT-MFM/SpatialCLI-Data",
        image: "assets/publications/spatialcli.webp"
    },
    {
        title: "Replay Failures as Successes: Sample-Efficient Reinforcement Learning for Instruction Following",
        authors: "Kongcheng Zhang, Qi Yao, Shunyu Liu, Wenjian Zhang, Min Cen, Yang Zhou, Wenkai Fang, Yiru Zhao, Baisheng Lai, Mingli Song",
        venue: "International Conference on Machine Learning (<strong>ICML</strong>), 2026",
        arxiv: "https://arxiv.org/abs/2512.23457",
        code: "https://github.com/sastpg/HIR",
        image: "assets/publications/hir.webp"
    },
    {
        title: "RubricHub: A Comprehensive and Highly Discriminative Rubric Dataset via Automated Coarse-to-Fine Generation",
        authors: "Sunzhu Li, Jiale Zhao, Miteto Wei, Huimin Ren, Yang Zhou, Jingwen Yang, Shunyu Liu, Kaike Zhang, Wei Chen",
        venue: "Annual Meeting of the Association for Computational Linguistics (<strong>ACL</strong>), 2026",
        arxiv: "https://arxiv.org/abs/2601.08430",
        code: "https://github.com/teqkilla/RubricHub",
        data: "https://huggingface.co/datasets/sojuL/RubricHub_v1",
        image: "assets/publications/rubrichub.webp"
    },
    {
        title: "Breaking the Exploration Bottleneck: Rubric-Scaffolded Reinforcement Learning for General LLM Reasoning",
        authors: "Yang Zhou, Sunzhu Li, Shunyu Liu, Wenkai Fang, Kongcheng Zhang, Jiale Zhao, Jingwen Yang, Yihe Zhou, Jianwei Lv, Tongya Zheng, Hengtong Lu, Wei Chen, Yan Xie, Mingli Song",
        venue: "International Conference on Machine Learning (<strong>ICML</strong>), 2026",
        arxiv: "https://arxiv.org/abs/2508.16949",
        code: "https://github.com/IANNXANG/RuscaRL",
        image: "assets/publications/ruscarl.webp"
    },
    {
        title: "VeriGUI: Verifiable Long-Chain GUI Dataset",
        authors: "Shunyu Liu, Minghao Liu, Huichi Zhou, Zhenyu Cui, Yang Zhou, Yuhao Zhou, Wendong Fan, Ge Zhang, Jiajun Shi, Weihao Xuan, Jiaxing Huang, Shuang Luo, Fang Wu, Heli Qi, Qingcheng Zeng, Ziqi Ren, Jialiang Gao, Jindi Lv, Junjie Wang, Aosong Feng, Heng Zhou, Wangchunshu Zhou, Zhenfei Yin, Wenlong Zhang, Guohao Li, Wenhao Yu, Irene Li, Lei Ma, Lei Bai, Qunshu Lin, Mingli Song, Dacheng Tao",
        venue: "arXiv preprint arXiv:2508.04026, 2025",
        arxiv: "https://arxiv.org/abs/2508.04026",
        code: "https://github.com/VeriGUI-Team/VeriGUI",
        data: "https://huggingface.co/datasets/2077AIDataFoundation/VeriGUI",
        image: "assets/publications/verigui.webp"
    },
    {
        title: "SeRL: Self-Play Reinforcement Learning for Large Language Models with Limited Data",
        authors: "Wenkai Fang, Shunyu Liu, Yang Zhou, Kongcheng Zhang, Tongya Zheng, Kaixuan Chen, Mingli Song, Dacheng Tao",
        venue: "Conference on Neural Information Processing Systems (<strong>NeurIPS</strong>), 2025",
        arxiv: "https://arxiv.org/abs/2505.20347",
        code: "https://github.com/wantbook-book/SeRL",
        image: "assets/publications/serl.webp"
    },
    {
        title: "A Survey of Direct Preference Optimization",
        authors: "Shunyu Liu, Wenkai Fang, Zetian Hu, Junjie Zhang, Yang Zhou, Kongcheng Zhang, Rongcheng Tu, Ting-En Lin, Fei Huang, Mingli Song, Yongbin Li, Dacheng Tao",
        venue: "arXiv preprint arXiv:2503.11701, 2025",
        arxiv: "https://arxiv.org/abs/2503.11701",
        code: "https://github.com/liushunyu/awesome-direct-preference-optimization",
        image: "assets/publications/dpo-survey.webp"
    },
    {
        title: "A Survey on Explainable Reinforcement Learning: Concepts, Algorithms, Challenges",
        authors: "Yunpeng Qing, Shunyu Liu, Jie Song, Yang Zhou, Kaixuan Chen, Huiqiong Wang, Mingli Song",
        venue: "arXiv preprint arXiv:2211.06665, 2022",
        arxiv: "https://arxiv.org/abs/2211.06665",
        code: "https://github.com/Plankson/awesome-explainable-reinforcement-learning",
        image: "assets/publications/xrl-survey.webp"
    }
];

// Function to render publications
function renderPublications() {
    const publicationsContainer = document.getElementById('publications-list');
    if (!publicationsContainer) return;
    
    let html = '';
    publications.forEach(pub => {
        // Highlight Yang Zhou's name with bold and underline
        const highlightedAuthors = pub.authors.replace(/Yang Zhou/g, '<strong><u>Yang Zhou</u></strong>');
        
        const paperUrl = pub.arxiv || pub.openreview;
        const titleMarkup = paperUrl
            ? `<a class="publication-title" href="${paperUrl}" target="_blank" rel="noopener"><strong>${pub.title}</strong></a>`
            : `<span class="publication-title"><strong>${pub.title}</strong></span>`;

        const imageMarkup = pub.image
            ? `<a class="publication-figure-link" href="${paperUrl || pub.image}" target="_blank" rel="noopener" aria-label="View ${pub.title}">
                    <img class="publication-figure" src="${pub.image}" alt="Method overview for ${pub.title}" loading="lazy" decoding="async" />
               </a>`
            : '';

        html += `
            <li class="publication-card">
                ${imageMarkup}
                <div class="publication-content">
                    ${titleMarkup}
                    <div class="publication-authors">${highlightedAuthors}</div>
                    <div class="publication-venue">${pub.venue}</div>
                `;
        
        const links = [];

        if (pub.openreview) {
            links.push(`<a class="publication-link" href="${pub.openreview}" target="_blank" rel="noopener">OpenReview</a>`);
        }

        if (pub.arxiv) {
            links.push(`<a class="publication-link" href="${pub.arxiv}" target="_blank" rel="noopener">arXiv</a>`);
        }
        
        if (pub.project) {
            links.push(`<a class="publication-link" href="${pub.project}" target="_blank" rel="noopener">Project Page</a>`);
        }

        if (pub.code) {
            links.push(`<a class="publication-link" href="${pub.code}" target="_blank" rel="noopener">Code</a>`);
        }
        
        if (pub.data) {
            links.push(`<a class="publication-link" href="${pub.data}" target="_blank" rel="noopener">Data</a>`);
        }
        
        if (links.length > 0) {
            html += `<div class="publication-links">${links.join('')}</div>`;
        }
        
        html += `
                </div>
            </li>
        `;
    });
    
    publicationsContainer.innerHTML = html;
}

// Load publications when DOM is ready
document.addEventListener('DOMContentLoaded', renderPublications);
