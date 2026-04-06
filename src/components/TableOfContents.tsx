import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './TableOfContents.css';

export const TableOfContents: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <div className={`toc-container ${scrolled ? 'scrolled' : ''}`}>
            <button className="toc-toggle" onClick={toggleMenu} aria-label="Toggle Table of Contents">
                {isOpen ? <X color="#FFFFFF" /> : <Menu color="#FFFFFF" />}
            </button>

            <nav className={`toc-dropdown ${isOpen ? 'open' : ''}`}>
                <div className="toc-header">
                    <h3>Contents</h3>
                </div>
                <ul className="toc-links">
                    <li><a href="#hero" onClick={closeMenu}>Introduction</a></li>
                    <li><a href="#problem" onClick={closeMenu}>The Problem</a></li>
                    <li><a href="#solution" onClick={closeMenu}>The Solution</a></li>
                    <li><a href="#product-vision" onClick={closeMenu}>Product Vision</a></li>
                    <li><a href="#vision" onClick={closeMenu}>Strategic Vision</a></li>
                    <li><a href="#partnership" onClick={closeMenu}>Why Partner With Us?</a></li>
                </ul>
            </nav>

            {/* Overlay to close menu when clicking outside */}
            {isOpen && <div className="toc-overlay" onClick={closeMenu}></div>}
        </div>
    );
};
