import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './SectionVision.css';

export const SectionVision: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="vision-section" id="vision">
            <div className="vision-container">

                <div className={`vision-header fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                    <h2 className="section-title" style={{ color: '#fff', textAlign: 'center', marginBottom: '3rem' }}>Strategic Vision: Golf’s Digital Evolution</h2>
                </div>

                <div ref={ref} className={`vision-content text-center fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`} style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <p className="vision-copy" style={{ fontSize: '1.25rem', marginBottom: '2rem', textAlign: 'left' }}>
                        Today, golf is roughly one full generation behind industries like music, retail, and fitness in terms of digital platform development. Most golf technology remains in the utility phase—GPS apps, score tracking, and isolated performance tools—rather than integrated digital platforms.
                    </p>
                    <p className="vision-copy" style={{ fontSize: '1.25rem', marginBottom: '2rem', textAlign: 'left' }}>
                        But golf’s digital evolution is approaching an inflection point. Recent innovations have begun to digitize the golf experience itself, from performance measurement to simulation and AI-based coaching. These developments suggest the potential for a broader digital transformation of the sport. Yet the industry still lacks a dominant, centralized, scalable digital platform that sits at the center of the game.
                    </p>

                    <div className="vision-callout" style={{ margin: '3rem 0', padding: '2rem', borderLeft: '4px solid var(--color-action-blue)', backgroundColor: 'var(--color-bg-dark-elevated)' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: '#fff', margin: 0, lineHeight: '1.4' }}>
                            "When such a platform inevitably emerges, the key strategic question will be: Who will own it?"
                        </h3>
                    </div>

                    <p className="vision-copy" style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--color-action-blue)' }}>
                        LiPAR is uniquely positioned to become the entry point for building that platform.
                    </p>
                </div>
            </div>
        </section>
    );
};
