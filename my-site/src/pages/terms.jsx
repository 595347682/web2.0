import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function TermsOfServicePage() {
    const { lang } = useLanguage();
    const isEn = lang === 'en';
    const isJa = lang === 'ja';

    return (
        <div style={{ backgroundColor: '#faf8f5', minHeight: '100vh', padding: '80px 24px', fontFamily: '"PingFang SC", "Microsoft YaHei", "Meiryo", sans-serif' }}>
            {/* 行政信笺风格的高级白色卡片容器 */}
            <div style={{ 
                maxWidth: '800px', 
                margin: '0 auto', 
                backgroundColor: '#ffffff', 
                padding: '60px 48px', 
                borderRadius: '16px', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.02)',
                color: '#334155'
            }}>

                {/* ==================== 1. 中文版服务条款 ==================== */}
                {!isEn && !isJa && (
                    <article style={{ lineHeight: '1.8', fontSize: '15px' }}>
                        <h1 style={{ color: '#0f172a', fontSize: '32px', fontWeight: '900', textAlign: 'center', marginBottom: '8px' }}>服务条款</h1>
                        <p style={{ color: '#64748b', fontSize: '14px', textAlign: 'center', marginBottom: '40px' }}>生效日期：2026年5月</p>
                        
                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>1. 接受条款</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            欢迎访问北京中关村日本驻在事务所（以下简称“本所”）官网。通过使用本网站、提交咨询表单、报名参加各类创新活动或使用我们的跨境对接服务，即表示您已阅读、理解并同意接受本服务条款的所有内容。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>2. 服务内容与定位</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            本所作为促进中日科技创新与跨国协同的商务枢纽，主要提供产业研究、科技投资信息对接、企业落地咨询及中关村论坛等国际活动的组织与报名通道。本网站及本所提供的一切信息、报告和推荐仅供商务交流参考，不构成任何实质性的法律意见、投资建议或商业担保。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>3. 用户行为与信息提交</h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>在使用本网站的表单系统时，您同意并承诺：</p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}>提供真实、准确、合法的个人及企业信息。</li>
                            <li style={{ color: '#475569' }}>提交的业务需求、商业计划书或技术说明不侵犯任何第三方的知识产权或商业秘密。</li>
                            <li style={{ color: '#475569' }}>不得利用本网站系统进行恶意攻击、注入脚本或提交虚假垃圾信息。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>4. 知识产权保护</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            本网站上发布的所有原创产业报告、专栏文章、设计版式、多媒体内容以及品牌标识，其知识产权均归属本所或相关权利人所有。未经本所明确书面授权，任何机构或个人不得用于商业目的的复制、传播或镜像。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>5. 免责声明与责任限制</h2>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>第三方行为免责：</strong>本所作为跨国对接桥梁，对于因第三方企业或生态合作伙伴的商业履约能力、技术真实性引发的任何商务纠纷，本所不承担法律连带责任。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>活动变动免责：</strong>针对由不可抗力（包括但不限于国际交通变动、政府管制、不可抗力自然灾害）导致的中关村论坛等相关活动延期、变动或取消，本所不承担额外的间接经济赔偿责任。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>6. 管辖法律与争议解决</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            本服务条款的解释、效力及纠纷解决均适用日本法律。因本网站服务引起的或与之相关的任何争议，双方应首先通过友好协商解决；协商不成的，应明确提交至日本东京地方裁判所作为第一审专属管辖法院。
                        </p>
                    </article>
                )}

                {/* ==================== 2. 英文版服务条款 ==================== */}
                {isEn && (
                    <article style={{ lineHeight: '1.8', fontSize: '15px' }}>
                        <h1 style={{ color: '#0f172a', fontSize: '32px', fontWeight: '900', textAlign: 'center', marginBottom: '8px' }}>Terms of Service</h1>
                        <p style={{ color: '#64748b', fontSize: '14px', textAlign: 'center', marginBottom: '40px' }}>Effective Date: May 2026</p>
                        
                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>1. Acceptance of Terms</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            Welcome to the official website of the Zhongguancun Science Park Representative Office in Japan ("ZGC Japan"). By accessing this website, submitting inquiry forms, or using our cross-border matchmaking and event registration services, you acknowledge that you have read, understood, and agreed to be bound by these Terms of Service.
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>2. Scope of Services & Disclaimer</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            As a bridge for bilateral technology innovation, ZGC Japan provides industrial research, investment matchmaking information, and facilitation for international events such as the ZGC Forum. All information, data, and reports provided on this website are for general reference and business exchange purposes only, and do not constitute binding professional consulting, legal advice, or financial investment recommendations.
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>3. User Conduct & Submissions</h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>When utilizing our online form systems, you agree and warrant that:</p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}>All personal and corporate data provided is accurate, current, and lawful.</li>
                            <li style={{ color: '#475569' }}>Any business proposals or technical specifications submitted do not infringe upon any third-party intellectual property or trade secrets.</li>
                            <li style={{ color: '#475569' }}>You will not engage in malicious activities, including script injections or automated spam submissions.</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>4. Intellectual Property</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            All original text, layouts, proprietary industrial research, graphics, and trademarks published on this website are protected by applicable intellectual property laws and belong to ZGC Japan or respective rights holders. Unauthorized commercial redistribution or reproduction is strictly prohibited.
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>5. Limitation of Liability</h2>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>Third-Party Matchmaking:</strong> ZGC Japan acts solely as a facilitator and shall not be liable for any commercial disputes, financial losses, or contract breaches arising between users and third-party partners.</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>Force Majeure (Events):</strong> ZGC Japan is not liable for event modifications, delays, or cancellations resulting from force majeure, including international travel restrictions, government orders, or natural disasters.</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>6. Governing Law & Jurisdiction</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            These Terms of Service shall be governed by and construed in accordance with the laws of Japan. Any disputes arising out of or in connection with the use of this website shall be subject to the exclusive jurisdiction of the Tokyo District Court in the first instance.
                        </p>
                    </article>
                )}

                {/* ==================== 3. 日文版服务条款 ==================== */}
                {isJa && (
                    <article style={{ lineHeight: '1.8', fontSize: '15px' }}>
                        <h1 style={{ color: '#0f172a', fontSize: '32px', fontWeight: '900', textAlign: 'center', marginBottom: '8px' }}>利用規約</h1>
                        <p style={{ color: '#64748b', fontSize: '14px', textAlign: 'center', marginBottom: '40px' }}>発効日：2026年5月</p>
                        
                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>1. 規約への同意</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            北京中関村日本駐在事務所（以下「当事務所」）の公式ウェブサイトへようこそ。本ウェブサイトの利用、問い合わせフォームの送信、または当事務所が提供するマッチングサービスやイベント（中関村フォーラムなど）への参加登録を行うことにより、ユーザーは本利用規約のすべての内容に同意したものとみなされます。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>2. サービス内容と免責事項</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            当事務所は日中両国の技術革新とビジネス連携を促進する拠点として、産業リサーチ、投資・連携情報の提供、国際イベントの出展サポートなどを行っています。本ウェブサイトに掲載されている情報やレポートは、あくまでビジネス交流の参考情報であり、法的な助言、投資勧誘、または商業的保証を構成するものではありません。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>3. ユーザーの義務と情報の送信</h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>当ウェブサイトのフォームシステムを利用するにあたり、ユーザーは以下の事項に同意し、保証するものとします：</p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}>正確かつ合法的な個人および企業情報を提供すること。</li>
                            <li style={{ color: '#475569' }}>送信されるビジネスプランや技術仕様が、第三者の知的財産権または商業秘密を侵害していないこと。</li>
                            <li style={{ color: '#475569' }}>スクリプトの注入やスパム送信など、ウェブサイトの運営を妨げる妨害行為を行わないこと。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>4. 知的財産権</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            本ウェブサイトに掲載されているオリジナルのレポート、コラム、デザイン、商標などの知的財産権は、当事務所または正当な権利者に帰属します。当事務所の書面による事前の承諾なしに、商業目的で複製、転載、または配信することは固く禁じられています。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>5. 責任の制限</h2>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>第三者間トラブル：</strong>当事務所はプラットフォームの提供者であり、ユーザーと第三者（企業・パートナー）との間で生じた商業的な紛争、契約違反、損害について、一切の法的責任を負いません。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>不可抗力（イベント等）：</strong>国際交通の制限、政府の命令、自然災害などの不可抗力による中関村フォーラム等のイベントの延期、変更、中止について、当事務所は間接的な経済賠償責任を負いません。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>6. 準拠法および管轄裁判所</h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            本利用規約の解釈、効力、および紛争解決については、日本法を準拠法とします。本ウェブサイトの利用に関して生じるすべての紛争については、東京地方裁判所を第一審の専属的合意管轄裁判所とします。
                        </p>
                    </article>
                )}

            </div>
        </div>
    );
}