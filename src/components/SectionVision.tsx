import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './SectionVision.css';

export const SectionVision: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="vision-section" id="vision">
            <div className="vision-container">

                <div className={`vision-header fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                    <h2 className="section-title">Strategic Vision: The On-Device Arms Race</h2>
                </div>

                <div ref={ref} className={`vision-content fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`}>
                    <div className="newsroom-quote-container">
                        <blockquote>
                            "As AI transitions from cloud-based generative text to real-time spatial awareness, the tech industry is entering an on-device performance arms race. The ultimate winner will be decided not by who owns the most data centers, but by who controls the edge hardware capable of running highly stateful physics models directly in the athlete's hands, instantly, and without compromising privacy."
                        </blockquote>
                    </div>

                    <div className="strategic-copy">
                        <p>
                            LiPAR's architecture natively sidesteps the massive cloud compute inferencing costs associated with video analysis. By executing heavy biomechanical physics models entirely localized on the Neural Engine, LiPAR aligns perfectly with two foundational tenets of Apple's intelligence strategy: <strong>Zero-Latency Performance</strong> and <strong>Absolute Data Privacy.</strong>
                        </p>
                        <p>
                            We are not just calculating golf mechanics; we are validating the processing superiority of Apple Silicon in real-world, high-velocity environments, establishing an insurmountable barrier to entry for cloud-tethered competitors.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
