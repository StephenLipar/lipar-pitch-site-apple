import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { PerformanceGraph } from './PerformanceGraph';

import './SectionSolution.css';

export const SectionSolution: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="solution-section" id="solution">
            <div className="solution-container">
                <div className="solution-top-row">

                    <div className={`solution-content fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                        <h2 className="solution-headline">The Solution: LiPAR.</h2>
                        <p className="solution-copy">
                            LiPAR solves the problem of friction and fragmented data by using <strong>advanced computer vision and AI</strong> to extract swing and ball-flight physics directly from a standard smartphone video.
                        </p>
                        <p className="solution-copy">
                            By combining deep learning with kinetic modeling, we estimate trajectory, precise launch conditions, and detailed swing characteristics in real time—without any additional hardware.
                        </p>
                        <ul className="solution-features">
                            <li>Zero friction user experience</li>
                            <li>Unified tracking of swing, ball, and club</li>
                            <li>Scalable software-based architecture</li>
                        </ul>
                    </div>

                    <div ref={ref} className={`solution-visual fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`}>
                        <div className="video-container">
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
                        </div>
                    </div>
                </div>

                <div className={`solution-validation-row fade-in-up delay-300 ${hasIntersected ? 'visible' : ''}`}>
                    <div className="validation-text">
                        <h3 className="validation-headline">Accuracy Validation: LiPAR v.1 vs Foresight GC3</h3>
                        <p className="solution-copy">
                            Watch our computer vision model track ball flight characteristics in real-time compared directly against a $7,500 dedicated launch monitor.
                        </p>
                    </div>
                    <div className="validation-video-container">
                        <iframe
                            src="https://www.youtube.com/embed/2LbcsCUe9Qw"
                            title="LiPAR v.1 vs Foresight GC3"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="shorts-iframe"
                        ></iframe>
                    </div>
                </div>

                <PerformanceGraph />
            </div>
        </section>
    );
};
