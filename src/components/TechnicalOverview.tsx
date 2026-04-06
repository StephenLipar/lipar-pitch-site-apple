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
                    <h3 className="tech-title">Technical Architecture</h3>
                    <p className="tech-subtitle">Leveraging Sensor-Fusion by combining iPhone LiDAR with an array of Computer-Vision AI models.</p>
                </div>

                <div className="tech-grid">
                    <div className="tech-card">
                        <Scan className="tech-icon" />
                        <h4>LiDAR Spatial Grounding</h4>
                        <p>Live 3D spatial mesh reduces reprojection error and anchors trajectory accuracy across environments.</p>
                    </div>
                    <div className="tech-card">
                        <Crosshair className="tech-icon" />
                        <h4>Precision Detection</h4>
                        <p>Object detection pipeline achieving 99.5% mAP@50 and 99.7% Precision. Isolates active ball from multi-ball scenes in real-time.</p>
                    </div>
                    <div className="tech-card">
                        <Activity className="tech-icon" />
                        <h4>Robust Tracking</h4>
                        <p>Concurrent body, hand, and high-speed golf ball tracking under varying lighting and environmental conditions.</p>
                    </div>
                    <div className="tech-card">
                        <Database className="tech-icon" />
                        <h4>Physics Engine Predictions</h4>
                        <p>Outputs Ball Speed, Launch Angle, Spin Rate & Axis, Carry, Total, and precise Shot Direction.</p>
                    </div>
                </div>

                <div className="confidential-section">
                    <div className="blur-overlay">
                        <Lock className="lock-icon" />
                        <h4>Proprietary IP & Architecture</h4>
                        <p>High-Performance Edge Vision System, Multi-Model Tracking Pipeline, Advanced Physics Engine, and Autonomous Reinforcement Data Loops.</p>
                        <div className="nda-badge">LOI/NDA REQUIRED TO VIEW</div>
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
