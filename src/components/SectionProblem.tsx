import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { XCircle, Activity, Lock } from 'lucide-react';
import './SectionProblem.css';

export const SectionProblem: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="problem-section" id="problem">
            <div className="container">
                <div className={`section-header fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                    <h2 className="section-title">The Problem with Golf Performance Technology Today.</h2>
                </div>

                <div ref={ref} className="problem-grid">
                    {/* Card 1 */}
                    <div className={`problem-card fade-in-up delay-100 ${hasIntersected ? 'visible' : ''}`}>
                        <div className="icon-wrapper">
                            <XCircle className="problem-icon" />
                        </div>
                        <h3 className="problem-card-title">Limited Adoption</h3>
                        <p className="problem-card-text">
                            Current tech is not scalable because of inherent friction. Existing solutions require dedicated hardware, routine changes, and/or complex setups that limit utility to controlled environments.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className={`problem-card fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`}>
                        <div className="icon-wrapper">
                            <Activity className="problem-icon" />
                        </div>
                        <h3 className="problem-card-title">Segmented Data</h3>
                        <p className="problem-card-text">
                            Current technologies only measure one element (swing, equipment, or ball physics). But golf performance is a systems problem – treating these three system elements independently misses the opportunity to create an integrated performance dataset.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div className={`problem-card fade-in-up delay-300 ${hasIntersected ? 'visible' : ''}`}>
                        <div className="icon-wrapper">
                            <Lock className="problem-icon" />
                        </div>
                        <h3 className="problem-card-title">Siloed Ownership</h3>
                        <p className="problem-card-text">
                            Data is siloed across the golf ecosystem, fractured between manufacturers, coaches and players. This isolation fundamentally limits its usefulness for product development and player improvement.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
