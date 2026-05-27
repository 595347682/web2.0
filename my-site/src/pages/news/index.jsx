import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { useLanguage } from '../../context/LanguageContext';
// 👑 核心配合点：直接从您的 data 仓库中将“结构化新闻内容”作为发动机燃料引入进来
import { ALL_NEWS } from '../../data/news'; 

export default function NewsIndexPage() {
    const { lang } = useLanguage();
    const isEn = lang === 'en';
    const isJa = lang === 'ja';
    const router = useRouter(); // 👈 实例化路由

    // 🎛️ 前端分页状态：控制当前看的是第几页
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10; // 👑 用户刚需：一页严格只排10个

    // 📥 抽屉状态：记录当前用户点击了哪一篇新闻。如果是 null，抽屉隐藏
    const [selectedNews, setSelectedNews] = useState(null);
    // 🎯 1. 建立独立记忆库，专门用来存放滚动条的 Y 轴坐标
    const scrollPosRef = useRef(0);
   // 👑 核心逻辑 A：捕捉从首页传来的 URL ID，自动翻页、定位并打开抽屉
    useEffect(() => {
        if (!router.isReady) return;
        const targetId = router.query.id;
        if (targetId) {
            const targetIndex = ALL_NEWS.findIndex(item => item.id === targetId);
            if (targetIndex !== -1) {
                // 1. 自动计算该新闻在第几页并翻页
                const targetPage = Math.floor(targetIndex / itemsPerPage) + 1;
                setCurrentPage(targetPage);
                
                // 2. 自动打开该新闻抽屉
                setSelectedNews(ALL_NEWS[targetIndex]);

                // 3. 延迟 100ms（等翻页渲染完），把底层网页滚动到该新闻卡片的位置
                setTimeout(() => {
                    const targetElement = document.getElementById(`news-card-${targetId}`);
                    if (targetElement) {
                        targetElement.scrollIntoView({ behavior: 'instant', block: 'center' });
                    }
                }, 100);
            }
        }
    }, [router.isReady, router.query.id]);

    // 🎯 2. 全新重构的黑科技：使用 useRef 实现绝对精准的原位置防跳动
    useEffect(() => {
        if (selectedNews) {
            // 【打开抽屉时】把当前的滚动坐标存入 useRef 记忆库
            scrollPosRef.current = window.scrollY;
            
            // 把底层 body 钉死
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollPosRef.current}px`;
            document.body.style.width = '100%';
            document.body.style.overflowY = 'scroll'; // 防止滚动条消失导致页面左右晃动
        } else {
            // 【关闭抽屉时】拔掉钉子
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.body.style.overflowY = '';
            
            // 瞬间闪现回 useRef 记忆库里保存的那个坐标
            window.scrollTo(0, scrollPosRef.current);
        }

        // 组件彻底卸载时才做安全清理
        return () => {
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';
            document.body.style.overflowY = '';
        };
    }, [selectedNews]);

    // 💡 智能语种嗅探解析函数
    const getLocal = (obj) => {
        if (!obj) return '';
        if (isEn) return obj.en || obj.zh || obj.ja;
        if (isJa) return obj.ja || obj.en || obj.zh;
        return obj.zh || obj.en || obj.ja;
    };

    // 📊 数据切片计算
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    
    // 从数据大本营中切割出当前页该显示的10个项目
    const currentItems = ALL_NEWS.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(ALL_NEWS.length / itemsPerPage);

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', padding: '100px 24px 80px', fontFamily: '"PingFang SC", "Microsoft YaHei", "Meiryo", sans-serif' }}>
            
            {/* ==================== 🪄 微拟物悬浮、无感骨架及侧滑抽屉专属 CSS ==================== */}
            <style>{`
                .news-flex-card {
                    display: flex;
                    background-color: #ffffff;
                    border: 1px solid #e2e8f0;
                    border-radius: 16px;
                    overflow: hidden;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    cursor: pointer;
                }
                .news-flex-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 20px 40px rgba(15, 23, 42, 0.04);
                    border-color: #bfdbfe;
                }
                .news-img-container {
                    width: 280px;
                    min-width: 280px;
                    height: 190px;
                    position: relative;
                    overflow: hidden;
                    background-color: #f1f5f9;
                }
                .news-img-container img {
                    width: 100%;
                    height: 100%;
                    /* 🎯 优化1：从 cover 改为 contain，确保整张图片无论长宽比例如何，都必须百分之百完整缩放在框内，绝不切字 */
                    object-fit: contain; 
                    /* 🎯 优化2：使用 contain 后，图片四周可能会因为比例不同产生余白。将背景色设为纯白，能让余白与卡片完美融为一体 */
                    background-color: #ffffff; 
                    transition: transform 0.5s ease;
                }
                .news-flex-card:hover .news-img-container img {
                    transform: scale(1.05);
                }
                .global-drawer-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(15, 23, 42, 0.25);
                    backdrop-filter: blur(4px);
                    z-index: 999;
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.3s ease;
                }
                .global-drawer-overlay.open {
                    opacity: 1;
                    visibility: visible;
                }
                .global-drawer-panel {
                    position: fixed;
                    top: 0; right: 0; bottom: 0;
                    width: 100%; max-width: 660px;
                    background: #ffffff;
                    box-shadow: -15px 0 50px rgba(15, 23, 42, 0.08);
                    z-index: 1000;
                    transform: translateX(100%);
                    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
                    padding: 48px;
                    overflow-y: auto;
                }
                .global-drawer-panel.open {
                    transform: translateX(0);
                }
                @media (max-width: 768px) {
                    .news-flex-card { flexDirection: column; }
                    .news-img-side { width: 100%; height: 200px; }
                }
            `}</style>

            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                
                {/* 栏目头部标头 */}
                <div style={{ marginBottom: '48px' }}>
                    <h1 style={{ color: '#0f172a', fontSize: '36px', fontWeight: '900', letterSpacing: '-0.02em', margin: 0 }}>
                        {isEn ? 'News' : isJa ? 'ニュース' : '新闻动态'}
                    </h1>
                </div>

                {/* ==================== 📰 循环读取 Data 库产生的卡片矩阵 ==================== */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {currentItems.map((item) => (
                       <div 
                            key={item.id} 
                            id={`news-card-${item.id}`} // 👈 增加这行：为每张卡片打上专属锚点坐标
                            className="news-card-wrapper" 
                            onClick={() => setSelectedNews(item)}
                        >
                            <div className="news-flex-card">
                                {/* 左侧：高清缩略图（若路径失效自动采用防崩溃灰色后备图） */}
                                <div className="news-img-container">
                                    <img src={item.thumbnail} alt="ZGC News" onError={(e) => { e.target.src = '/images/news/news-head-cover.jpg'; }} />
                                </div>
                                {/* 右侧：高级感排版文案区 */}
                                <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1 }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                                            <span style={{ fontSize: '13px', fontWeight: '700', color: '#94a3b8' }}>{item.date}</span>
                                            <span style={{ fontSize: '12px', fontWeight: '600', color: '#10b981', backgroundColor: '#ecfdf5', padding: '2px 8px', borderRadius: '4px' }}>
                                                {getLocal(item.category)}
                                            </span>
                                        </div>
                                        <h3 style={{ color: '#0f172a', fontSize: '18px', fontWeight: '800', lineHeight: 1.4, marginBottom: '10px', letterSpacing: '-0.01em' }}>
                                            {getLocal(item.title)}
                                        </h3>
                                        <p style={{ color: '#64748b', fontSize: '14px', lineHeight: 1.6, margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                                            {getLocal(item.summary)}
                                        </p>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#2563eb', fontSize: '14px', fontWeight: '700', marginTop: '16px' }}>
                                        <span>{isEn ? 'Read Details' : isJa ? '詳細を見る' : '查看详情'}</span>
                                        <span>→</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ==================== 🎛️ 驱动计算得出的自动化翻页组件 ==================== */}
                {totalPages > 1 && (
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '56px' }}>
                        <button 
                            disabled={currentPage === 1}
                            onClick={() => { setCurrentPage(p => p - 1); window.scrollTo(0,0); }}
                            style={{ padding: '10px 16px', borderRadius: '10px', border: '1px solid #e2e8f0', backgroundColor: '#fff', cursor: currentPage === 1 ? 'not-allowed' : 'pointer', color: '#475569', opacity: currentPage === 1 ? 0.5 : 1 }}
                        >
                            ←
                        </button>
                        {[...Array(totalPages)].map((_, idx) => (
                            <button
                                key={idx}
                                onClick={() => { setCurrentPage(idx + 1); window.scrollTo(0,0); }}
                                style={{ width: '40px', height: '40px', borderRadius: '10px', border: 'none', backgroundColor: currentPage === idx + 1 ? '#2563eb' : '#fff', color: currentPage === idx + 1 ? '#fff' : '#475569', border: currentPage === idx + 1 ? 'none' : '1px solid #e2e8f0', cursor: 'pointer', fontWeight: '700', fontSize: '14px' }}
                            >
                                {idx + 1}
                            </button>
                        ))}
                        <button 
                            disabled={currentPage === totalPages}
                            onClick={() => { setCurrentPage(p => p + 1); window.scrollTo(0,0); }}
                            style={{ padding: '10px 16px', borderRadius: '10px', border: '1px solid #e2e8f0', backgroundColor: '#fff', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', color: '#475569', opacity: currentPage === totalPages ? 0.5 : 1 }}
                        >
                            →
                        </button>
                    </div>
                )}
            </div>

            {/* ==================== 📥 沉浸式高级内嵌阅读抽屉面板 ==================== */}
            <div className={`global-drawer-overlay ${selectedNews ? 'open' : ''}`} onClick={() => setSelectedNews(null)} />
            <div className={`global-drawer-panel ${selectedNews ? 'open' : ''}`}>
                {selectedNews && (
                    <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                            <span style={{ fontSize: '14px', fontWeight: '700', color: '#94a3b8' }}>{selectedNews.date}</span>
                            <button 
                                onClick={() => setSelectedNews(null)}
                                style={{ background: '#f1f5f9', border: 'none', width: '36px', height: '36px', borderRadius: '50%', cursor: 'pointer', color: '#64748b', fontWeight: 'bold', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                            >
                                ✕
                            </button>
                        </div>
                        <span style={{ fontSize: '12px', fontWeight: '700', color: '#2563eb', backgroundColor: '#eff6ff', padding: '4px 10px', borderRadius: '6px' }}>
                            {getLocal(selectedNews.category)}
                        </span>
                        <h2 style={{ color: '#0f172a', fontSize: '24px', fontWeight: '800', lineHeight: 1.4, margin: '16px 0 32px 0', letterSpacing: '-0.01em' }}>
                            {getLocal(selectedNews.title)}
                        </h2>
                        {/* 👑 核心配合点：抽屉打开时，执行当前选择新闻对象的内联富文本渲染渲染函数，自动喷吐出复杂的表格或排版 */}
                        <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '32px', color: '#475569', fontSize: '15px', lineHeight: '1.8' }}>
                            {selectedNews.contentRender(lang)}
                        </div>
                    </div>
                )}
            </div>

        </div>
    );
}