import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Target, TrendingUp, DollarSign, ChevronRight } from 'lucide-react';
import './SectionAppleOpportunity.css';

const TABS = [
    {
        id: 'services',
        title: 'Driving Services Revenue & Apple Intelligence+',
        icon: <DollarSign className="tab-icon" />,
        points: [
            <><strong style={{color: '#FFF'}}>Pro-Level Fitness+ Tiers:</strong> LiPAR enables a highly differentiated, premium subscription tier within Apple Fitness+ focused on elite skill development and sports-specific biomechanical coaching. This directly supports and validates future Apple Intelligence+ monetization models with a tangible, high-value consumer application.</>,
            <><strong style={{color: '#FFF'}}>Unbreakable Ecosystem Retention:</strong> Once an athlete's historical performance data, 3D swing mechanics, and personalized improvement trajectory live exclusively inside HealthKit and iCloud, the switching cost to a competitor platform (such as Android or Google) becomes practically insurmountable.</>,
            <><strong style={{color: '#FFF'}}>Expanding Apple Sports:</strong> Transforming the Apple Sports app from a passive consumption interface for live scores into an active, personalized athletic development platform that seamlessly blends fan engagement with personal content creation and analysis.</>
        ]
    },
    {
        id: 'hardware',
        title: 'Product Differentiation & Hardware Upgrades',
        icon: <Target className="tab-icon" />,
        points: [
            <><strong style={{color: '#FFF'}}>Vision Pro Immersive Video Integration:</strong> Users can capture their athletic movements natively on iPhone and review them in stunning 180-degree spatial video on Apple Vision Pro, analyzing skeletal mechanics and joint loads in full, stereoscopic 3D space.</>,
            <><strong style={{color: '#FFF'}}>Accelerating Premium Hardware Demand:</strong> Establishing a highly differentiated, culturally resonant use case that justifies and accelerates the upgrade cycle for the newest, most expensive iPhone models in high-value international golf markets such as Japan, South Korea, and the United Kingdom.</>
        ]
    },
    {
        id: 'positioning',
        title: 'Competitive Positioning',
        icon: <TrendingUp className="tab-icon" />,
        points: [
            <><strong style={{color: '#FFF'}}>Owning the On-Device Moat:</strong> Decisively neutralizing competitor advances (such as Google Gemini's recent deployment in Olympic winter sports) by capturing the global market for ball-dominant sports with a zero-latency, privacy-first platform that Google simply cannot replicate without physical device dominance.</>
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
                    <h2 className="section-title">Immediate Strategic Applications for the Apple Ecosystem.</h2>
                    <p className="opportunity-subtitle">
                        Integrating LiPAR's system-level spatial artificial intelligence translates directly to massive compounding value across Apple's entire hardware and software portfolio.
                    </p>
                    <p className="opportunity-intro-copy mt-4">
                        LiPAR activates the iPhone camera during the athlete's most performance-critical moments, transforming a historically passive optical sensor into a proprietary strategic asset that drives high-margin Services revenue, deepens ecosystem retention, and establishes Apple as the uncontested global category leader in on-device sports performance technology.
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
                                <li key={idx} className="tab-point-item animated-tab-item" style={{animationDelay: `${idx * 150}ms`}}>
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
                        Integrating this capability isn't just a software feature update—it is a profound retention mechanism aimed precisely at one of the most emotionally invested, highest-spending demographics in global sport, creating a formidable, <strong>long-term competitive moat</strong>.
                    </p>
                </div>
            </div>
        </section>
    );
};
