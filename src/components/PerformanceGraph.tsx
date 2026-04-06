import React from 'react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import './PerformanceGraph.css';

export const PerformanceGraph: React.FC = () => {
    const { ref, hasIntersected } = useIntersectionObserver({ threshold: 0.1 });

    const distributionData = [
        { train: 0, test: 1 },    // 20
        { train: 0, test: 0 },    // 30
        { train: 4, test: 1 },    // 40
        { train: 18, test: 0 },   // 50
        { train: 62, test: 1 },   // 60
        { train: 49, test: 0 },   // 70
        { train: 29, test: 4 },   // 80
        { train: 55, test: 2 },   // 90
        { train: 23, test: 1 },   // 100
        { train: 38, test: 3 },   // 110
        { train: 26, test: 11 },  // 120
        { train: 18, test: 0 },   // 130
        { train: 15, test: 7 },   // 140
        { train: 6, test: 0 },    // 150
        { train: 8, test: 0 },    // 160
        { train: 13, test: 0 },   // 170
        { train: 5, test: 0 }     // 180
    ];

    return (
        <div ref={ref} className={`performance-graphs-wrapper fade-in-up delay-300 ${hasIntersected ? 'visible' : ''}`}>

            {/* Chart 1: Learning Curve */}
            <div className="performance-graph-container">
                <div className="graph-header">
                    <h4>DATA VELOCITY: ERROR REDUCTION OVER TIME</h4>
                    <p className="graph-subtitle">Continuous accuracy improvements as the active dataset scales.</p>
                </div>
                <div className="graph-svg-wrapper">
                    <svg viewBox="-5 0 490 280" className="chart-svg" preserveAspectRatio="xMidYMid meet">
                        <defs>
                            <linearGradient id="chartGradient1" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="var(--color-accent-teal)" stopOpacity="0.8" />
                                <stop offset="100%" stopColor="var(--color-bg-dark-elevated)" stopOpacity="0" />
                            </linearGradient>
                            <filter id="cyan-glow" x="-50%" y="-50%" width="200%" height="200%">
                                <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="var(--color-accent-teal)" floodOpacity="0.9" />
                            </filter>
                        </defs>

                        {/* Y Axis Grid (Max 12%) */}
                        <line x1="20" y1="0" x2="480" y2="0" className="grid-line" />
                        <line x1="20" y1="50" x2="480" y2="50" className="grid-line" />
                        <line x1="20" y1="100" x2="480" y2="100" className="grid-line" />
                        <line x1="20" y1="150" x2="480" y2="150" className="grid-line" />
                        <line x1="20" y1="200" x2="480" y2="200" className="grid-axis" />

                        {/* Y Axis Labels */}
                        <text x="10" y="5" className="axis-label y-label">12%</text>
                        <text x="10" y="55" className="axis-label y-label">9%</text>
                        <text x="10" y="105" className="axis-label y-label">6%</text>
                        <text x="10" y="155" className="axis-label y-label">3%</text>
                        <text x="10" y="195" className="axis-label y-label">0%</text>

                        {/* X Axis Labels */}
                        <text x="40" y="230" className="axis-label text-center">N=169</text>
                        <text x="130" y="230" className="axis-label text-center">N=338</text>
                        <text x="220" y="230" className="axis-label text-center">N=507</text>
                        <text x="310" y="230" className="axis-label text-center">N=677</text>
                        <text x="460" y="230" className="axis-label text-center">N=1000</text>

                        <text x="250" y="260" className="axis-label text-center muted">Training Dataset Size</text>
                        <text x="-120" y="-10" transform="rotate(-90)" className="axis-label text-center muted" dominantBaseline="middle">Test Mean APE (%)</text>

                        {/* Y = 200 - (val / 12% * 200) */}
                        <path
                            d="M 40 6.4 
                               L 130 61.2 
                               L 220 59.7 
                               L 310 80.2 
                               L 460 148.3
                               L 460 200 
                               L 40 200 Z"
                            fill="url(#chartGradient1)"
                            className="chart-area"
                        />

                        <path
                            d="M 40 6.4 
                               L 130 61.2 
                               L 220 59.7 
                               L 310 80.2
                               L 460 148.3"
                            fill="none"
                            stroke="var(--color-accent-teal)"
                            strokeWidth="3"
                            className="chart-line"
                        />

                        <g className="accuracy-overlays">
                            <circle cx="40" cy="6.4" r="6" fill="var(--color-accent-teal)" stroke="#FFFFFF" strokeWidth="2" filter="url(#cyan-glow)" />
                            <text x="40" y="-8" className="point-label highlight-teal">11.62%</text>

                            <circle cx="130" cy="61.2" r="6" fill="var(--color-accent-teal)" stroke="#FFFFFF" strokeWidth="2" filter="url(#cyan-glow)" />
                            <text x="130" y="47" className="point-label highlight-teal">8.33%</text>

                            <circle cx="220" cy="59.7" r="6" fill="var(--color-accent-teal)" stroke="#FFFFFF" strokeWidth="2" filter="url(#cyan-glow)" />
                            <text x="220" y="45" className="point-label highlight-teal">8.42%</text>

                            <circle cx="310" cy="80.2" r="6" fill="var(--color-accent-teal)" stroke="#FFFFFF" strokeWidth="2" filter="url(#cyan-glow)" />
                            <text x="310" y="66" className="point-label highlight-teal">7.19%</text>

                            <circle cx="460" cy="148.3" r="6" fill="var(--color-accent-teal)" stroke="#FFFFFF" strokeWidth="2" filter="url(#cyan-glow)" />
                            <text x="460" y="132" className="point-label highlight-teal">3.10%</text>
                        </g>
                    </svg>
                </div>
            </div>

            {/* Chart 2: Data Distribution & Accuracy */}
            <div className="performance-graph-container">
                <div className="graph-header">
                    <h4>DATA DISTRIBUTION & MEDIAN ERROR</h4>
                    <p className="graph-subtitle">Data density clearly correlates with peak accuracy (MedAPE).</p>
                </div>
                <div className="graph-svg-wrapper">
                    <svg viewBox="-5 0 490 280" className="chart-svg" preserveAspectRatio="xMidYMid meet">
                        {/* Y Axis Grid (Max 65 shots) */}
                        <line x1="20" y1="15.3" x2="480" y2="15.3" className="grid-line" />
                        <line x1="20" y1="76.9" x2="480" y2="76.9" className="grid-line" />
                        <line x1="20" y1="138.4" x2="480" y2="138.4" className="grid-line" />
                        <line x1="20" y1="200" x2="480" y2="200" className="grid-axis" />

                        {/* Y Axis Labels */}
                        <text x="10" y="20" className="axis-label y-label">60</text>
                        <text x="10" y="82" className="axis-label y-label">40</text>
                        <text x="10" y="143" className="axis-label y-label">20</text>
                        <text x="10" y="195" className="axis-label y-label">0</text>

                        {/* X Axis Labels */}
                        <text x="60.5" y="230" className="axis-label text-center">{'<'} 50</text>
                        <text x="141.5" y="230" className="axis-label text-center">50-80</text>
                        <text x="222.5" y="230" className="axis-label text-center active-axis">80-110</text>
                        <text x="303.5" y="230" className="axis-label text-center">110-140</text>
                        <text x="412" y="230" className="axis-label text-center">{'>='} 140</text>

                        <text x="250" y="260" className="axis-label text-center muted">Ball Speed Range (mph)</text>
                        <text x="-120" y="-10" transform="rotate(-90)" className="axis-label text-center muted" dominantBaseline="middle">Training Shots</text>

                        {/* Histogram Bars (Train Data Background) */}
                        <g className="data-points">
                            {distributionData.map((d, i) => {
                                const x = 20 + (i * 27);
                                const hTrain = d.train * 3.076;
                                const yTrain = 200 - hTrain;
                                return (
                                    <g key={`bin-${i}`}>
                                        {d.train > 0 && (
                                            <rect x={x} y={yTrain} width="24" height={hTrain} className="train-bar" />
                                        )}
                                    </g>
                                );
                            })}
                        </g>

                        {/* Section Dividers */}
                        <line x1="101" y1="20" x2="101" y2="200" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
                        <line x1="182" y1="20" x2="182" y2="200" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
                        <line x1="263" y1="20" x2="263" y2="200" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />
                        <line x1="344" y1="20" x2="344" y2="200" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4" />

                        {/* SVG Filter for Drop Shadow to prevent Safari render bugs */}
                        <defs>
                            <filter id="pill-shadow" x="-20%" y="-20%" width="140%" height="140%">
                                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.5" />
                            </filter>
                            <filter id="green-glow" x="-20%" y="-20%" width="140%" height="140%">
                                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#10B981" floodOpacity="0.6" />
                            </filter>
                        </defs>

                        {/* Accuracy Overlays (MedAPE) */}
                        <g className="accuracy-overlays">
                            <rect x={60.5 - 32} y={100 - 16} width="64" height="32" rx="16" className="accuracy-pill default-pill" filter="url(#pill-shadow)" />
                            <text x="60.5" y="100" className="overlay-metric" dominantBaseline="middle" textAnchor="middle">3.94%</text>

                            <rect x={141.5 - 32} y={100 - 16} width="64" height="32" rx="16" className="accuracy-pill default-pill" filter="url(#pill-shadow)" />
                            <text x="141.5" y="100" className="overlay-metric" dominantBaseline="middle" textAnchor="middle">2.94%</text>

                            <rect x={222.5 - 38} y={100 - 20} width="76" height="40" rx="20" className="accuracy-pill highlight-pill" filter="url(#green-glow)" />
                            <text x="222.5" y="100" className="overlay-metric highlight" dominantBaseline="middle" textAnchor="middle">2.57%</text>

                            <rect x={303.5 - 32} y={100 - 16} width="64" height="32" rx="16" className="accuracy-pill default-pill" filter="url(#pill-shadow)" />
                            <text x="303.5" y="100" className="overlay-metric" dominantBaseline="middle" textAnchor="middle">3.15%</text>

                            <rect x={412 - 32} y={100 - 16} width="64" height="32" rx="16" className="accuracy-pill default-pill" filter="url(#pill-shadow)" />
                            <text x="412" y="100" className="overlay-metric" dominantBaseline="middle" textAnchor="middle">5.65%</text>

                            <text x="222.5" y="65" className="overlay-metric-label" dominantBaseline="middle" textAnchor="middle">MEDIAN ERROR</text>
                        </g>
                    </svg>
                </div>
            </div>

        </div>
    );
};
