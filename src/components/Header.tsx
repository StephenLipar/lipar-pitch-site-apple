import React from 'react';
import './Header.css';

export const Header: React.FC = () => {
    return (
        <header className="lipar-header">
            <div className="header-container">
                <div className="logo-container">
                    {/* Animated SVG representation of the LiPAR logo */}
                    <svg className="lipar-logo-svg" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        {/* Outer Rings (Radar/WiFi feel) */}
                        <circle cx="50" cy="50" r="45" fill="none" stroke="var(--color-action-blue)" strokeWidth="6" className="ring outer" strokeDasharray="210 282" strokeDashoffset="0" strokeLinecap="round" transform="rotate(-90 50 50)" />
                        <circle cx="50" cy="50" r="32" fill="none" stroke="var(--color-action-blue)" strokeWidth="6" className="ring middle" strokeDasharray="140 201" strokeDashoffset="-20" strokeLinecap="round" transform="rotate(-90 50 50)" />
                        <circle cx="50" cy="50" r="19" fill="none" stroke="var(--color-action-blue)" strokeWidth="6" className="ring inner" strokeDasharray="80 119" strokeDashoffset="-10" strokeLinecap="round" transform="rotate(-90 50 50)" />

                        {/* Central L shape forming the core */}
                        <path d="M 42 15 L 42 70 A 10 10 0 0 0 52 80 L 75 80" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="square" className="logo-l-shape" />

                        {/* The 'Ball' or 'Dot' */}
                        <circle cx="52" cy="54" r="6" fill="#FFFFFF" className="logo-dot" />
                    </svg>
                    <div className="logo-text">
                        <span className="lipar">LiPAR</span>
                        <span className="golf">golf</span>
                        <div className="blue-dot"></div>
                    </div>
                </div>

                <div className="header-cta">
                    <a href="mailto:Reed@lipargolf.com?subject=Strategic%20Partnership%20Discussion" className="button button-small">Discuss Strategic Partnership</a>
                </div>
            </div>
        </header>
    );
};
