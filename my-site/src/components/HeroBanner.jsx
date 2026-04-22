export default function HeroBanner({ title, subtitle, image, children }) {
    return (
        <section
            style={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: 560,
                display: 'flex',
                alignItems: 'center',
                color: '#fff',
                backgroundImage: `linear-gradient(90deg, rgba(10,20,40,.82), rgba(10,20,40,.45)), url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                        'radial-gradient(circle at 20% 20%, rgba(255,255,255,.10), transparent 32%), radial-gradient(circle at 80% 30%, rgba(31,111,235,.22), transparent 30%)'
                }}
            />
            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 720 }}>
                    <h1 style={{ fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 1.05, margin: 0, fontWeight: 800 }}>
                        {title}
                    </h1>
                    <p style={{ marginTop: 20, fontSize: 18, lineHeight: 1.9, opacity: 0.98 }}>
                        {subtitle}
                    </p>
                    <div style={{ marginTop: 32 }}>{children}</div>
                </div>
            </div>
        </section>
    );
}
