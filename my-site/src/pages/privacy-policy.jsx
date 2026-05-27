import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function PrivacyPolicyPage() {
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

                {/* ==================== 1. 中文版隐私政策 ==================== */}
                {!isEn && !isJa && (
                    <article style={{ lineHeight: '1.8', fontSize: '15px' }}>
                        <h1 style={{ color: '#0f172a', fontSize: '32px', fontWeight: '900', textAlign: 'center', marginBottom: '8px' }}>隐私政策</h1>
                        <p style={{ color: '#64748b', fontSize: '14px', textAlign: 'center', marginBottom: '40px' }}>生效日期：2026年5月</p>
                        
                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>1. 引言 </h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            北京中关村日本驻在事务所（以下简称“我们”）高度重视您的隐私。本隐私政策旨在说明当您访问我们的网站、提交咨询、报名参加活动（如中关村论坛）或使用我们的服务时，我们如何收集、使用、共享和保护您的个人信息。本政策的制定结合了全球通用的 B2B 业务标准及适用的数据保护法律。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>2. 我们收集的信息 </h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>为了向您提供精准的商务对接与咨询服务，我们可能会收集以下类型的信息：</p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>身份与联系信息：</strong>姓名、公司名称、职位、电子邮件地址、电话号码。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>业务需求信息：</strong>您在咨询表单中填写的意向服务、合作需求及其他业务背景信息。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>技术与使用数据：</strong>IP地址、浏览器类型、访问时间及您在我们网站上的交互记录（用于网站体验优化）。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>3. 信息的使用目的 </h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>秉承“基于服务请求”的原则，我们仅出于以下核心目的使用您的信息：</p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>响应与履约：</strong>评估并回复您的业务咨询、处理服务请求及建立合作联系。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>活动管理：</strong>为您办理中关村论坛、前沿科技大赛等相关活动的报名及行程对接。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>业务沟通：</strong>向您发送与您业务领域相关的科技创新资讯、中日产业动态及重要通知。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>4. 信息的共享与跨境传输</h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>
                            作为促进中日跨国协同的创新枢纽，为了实现上述服务目的，您的信息可能会在严格的安全保护下，与我们在中国北京的总部（中关村发展集团）及相关的生态合作伙伴进行共享。
                        </p>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            我们承诺，所有跨境数据传输均将遵守日本《个人信息保护法》(APPI) 及中国相关数据出境安全法规的要求，并采取必要的加密与访问控制措施。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>5. 您的权利</h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>参照国际严格的隐私保护标准，您对自己的个人信息享有以下权利：</p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}>查阅我们持有的关于您的个人信息。</li>
                            <li style={{ color: '#475569' }}>请求更正不准确或不完整的信息。</li>
                            <li style={{ color: '#475569' }}>在信息不再为收集目的所需时，请求删除您的个人信息。</li>
                            <li style={{ color: '#475569' }}>随时撤回您对我们处理您信息的同意。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>6. 联系我们 </h2>
                        <p style={{ color: '#475569', margin: '0' }}>如果您对本隐私政策有任何疑问，或希望行使您的隐私权利，请通过以下方式联系我们：</p>
                        <p style={{ color: '#475569', marginTop: '8px' }}>
                            电子邮件：<strong style={{ color: '#2563eb' }}>zgc@z-park.jp</strong><br />
                            地址：日本东京都中央区八重洲1丁目4-16 东京建物八重洲大厦 3层 
                        </p>
                    </article>
                )}

                {/* ==================== 2. 英文版隐私政策 ==================== */}
                {isEn && (
                    <article style={{ lineHeight: '1.8', fontSize: '15px' }}>
                        <h1 style={{ color: '#0f172a', fontSize: '32px', fontWeight: '900', textAlign: 'center', marginBottom: '8px' }}>Privacy Policy </h1>
                        <p style={{ color: '#64748b', fontSize: '14px', textAlign: 'center', marginBottom: '40px' }}>Effective Date: May 2026</p>
                        
                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>1. Introduction </h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            The Zhongguancun Science Park Representative Office in Japan ("we" or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy outlines how we collect, use, share, and protect your information when you visit our website, submit inquiries, register for events (such as the ZGC Forum), or use our consulting services. This policy aligns with global B2B standards and applicable data protection laws.
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>2. Information We Collect </h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>To provide tailored business matchmaking and consulting services, we may collect: </p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>Identity & Contact Data:</strong> Name, company, job title, email address, and phone number. </li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>Business Inquiry Data:</strong> Service interests, partnership requirements, and messages submitted via our forms. </li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>Technical & Usage Data:</strong> IP address, browser type, and interaction metrics to optimize website performance. </li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>3. Purpose of Data Use </h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>We process your data strictly to fulfill your requests and facilitate business operations: </p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>Service Fulfillment:</strong> To evaluate and respond to your business inquiries and establish collaboration. </li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>Event Management:</strong> To process registrations and logistics for the ZGC Forum and other tech competitions. </li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>Business Communication:</strong> To send relevant pm.cmd run devustry updates, China-Japan innovation news, and administrative notices. </li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>4. Data Sharing & Cross-Border Transfers </h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>
                            As a hub for transnational collaboration, fulfilling your requests may require sharing your data with our headquarters in Beijing, China (ZGC Group), and selected ecosystem partners.
                        </p>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            We ensure all cross-border data transfers comply with the Act on the Protection of Personal Information (APPI) of Japan and relevant Chinese data regulations, employing strict security and access controls. 
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>5. Your Privacy Rights </h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>In accordance with stringent international privacy principles, you have the right to: </p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}>Access the personal data we hold about you. </li>
                            <li style={{ color: '#475569' }}>Request the correction of inaccurate or incomplete data. </li>
                            <li style={{ color: '#475569' }}>Request the deletion of your data when it is no longer necessary for its original purpose. </li>
                            <li style={{ color: '#475569' }}>Withdraw your consent at any time. </li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>6. Contact Us</h2>
                        <p style={{ color: '#475569', margin: '0' }}>If you have questions about this policy or wish to exercise your rights, please contact us at:</p>
                        <p style={{ color: '#475569', marginTop: '8px' }}>
                            Email: <strong style={{ color: '#2563eb' }}>zgc@z-park.jp</strong><br />
                            Address: 3/F, Tokyo Tatemono Yaesu Building, 4-16, Yaesu 1-Chome, Chuo-ku, Tokyo 1030028, Japan 
                        </p>
                    </article>
                )}

                {/* ==================== 3. 日文版隐私政策 ==================== */}
                {isJa && (
                    <article style={{ lineHeight: '1.8', fontSize: '15px' }}>
                        <h1 style={{ color: '#0f172a', fontSize: '32px', fontWeight: '900', textAlign: 'center', marginBottom: '8px' }}>プライバシーポリシー </h1>
                        <p style={{ color: '#64748b', fontSize: '14px', textAlign: 'center', marginBottom: '40px' }}>発効日：2026年5月 </p>
                        
                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>1. はじめに </h2>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            北京中関村日本駐在事務所（以下「当事務所」）は、皆様のプライバシーを尊重し、個人情報の保護に努めています。本プライバシーポリシーは、当事務所のウェブサイトの利用、お問い合わせの送信、イベント（中関村フォーラムなど）への参加登録、またはコンサルティングサービスの利用時に、当事務所がどのように情報を収集、利用、共有、保護するかを説明するものです。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>2. 収集する情報 </h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>適切なビジネスマッチングおよびコンサルティングサービスを提供するため、以下の情報を収集する場合があります：</p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>身元および連絡先情報：</strong>氏名、会社名、役職、メールアドレス、電話番号。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>ビジネスに関するお問い合わせ情報：</strong>フォームを通じて送信された希望するサービス、提携の要件、およびメッセージ。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>技術および利用データ：</strong>IPアドレス、ブラウザの種類、ウェブサイト体験を最適化するための操作履歴。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>3. 情報の利用目的</h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>当事務所は、皆様からのリクエストの履行および業務遂行の目的にのみデータを使用します：</p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>サービスの履行：</strong>ビジネスに関するお問い合わせの評価および回答、提携関係の構築。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>イベント管理：</strong>中関村フォーラムや先端技術コンテストなどの参加登録および手配。</li>
                            <li style={{ color: '#475569' }}><strong style={{ color: '#0f172a' }}>ビジネスコミュニケーション：</strong>関連する業界動向、日中のイノベーション情報、および重要なお知らせの送信。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>4. データの共有および国境を越えた移転 </h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>
                            国境を越えた協力を促進する拠点としての性質上、サービスを提供するため、皆様のデータは厳格な安全管理のもと、中国・北京の本部（中関村発展グループ）および関連するパートナー企業と共有される場合があります。
                        </p>
                        <p style={{ color: '#475569', marginBottom: '24px' }}>
                            当事務所は、すべての国境を越えたデータ移転が日本の「個人情報の保護に関する法律（APPI）」および中国の関連法規に準拠し、必要な暗号化とアクセス制御を行うことを保証します。
                        </p>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>5. ユーザーの権利 </h2>
                        <p style={{ color: '#475569', marginBottom: '16px' }}>国際的なプライバシー保護基準に基づき、皆様は以下の権利を有します：</p>
                        <ul style={{ paddingLeft: '20px', margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <li style={{ color: '#475569' }}>当事務所が保有する個人情報へのアクセス。</li>
                            <li style={{ color: '#475569' }}>不正確または不完全な情報の訂正リクエスト。</li>
                            <li style={{ color: '#475569' }}>収集目的において不要となった個人情報の削除リクエスト。</li>
                            <li style={{ color: '#475569' }}>個人情報の処理に関する同意のいつでもの撤回。</li>
                        </ul>

                        <h2 style={{ color: '#2563eb', fontSize: '20px', fontWeight: '700', marginTop: '32px', marginBottom: '12px' }}>6. お問い合わせ</h2>
                        <p style={{ color: '#475569', margin: '0' }}>本ポリシーに関するご質問、または権利の行使をご希望の場合は、以下までご連絡ください：</p>
                        <p style={{ color: '#475569', marginTop: '8px' }}>
                            メール：<strong style={{ color: '#2563eb' }}>zgc@z-park.jp</strong><br />
                            住所：〒103-0028 東京都中央区八重洲一丁目4番16号 東京建物八重洲ビル 3階
                        </p>
                    </article>
                )}

            </div>
        </div>
    );
}