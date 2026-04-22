import { useEffect, useState } from 'react';

export default function SimpleCarousel({ slides = [] }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (!slides.length) return;
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % slides.length);
        }, 4500);
        return () => clearInterval(timer);
    }, [slides.length]);

    if (!slides.length) return null;

    const current = slides[index];

    return (
        <div
            className="glass-card"
            style={{
                overflow: 'hidden',
                minHeight: 360,
                position: 'relative',
                borderRadius: 28
            }}
        >
            <div
                style={{
                    minHeight: 360,
                    backgroundImage: `linear-gradient(90deg, rgba(10,20,40,.58), rgba(10,20,40,.12)), url(${current.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    alignItems: 'end',
                    padding: 32,
                    color: '#fff'
                }}
            >
                <div style={{ maxWidth: 560 }}>
                    <h3 style={{ fontSize: 30, margin: 0, fontWeight: 800 }}>{current.title}</h3>
                    <p style={{ marginTop: 12, lineHeight: 1.8, opacity: 0.95 }}>{current.desc}</p>
                </div>
            </div>

            <div style={{ position: 'absolute', right: 18, bottom: 18, display: 'flex', gap: 8 }}>
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex(i)}
                        style={{
                            width: 10,
                            height: 10,
                            borderRadius: 999,
                            border: 'none',
                            background: i === index ? '#fff' : 'rgba(255,255,255,.45)',
                            cursor: 'pointer'
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
