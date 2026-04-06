import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { ArrowRight, Users } from 'lucide-react';
import './SectionFooter.css';

interface SectionFooterProps {
    onOpenAbout: () => void;
}

export const SectionFooter: React.FC<SectionFooterProps> = ({ onOpenAbout }) => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="footer-section" id="partnership">
            <div className="footer-container">

                <div ref={ref} className={`footer-content fade-in-up ${hasIntersected ? 'visible' : ''}`}>
                    <h2 className="footer-headline">Why Apple?</h2>
                    <p className="footer-copy">
                        Apple's brand DNA is rooted in empowering users through elegant hardware and ecosystem-driven software. By seamlessly merging the camera, neural engine, and Apple Watch, you lead the industry in consumer health and fitness technology.
                    </p>
                    <p className="footer-copy">
                        Apple possesses unparalleled structural advantages: sensor hardware footprint (iPhone + Watch), a massive health and fitness ecosystem (HealthKit), and unmatched distribution (the App Store).
                    </p>
                    <p className="footer-copy">
                        LiPAR provides the proprietary computer vision and physics layer needed to turn every iPhone into an elite launch monitor and golf coaching platform, anchoring golfers permanently to the iOS ecosystem.
                    </p>

                    <div className={`cta-container fade-in-up delay-200 ${hasIntersected ? 'visible' : ''}`}>
                        <div className="cta-button-group">
                            <a href="mailto:Reed@lipargolf.com?subject=Strategic%20Partnership%20Discussion" className="btn btn-primary btn-large cta-btn">
                                DISCUSS PARTNERSHIP OPPORTUNITIES <ArrowRight className="btn-icon" />
                            </a>
                            <button onClick={onOpenAbout} className="btn btn-secondary btn-large cta-btn">
                                About LiPAR Team <Users className="btn-icon" size={18} />
                            </button>
                        </div>
                        <p className="cta-subtext">We’re open to exploring different paths - acquisition, licensing, or a broader strategic relationship</p>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} LiPAR Performance Technologies. Strictly Confidential.</p>
            </div>
        </section>
    );
};
