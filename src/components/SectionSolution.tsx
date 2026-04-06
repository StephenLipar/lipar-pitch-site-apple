import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Zap, HeartPulse, ShieldCheck } from 'lucide-react';
import { PerformanceGraph } from './PerformanceGraph';

import './SectionSolution.css';

export const SectionSolution: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="solution-section" id="solution">
            <div className="solution-container">
                <div className="solution-top-row">

                    <div className={`solution-content fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                        <h2 className="solution-headline">The Solution: Native Spatial Intelligence on Apple Silicon.</h2>
                        <p className="solution-copy">
                            LiPAR directly solves the latency and privacy deficit by utilizing the <strong>Apple Neural Engine (ANE)</strong> and the <strong>Core ML framework</strong> to extract complex swing biomechanics and high-speed ball-flight physics directly from the iPhone camera.
                        </p>
                        <p className="solution-copy">
                            By executing our multi-model tracking pipeline entirely on-device, we estimate multi-axis trajectory, precise launch conditions, and detailed skeletal kinetics in real time. Your personal athletic data is never stored on external servers and is used only to respond to your performance requests—representing a massive breakthrough for privacy in sports AI.
                        </p>
                        <ul className="solution-features">
                            <li><Zap size={20} className="sf-symbol" /> Unprecedented On-Device Processing Speed</li>
                            <li><HeartPulse size={20} className="sf-symbol" /> Deep Integration with HealthKit and Core Motion</li>
                            <li><ShieldCheck size={20} className="sf-symbol" /> Groundbreaking Privacy at Every Step</li>
                        </ul>
                    </div>

                    <div ref={ref} className={`solution-visual fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`}>
                        <div className="video-container apple-player-mimic">
                            <iframe
                                width="100%"
                                height="100%"
                                src="https://www.youtube.com/embed/uyI8FsPb82s?autoplay=1&mute=1&loop=1&playlist=uyI8FsPb82s"
                                title="LiPAR Demo"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                            ></iframe>
                            <div className="apple-player-controls"></div>
                        </div>
                    </div>
                </div>

                <div className={`solution-validation-row fade-in-up delay-300 ${hasIntersected ? 'visible' : ''}`}>
                    <div className="validation-text">
                        <h3 className="validation-headline">Performance Validation: On-Device Intelligence vs. Cloud Latency</h3>
                        <p className="solution-copy">
                            Watch our Core ML-optimized spatial tracking model process high-speed ball flight and complex multi-axis biomechanics with absolute zero latency. While competitor platforms require video to be heavily compressed, uploaded to external servers, processed in the cloud, and returned, LiPAR delivers pro-level accuracy instantly, silently, and securely on the device you already own.
                        </p>
                    </div>
                    <div className="validation-video-container apple-player-mimic">
                        <iframe
                            src="https://www.youtube.com/embed/2LbcsCUe9Qw"
                            title="LiPAR v.1 vs Foresight GC3"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="shorts-iframe"
                        ></iframe>
                        <div className="apple-player-controls"></div>
                    </div>
                </div>

                <PerformanceGraph />
            </div>
        </section>
    );
};
