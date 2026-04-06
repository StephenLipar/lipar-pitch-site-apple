import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { CloudOff, ShieldOff, Smartphone } from 'lucide-react';
import './SectionProblem.css';

export const SectionProblem: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="problem-section" id="problem">
            <div className="container">
                <div className={`section-header fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                    <h2 className="section-title">The Problem: The Cloud Latency Compromise and The Privacy Deficit.</h2>
                </div>

                <div ref={ref} className="problem-grid">
                    {/* Card 1 */}
                    <div className={`problem-card fade-in-up delay-100 ${hasIntersected ? 'visible' : ''}`}>
                        <div className="icon-wrapper">
                            <CloudOff className="problem-icon" />
                        </div>
                        <h3 className="problem-card-title">The Cloud Latency Compromise</h3>
                        <p className="problem-card-text">
                            Hyperscale competitors are rushing to build AI sports platforms reliant on massive server-side processing. These solutions demand continuous, high-bandwidth data transmission, introducing unacceptable latency and failing entirely in areas with poor cellular coverage—such as golf courses, alpine ski slopes, and expansive athletic fields.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className={`problem-card fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`}>
                        <div className="icon-wrapper">
                            <ShieldOff className="problem-icon" />
                        </div>
                        <h3 className="problem-card-title">The Privacy Deficit</h3>
                        <p className="problem-card-text">
                            Current AI sports analytics require athletes to upload highly personal biomechanical data and high-definition video to third-party servers. This architecture creates a profound privacy vulnerability that fundamentally contradicts the expectations of modern premium technology consumers.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className={`problem-card fade-in-up delay-300 ${hasIntersected ? 'visible' : ''}`}>
                        <div className="icon-wrapper">
                            <Smartphone className="problem-icon" />
                        </div>
                        <h3 className="problem-card-title">The Ecosystem Void</h3>
                        <p className="problem-card-text">
                            Today, the most sophisticated imaging system ever integrated into a consumer device—the iPhone camera—sits entirely idle during the athlete’s most performance-critical moments. The broader health and fitness ecosystem remains fragmented, passively tracking heart rate and basic movement without actively measuring the precise kinematics that determine athletic outcomes.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
