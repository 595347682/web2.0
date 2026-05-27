// 辅助函数：安全获取 Lark Tenant Access Token
async function getLarkTenantToken() {
    const res = await fetch('https://open.larksuite.com/open-apis/auth/v3/tenant_access_token/internal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
            app_id: process.env.LARK_APP_ID,
            app_secret: process.env.LARK_APP_SECRET,
        }),
    });
    const data = await res.json();
    if (data.code !== 0) throw new Error(`Token Error: ${data.msg}`);
    return data.tenant_access_token;
}

// 🌐 核心字典：翻译
const valueMap = {
    'forum_meeting': '参加中关村论坛会议', 'innovation_competition': '参加国际前沿科技创新大赛', 'industry_matchmaking': '产业对接', 'capital_incubation': '资本培育', 'technology_trading': '技术交易',
    'ai': '人工智能', 'embodied_ai': '具身智能', 'ic': '集成电路', 'biomed': '生物医药', 'medical_device': '医疗器械', 'smart_manufacturing': '智能制造', 'new_materials': '新材料', 'new_energy': '新能源', 'commercial_space': '商业航天', 'low_altitude': '低空经济',
    'it': '信息技术', 'biotech': '生物技术', 'energy_storage': '新能源与储能技术', 'materials': '新材料与超材料技术', 'manufacturing_robot': '高端制造与机器人', 'brain_ai': '脑科学与类脑智能', 'network_security': '未来网络与信息安全', 'space': '航天技术', 'aviation': '航空技术', 'marine': '海洋技术', 'space_deepsea': '空天与深海技术', 'green': '绿色低碳与负碳技术',
    'observe': '前期观望与调研', 'preparation': '筹备落地中', 'established': '已在当地设立主体',
    'market': '“看不清”市场', 'resources': '“找不到”资源', 'landing': '“落不下”业务', 'report_only': '仅获取深度行业智库报告',
    'culture': '中日职场文化差异大', 'adapt': '新人/外派员工难以快速适应', 'training': '缺乏体系化实战培训',
    'awareness': '职业认知与社会人意识', 'etiquette': '日本职场职业礼仪', 'communication': '职场沟通与执行能力', 'visit': '企业参访与实践内化',
    '1-5': '1-5人', '6-15': '6-15人', '15+': '15人以上', 'unknown': '暂不确定/仅咨询',
    '1m': '1个月内', '3m': '3个月内', 'plan': '仅做前期规划', 'other': '其他'
};

function translate(val, otherVal) {
    if (!val || (Array.isArray(val) && val.length === 0)) return '未填写';
    if (Array.isArray(val)) {
        return val.map(v => v === 'other' ? `其他: ${otherVal || ''}` : (valueMap[v] || v)).join('，');
    }
    if (val === 'other') return `其他: ${otherVal || ''}`;
    return valueMap[val] || val;
}

// 🎯 核心映射工厂：全面适配您统一修改后的精简字段（所属、联系方式等）
function getTableConfigAndFields(configKey, data) {
    const submitTime = new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Tokyo' });
    
    // 1. 论坛及代表团对接 (Forum)
    if (configKey === 'delegation' || configKey === 'forum') {
        return {
            title: "论坛及代表团对接",
            tableId: process.env.LARK_TABLE_ID_DELEGATION,
            fields: {
                "姓名": data?.contact_info?.name || '未填写',
                "所属": data?.contact_info?.organization || '未填写',
                "职务": data?.contact_info?.position || '未填写',
                "联系方式": data?.contact_info?.phone || '未填写',
                "业务介绍链接": data?.contact_info?.attachment || '未填写',
                "产业赛道": translate(data?.industry_track, data?.industry_track_other),
                "参与路径": translate(data?.participation_paths, data?.participation_paths_other),
                "提交时间": submitTime
            }
        };
    }
    
    // 2. 企业咨询服务 (Consulting)
    if (configKey === 'consulting') {
        return {
            title: "企业咨询服务",
            tableId: process.env.LARK_TABLE_ID_CONSULTING,
            fields: {
                "姓名": data?.contact?.name || '未填写',
                "所属": data?.contact?.company || '未填写',
                "职务": data?.contact?.position || '未填写',
                "联系方式": data?.contact?.contact || '未填写',
                "业务介绍链接": data?.contact?.attachment || '未填写',
                "海外阶段": translate(data?.stage, data?.stage_other),
                "核心痛点": translate(data?.pain_points, data?.pain_points_other),
                "产业赛道": translate(data?.industry_track, data?.industry_track_other),
                "提交时间": submitTime
            }
        };
    }

    // 3. 国际化人才培育 (Talent)
    if (configKey === 'talent') {
        return {
            title: "国际化人才培育",
            tableId: process.env.LARK_TABLE_ID_TALENT,
            fields: {
                "称呼": data?.contact?.name || '未填写',
                "所属": data?.contact?.organization || '未填写',
                "职务": data?.contact?.position || '未填写',
                "联系方式": data?.contact?.contact || '未填写',
                "痛点挑战": translate(data?.pain_point, data?.pain_point_other),
                "侧重模块": translate(data?.modules, data?.modules_other),
                "参训规模": translate(data?.scale_time?.scale),
                "计划时间": translate(data?.scale_time?.timeline),
                "提交时间": submitTime
            }
        };
    }

    throw new Error('未知的表单类型 (Invalid configKey)');
}

export default async function handler(req, res) {
    if (req.method !== 'POST') return res.status(405).json({ message: 'Method Not Allowed' });

    try {
        const { configKey, answers: data } = req.body;
        const tenantAccessToken = await getLarkTenantToken();
        const { title, tableId, fields } = getTableConfigAndFields(configKey, data);

        if (!tableId) throw new Error(`未在环境变量中配置 ${configKey} 对应的 Table ID`);

        const bitableRes = await fetch(`https://open.larksuite.com/open-apis/bitable/v1/apps/${process.env.LARK_BITABLE_APP_TOKEN}/tables/${tableId}/records`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${tenantAccessToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ fields }),
        });
        const bitableData = await bitableRes.json();
        
        if (bitableData.code !== 0) {
            throw new Error(`飞书表格字段不匹配 (Bitable Error: ${bitableData.msg})。请检查飞书表格列名是否与代码完全一致。`);
        }

        // 智能提取通用字段发群通知
        const clientName = fields['姓名'] || fields['称呼'] || '未知客户';
        const clientOrg = fields['所属'] || '未知机构';
        
        await fetch('https://open.larksuite.com/open-apis/im/v1/messages?receive_id_type=chat_id', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${tenantAccessToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                receive_id: process.env.LARK_TARGET_GROUP_ID,
                msg_type: 'text',
                content: JSON.stringify({
                    text: `🚨 [官网新线索：${title}]\n👤 客户：${clientName}\n🏢 所属：${clientOrg}\n📝 详情已自动录入对应多维表格，请及时跟进处理！`
                })
            }),
        });

        res.status(200).json({ success: true, message: '数据已精准分发至对应表格并完成群提醒！' });

    } catch (error) {
        console.error('Lark API Error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
}