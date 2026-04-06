import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Target, TrendingUp, DollarSign, Megaphone, LineChart, ChevronRight } from 'lucide-react';
import './SectionAppleOpportunity.css';

const TABS = [
    {
        id: 'revenue',
        title: 'Services & Hardware Revenue',
        icon: <DollarSign className="tab-icon" />,
        points: [
            "Drive Apple One subscriptions by making advanced AI coaching an exclusive service",
            "Increase iCloud adoption through massive storage needs of 4K 60fps swing video libraries",
            "Accelerate Apple Watch hardware upgrades for golfers wanting high-fidelity sensor fusion",
            "Anchor high-margin users mathematically tied to the iOS and watchOS ecosystem"
        ]
    },
    {
        id: 'engagement',
        title: 'Ecosystem Lock-in',
        icon: <Target className="tab-icon" />,
        points: [
            "Seamlessly link swing metrics into Apple Fitness+ for holistic golf health profiles",
            "Provide instant, actionable feedback natively on the wrist during any practice session",
            "Create network-effects among golfers sharing multi-camera swing analyses via iMessage",
            "Make leaving the iPhone ecosystem unthinkable for serious golfers"
        ]
    },
    {
        id: 'differentiation',
        title: 'Platform Dominance',
        icon: <Megaphone className="tab-icon" />,
        points: [
            "Preempt competitors by offering the definitive first-party AI golf solution",
            "Showcase the raw power of the Neural Engine and Core ML through real-time physics tracking",
            "Establish absolute superiority in computer vision applications directly on-device",
            "Turn every iPhone into an elite launch monitor out of the box"
        ]
    },
    {
        id: 'innovation',
        title: 'Health & Sensor Innovation',
        icon: <LineChart className="tab-icon" />,
        points: [
            "Capture the world’s largest and most precise dataset of golfer biomechanics",
            "Pioneer new HealthKit schemas mapping rotational mobility and kinematic sequencing",
            "Validate next-generation sensor-fusion algorithms blending LiDAR, IMU, and Vision",
            "Expand watchOS utility from generic movement into pure athletic precision"
        ]
    },
    {
        id: 'positioning',
        title: 'Competitive Positioning',
        icon: <TrendingUp className="tab-icon" />,
        points: [
            "Control the primary performance data layer for an elite global demographic",
            "Marginalize legacy third-party hardware manufacturers (e.g. TrackMan, Foresight)",
            "Command the digital golf ecosystem before fragmented third-parties establish moats",
            "Reinforce the narrative of iPhone as a professional-grade athletic tool"
        ]
    }
];

export const SectionAppleOpportunity: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });
    const [activeTab, setActiveTab] = useState(TABS[0].id);

    const activeTabData = TABS.find((t) => t.id === activeTab) || TABS[0];

    return (
        <section className="opportunity-section" id="opportunity">
            <div className="container">
                <div className={`section-header fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                    <h2 className="section-title">Immediate Strategic Applications.</h2>
                    <p className="opportunity-subtitle">
                        Leveraging LiPAR's computer vision capabilities translates directly to strategic advantages.
                    </p>
                    <p className="opportunity-intro-copy mt-4">
                        LiPAR’s ability to capture and measure swing data at scale transforms swing data into a proprietary strategic asset capable of driving services revenue, increasing ecosystem engagement, showcasing Apple hardware capabilities, accelerating health innovation and strengthening platform dominance.
                    </p>
                </div>

                <div ref={ref} className={`tabs-container fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`}>
                    <div className="tabs-sidebar">
                        {TABS.map((tab) => (
                            <button
                                key={tab.id}
                                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                                onClick={() => setActiveTab(tab.id)}
                            >
                                <span className="tab-icon-wrapper">{tab.icon}</span>
                                <span className="tab-title-text">{tab.title}</span>
                                {activeTab === tab.id && <ChevronRight className="tab-active-indicator" size={16} />}
                            </button>
                        ))}
                    </div>
                    <div className="tab-content-area">
                        <div className="tab-content-header">
                            <div className="icon-wrapper-blue">
                                {activeTabData.icon}
                            </div>
                            <h3>{activeTabData.title}</h3>
                        </div>
                        <ul className="tab-points-list">
                            {activeTabData.points.map((point, idx) => (
                                <li key={idx} className="tab-point-item">
                                    <div className="point-bullet"></div>
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className={`key-insight fade-in-up delay-400 ${hasIntersected ? 'visible' : ''}`}>
                    <div className="insight-badge">KEY INSIGHT</div>
                    <p className="insight-text">
                        Owning this dataset isn't just a marketing advantage—it directly enables better product development methodologies and creates a formidable, <strong>long-term competitive moat</strong>.
                    </p>
                </div>
            </div>
        </section>
    );
};
