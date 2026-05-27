import React from 'react';

// ==========================================
// 👑 核心：统一定义极简扁平化 SVG 图标组件
// ==========================================
const SvgIcon = ({ children }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="20" 
        height="20" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        style={{ flexShrink: 0 }}
    >
        {children}
    </svg>
);

const IconBuilding = <SvgIcon><path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7-3 7 3"/><path d="M4 10v11"/><path d="M20 10v11"/><path d="M8 14v3"/><path d="M12 14v3"/><path d="M16 14v3"/></SvgIcon>;
const IconAward = <SvgIcon><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></SvgIcon>;
const IconLink = <SvgIcon><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></SvgIcon>;
const IconBriefcase = <SvgIcon><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></SvgIcon>;
const IconRepeat = <SvgIcon><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></SvgIcon>;

const IconSearch = <SvgIcon><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></SvgIcon>;
const IconSettings = <SvgIcon><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></SvgIcon>;
const IconMapPin = <SvgIcon><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></SvgIcon>;
const IconBook = <SvgIcon><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></SvgIcon>;

const IconUserCheck = <SvgIcon><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></SvgIcon>;
const IconUser = <SvgIcon><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></SvgIcon>;
const IconMessage = <SvgIcon><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></SvgIcon>;

export function getForumFormConfig(lang) {
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    return {
        title: isEn ? 'Zhongguancun Forum Service' : isJa ? '中関村フォーラムサービス' : '服务中关村论坛',
        subtitle: isEn ? 'Connect with the Zhongguancun Forum and access innovation resources.' : isJa ? '中関村フォーラムとつながり、イノベーション資源へアクセスします。' : '连接中关村论坛，获取创新资源与合作机会。',
        steps: [
            {
                key: 'participation_paths',
                title: isEn ? 'Participation Path' : isJa ? '参加経路' : '意向参与路径',
                question: isEn ? 'Based on national-level innovation platform resources, which form of connection do you hope to establish with us? (Multiple Selection)' : isJa ? '国家級イノベーションプラットフォーム資源を活用し、どのような形で私たちとつながりたいですか？（複数選択可）' : '依托国家级科创平台资源，您最希望通过哪种形式与我们链接？（多选）',
                type: 'multi',
                options: [
                    { value: 'forum_meeting', icon: IconBuilding, label: isEn ? 'Attend 2027 ZGC Forum' : isJa ? '2027中関村フォーラム会議に参加' : '参加2027年中关村论坛会议' },
                    { value: 'innovation_competition', icon: IconAward, label: isEn ? 'Join international frontier technology innovation competitions' : isJa ? '国際先端技術イノベーション大会に参加' : '参加国际前沿科技创新大赛' },
                    { value: 'industry_matchmaking', icon: IconLink, label: isEn ? 'Industry matchmaking' : isJa ? '産業マッチング' : '产业对接' },
                    { value: 'capital_incubation', icon: IconBriefcase, label: isEn ? 'Capital incubation' : isJa ? '資本育成' : '资本培育' },
                    { value: 'technology_trading', icon: IconRepeat, label: isEn ? 'Technology trading' : isJa ? '技術取引' : '技术交易' },
                    { value: 'corporate_visit', icon: IconMapPin, label: isEn ? ' Industry-Academia-Research Ecosystem Visit' : isJa ? '産学研エコシステム視察' : '产学研生态参访' },
                ]
            },
            {
                key: 'industry_track',
                title: isEn ? 'Precise Matching' : isJa ? '精密マッチング' : '精准匹配',
                question: isEn ? 'Which industry track does your company or project belong to?' : isJa ? '御社またはプロジェクトはどの産業分野に属していますか？' : '您的企业或项目属于哪个产业赛道？',
                type: 'single',
                allowOther: true, // 🚨 修复点：允许弹出“其他”填空框
                options: [
                    { value: 'ai', label: isEn ? 'Artificial Intelligence' : isJa ? '人工知能' : '人工智能：涵盖大模型、光子计算、可信AI等细分赛道。' },
                    { value: 'embodied_ai', label: isEn ? 'Embodied Intelligence' : isJa ? '具現化知能' : '具身智能：涵盖机器人硬件攻关、场景落地应用等。' },
                    { value: 'ic', label: isEn ? 'Integrated Circuits' : isJa ? '集積回路' : '集成电路：涵盖半导体材料、EDA、高端芯片设计、设备与制造等。' },
                    { value: 'biomed', label: isEn ? 'Biomedicine' : isJa ? 'バイオ医薬' : '生物医药：涵盖合成生物、基因治疗、创新药研发等。' },
                    { value: 'medical_device', label: isEn ? 'Medical Devices' : isJa ? '医療機器' : '医疗器械：涵盖脑机接口、手术机器人、激光质子刀等。' },
                    { value: 'smart_manufacturing', label: isEn ? 'Smart Manufacturing' : isJa ? 'スマート製造' : '智能制造：涵盖智能装备、数智化赋能技术等。' },
                    { value: 'new_materials', label: isEn ? 'New Materials' : isJa ? '新素材' : '新材料：涵盖低成本、智能化与多功能集成的前沿材料。' },
                    { value: 'new_energy', label: isEn ? 'New Energy' : isJa ? '新エネルギー' : '新能源：涵盖氢储能等重构能源生态的创新技术。' },
                    { value: 'commercial_space', label: isEn ? 'Commercial Space' : isJa ? '商業宇宙' : '商业航天：涵盖商业卫星、运载火箭等低成本与可靠性技术。' },
                    { value: 'low_altitude', label: isEn ? 'Low-altitude Economy' : isJa ? '低空経済' : '低空经济：涵盖无人机及低空飞行器等相关技术。' },
                    { value: 'other', label: isEn ? 'Other' : isJa ? 'その他' : '其他' }
                ]
            },
            {
                key: 'contact_info',
                title: isEn ? 'Contact Information' : isJa ? '連絡先' : '留资',
                question: isEn ? 'Please fill in your contact details. Our specialist will contact you within 2 business days.' : isJa ? '連絡先をご記入ください。担当者が2営業日以内にご連絡します。' : '请填写您的联系方式，我们的专员将在2个工作日内与您取得联系。',
                type: 'fields',
                fields: [
                    { key: 'name', label: isEn ? 'Name' : isJa ? 'お名前' : '姓名', type: 'text' },
                    { key: 'organization', label: isEn ? 'Affiliation' : isJa ? '所属' : '所属', type: 'text' },
                    { key: 'position', label: isEn ? 'Position' : isJa ? '役職' : '职务', type: 'text' },
                    { key: 'phone', label: isEn ? 'Contact details' : isJa ? '連絡先' : '联系方式', type: 'text' },
                    { key: 'attachment', label: isEn ? 'Business Profile Link' : isJa ? '事業紹介リンク' : '业务介绍链接', type: 'text' } // 修复点：规避文件上传报错
                ]
            }
        ]
    };
}

export function getConsultingFormConfig(lang) {
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    return {
        title: isEn ? 'Enterprise Consulting' : isJa ? '企業コンサルティング' : '企业咨询',
        subtitle: isEn ? 'Cross-border industrial innovation consulting and resource allocation service.' : isJa ? '日中産業イノベーションコンサルティングと資源配置サービス。' : '中日产业创新咨询与资源配置服务。',
        steps: [
            {
                key: 'stage',
                title: isEn ? 'Market Entry Stage' : isJa ? '進出段階' : '海外拓展阶段定位',
                question: isEn ? 'Which stage is your company currently in for exploring the China-Japan market?' : isJa ? '御社は現在どの段階にありますか？' : '您的企业目前处于开拓海外市场的哪个阶段？',
                type: 'single',
                options: [
                    { value: 'observe', icon: IconSearch, label: isEn ? 'Early observation' : isJa ? '初期観察・調査' : '前期观望与调研：评估市场潜力，尚未有明确动作' },
                    { value: 'preparation', icon: IconSettings, label: isEn ? 'Preparing to launch' : isJa ? '立ち上げ準備中' : '筹备落地中：正在寻找合作伙伴、办公地或对接资源' },
                    { value: 'established', icon: IconMapPin, label: isEn ? 'Already established locally' : isJa ? '現地法人設立済み' : '已在当地设立主体：需要突破业务瓶颈、拓展深度合作或品牌重塑' }
                ]
            },
            {
                key: 'pain_points',
                title: isEn ? 'Tell Us What You Are Looking For' : isJa ? 'ご相談内容をお聞かせください' : '告诉我们您在寻找什么',
                question: isEn ? 'Facing an unfamiliar overseas market, which issues do you most want Zhongguancun to help solve? (Multiple Selection)' : isJa ? '不慣れな海外市場に対して、中関村に最も解決してほしい課題は何ですか？（複数選択可）' : '面对陌生的海外市场，您目前最希望中关村为您解决哪些难题？(多选)',
                type: 'multi',
                options: [
                    { value: 'market', icon: IconSearch, label: isEn ? '“Cannot see clearly” the market' : isJa ? '市場が「見えない」' : '“看不清”市场：需要宏观政策解读、竞品分析与可行性验证' },
                    { value: 'resources', icon: IconLink, label: isEn ? '“Cannot find” resources' : isJa ? '資源が「見つからない」' : '“找不到”资源：需要精准链接东大、JST等顶尖科研源头及上下游企业' },
                    { value: 'landing', icon: IconBuilding, label: isEn ? '“Cannot land” business' : isJa ? '事業が「着地しない」' : '“落不下”业务：需要实体注册、选址、财税法务及本土化运营支持' },
                    { value: 'report_only', icon: IconBook, label: isEn ? 'Only obtain the in-depth industry think tank report' : isJa ? '業界レポートのみ取得したい' : '仅获取深度行业智库报告' }
                ]
            },
            {
                key: 'industry_track',
                title: isEn ? 'Industry Track' : isJa ? '産業分野' : '精准产业匹配',
                question: isEn ? 'Which sector does your company/organization focus on?' : isJa ? '御社・団体はどの分野を重点にしていますか？' : '您的企业/机构深耕哪个赛道？',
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
                title: isEn ? 'Contact Information' : isJa ? '連絡先' : '留资',
                question: isEn ? 'Thank you for your feedback. Please leave your contact information and our consultant will contact you as soon as possible.' : isJa ? 'フィードバックありがとうございます！連絡先をご記入いただければ、弊社の専門コンサルタントよりご連絡させていただきます。' : '感谢您的反馈！请留下您的接收邮箱，我们的资深产业顾问将尽快与您取得联系。',
                type: 'fields',
                fields: [
                    { key: 'name', label: isEn ? 'Name' : isJa ? '氏名' : '姓名', type: 'text' },
                    { key: 'company', label: isEn ? 'Affiliation' : isJa ? '所属' : '所属', type: 'text' },
                    { key: 'position', label: isEn ? 'Position' : isJa ? '役職' : '职务', type: 'text' },
                    { key: 'contact', label: isEn ? 'Contact details' : isJa ? '連絡先' : '联系方式', type: 'text' },
                    { key: 'attachment', label: isEn ? 'Business Profile Link' : isJa ? '事業紹介リンク' : '业务介绍链接', type: 'text' }
                ]
            }
        ]
    };
}

export function getTalentFormConfig(lang) {
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    return {
        title: isEn ? 'International Talent Development' : isJa ? '国際化人材育成' : '国际化人才培育',
        subtitle: isEn ? 'Customized training for cross-cultural communication, business etiquette, and company visits.' : isJa ? '異文化コミュニケーション、ビジネスマナー、企業訪問を含むカスタマイズ研修。' : '开展国际化人才培育工程，提供涵盖职业礼仪、商务沟通与企业参访的定制化培训。',
        steps: [
            {
                key: 'pain_point',
                title: isEn ? 'Tell Us What You Are Looking For' : isJa ? 'ご相談内容をお聞かせください' : '告诉我们您在寻找什么',
                question: isEn ? 'What is the biggest challenge you face when building or managing a cross-border / Japan-based team?' : isJa ? '国際チームまたは日本現地チームを構築・管理する際の最大の課題は何ですか？' : '在建立或管理跨国/日本本土团队时，您目前面临的最大挑战是什么？',
                type: 'single',
                allowOther: true, // 🚨 修复点：允许弹出“其他”填空框
                options: [
                    { value: 'culture', label: isEn ? 'Large cultural differences' : isJa ? '文化差が大きく' : '中日职场文化差异大，沟通成本高' },
                    { value: 'adapt', label: isEn ? 'New hires struggle to adapt' : isJa ? '適応しづらい' : '新人/外派员工难以快速适应日本商业规则' },
                    { value: 'training', label: isEn ? 'Lack of systematic training' : isJa ? '研修が不足' : '缺乏体系化实战培训' },
                    { value: 'other', label: isEn ? 'Other (Please briefly notice)' : isJa ? 'その他' : '其他（请简述）' }
                ]
            },
            {
                key: 'modules',
                title: isEn ? 'Training Modules' : isJa ? '研修モジュール' : '定制化模块选择',
                question: isEn ? 'Which core modules would you like to focus on? (Multiple Selection)' : isJa ? 'どのモジュールを重視しますか？（複数選択可）' : '您希望培训侧重哪些模块？（多选）',
                type: 'multi',
                options: [
                    { value: 'awareness', icon: IconUserCheck, label: isEn ? 'Professional awareness' : isJa ? '職業認識と社会人意識' : '职业认知与社会人意识' },
                    { value: 'etiquette', icon: IconUser, label: isEn ? 'Japanese workplace etiquette' : isJa ? '日本職場のビジネスマナー' : '日本职场职业礼仪' },
                    { value: 'communication', icon: IconMessage, label: isEn ? 'Work communication' : isJa ? '職場コミュニケーション' : '职场沟通与执行能力' },
                    { value: 'visit', icon: IconBuilding, label: isEn ? 'Company visits' : isJa ? '企業訪問と実践内化' : '企业参访与实践内化' }
                ]
            },
            {
                key: 'scale_time',
                title: isEn ? 'Training Scale & Timeline' : isJa ? '研修規模と開始時期' : '研修规模与阶段',
                question: isEn ? 'How is the size and when do you plan to start?' : isJa ? '規模と開始予定時期は？' : '目前的参训规模与计划开启时间是？',
                type: 'fields',
                fields: [
                    {
                        key: 'scale',
                        label: isEn ? 'Scale' : isJa ? '規模' : '参训规模', // 顺手把表单显示的文字改得更严谨
                        type: 'select',
                        options: [
                            { value: '1-5', label: '1-5人' },
                            { value: '6-15', label: '6-15人' },
                            { value: '15+', label: '15人以上' },
                            { value: 'unknown', label: isEn ? 'Not sure yet' : isJa ? '未定、まずは相談' : '暂不确定，仅咨询' }
                        ]
                    },
                    {
                        key: 'timeline',
                        label: isEn ? 'Timeline' : isJa ? '開始時期' : '计划时间',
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
                title: isEn ? 'Contact Information' : isJa ? '連絡先' : '留资',
                question: isEn ? 'Please leave your contact information.' : isJa ? '連絡先をご記入ください。' : '感谢您的分享。我们的人才发展专家将为您匹配最合适的培育方案。请留下您的联系方式以便接收专属规划。',
                type: 'fields',
                fields: [
                    { key: 'name', label: isEn ? 'Name' : isJa ? '氏名' : '称呼', type: 'text' },
                    { key: 'organization', label: isEn ? 'Affiliation' : isJa ? '所属' : '所属', type: 'text' },
                      { key: 'position', label: isEn ? 'Position' : isJa ? '役職' : '职务', type: 'text' },
                    { key: 'contact', label: isEn ? 'Contact details' : isJa ? '連絡先' : '联系方式', type: 'text' }
                ]
            }
        ]
    };
}