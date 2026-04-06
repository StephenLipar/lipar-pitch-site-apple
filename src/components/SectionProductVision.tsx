import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Trophy, Medal, Crosshair, BarChart2, ShoppingCart } from 'lucide-react';
import './SectionProductVision.css';

const PILLARS = [
    { id: 'leaderboards', icon: <Trophy className="pillar-icon" />, title: 'Leaderboards', description: 'Global and local rankings based on real verified launch data', image: '/images/Leaderboards.png' },
    { id: 'leagues', icon: <Medal className="pillar-icon" />, title: 'Leagues', description: 'Skill tests, challenges and virtual competitions among peers', image: '/images/Leagues.png' },
    { id: 'open-range', icon: <Crosshair className="pillar-icon" />, title: 'Open range', description: 'The core launch monitor experience. Instant, scalable shot tracking.', image: '/images/Open_Range.png' },
    { id: 'insights', icon: <BarChart2 className="pillar-icon" />, title: 'Games & insights', description: 'Deep-dive analytics and practice games to lower handicaps', image: '/images/Insights.png' },
    { id: 'store', icon: <ShoppingCart className="pillar-icon" />, title: 'Store & fitting', description: 'AI-driven club recommendations directly linked to swing mechanics', image: '/images/Store_Fitting.png' }
];

const getPositionClass = (index: number, activeIndex: number) => {
    let diff = (index - activeIndex) % PILLARS.length;
    if (diff < 0) diff += PILLARS.length;
    switch (diff) {
        case 0: return 'center';
        case 1: return 'mid-right';
        case 2: return 'far-right';
        case 3: return 'far-left';
        case 4: return 'mid-left';
        default: return 'hidden';
    }
};

export const SectionProductVision: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });
    const [activeIndex, setActiveIndex] = useState(2); // Start with 'Open range' as center

    return (
        <section className="product-vision-section" id="product-vision">
            <div className="container">
                <div className={`section-header fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                    <h2 className="section-title">Product Vision</h2>
                    <p className="vision-subtitle">A technology layer for the modern golf ecosystem, turning performance data into commerce, engagement and community</p>
                </div>

                <div ref={ref} className="vision-toggles">
                    {PILLARS.map((pillar, index) => (
                        <div
                            key={pillar.id}
                            className={`vision-pillar ${activeIndex === index ? 'featured' : ''} fade-in-up delay-${Math.min(index * 100 + 100, 500)} ${hasIntersected ? 'visible' : ''}`}
                            onClick={() => setActiveIndex(index)}
                            style={{ cursor: 'pointer' }}
                        >
                            <div className={`pillar-icon-wrapper ${activeIndex === index ? 'pulse' : ''}`}>
                                {pillar.icon}
                            </div>
                            <h4>{pillar.title}</h4>
                            <p>{pillar.description}</p>
                        </div>
                    ))}
                </div>

                <div className={`mockup-container fade-in-up delay-600 ${hasIntersected ? 'visible' : ''}`}>
                    <div className="mockup-screens">
                        {PILLARS.map((pillar, index) => {
                            const positionClass = getPositionClass(index, activeIndex);
                            return (
                                <div
                                    key={`screen-${pillar.id}`}
                                    className={`screen-wireframe ${positionClass}`}
                                    onClick={() => setActiveIndex(index)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <div className="screen-content-wrapper">
                                        <img
                                            src={pillar.image}
                                            alt={`${pillar.title} screen`}
                                            className="screen-image"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                                (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden-fallback');
                                            }}
                                        />
                                        <div className="screen-fallback hidden-fallback">
                                            <div className="screen-header">LIPAR VISION</div>
                                            <div className="screen-stat giant">{index === 2 ? '162' : '...'}</div>
                                            <div className="screen-stat-label">{pillar.title}</div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </section>
    );
};
