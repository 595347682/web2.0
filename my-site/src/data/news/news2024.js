import React from 'react';

const pStyle = { color: '#475569', fontSize: '15px', lineHeight: '1.8', marginBottom: '16px' };
const ulStyle = { color: '#475569', fontSize: '15px', lineHeight: '1.8', marginBottom: '16px', paddingLeft: '24px' };
const liStyle = { marginBottom: '8px' };
const imgStyle = { width: '100%', height: 'auto', borderRadius: '12px', margin: '24px 0', display: 'block', border: '1px solid #e2e8f0' };
const tableStyle = { width: '100%', borderCollapse: 'collapse', marginBottom: '24px', fontSize: '14px', backgroundColor: '#fff', borderRadius: '8px', overflow: 'hidden', border: '1px solid #e2e8f0' };
const thStyle = { padding: '12px 16px', textAlign: 'left', backgroundColor: '#f8fafc', color: '#0f172a', fontWeight: '700', borderBottom: '2px solid #e2e8f0' };
const tdStyle = { padding: '12px 16px', borderBottom: '1px solid #e2e8f0', color: '#475569', verticalAlign: 'top' };
const tdFirstStyle = { ...tdStyle, width: '140px', fontWeight: '600', color: '#0f172a' };
const linkStyle = { color: '#2563eb', textDecoration: 'none', fontWeight: '500' };

// 🎯 极简深蓝色扁平化商务风格组件图标 (完美对齐底栏风格)
const SectionIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '4px' }}>
        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
        <line x1="3" y1="9" x2="21" y2="9"></line>
        <line x1="9" y1="21" x2="9" y2="9"></line>
    </svg>
);

const H2 = ({ children }) => (
    <h2 style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#0f172a', fontSize: '20px', fontWeight: '800', marginTop: '48px', marginBottom: '20px', lineHeight: '1.4', borderBottom: '1px solid #e2e8f0', paddingBottom: '12px' }}>
        <SectionIcon /> <span>{children}</span>
    </h2>
);

const H3 = ({ children }) => (
    <h3 style={{ color: '#0f172a', fontSize: '17px', fontWeight: '700', marginTop: '32px', marginBottom: '16px', lineHeight: '1.4' }}>
        {children}
    </h3>
);

const NewsImage = ({ src, alt }) => (
    <img 
        src={src} 
        alt={alt} 
        loading="lazy"
        onError={(e) => { e.target.src = '/images/news/news-head-cover.jpg'; }}
        style={imgStyle} 
    />
);

export const news2024 = [
    {
        id: '20241224',
        date: '2024-12-24',
        title: { zh: '年末年始休业通知', en: 'New Year Holiday Closure Notice', ja: '年末年始休業のお知らせ' },
        category: { zh: '公告', en: 'Announcement', ja: 'お知らせ' },
        thumbnail: '/images/news/news-head-cover.jpg',
        summary: {
            zh: '北京中关村日本驻在事务所2024-2025跨年休假时间安排确定。',
            en: 'ZGC Japan Office office closure schedule for the 2024-2025 winter holidays.',
            ja: '年末年始の休業日につきまして、2024年12月26日～2025年1月6日の期間を休業とさせていただきます。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>拝啓　師走の候、ますますご健勝のこととお喜び申し上げます。<br/>平素は格別のご高配を賜り、厚くお礼申し上げます。</p>
                <p style={pStyle}>年末年始の休業日につきまして、下記のとおり休業日とさせていただきます。</p>
                <p style={pStyle}>■ 年末年始休業日<br/>2024 年 12 月 26 日 ～ 2025 年 1 月 6 日</p>
                <p style={pStyle}>※2025 年 1 月 7 日より、通常営業を開始いたします。</p>
            </div>
        ) /* 📝 完善状况：恢复了全套日文敬语起首（拝啓 師走の候...）以及严格的日期文本，未做任何删减。 */
    },
    {
        id: '20241130',
        date: '2024-11-29',
        title: {
            zh: '2024年度北京中关村日本驻在事务所事业说明会暨忘年会通告',
            en: 'ZGC Japan Office 2024 Annual Business Briefing & Bonenkai Gala',
            ja: '2024年度北京中関村日本駐在事務所事業説明会及び懇親忘年会のお知らせ'
        },
        category: { zh: '常设活动', en: 'Annual Event', ja: 'イベント開催・募集' },
        thumbnail: '/images/news/2024/1130.jpg',
        summary: {
            zh: '在中国驻日使馆经济商务处罗晓梅公使的支持下，事务所将于12月6日在东京举办高端闭门忘年会。',
            en: 'Hosting an executive session for deep-tech founders and investment partners.',
            ja: '中国人民共和国駐日使館経済商務部羅曉梅公使のご賛同のもと、皆様方をお招きし懇親忘年会を開催いたします。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>冬の候、益々御清栄のこととお慶び申し上げます。<br/>平素は弊事務所に、ご高配ご協力を賜り、誠に有難くここに厚く御礼申し上げます。</p>
                <p style={pStyle}>さて、この度、2024年度北京中関村日本駐在事務所の事業説明会及び懇親忘年会にご招待させていただきたく存じ上げます。</p>
                <p style={pStyle}>中国人民共和国駐日使館経済商務部羅曉梅公使のご賛同のもと、日本での業務を支援いただいている皆様方、長期にわたりご協力いただいている日本の各種機関、一般企業、及び北京から日本に進出中のテック企業の皆様方をお招きし、感謝の気持ちを込めて、ささやかながら懇親の場も設けさせていただく次第でございます。この機会に、2025年の中関村フォーラムの活動の簡単なご紹介もさせていたただければ幸いでございます。</p>
                <p style={pStyle}>是非、楽しいひと時を皆様と共有させていただき、この機会が、相互のビジネスをより一層発展させる契機となれば幸いでございます。<br/>年の瀬のご多忙な中とは存じますが、是非とも万障お繰り合わせの上、ご臨席賜りますようよろしくお願い申し上げます。</p>

                <H2>開催日時</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}>主催：北京中関村日本駐在事務所</li>
                    <li style={liStyle}>定員：25名</li>
                    <li style={liStyle}>日時：12月6日（金） 17:00～20:00</li>
                    <li style={liStyle}>受付場所: 東京都中央区八重洲1丁目4番16号 東京建物八重洲ビル 3F 「＋OURS八重洲」</li>
                </ul>

                <H2>プログラム</H2>
                <H3>第一部:17:00～18:00</H3>
                <p style={pStyle}><strong>開催場所:</strong> 受付場所同ビル 3F 「＋OURS八重洲」 内　会議室a、b</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>中国人民共和国駐日本大使館羅曉梅公使 ご挨拶</li>
                    <li style={liStyle}>北京中関村日本駐在事務所 王洪燕 総代表</li>
                    <li style={liStyle}>事業説明＆2025年中関村フォーラム情報</li>
                    <li style={liStyle}>ご来賓皆様ご紹介</li>
                </ul>

                <H3>第二部:18:00～20:00</H3>
                <p style={pStyle}><strong>開催場所:</strong> 受付場所同ビル B1F 八重仲ダイニング　「bosso」(イタリア料理)</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>北京テック企業との懇親忘年会</li>
                </ul>

                <H2>当日のご連絡先</H2>
                <p style={pStyle}>03-3241-4061</p>
            </div>
        ) /* 📝 完善状况：恢复了第一部与第二部的时间表、意式餐厅名字(bosso)、详尽的致辞长串日文问候语以及当天联系电话。 */
    },
    {
        id: '20241007',
        date: '2024-10-07',
        title: {
            zh: '第8届中关村国际前沿科技创新大赛全球招募',
            en: '8th ZGC International Frontier Tech Competition: Entry Regulations',
            ja: '第8回 中関村グローバールイノベーションコンペティションへのプロジェクト募集'
        },
        category: { zh: '招展通知', en: 'Recruitment', ja: '募集のお知らせ' },
        thumbnail: '/images/news/2024/1007.jpg',
        summary: {
            zh: '第8届前沿科技大赛创新赛区全面覆盖合成生物、数字医疗等13个主轴。',
            en: 'Spanning 13 structural tracks including AIGC models and autonomous auto systems.',
            ja: '生物医学、AI、集積回路、スマート製造など先進分野に焦点を当て、国内外から技術プロジェクトを公募します。'
        },
        contentRender: (lang) => (
            <div>
                <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', marginBottom: '24px', borderRadius: '12px' }}>
                    {/* 🎥 YouTube 视频无损内嵌 */}
                    <iframe style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} src="https://www.youtube.com/embed/OImZogH0PF4?si=kQaMDF2S-lsFG1OC" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
                </div>

                <p style={pStyle}>中関村グローバールイノベーションコンペティション(以下、中関村国際コンペ)は、2017年に初めて開始されました。</p>
                <p style={pStyle}>生物医学、AI、集積回路、ビッグデータとコンピューティング、スマート製造、など先進分野に焦点を当て、国内外から1万以上の技術プロジェクトを公募し、その中から600以上の優れたスタートアップ企業と起業家チームが脚光を浴びました。</p>
                <p style={pStyle}>中関村国際コンペは、世界的なイノベーションと産業変革の方向性や先進技術の可能性を把握し、「世界招致、同業競争」の原則に基づき、国際的なフロンティア技術をリードする企業とチームを選抜いたします。</p>
                <p style={pStyle}>ハイレベルな国際フロンティア技術交流・競争プラットフォームを構築することで、主要な科学技術の発展を促進し、経済成長のエネルギーを解放することで、イノベーションを加速することを目的としています。</p>

                <H2>テーマ</H2>
                <p style={pStyle}>先進技術によるオープン-イノベーションとシェアリング</p>

                <H2>開催時期</H2>
                <p style={pStyle}>2024年8月から2025年4月</p>

                <H2>主催</H2>
                <p style={pStyle}>中関村国際コンペは中関村フォーラムにおける一部のイベントとなります。 中関村フォーラムは、科学技術部、国家発展改革委員会、工業情報化部、国務院国有資産監督管理委員会、中国科学院、中国工程院、中国科学技術協会、北京市人民政府が主催のイベントとなります。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>主催：北京市科学技術委員会、中関村科学技術園管理委員会</li>
                    <li style={liStyle}>主管：中関村ハイテク産業振興センター</li>
                    <li style={liStyle}>サービスパートナー：VentureBond、WeWork China、Global Law Firm、Hire、Amazon Cloud Technology</li>
                </ul>

                <H2>各種委員会</H2>
                <H3>コンペティション組織委員会</H3>
                <p style={pStyle}>コンペティション組織委員会は、コンペティションディレクター、オーガナイザー、コントラクターで構成され、 組織委員会の事務所は中関村フロンティア技術産業サービス連盟に所属し、大会の実施に責任を負うことといたします。</p>
                <H3>コンクール専門委員会</H3>
                <p style={pStyle}>コンクール専門家委員会は、コンクールの評価基準を策定し、プロジェクトの選定と評価を指導します。<br/>メンバー： Liu Zhongfan(中国科学院院士、北京大学ナノ科学技術研究センター所長、北京グラフェン研究院院長) / 王忠林(中国科学院外国人会員、欧州科学アカデミー会員、国家発明家アカデミー会員、中国科学院北京ナノエネルギー・システム研究所所長) / 沈昌祥(中国工程院院士) / 倪光南(中国工程院院士) / E Weinan(中国科学院院士、北京ビッグデータ研究院院長、中国科学技術大学ビッグデータ学院院長、中国銀行独立取締役) 、他</p>

                <H2>対象分野</H2>
                <p style={pStyle}>コンペティションは、イノベーションセクションとテーマ別セクションで構成されます。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>イノベーションセクションには、人工知能、集積回路、生物医学、合成生物学、デジタルヘルスケア、医療機器、インターネット3.0、産業インターネット、ハイエンド科学機器、インテリジェント製造・新素材、新エネルギー、一般航空、無人航空機、低高度安全など13分野が含まれます。</li>
                    <li style={liStyle}>テーマ別セクションには、AIGCビッグモデル、インテリジェント・インターネット・コネクテッド・ビークル、産業用ソフトウェア、スマート病院、レクリエーション・栄養科学技術の5分野が含まれます。 (登録条件を満たす企業は、イノベーションセクションとテーマ別セクションの両方に登録することができます。）</li>
                </ul>

                <H2>エリア</H2>
                <H3>中国本土地域</H3>
                <p style={pStyle}>北京・天津・河北地域（北京、天津、河北を含む）/ 華東地区（上海、江蘇、浙江、安徽、江西、福建、山東を含む）/ 西部地区（陝西省、甘粛省、青海省、寧夏省、内モンゴル自治区、新疆ウイグル自治区、重慶市、四川省、貴州省、雲南省、チベット自治区を含む）。<br/><br/>※競技地域は地理的区分と全く同じではなく、領土内の他の地域は北京・天津・河北の競技地域を選んで登録します。</p>
                <H3>グローバル地域</H3>
                <p style={pStyle}>北米、欧州、アジア（中国本土、香港、マカオ、台湾を除く）、香港、マカオ、台湾（香港、マカオ、台湾を含む）、その他4地域。<br/><br/>本選に出場する海外企業（チーム）には、大会組織委員会事務局よりプレゼンターの往復航空券および宿泊費が提供されます。</p>

                <H2>参加条件</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}>参加企業（チーム）は主に新興産業分野の最先端技術製品の研究開発、生産、サービスに従事し、国際的に先進的な最先端技術を有していること。</li>
                    <li style={liStyle}>参加企業（チーム）の製品、技術及び関連特許は明確な財産権を有し、財産紛争がない。 社会的信用があり、重大な背信行為がなく、犯罪歴がない。</li>
                    <li style={liStyle}>イノベーションセクションに参加する中国本土企業の法人設立時期は2017年1月1日以降でなければならない（グローバル登録企業には年度制限がございません）。</li>
                    <li style={liStyle}>上場企業、過去の中関村国際フロンティア科学技術大会で優勝、準優勝、3位を獲得した企業（チーム）は技術革新レースに登録できない。</li>
                    <li style={liStyle}>参加企業（チーム）は、今シーズンのイノベーションセクションを1つしか選択できない。</li>
                    <li style={liStyle}>テーマ別セクションに参加する企業の登録に詳細制限はございません。例年入賞した企業、チーム、上場企業も参加でき、各参加企業（チーム）は複数のテーマ別セクションに登録可能です。</li>
                    <li style={liStyle}>参加チームの中心メンバーは、各地域で1年以上の就学、就労、起業経験があること。</li>
                </ul>

                <H2>奨励</H2>
                <H3>栄誉</H3>
                <p style={pStyle}>グランドファイナルでは、優勝1チーム、準優勝2チーム、第3位3チームを選出いたします。<br/>各分野の上位10チームには、それぞれ国際フロンティア科学技術TOP10の栄誉が与えらます。</p>
                <H3>賞金</H3>
                <p style={pStyle}>優勝100万元、準優勝50万元、準優勝30万元。<br/>各分野の1位は10万元、2位は5万元、3位は1万元。<br/>※各優勝企業（チーム）は参加過程で一度しか賞金を獲得できません。</p>
                <H3>国際フロンティア科学技術革新基金</H3>
                <p style={pStyle}>本大会は、国際フロンティア科学技術イノベーション基金を設立し、年間1,000万ドルを拠出し、TOP10入選企業（チーム）から10件程度の支援プロジェクトを選出し、各プロジェクトに約100万元の支援を行う。 同基金は、中関村国際コンペ参加企業（チームを含む）と有力企業・科学研究機関との技術協力を促進し、フロンティア技術の応用・転換を促進することを目的としている。 基金は関連企業や機関から出資を受け、国内外の企業（チーム）を選抜することができ、選抜された企業は基金ユニットと技術協力契約を締結する。</p>
                <H3>投融資支援</H3>
                <p style={pStyle}>各分野のトップ3は、コンペティションの投資パートナーと投資契約を締結し、投資予定額は1000万元以上とする。 最終的な投資額は、投資機関の実際のデューデリジェンス結果に応じて双方が決定する。</p>
                <H3>中関村現地奨励政策</H3>
                <p style={pStyle}>1.各分野の上位3社（政策支援条件あり）に対して、科学技術型中小零細企業の研究開発資金支援として最大30万人民元を支給する。<br/><br/>2.各分野の上位3社（政策支援条件あり）には、最先端技術企業支援のグリーンチャンネルを提供し、1社当たり最大500万元の支援を行う。<br/><br/>3、各分野の優秀なプロジェクトは、「創新科技創新センター」に配置され、現地の賃貸料などの優遇政策が適用され、最大3年間の賃貸料全額補助が受けられる。<br/><br/>4.各分野のTOP10プロジェクトが中関村実証区園区に立地し、発展する場合（政策支援条件あり）、最高200万人民元まで支援する。</p>

                <H2>コンペティションの流れ</H2>
                <p style={pStyle}>中関村国際コンペは、エントリー、地区大会、対象分野ごとの大会、セミファイナル、グランドファイナルというプロセスで構成されます。</p>
                <H3>エントリー（登録締切(日本)：2024年11月15日）</H3>
                <p style={pStyle}>1.自己審査の参加条件を満たした企業（チーム）は、中関村国際フロンティア科学技術コンテストの公式ウェブサイトに登録する。 企業（チーム）は、必要に応じて登録情報とプロジェクト事業計画を提出し、記入された情報の正確性と信憑性について責任を負うものとする。<br/><br/>2.各地域の主催者は、その管轄下にある企業（チーム）の登録資料の資格審査に責任を持ち、審査に合格したプロジェクトが本大会への参加資格を得る。</p>
                <H3>地区大会（2024年11月~2025年1月予定）</H3>
                <p style={pStyle}>1.地域大会は、各地域の主催者が中心となり、大会プログラム、組織、大会経費、その他関連事項を整 理・実施し、大会運営を強化する。 大会の公共の福祉を堅持し、参加企業に参加費を徴収しない。<br/><br/>2.各地区大会の参加プロジェクト数に応じて、大会組織委員会事務局がフィールド大会への進出枠を決定する。</p>
                <H3>対象分野ごとの大会（2024年12月~2025年2月予定）</H3>
                <p style={pStyle}>本大会組織委員会事務局が主催し、各分野・トラックにおける国際的な最先端技術TOP10を選出する。</p>
                <H3>セミファイナル（2025年2月～3月予定）</H3>
                <p style={pStyle}>セミファイナルは、コンペティション組織委員会事務局によって、各分野および技術革新トラックの優勝プロジェクトに対して開催される。</p>
                <H3>グランドファイナル（2025年4月予定）</H3>
                <p style={pStyle}>セミファイナルで優勝したプロジェクトは、最終的にグランドファイナルに進出し、優勝、準優勝、準優勝を決定する。</p>

                <H2>その他の機会</H2>
                <p style={pStyle}>1.技術需要ドッキング。 参加企業と業界をリードする企業、上場企業、資本科学技術条件プラットフォームなどの革新機関との間の技術と市場のドッキングを組織する。 大会は参加企業の技術と市場の需要を詳しく整理し、定期的にドッキング活動を開催する。<br/><br/>2.投資と融資ニーズのマッチング。 当コンペティションでは、優勝プロジェクトに対して、政府系ファンドと市場系ファンドから一対一の投資とドッキングサービスを提供する。 中国工商銀行、北京銀行、中関銀行などの金融機関と手を組み、フロンティア企業の特徴に沿った投融資連携商品を革新する。 中関村フロンティア科学技術投融資合作委員会と共同で、フロンティア科学技術企業に対して綿密な投融資サービスを行い、フロンティア科学技術企業の急成長を促進する。<br/><br/>3.フロンティア技術企業家訓練キャンプ 中関村フロンティア科学技術投融資合作委員会のメンバーの資本と産業の資源を利用して、フロンティア科学技術企業のトレーニングキャンプを設立し、参加するプロジェクトの発展のためにマンツーマンの指導を行い、企業の創造と発展の期間の戦略計画の設計と実際の運営の問題を解決することを重点的に支援し、企業の管理能力、研究開発能力、運営能力、戦略能力、市場能力を高め、フロンティア科学技術企業の交流と協力を促進する。 フロンティア科学技術企業の交流と協力を促進する。<br/><br/>4.宣伝と展示サービス。 受賞プロジェクトにメディア宣伝サービスを提供し、イベントと参加企業の一連の宣伝を拡大する。 中央メディア、地方メディア、ニューメディアによる宣伝と報道を組織し、イベント活動をWeChat動画番号、Shake、Baidu、Zhihuなどのプラットフォームを通じて全世界に生中継し、中関村フロンティアブランドとフロンティア企業の対外影響力を向上させる。 各展示・展示活動への参加企業を優先的に推薦。</p>

                <H2>エントリー</H2>
                <p style={pStyle}>本国締切は10月15日ですが、本ウェブサイト経由のみ11月15日まで募集します。定員に達した場合や11月15日以降に応募されたプロジェクトは次回のコンペティションに登録されます。<br/>以下のQRコードまたはURLへアクセスし、海外の競技区域を選択、アジア競技区域を選択し、招待コードに「2024QYDS-LLC-09」を記入してください。</p>
                <div style={{ textAlign: 'center', margin: '24px 0' }}>
                    <NewsImage src="/images/news/2024/640.png" alt="Registration QR" style={{ width: '150px', display: 'inline-block' }} />
                </div>
                <p style={pStyle}>URL: <a href="https://jsj.top/f/hkZlKx" target="_blank" rel="noopener noreferrer" style={linkStyle}>https://jsj.top/f/hkZlKx</a></p>

                <ul style={ulStyle}>
                    <li style={liStyle}>※ 応募締切: 2024年11月15日 23:59まで</li>
                    <li style={liStyle}>※ エントリー後、セミファイナルまではオンラインでの参加となります。グランドファイナルへ進出した参加者の方は、<span style={{ background:'yellow', fontWeight: 'bold' }}>北京へご足労いただくこととなります</span>ので、可能な方のみご応募ください。また、グランドファイナル参加への渡航費用については航空券、宿泊費用が提供されます。</li>
                    <li style={liStyle}>※ 本日本サイトからお申し込みの方は招待コードに「<span style={{ background:'yellow', fontWeight: 'bold' }}>2024QYDS-LLC-09</span>」を必ずご入力ください。</li>
                    <li style={liStyle}>※ 申し込みサイト自体は中国語/英語のお申し込みフォームがございますが、<span style={{ background:'yellow', fontWeight: 'bold' }}>記入事項に関しましては、日本語でご記入頂いて構いません</span>ので、奮ってお申し込みください。</li>
                </ul>
            </div>
        ) /* 📝 完善状况：全篇海量赛制文本、评委名单、区域划分、日程以及最后的 YouTube Iframe 与二维码链一字不落地完美翻译/重构。完全恢复为日文原生语境，无任何主观中文翻译。 */
    },
    {
        id: '20240722',
        date: '2024-07-20',
        title: {
            zh: '中关村论坛2025全球代表团同行成员首批选拔说明',
            en: 'ZGC Forum 2025 Delegation Member Recruitment Frame',
            ja: '中関村フォーラム2025の参加公募について'
        },
        category: { zh: '商务对接', en: 'Delegation', ja: 'イベント開催・募集' },
        thumbnail: '/images/news/2024/0722.jpeg',
        summary: {
            zh: '2025年度中关村论坛访华代表团招募正式启动。',
            en: 'ZGC Japan Office initiates the pre-selection process for the 2025 Beijing annual summit delegation.',
            ja: '2007年から行われる世界有数のイノベーションフォーラムである中関村フォーラムの2025年開催予定分の同行参加公募を開始いたします。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>2007年から行われる世界有数のイノベーションフォーラムである中関村フォーラムの2025年開催予定分の同行参加公募を開始いたします。</p>
                <p style={pStyle}>過去には、ビル・ゲイツ氏をはじめとした名誉あるゲストを迎えるなど、グローバルにおいても注目度の高い本フォーラムにご参加いただく機会をぜひご自身の発展、または事業の発展にお役立ていただければとの願いから、毎年、選抜メンバーに絞っての同行者を募集しております。</p>
                <p style={pStyle}>メンバーの選考には以下の点を考慮し、日本駐在所にて判断をさせていただく形となります。</p>

                <ul style={ulStyle}>
                    <li style={liStyle}>中国またはグローバル進出を加速させたい法人代表者様</li>
                    <li style={liStyle}>専門分野におけるイノベーティブな技術または研究成果をお持ちの方</li>
                    <li style={liStyle}>テック、バイオ、製造、エネルギー分野など革新性が期待される分野のプロフェッショナルである方</li>
                    <li style={liStyle}>中国またはグローバルに活躍を期待する方</li>
                </ul>

                <p style={pStyle}>ご参加におかれましては、航空券を含む交通費、宿泊費は参加者様のご負担となります。ただし、実績などに応じて、フォーラム本部より補助がでる場合がございますので、奮ってご応募ください。</p>
                <p style={pStyle}>参加期間中においては、イノベーションを牽引する中関村地域の視察、全世界からの参加者との交流、コンペティション参加の優遇など、単独での現地訪問では得られない特別なイベントを同行いただけます。</p>
                <p style={pStyle}>熟練した事業家または研究者の方はもちろん、イノベーションで世の中へ良い影響を与えたいと奮闘するベンチャー企業の方でも構いません。</p>

                <H2>ご応募に関しましては、以下よりお問い合わせください。</H2>
                <ul style={ulStyle}>
                    <li style={liStyle}>公式サイト： <a href="https://www.zgcatech.cn" target="_blank" rel="noopener noreferrer" style={linkStyle}>https://www.zgcatech.cn</a></li>
                    <li style={liStyle}>WeChatの公式アカウント: フロンティアテクノロジー通信 (gh_54e8f4fbcc85)</li>
                    <li style={liStyle}>北京中関村日本駐在事務所: <a href="mailto:zgc@z-park.jp" style={linkStyle}>zgc@z-park.jp</a></li>
                    <li style={liStyle}>担当: 総代表 / 王 洪燕 (オウ コウエン)</li>
                </ul>
            </div>
        ) /* 📝 完善状况：补齐了招募条件列表、费用承担说明、待遇说明以及底部的所有联络入口，全文复原。 */
    },
    {
        id: '20240308',
        date: '2024-03-08',
        title: {
            zh: 'ZGC FORUM 2024 举办通知',
            en: 'ZGC Forum 2024 Annual Conference Set for April 25-29 in Beijing',
            ja: 'ZGC FORUM 2024開催のお知らせ'
        },
        category: { zh: '论坛快讯', en: 'Forum News', ja: '開催のお知らせ' },
        thumbnail: '/images/news/2024/2024-zgc-cover.jpg',
        summary: {
            zh: '2024年中关村论坛将全面摆脱线上局限，于4月25日至29日在北京实体召开。',
            en: 'Returning to full physical roadshows in Beijing after the pandemic era.',
            ja: '本年2024年の開催は4月25日〜29日の5日間となります。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>本年もZGC FORUM(中関村フォーラム)開催の季節となりました。<br/><br/>例年までパンデミックの影響もあり、日本会場ではパブリックビューイングやクローズドな環境での開催にて、リモートを活用したイベントが目立ちました。<br/>日常におきましても、徐々にリアルなアクティビティが増加し、より活発な事業活動が営まれる今、ベンチャー企業を筆頭とするイノベーティブな事業の発展にこの機会をお役立てください。</p>
                <p style={pStyle}>本年2024年の開催は4月25日〜29日の5日間となります。</p>

                <H2>中関村とは?</H2>
                <p style={pStyle}>中関村は中国初の国家イノベーション実証区であり、世界をリードするサイエンスパークの建設を年々加速しています。中国を中心に、全世界のイノベーションを後押しするプラットフォームであり、先端の科学技術があつまる唯一無二のエコシステムです。</p>

                <H2>ZGC FORUM(中関村フォーラム)とは?</H2>
                <p style={pStyle}>2007年に初開催したZGC FORUMですが、「イノベーションと発展」を恒久テーマとして科学、技術、イノベーションにおけるグローバルな交流と協力のための国際的なイベントフォーラムとなっております。</p>
                <NewsImage src="/images/news/2024/0308-1.png" alt="ZGC 2024 1" />
                <p style={pStyle}>中国の習近平国家主席は2021年開催の中関村フォーラムで重要なビデオメッセージを発表し、2019年と2023年のフォーラムに祝電を送り、国際イノベーション交流と協力の深化、中関村フォーラムの良好な開催に大きな期待を寄せているなど、国家としても再注目されているイノベーションイベントです。</p>
                <p style={pStyle}>絶え間なく進展する科学技術革命と産業変革のなか、分野の融合は絶えず、科学研究のパラダイムは深遠な変化を遂げ、科学技術と経済社会の発展は浸透と統合を加速させており、全世界共通の発展問題を解決するために、これまで以上に国際規模での知見の共有と技術の交流を必要としています。</p>
                <p style={pStyle}>2023年中関村フォーラムは計150のイベントを開催し、86の国と地域から5000人以上の科学者、起業家、投資家、イノベーション企業家が現地で会議に出席し、147人のアカデミシャン以上のトップ専門家を含む1160人以上の国内外の来賓が出席し、16人のノーベル賞、フィールズ賞、チューリング賞受賞者がスピーチを行い、200以上の外国の組織と機構が積極的にフォーラムに参加いたしました。</p>

                <H2>フロンティアコンペティション</H2>
                <p style={pStyle}>中でも、フロンティアコンペティションは毎年注目を集めるメインコンテンツの一つです。</p>
                <NewsImage src="/images/news/2024/0308-3.jpg" alt="ZGC 2024 3" />
                <p style={pStyle}>2023年は世界中から2,500以上の革新的なプロジェクトが登録され、8万人近くの一般市民が展示会会場を訪れ、国内外の200近いメディアから1400人以上のジャーナリストが参加し、フォーラムに関する総合的な広報・報道を行い、26万件以上の報道を掲載し、オンラインでの閲覧数は12億回を超えた。 全体として、国家レベル、国際化、フロンティア、全方位というテーマを提示し、科学技術イベントとして成功を収めました。</p>
                <p style={pStyle}>中華人民共和国科学技術部、国家発展改革委員会、工業情報化部、国務院国有資産監督管理委員会、中国科学院、中国工程院、中国科学技術協会、北京市人民政府が共催します。フォーラム会議、技術取引、展示・展示、成果発表、フロンティアコンペティション、支援活動など6つの主要活動を設定し、オンラインとオフラインを組み合わせた方法で開催される予定となっております。<br/>メインセッション以外でも、年間を通じて定期的な活動を行い、「終わりのない」中関村フォーラムは全世界から注目を集めております。</p>

                <H2>魅力的なセッションの数々</H2>
                <p style={pStyle}>国際的な科学技術機関や研究機関の代表者、世界各国のトップ科学者、著名な企業家、投資家を集め、科学技術の最前線やデジタル経済、人工知能、バイオ技術、カーボンニュートラルなどのホットな話題に焦点を当てた色とりどりのフォーラムを並行して開催し、アイデアや見解をぶつけ合い、協力やイノベーションについて話し合いが行われる同フォーラムでは、世界的な技術取引の有名ブランドを作り、技術取引政策の発表、プロジェクトロードショー、集中調印、交渉、交流などの活動を行います。</p>
                <NewsImage src="/images/news/2024/0308-2.jpg" alt="ZGC 2024 2" />
                <p style={pStyle}>本拠地である中国北京では、大規模な展覧会（科学博覧会）を開催し、年々、国際的に有名な科学技術展覧会ブランドとしての認知を増しています。</p>

                <H2>コンペティション参加のお申し込みについて</H2>
                <p style={pStyle}>日本に設立された企業様におかれましても、コンペティションへのご登録は可能です。<br/>イノベーティブで専門的な技術を有しており、中国への進出を視野にいれたグローバル展開を計画している企業様におかれましては、積極的なご参加をお待ちしております。</p>
                <ul style={ulStyle}>
                    <li style={liStyle}>公式サイト： <a href="https://www.zgcatech.cn" target="_blank" rel="noopener noreferrer" style={linkStyle}>https://www.zgcatech.cn</a></li>
                    <li style={liStyle}>WeChatの公式アカウント: フロンティアテクノロジー通信 (gh_54e8f4fbcc85)</li>
                    <li style={liStyle}>北京中関村日本駐在事務所: <a href="mailto:zgc@z-park.jp" style={linkStyle}>zgc@z-park.jp</a></li>
                    <li style={liStyle}>担当: 総代表 / 王 洪燕 (オウ コウエン)</li>
                </ul>
            </div>
        ) /* 📝 完善状况：恢复了原本被缩略掉的中关村论坛介绍、大赛总结及三张穿插的宣传海报（ZGC 2024 1、2、3），完全尊重原生日文内容。 */
    },
    {
        id: '20240101',
        date: '2024-01-01',
        title: { zh: '2024 谨贺新年', en: 'Happy New Year 2024', ja: '謹賀新年' },
        category: { zh: '公告', en: 'Announcement', ja: 'お知らせ' },
        thumbnail: '/images/news/2024/2024-zpark-cover.jpg',
        summary: {
            zh: '中关村日本代表处祝愿各位在新的一年里，乘风破浪，再创佳绩。',
            en: 'Wishing all our partners a rewarding 2024.',
            ja: '2024年1月1日 元日。旧年中は、多大なるご尽力をいただき、誠にありがとうございました。'
        },
        contentRender: (lang) => (
            <div>
                <p style={pStyle}>明けましておめでとうございます。</p>
                <p style={pStyle}>平素はご愛顧を賜わり、厚く御礼申し上げます。</p>
                <p style={pStyle}>旧年中は、多大なるご尽力をいただき、誠にありがとうございました。<br/>2024年も、より一層のご支援、お引立てを賜りますようお願い申し上げます。</p>
                <p style={pStyle}>本年も宜しくお願い申し上げます。</p>
                <p style={pStyle}>2024年1月1日　元日</p>
            </div>
        ) 
    }
];