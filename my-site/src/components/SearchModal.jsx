import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ALL_NEWS } from '../data/news'; 
import { useLanguage } from '../context/LanguageContext';

// 👑 1. 全局跨模块检索索引字典
const GLOBAL_SEARCH_INDEX = [
    { type: 'news', data: ALL_NEWS },
    { 
        type: 'service', 
        data: [
            { id: '/service', title: { zh: '服务', ja: 'サービス', en: 'Services' } },
            { id: '/service/consulting', title: { zh: '国际化企业咨询', ja: 'グローバルビジネスコンサルティング', en: 'Global Business Consulting' } },
            { id: '/service/forum', title: { zh: '服务中关村论坛', ja: '中関村フォーラム支援', en: 'Zhongguancun Forum Services' } },
            { id: '/service/talent', title: { zh: '国际化人才培育', ja: '国際人材育成', en: 'International Talent Development' } }
        ]
    },
    {
        type: 'page',
        data: [
            // 👑 精准定义：将 index.jsx 映射为“关于事务所”
            { id: '/', title: { zh: '关于事务所 (首页)', ja: '事務所について (ホーム)', en: 'About Office (Home)' } }
        ]
    }
];

export default function SearchModal({ isOpen, onClose }) {
    const { lang } = useLanguage();
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const inputRef = useRef(null);

    // 当弹窗打开时，自动聚焦输入框并锁定底层页面滚动
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            setTimeout(() => inputRef.current?.focus(), 100);
        } else {
            document.body.style.overflow = 'unset';
            setQuery('');
            setResults([]);
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);

    // 👑 2. 核心逻辑：跨模块、跨语言穿透搜索
    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            return;
        }

        const searchTerm = query.toLowerCase();
        let hits = [];

        GLOBAL_SEARCH_INDEX.forEach(indexCategory => {
            indexCategory.data.forEach(item => {
                // 统一提取多语言标题进行比对
                const titleObj = item.title || { zh: item.name_zh || '', ja: item.name_ja || '', en: item.name_en || '' };
                
                const matchZh = titleObj.zh?.toLowerCase().includes(searchTerm);
                const matchJa = titleObj.ja?.toLowerCase().includes(searchTerm);
                const matchEn = titleObj.en?.toLowerCase().includes(searchTerm);

                if (matchZh || matchJa || matchEn) {
                    hits.push({
                        ...item,
                        type: indexCategory.type, 
                        displayTitle: titleObj,   
                        link: indexCategory.type === 'news' ? `/news?id=${item.id}` : item.id
                    });
                }
            });
        });

        setResults(hits);
    }, [query]);

    // 根据当前语言环境获取展示标题
    const getLocalTitle = (titleObj) => {
        if (!titleObj) return '';
        if (lang === 'en') return titleObj.en || titleObj.zh || titleObj.ja;
        if (lang === 'ja') return titleObj.ja || titleObj.zh || titleObj.en;
        return titleObj.zh || titleObj.ja || titleObj.en;
    };

    // UI 文案本地化与 Tag 渲染器
    const uiText = {
        title: lang === 'ja' ? 'サイト内検索' : lang === 'en' ? 'Site Search' : '全站检索',
        placeholder: lang === 'ja' ? 'キーワードを入力してください...' : lang === 'en' ? 'Type keywords...' : '请输入搜索关键词...',
        hitCount: (count) => lang === 'ja' ? `${count}件ヒットしました。` : lang === 'en' ? `${count} results found.` : `共为您找到 ${count} 条结果。`,
        noResults: lang === 'ja' ? '結果が見つかりません。' : lang === 'en' ? 'No results found.' : '暂无相关结果。',
    };

    const getTagLabel = (type) => {
        if (type === 'service') return lang === 'ja' ? 'サービス' : lang === 'en' ? 'Service' : '服务项目';
        if (type === 'page') return lang === 'ja' ? 'ページ' : lang === 'en' ? 'Page' : '主站页面';
        return lang === 'ja' ? 'お知らせ' : lang === 'en' ? 'News' : '新闻动态';
    };

    if (!isOpen) return null;

    return (
        <div className="search-modal-overlay" onClick={onClose}>
            <div className="search-modal-content" onClick={e => e.stopPropagation()}>
                {/* 顶部标题与关闭按钮 */}
                <div className="search-header">
                    <h2>{uiText.title}</h2>
                    <button className="search-close-btn" onClick={onClose} aria-label="Close">
                        &times;
                    </button>
                </div>

                {/* 搜索输入框 */}
                <div className="search-input-wrapper">
                    <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <input
                        ref={inputRef}
                        type="text"
                        className="search-input"
                        placeholder={uiText.placeholder}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    {query && (
                        <button className="search-clear-btn" onClick={() => setQuery('')}>
                            &times;
                        </button>
                    )}
                </div>

                {/* 检索结果区 */}
                <div className="search-results-container">
                    {query && (
                        <div className="search-meta">
                            {uiText.hitCount(results.length)}
                        </div>
                    )}

                    {results.length > 0 ? (
                        <div className="search-results-list">
                            {results.map((item, idx) => (
                                <Link href={item.link} key={`${item.type}-${item.id || idx}`} className="search-result-item" onClick={onClose}>
                                    <div className="result-meta">
                                        <span className={`result-tag ${item.type}`}>
                                            {getTagLabel(item.type)}
                                        </span>
                                        {item.date && <span className="result-date">{item.date}</span>}
                                    </div>
                                    <h3 className="result-title">{getLocalTitle(item.displayTitle)}</h3>
                                </Link>
                            ))}
                        </div>
                    ) : query ? (
                        <div className="search-empty">
                            {uiText.noResults}
                        </div>
                    ) : null}
                </div>
            </div>

            <style jsx>{`
                .search-modal-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(16, 32, 51, 0.4);
                    backdrop-filter: blur(8px);
                    -webkit-backdrop-filter: blur(8px);
                    z-index: 9999;
                    display: flex;
                    justify-content: center;
                    align-items: flex-start;
                    padding-top: 10vh;
                    animation: fadeIn 0.2s ease-out;
                }

                .search-modal-content {
                    width: 100%;
                    max-width: 720px;
                    background: #ffffff;
                    border-radius: 20px;
                    box-shadow: 0 24px 50px rgba(16, 32, 51, 0.15);
                    padding: 32px 40px;
                    animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                    margin: 0 20px;
                }

                .search-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 24px;
                }

                .search-header h2 {
                    margin: 0;
                    font-size: 24px;
                    font-weight: 800;
                    color: #1e293b;
                }

                .search-close-btn {
                    background: transparent;
                    border: none;
                    font-size: 32px;
                    line-height: 1;
                    color: #64748b;
                    cursor: pointer;
                    transition: color 0.2s ease;
                }

                .search-close-btn:hover {
                    color: #0f172a;
                }

                .search-input-wrapper {
                    position: relative;
                    display: flex;
                    align-items: center;
                    border: 2px solid #e2e8f0;
                    border-radius: 12px;
                    background: #f8fafc;
                    transition: all 0.3s ease;
                }

                .search-input-wrapper:focus-within {
                    border-color: #3b82f6;
                    background: #ffffff;
                    box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
                }

                .search-icon {
                    position: absolute;
                    left: 16px;
                    width: 20px;
                    height: 20px;
                    color: #94a3b8;
                }

                .search-input {
                    width: 100%;
                    padding: 18px 48px;
                    border: none;
                    background: transparent;
                    font-size: 18px;
                    color: #0f172a;
                    outline: none;
                }

                .search-input::placeholder {
                    color: #94a3b8;
                }

                .search-clear-btn {
                    position: absolute;
                    right: 16px;
                    background: #e2e8f0;
                    border: none;
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    color: #64748b;
                    cursor: pointer;
                    font-size: 16px;
                }

                .search-clear-btn:hover {
                    background: #cbd5e1;
                    color: #0f172a;
                }

                .search-results-container {
                    margin-top: 24px;
                    max-height: 50vh;
                    overflow-y: auto;
                    padding-right: 8px;
                }

                .search-meta {
                    font-size: 14px;
                    color: #64748b;
                    margin-bottom: 16px;
                    padding-bottom: 12px;
                    border-bottom: 1px solid #f1f5f9;
                }

                .search-results-list {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .search-result-item {
                    display: block;
                    padding: 16px;
                    border-radius: 12px;
                    background: #ffffff;
                    border: 1px solid transparent;
                    transition: all 0.2s ease;
                    text-decoration: none;
                }

                .search-result-item:hover {
                    background: #f8fafc;
                    border-color: #e2e8f0;
                    transform: translateX(4px);
                }

                .result-meta {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 8px;
                }

                /* 👑 智能 Tag 颜色分类：动态标蓝，服务标绿，首页标中关村紫/灰 */
                .result-tag {
                    font-size: 12px;
                    padding: 2px 8px;
                    border-radius: 4px;
                    font-weight: 600;
                }
                .result-tag.news {
                    background: #eff6ff;
                    color: #2563eb;
                }
                .result-tag.service {
                    background: #ecfdf5;
                    color: #10b981;
                }
                .result-tag.page {
                    background: #f1f5f9;
                    color: #475569;
                }

                .result-date {
                    font-size: 13px;
                    color: #94a3b8;
                }

                .result-title {
                    margin: 0;
                    font-size: 16px;
                    color: #1e293b;
                    line-height: 1.5;
                }

                .search-empty {
                    text-align: center;
                    padding: 40px 0;
                    color: #94a3b8;
                    font-size: 16px;
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
}