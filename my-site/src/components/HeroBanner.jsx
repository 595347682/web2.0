export default function HeroBanner({ title, subtitle, image, children }) {
    return (
        <section
            style={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: 400, /* 💡 微调1：把高度从 560 稍微降到 400，让它看起来更紧凑精致 */
                display: 'flex',
                alignItems: 'center',
                color: '#fff',
                backgroundImage: `linear-gradient(90deg, rgba(10,20,40,.82), rgba(10,20,40,.45)), url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                /* 👑 核心修改1：锁定头图最大宽度，防止在超宽屏幕上无限拉伸 */
                maxWidth: '1440px', 
                margin: '0 auto', /* 让整个头图在页面中央居中 */
                // borderRadius: '12px', /* 可选：如果您想让头图四周有圆角，可以把最前面的斜杠删掉 */
            }}
        >
            {/* 魔法光晕背景，保持不变 */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'radial-gradient(circle at 20% 20%, rgba(255,255,255,.10), transparent 32%), radial-gradient(circle at 80% 30%, rgba(31,111,235,.22), transparent 30%)'
                }}
            />
            
            {/* 👑 核心修改2：文字容器加上安全边距和对齐控制 */}
            <div className="container" style={{ 
                position: 'relative', 
                zIndex: 1,
                width: '100%',
                padding: '0 32px', /* 安全页边距：保证文字距离屏幕左右永远至少有 32px 的空隙 */
                display: 'flex',
                justifyContent: 'center' /* 让内部文字块整体水平居中 */
            }}>
                <div style={{ 
                    maxWidth: 800, /* 稍微放宽一点文字区的限制，防止换行太碎 */
                    /* 👑 核心修改3：文字对齐方式！'center' 是居中，如果您喜欢靠左，改成 'left' 即可 */
                    textAlign: 'center' 
                }}>
                    <h1 style={{ fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.1, margin: 0, fontWeight: 800 }}>
                        {title}
                    </h1>
                    <p style={{ marginTop: 24, fontSize: 18, lineHeight: 1.8, opacity: 0.9 }}>
                        {subtitle}
                    </p>
                    <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center' }}>
                        {children}
                    </div>
                </div>
            </div>
        </section>
    );
}
