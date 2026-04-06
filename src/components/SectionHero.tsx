import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './SectionHero.css';

export const SectionHero: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver();

    return (
        <section className="hero-section" id="hero">
            <div className="hero-container">
                <div ref={ref} className={`hero-content fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                    <div className="hero-logo-wrapper">
                        <img src="/lipar-logo.png" alt="LiPAR Logo" className="lipar-hero-logo-img" />
                    </div>

                    <h2 className="hero-subheadline">VISION • INTELLIGENCE • PERFORMANCE</h2>
                    <h1 className="hero-headline">The World's Most Advanced Sports Performance System. Already in a Billion Pockets.</h1>
                    <p className="hero-copy">
                        Elite sports performance analysis has historically required expensive, dedicated hardware and controlled laboratory environments. LiPAR is a system-level spatial computing capability built specifically for Apple silicon. We transform the iPhone camera and the Apple Neural Engine into a precision biomechanics and ball-physics engine—processing entirely on-device, in real-time, with groundbreaking privacy.
                    </p>
                    <div className={`hero-actions fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`}>
                        <a href="#solution" className="btn btn-primary btn-large btn-shadow">Explore The Capability</a>
                    </div>
                </div>
                <div className={`hero-visual fade-in-up delay-300 ${hasIntersected ? 'visible' : ''}`}>
                    {/* Abstract representation of a golf swing intersecting with digital data points */}
                    <div className="abstract-visual">
                        <div className="circle-pulse"></div>
                        <div className="data-points"></div>
                        <svg className="swing-arc" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                            <path d="M 10 90 Q 50 10 90 90" strokeWidth="2" stroke="var(--color-action-blue)" className="arc-path" />
                            <circle cx="50" cy="50" r="4" fill="var(--color-accent-green)" />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
};
