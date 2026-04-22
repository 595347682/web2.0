export function getForumFormConfig(lang) {
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    return {
        title: isEn
            ? 'Zhongguancun Forum Service'
            : isJa
                ? '中関村フォーラムサービス'
                : '服务中关村论坛',
        subtitle: isEn
            ? 'Connect with the Zhongguancun Forum and access innovation resources.'
            : isJa
                ? '中関村フォーラムとつながり、イノベーション資源へアクセスします。'
                : '连接中关村论坛，获取创新资源与合作机会。',
        steps: [
            {
                key: 'participation_paths',
                title: isEn ? 'Participation Path' : isJa ? '参加経路' : '意向参与路径',
                question: isEn
                    ? 'Based on national-level innovation platform resources, which form of connection do you hope to establish with us?'
                    : isJa
                        ? '国家級イノベーションプラットフォーム資源を活用し、どのような形で私たちとつながりたいですか？'
                        : '依托国家级科创平台资源，您最希望通过哪种形式与我们链接？',
                type: 'multi',
                options: [
                    {
                        value: 'forum_meeting',
                        icon: '🏛️',
                        label: isEn ? 'Attend Zhongguancun Forum sessions' : isJa ? '中関村フォーラム会議に参加' : '参加中关村论坛会议'
                    },
                    {
                        value: 'innovation_competition',
                        icon: '🏅',
                        label: isEn ? 'Join international frontier technology innovation competitions' : isJa ? '国際先端技術イノベーション大会に参加' : '参加国际前沿科技创新大赛'
                    },
                    {
                        value: 'industry_matchmaking',
                        icon: '🤝',
                        label: isEn ? 'Industry matchmaking' : isJa ? '産業マッチング' : '产业对接'
                    },
                    {
                        value: 'capital_incubation',
                        icon: '💰',
                        label: isEn ? 'Capital incubation' : isJa ? '資本育成' : '资本培育'
                    },
                    {
                        value: 'technology_trading',
                        icon: '🔁',
                        label: isEn ? 'Technology trading' : isJa ? '技術取引' : '技术交易'
                    }
                ]
            },
            {
                key: 'industry_track',
                title: isEn ? 'Precise Matching' : isJa ? '精密マッチング' : '精准匹配',
                question: isEn
                    ? 'Which industry track does your company or project belong to?'
                    : isJa
                        ? '御社またはプロジェクトはどの産業分野に属していますか？'
                        : '您的企业或项目属于哪个产业赛道？',
                type: 'single',
                options: [
                    {
                        value: 'ai',
                        label: isEn
                            ? 'Artificial Intelligence: large models, photonic computing, trustworthy AI'
                            : isJa
                                ? '人工知能：大規模モデル、フォトニックコンピューティング、信頼できるAI'
                                : '人工智能：涵盖大模型、光子计算、可信AI等细分赛道。'
                    },
                    {
                        value: 'embodied_ai',
                        label: isEn
                            ? 'Embodied Intelligence: robot hardware, scenario deployment'
                            : isJa
                                ? '具現化知能：ロボットハードウェア、シナリオ展開'
                                : '具身智能：涵盖机器人硬件攻关、场景落地应用等。'
                    },
                    {
                        value: 'ic',
                        label: isEn
                            ? 'Integrated Circuits: semiconductor materials, EDA, chip design, manufacturing'
                            : isJa
                                ? '集積回路：半導体材料、EDA、チップ設計、製造'
                                : '集成电路：涵盖半导体材料、EDA、高端芯片设计、设备与制造等。'
                    },
                    {
                        value: 'biomed',
                        label: isEn
                            ? 'Biomedicine: synthetic biology, gene therapy, innovative drug R&D'
                            : isJa
                                ? 'バイオ医薬：合成生物学、遺伝子治療、新薬開発'
                                : '生物医药：涵盖合成生物、基因治疗、创新药研发等。'
                    },
                    {
                        value: 'medical_device',
                        label: isEn
                            ? 'Medical Devices: brain-computer interface, surgical robots, laser/proton knife'
                            : isJa
                                ? '医療機器：BCI、手術ロボット、レーザー・陽子線治療装置'
                                : '医疗器械：涵盖脑机接口、手术机器人、激光质子刀等。'
                    },
                    {
                        value: 'smart_manufacturing',
                        label: isEn
                            ? 'Smart Manufacturing: intelligent equipment, digital empowerment'
                            : isJa
                                ? 'スマート製造：知能設備、デジタル化支援技術'
                                : '智能制造：涵盖智能装备、数智化赋能技术等。'
                    },
                    {
                        value: 'new_materials',
                        label: isEn
                            ? 'New Materials: low-cost, intelligent, multifunctional frontier materials'
                            : isJa
                                ? '新素材：低コスト、知能化、多機能統合の先端材料'
                                : '新材料：涵盖低成本、智能化与多功能集成的前沿材料。'
                    },
                    {
                        value: 'new_energy',
                        label: isEn
                            ? 'New Energy: hydrogen storage and innovative energy ecosystem'
                            : isJa
                                ? '新エネルギー：水素貯蔵などのエネルギー革新'
                                : '新能源：涵盖氢储能等重构能源生态的创新技术。'
                    },
                    {
                        value: 'commercial_space',
                        label: isEn
                            ? 'Commercial Space: satellites, launch vehicles, low-cost reliability'
                            : isJa
                                ? '商業宇宙：商業衛星、ロケット'
                                : '商业航天：涵盖商业卫星、运载火箭等低成本与可靠性技术。'
                    },
                    {
                        value: 'low_altitude',
                        label: isEn
                            ? 'Low-altitude Economy: drones and low-altitude aircraft'
                            : isJa
                                ? '低空経済：ドローン、低空飛行体'
                                : '低空经济：涵盖无人机及低空飞行器等相关技术。'
                    },
                    {
                        value: 'other',
                        label: isEn ? 'Other' : isJa ? 'その他' : '其他'
                    }
                ]
            },
            {
                key: 'contact_info',
                title: isEn ? 'Contact Information & Qualification Review' : isJa ? '連絡先と資格確認' : '留资与资质审核',
                question: isEn
                    ? 'Please fill in your contact details. Our specialist will contact you within 2 business days.'
                    : isJa
                        ? '連絡先をご記入ください。担当者が2営業日以内にご連絡します。'
                        : '请填写您的联系方式，我们的专员将在2个工作日内与您取得联系。',
                type: 'fields',
                fields: [
                    { key: 'name', label: isEn ? 'Name' : isJa ? 'お名前' : '姓名', type: 'text' },
                    { key: 'position', label: isEn ? 'Position' : isJa ? '役職' : '职务', type: 'text' },
                    { key: 'organization', label: isEn ? 'Company / Organization' : isJa ? '会社名 / 組織名' : '公司名称/机构名称', type: 'text' },
                    { key: 'position_again', label: isEn ? 'Title' : isJa ? '職務' : '职务', type: 'text' },
                    { key: 'phone', label: isEn ? 'Phone' : isJa ? '電話番号' : '联系电话', type: 'tel' },
                    { key: 'email', label: isEn ? 'Email' : isJa ? 'メール' : '邮箱', type: 'email' },
                    { key: 'attachment', label: isEn ? 'Upload BP / Company Profile' : isJa ? 'BP / 会社紹介をアップロード' : '上传BP或公司介绍', type: 'file' }
                ]
            }
        ]
    };
}

export function getConsultingFormConfig(lang) {
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    return {
        title: isEn
            ? 'Enterprise Consulting'
            : isJa
                ? '企業コンサルティング'
                : '企业咨询',
        subtitle: isEn
            ? 'Cross-border industrial innovation consulting and resource allocation service.'
            : isJa
                ? '日中産業イノベーションコンサルティングと資源配置サービス。'
                : '中日产业创新咨询与资源配置服务。',
        steps: [
            {
                key: 'stage',
                title: isEn ? 'Market Entry Stage' : isJa ? '進出段階' : '出海/入局阶段定位',
                question: isEn
                    ? 'Before downloading the in-depth industry report, which stage is your company currently in for exploring the China-Japan market?'
                    : isJa
                        ? '深掘り業界レポートの取得前に、御社は現在どの段階にありますか？'
                        : '获取深度行业研报前，请告诉我们，您的企业目前处于开拓中日市场的哪个阶段？',
                type: 'single',
                options: [
                    {
                        value: 'observe',
                        icon: '🔭',
                        label: isEn
                            ? 'Early observation and research: evaluating market potential, no clear action yet'
                            : isJa
                                ? '初期観察・調査：市場可能性を評価し、まだ明確な行動なし'
                                : '前期观望与调研：评估市场潜力，尚未有明确动作'
                    },
                    {
                        value: 'preparation',
                        icon: '🛠️',
                        label: isEn
                            ? 'Preparing to launch: seeking partners, office space, or resources'
                            : isJa
                                ? '立ち上げ準備中：パートナー、拠点、資源を探索中'
                                : '筹备落地中：正在寻找合作伙伴、办公地或对接资源'
                    },
                    {
                        value: 'established',
                        icon: '🏢',
                        label: isEn
                            ? 'Already established locally: need to break bottlenecks, expand cooperation, or rebrand'
                            : isJa
                                ? '現地法人設立済み：課題打破、深度連携、ブランド再構築が必要'
                                : '已在当地设立主体：需要突破业务瓶颈、拓展深度合作或品牌重塑'
                    }
                ]
            },
            {
                key: 'pain_points',
                title: isEn ? 'Needs Diagnosis' : isJa ? 'ニーズ診断' : '核心痛点与需求诊断',
                question: isEn
                    ? 'Facing an unfamiliar overseas market, which issues do you most want Zhongguancun to help solve?'
                    : isJa
                        ? '不慣れな海外市場に対して、中関村に最も解決してほしい課題は何ですか？'
                        : '面对陌生的海外市场，您目前最希望中关村为您解决哪些难题？',
                type: 'multi',
                options: [
                    {
                        value: 'market',
                        icon: '📊',
                        label: isEn
                            ? '“Cannot see clearly” the market: policy interpretation, competitor analysis, feasibility validation'
                            : isJa
                                ? '市場が「見えない」：政策解釈、競合分析、実現可能性検証'
                                : '“看不清”市场：需要宏观政策解读、竞品分析与可行性验证'
                    },
                    {
                        value: 'resources',
                        icon: '🔗',
                        label: isEn
                            ? '“Cannot find” resources: link to Tohoku Univ., JST and top upstream/downstream partners'
                            : isJa
                                ? '資源が「見つからない」：東大、JSTなどの研究源泉や上下流企業と接続したい'
                                : '“找不到”资源：需要精准链接东大、JST等顶尖科研源头及上下游企业'
                    },
                    {
                        value: 'landing',
                        icon: '🏠',
                        label: isEn
                            ? '“Cannot land” business: registration, location, finance, legal and local operation support'
                            : isJa
                                ? '事業が「着地しない」：設立、拠点、財務法務、ローカル運営支援が必要'
                                : '“落不下”业务：需要实体注册、选址、财税法务及本土化运营支持'
                    },
                    {
                        value: 'report_only',
                        icon: '📘',
                        label: isEn
                            ? 'Only obtain the in-depth industry think tank report'
                            : isJa
                                ? '業界レポートのみ取得したい'
                                : '仅获取深度行业智库报告'
                    }
                ]
            },
            {
                key: 'industry_track',
                title: isEn ? 'Industry Track' : isJa ? '産業分野' : '精准产业匹配',
                question: isEn
                    ? 'Which sector does your company/organization focus on?'
                    : isJa
                        ? '御社・団体はどの分野を重点にしていますか？'
                        : '您的企业/机构深耕哪个赛道？',
                type: 'single',
                options: [
                    { value: 'it', label: isEn ? 'Information Technology' : isJa ? '情報技術' : '信息技术' },
                    { value: 'biotech', label: isEn ? 'Biotechnology' : isJa ? 'バイオ技術' : '生物技术' },
                    { value: 'energy_storage', label: isEn ? 'New Energy & Energy Storage' : isJa ? '新エネルギーと蓄エネ技術' : '新能源与储能技术' },
                    { value: 'materials', label: isEn ? 'New Materials & Metamaterials' : isJa ? '新素材とメタマテリアル技術' : '新材料与超材料技术' },
                    { value: 'manufacturing_robot', label: isEn ? 'Advanced Manufacturing & Robotics' : isJa ? '先端製造とロボティクス' : '高端制造与机器人' },
                    { value: 'brain_ai', label: isEn ? 'Brain Science & Brain-inspired AI' : isJa ? '脳科学と類脳知能' : '脑科学与类脑智能' },
                    { value: 'network_security', label: isEn ? 'Future Network & Information Security' : isJa ? '未来ネットワークと情報セキュリティ' : '未来网络与信息安全' },
                    { value: 'space', label: isEn ? 'Space Technology' : isJa ? '宇宙技術' : '航天技术' },
                    { value: 'aviation', label: isEn ? 'Aviation Technology' : isJa ? '航空技術' : '航空技术' },
                    { value: 'marine', label: isEn ? 'Marine Technology' : isJa ? '海洋技術' : '海洋技术' },
                    { value: 'space_deepsea', label: isEn ? 'Space & Deep-sea Technology' : isJa ? '宇宙・深海技術' : '空天与深海技术' },
                    { value: 'green', label: isEn ? 'Green, Low-carbon & Negative-carbon Technology' : isJa ? 'グリーン・低炭素・ネガティブカーボン技術' : '绿色低碳与负碳技术' }
                ]
            },
            {
                key: 'contact',
                title: isEn ? 'High-value Delivery & Contact' : isJa ? '高付加価値提供と連絡先' : '高价值交付与留资',
                question: isEn
                    ? 'Thank you for your feedback. Please leave your contact information. Our senior consultant will provide a free first consultation.'
                    : isJa
                        ? 'ご回答ありがとうございます。連絡先をご記入ください。専門コンサルタントが無料の初回相談をご案内します。'
                        : '感谢您的反馈！请留下您的接收邮箱，我们的资深产业顾问将同步为您提供一次免费的“出海可行性初次问诊”。',
                type: 'fields',
                fields: [
                    { key: 'name', label: isEn ? 'Name' : isJa ? '氏名' : '姓名', type: 'text' },
                    { key: 'company', label: isEn ? 'Company' : isJa ? '会社名' : '公司名称', type: 'text' },
                    { key: 'position', label: isEn ? 'Position' : isJa ? '役職' : '职务', type: 'text' },
                    { key: 'email', label: isEn ? 'Email' : isJa ? 'メール' : '邮箱', type: 'email' },
                    { key: 'contact', label: isEn ? 'Phone / WeChat' : isJa ? '電話 / WeChat' : '联系电话/微信号', type: 'text' }
                ]
            }
        ]
    };
}

export function getTalentFormConfig(lang) {
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    return {
        title: isEn
            ? 'International Talent Development'
            : isJa
                ? '国際化人材育成'
                : '国际化人才培育',
        subtitle: isEn
            ? 'Customized training for cross-cultural communication, business etiquette, and company visits.'
            : isJa
                ? '異文化コミュニケーション、ビジネスマナー、企業訪問を含むカスタマイズ研修。'
                : '开展国际化人才培育工程，提供涵盖职业礼仪、商务沟通与企业参访的定制化培训。',
        steps: [
            {
                key: 'pain_point',
                title: isEn ? 'Core Challenge' : isJa ? '主な課題' : '核心痛点识别',
                question: isEn
                    ? 'What is the biggest challenge you face when building or managing a cross-border / Japan-based team?'
                    : isJa
                        ? '国際チームまたは日本現地チームを構築・管理する際の最大の課題は何ですか？'
                        : '在建立或管理跨国/日本本土团队时，您目前面临的最大挑战是什么？',
                type: 'single',
                options: [
                    { value: 'culture', label: isEn ? 'Large cultural differences and high communication cost' : isJa ? '文化差が大きく、コミュニケーションコストが高い' : '中日职场文化差异大，沟通成本高' },
                    { value: 'adapt', label: isEn ? 'New hires / expatriates struggle to adapt to Japanese business rules' : isJa ? '新入社員や駐在員が日本の商習慣に早く適応しづらい' : '新人/外派员工难以快速适应日本商业规则' },
                    { value: 'training', label: isEn ? 'Lack of systematic etiquette and practical training' : isJa ? '体系的なビジネスマナーと実践研修が不足' : '缺乏体系化的商务礼仪与实战培训' },
                    { value: 'other', label: isEn ? 'Other (please describe)' : isJa ? 'その他（ご記入ください）' : '其他（请简述）' }
                ]
            },
            {
                key: 'modules',
                title: isEn ? 'Training Modules' : isJa ? '研修モジュール' : '定制化模块选择',
                question: isEn
                    ? 'To develop entry-level talent who can communicate smoothly from day one, which core modules would you like to focus on?'
                    : isJa
                        ? '入社直後から安定してコミュニケーションできる人材育成のため、どのモジュールを重視しますか？'
                        : '为企业培养入职即可稳定沟通的初级人才，您希望本次培训侧重哪些核心模块？',
                type: 'multi',
                options: [
                    { value: 'awareness', icon: '🎓', label: isEn ? 'Professional awareness & social-person mindset' : isJa ? '職業認識と社会人意識' : '职业认知与社会人意识（角色转变与规则认知）' },
                    { value: 'etiquette', icon: '🤵', label: isEn ? 'Japanese workplace etiquette' : isJa ? '日本職場のビジネスマナー' : '日本职场职业礼仪（第一印象、名片/拜访礼仪）' },
                    { value: 'communication', icon: '💬', label: isEn ? 'Work communication & execution' : isJa ? '職場コミュニケーションと実行力' : '职场沟通与执行能力（邮件/会议规范与进度汇报）' },
                    { value: 'visit', icon: '🏭', label: isEn ? 'Company visits & practical internalization' : isJa ? '企業訪問と実践内化' : '企业参访与实践内化（实地考察与环境观察）' }
                ]
            },
            {
                key: 'scale_time',
                title: isEn ? 'Training Scale & Timeline' : isJa ? '研修規模と開始時期' : '参训规模与阶段',
                question: isEn
                    ? 'What is your team size and when do you plan to start?'
                    : isJa
                        ? 'チーム規模と開始予定時期は？'
                        : '您的团队目前的参训规模与计划开启时间是？',
                type: 'fields',
                fields: [
                    {
                        key: 'scale',
                        label: isEn ? 'Scale' : isJa ? '規模' : '规模',
                        type: 'select',
                        options: [
                            { value: '1-5', label: '1-5人' },
                            { value: '6-15', label: '6-15人' },
                            { value: '15+', label: '15人以上' },
                            { value: 'unknown', label: isEn ? 'Not sure yet, just consulting' : isJa ? '未定、まずは相談' : '暂不确定，仅咨询' }
                        ]
                    },
                    {
                        key: 'timeline',
                        label: isEn ? 'Timeline' : isJa ? '開始時期' : '时间',
                        type: 'select',
                        options: [
                            { value: '1m', label: isEn ? 'Within 1 month' : isJa ? '1か月以内' : '1个月内' },
                            { value: '3m', label: isEn ? 'Within 3 months' : isJa ? '3か月以内' : '3个月内' },
                            { value: 'plan', label: isEn ? 'Planning stage only' : isJa ? '企画段階のみ' : '仅做前期规划' }
                        ]
                    }
                ]
            },
            {
                key: 'contact',
                title: isEn ? 'Contact for Custom Plan' : isJa ? '連絡先' : '留资转化',
                question: isEn
                    ? 'Please leave your contact information so our cross-cultural talent development expert can match the best plan for you.'
                    : isJa
                        ? '最適なプランをご案内するため、連絡先をご記入ください。'
                        : '感谢您的分享。我们的跨文化人才发展专家将为您匹配最合适的培育方案。请留下您的联系方式以便接收专属计划书。',
                type: 'fields',
                fields: [
                    { key: 'name', label: isEn ? 'Name' : isJa ? '氏名' : '称呼', type: 'text' },
                    { key: 'organization', label: isEn ? 'Organization' : isJa ? '所属' : '所属名称', type: 'text' },
                    { key: 'email', label: isEn ? 'Email' : isJa ? 'メール' : '邮箱', type: 'email' },
                    { key: 'contact', label: isEn ? 'WeChat / Phone' : isJa ? 'WeChat / 電話' : '微信号/电话', type: 'text' }
                ]
            }
        ]
    };
}
