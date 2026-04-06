import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { Lock, Scan, Activity, Database, Crosshair } from 'lucide-react';
import './TechnicalOverview.css';

export const TechnicalOverview: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

    return (
        <section className="tech-section" id="architecture">
            <div ref={ref} className={`tech-overview-container fade-in-up delay-400 ${hasIntersected ? 'visible' : ''}`}>
                <div className="tech-header">
                    <h3 className="tech-title">Technical Architecture: Engineered Exclusively for Apple Silicon</h3>
                    <p className="tech-subtitle">Leveraging native sensor-fusion by seamlessly blending the CPU, GPU, and the 16-core Apple Neural Engine to dynamically create the most effective hybrid execution plan for spatial tracking.</p>
                </div>

                <div className="tech-grid">
                    <div className="tech-card">
                        <Scan className="tech-icon" />
                        <h4>LiDAR Spatial Grounding</h4>
                        <p>Live 3D spatial mesh generation utilizing the ARKit framework drastically reduces reprojection error and anchors trajectory accuracy across highly variable and uncontrollable environmental conditions.</p>
                    </div>
                    <div className="tech-card">
                        <Crosshair className="tech-icon" />
                        <h4>Core ML Optimization</h4>
                        <p>Our proprietary object detection pipeline is highly optimized via Core ML Tools, achieving 99.5% mAP@50. We utilize advanced weight compression techniques specifically designed for rapid, low-power execution on Mac, iPad, and iPhone hardware.</p>
                    </div>
                    <div className="tech-card">
                        <Activity className="tech-icon" />
                        <h4>Robust Tracking via MLTensor</h4>
                        <p>Efficient, highly stateful models concurrently track body, hand, and high-speed ball physics using complex multi-dimensional arrays, all without draining battery life or triggering thermal throttling on the device.</p>
                    </div>
                    <div className="tech-card">
                        <Database className="tech-icon" />
                        <h4>Physics Engine Predictions</h4>
                        <p>Outputs professional-grade ball speed, launch angle, spin rate, and carry, automatically formatted for immediate, seamless integration into HealthKit and Fitness+ data streams.</p>
                    </div>
                </div>

                <div className="confidential-section">
                    <div className="blur-overlay">
                        <Lock className="lock-icon" />
                        <h4>Proprietary IP & Architecture</h4>
                        <p>Native Core ML Vision System, On-Device Physics Engine, and advanced integration protocols ready for immediate deployment across iOS, watchOS, and visionOS.</p>
                        <div className="nda-badge">ARCHITECTURE REVIEW REQUIRES NDA</div>
                    </div>
                    <div className="blurred-content">
                        <div className="blur-line title"></div>
                        <div className="blur-line"></div>
                        <div className="blur-line short"></div>
                        <div className="blur-line title mt"></div>
                        <div className="blur-line"></div>
                        <div className="blur-line"></div>
                        <div className="blur-line title mt"></div>
                        <div className="blur-line short"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};
