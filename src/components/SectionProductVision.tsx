import React, { useState } from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Smartphone, Watch, Heart, Activity, Glasses } from 'lucide-react';
import './SectionProductVision.css';

const ECOSYSTEM_NODES = [
    { id: 'iphone', icon: <Smartphone className="node-icon" />, title: 'Native Camera Integration', description: 'The core spatial intelligence experience. Instant, highly scalable shot tracking and complex biomechanical analysis processed silently via the Neural Engine without a dedicated app download.' },
    { id: 'watch', icon: <Watch className="node-icon" />, title: 'Apple Watch Synchronization', description: 'Real-time haptic feedback, swing tempo analysis, and actionable coaching cues delivered straight to the wrist via native watchOS capabilities.' },
    { id: 'healthkit', icon: <Heart className="node-icon" />, title: 'HealthKit Foundation', description: 'Detailed biomechanics, joint stress calculations, and cardiovascular exertion seamlessly written to the Health app to support holistic, AI-driven injury prevention and longevity modeling.' },
    { id: 'fitness', icon: <Activity className="node-icon" />, title: 'Apple Sports & Fitness+ Synergy', description: 'Compare your personal launch metrics and swing speed against live PGA Tour benchmarks within Apple Sports, followed by customized recovery and strength modules triggered automatically in Fitness+.' },
    { id: 'vision', icon: <Glasses className="node-icon" />, title: 'Vision Pro Spatial Replays', description: 'Deep-dive analytics where users can step inside their own swing in immersive, stereoscopic 3D, observing micro-mechanics and physics overlays from any angle in their physical space.' }
];

export const SectionProductVision: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="product-vision-section" id="product-vision">
            <div className="container">
                <div className={`section-header fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                    <h2 className="section-title" style={{ maxWidth: '900px', margin: '0 auto' }}>Product Vision: The Unified Apple Performance Ecosystem</h2>
                    <p className="vision-subtitle" style={{ maxWidth: '800px' }}>
                        A foundational spatial technology layer that connects Apple's hardware and services into a continuous, unbroken loop of athletic improvement, biometric monitoring, and engagement.
                    </p>
                </div>

                <div ref={ref} className={`ecosystem-timeline fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`}>
                    <div className="timeline-connector-line"></div>
                    <div className="timeline-nodes">
                        {ECOSYSTEM_NODES.map((node, index) => (
                            <div key={node.id} className={`timeline-item-container ${activeIndex === index ? 'active' : ''}`}>
                                <div 
                                    className={`timeline-node-wrapper ${activeIndex === index ? 'active' : ''}`}
                                    onMouseEnter={() => setActiveIndex(index)}
                                    onClick={() => setActiveIndex(index)}
                                >
                                    <div className="node-icon-container">
                                        {node.icon}
                                    </div>
                                    <div className="node-label">{node.id.toUpperCase()}</div>
                                </div>
                                <div className={`mobile-description ${activeIndex === index ? 'active' : ''}`}>
                                    <h3>{node.title}</h3>
                                    <p>{node.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`ecosystem-description fade-in-up delay-400 ${hasIntersected ? 'visible' : ''}`}>
                    <div className="description-content">
                        <h3>{ECOSYSTEM_NODES[activeIndex].title}</h3>
                        <p>{ECOSYSTEM_NODES[activeIndex].description}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
