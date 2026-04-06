import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import './SectionAbout.css';

const FOUNDER_DATA = [
    {
        id: 'hayes',
        name: 'Reed Hayes',
        title: 'CEO',
        domain: 'Chief Executive Officer',
        bio: 'Reed Hayes is a leading AI executive and product builder who has innovated at Disney, scaled at Unum, and founded companies recognized by Time magazine.',
        metrics: [
            { label: 'Institutional Innovation', value: 'Creator of Disney Genie — the product experience used by millions of park visitors annually' },
            { label: 'Proven Founder', value: 'Co-Founder, Rendever — Time\'s Top 100 Most Influential Companies' },
            { label: 'Enterprise Scale', value: 'VP, Head of AI/ML at Unum — leading enterprise AI at scale' },
            { label: 'Core AI IP', value: 'Invented Chain-of-Thinking with Generative AI' },
            { label: 'Pedigree', value: 'MIT-trained. Successful start-ups on record. Now building LiPAR.' }
        ]
    },
    {
        id: 'reed',
        name: 'Stephen Reed',
        title: 'CPO',
        domain: 'Chief Product Officer',
        bio: 'Stephen Reed is a product leader who has been on the ground floor of two acquired startups building data collection and analytics software — and he\'s a serious golfer.',
        metrics: [
            { label: 'Enterprise Leadership', value: 'Senior Director of AI Product at The Standard — shipping AI at enterprise scale' },
            { label: 'M&A Execution', value: 'VP of Product at Raven Health — early employee, acquired' },
            { label: 'Product Scale', value: 'Sr. Product Leader at Kin + Carta — early employee, acquired' },
            { label: 'Domain Expertise', value: 'Past D1 Collegiate Golfer. USGA Amateur & Fourball Championship Qualifier. He\'s not just building for golfers — he is one.' }
        ]
    },
    {
        id: 'yang',
        name: 'Yingxiang Yang',
        title: 'CDO',
        domain: 'Chief Data Officer',
        bio: 'Yingxiang Yang holds an MIT Masters and PhD in Computer Science, with research focused on the exact problem most computer vision startups can\'t solve: building accurate models when labeled data is scarce.',
        metrics: [
            { label: 'Academic Moat', value: 'MIT Thesis: multi-modal modeling under data scarcity — the core technical challenge in golf ball flight prediction' },
            { label: 'Data Science Leadership', value: 'Co-Founder & Chief Data Scientist, Mobi Systems' },
            { label: 'Core Competency', value: 'Deep expertise in computer vision — the engine behind LiPAR\'s ball detection and flight prediction pipeline' }
        ]
    },
    {
        id: 'unger',
        name: 'John Unger',
        title: 'Chairman',
        domain: 'Chairman of the Board',
        bio: 'John Unger is a senior executive and attorney who has operated at the highest levels of consumer tech — including as CMO and COO at Asurion, one of the largest device protection companies in the world.',
        metrics: [
            { label: 'Executive Leadership', value: 'Managing Partner, IMI Worldwide Properties' },
            { label: 'Global Scale', value: 'Former CMO, Asurion | COO, Asurion Korea' },
            { label: 'Institutional Pedigree', value: 'Princeton undergraduate. Vanderbilt Law.' },
            { label: 'Platform Readiness', value: 'Brings the legal, commercial, and strategic depth to take LiPAR from product to platform.' }
        ]
    }
];

interface SectionAboutProps {
    isOpen: boolean;
    onClose: () => void;
}

export const SectionAbout: React.FC<SectionAboutProps> = ({ isOpen, onClose }) => {
    const [openFounder, setOpenFounder] = useState<string | null>(null);

    const toggleFounder = (id: string) => {
        setOpenFounder(openFounder === id ? null : id);
    };

    return (
        <section className={`about-overlay ${isOpen ? 'open' : ''}`} id="about-overlay">
            <button className="about-close-button" onClick={onClose} aria-label="Close Executive Matrix">
                <X size={32} />
            </button>

            <div className="about-container">

                {/* 1. The 'Strategic Architecture' Hero Section */}
                <div className="about-hero">
                    <h2 className="institutional-label">The LiPAR Team</h2>
                    <h3 className="investment-thesis-headline">Enterprise Matrix Integration</h3>
                    <p className="investment-thesis-body">
                        LiPAR operates not as a speculative endeavor, but as a turnkey enterprise matrix engineered for the absolute mitigation of acquisition and integration risk. We fuse MIT-grade spatial artificial intelligence with multi-billion-dollar global operational scaling frameworks. Our infrastructure is architected exclusively for seamless deployment within tier-one corporate ecosystems across telecommunications, automotive, and enterprise AI sectors.
                    </p>
                </div>

                {/* 2. The Four Pillars of Executive Supremacy (Founder Matrix) */}
                <div className="founder-matrix">
                    <h2 className="institutional-label text-center margin-bottom-large">The Four Pillars of Executive Supremacy</h2>
                    <div className="founder-accordion-container">
                        {FOUNDER_DATA.map((founder) => (
                            <div
                                key={founder.id}
                                className={`founder-accordion ${openFounder === founder.id ? 'open' : ''}`}
                            >
                                <button className="founder-accordion-header" onClick={() => toggleFounder(founder.id)} aria-expanded={openFounder === founder.id}>
                                    <div className="founder-header-info">
                                        <h4 className="founder-name">{founder.name}</h4>
                                        <span className="founder-title">{founder.title}</span>
                                        <span className="founder-domain">{founder.domain}</span>
                                    </div>
                                    <div className="accordion-icon">
                                        {openFounder === founder.id ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                                    </div>
                                </button>
                                <div className="founder-accordion-body-wrapper">
                                    <div className="founder-accordion-body">
                                        <p>{founder.bio}</p>
                                        <ul className="founder-metrics">
                                            {founder.metrics.map((metric, i) => (
                                                <li key={i}><strong>{metric.label}:</strong> {metric.value}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 3. The 'Synergistic Multiplier' Synthesis */}
                <div className="synthesis-section">
                    <h2 className="institutional-label text-center margin-bottom-large">The Synergistic Multiplier</h2>
                    <div className="synthesis-architecture">
                        <div className="synthesis-node">
                            <div className="node-icon">01</div>
                            <h5>Algorithmic Generation</h5>
                            <p>Dr. Yang's peer-reviewed AI algorithms generate raw predictive superiority.</p>
                        </div>
                        <div className="synthesis-connector"></div>
                        <div className="synthesis-node">
                            <div className="node-icon">02</div>
                            <h5>Frictionless Packaging</h5>
                            <p>Hayes translates algorithms into universally adoptable interface paradigms.</p>
                        </div>
                        <div className="synthesis-connector"></div>
                        <div className="synthesis-node">
                            <div className="node-icon">03</div>
                            <h5>Data Architecture</h5>
                            <p>Reed constructs the product architecture to compound data moats and ensure M&A compliance.</p>
                        </div>
                        <div className="synthesis-connector"></div>
                        <div className="synthesis-node">
                            <div className="node-icon">04</div>
                            <h5>Global Deployment</h5>
                            <p>Unger operationalizes deployment while legally insulating the asset across global theaters.</p>
                        </div>
                    </div>
                </div>

                {/* 4. The Final Call to Action (Corporate Development) */}
                <div className="corporate-cta-section">
                    <div className="corporate-cta-box">
                        <h3 className="cta-headline">Transaction Readiness Assured</h3>
                        <p className="cta-body">
                            The LiPAR asset is structurally primed for immediate absorption. Initial integration protocols, technical specifications, and intellectual property documentation are finalized and secured.
                        </p>
                        <a href="mailto:Reed@lipargolf.com,Stephen@lipargolf.com" className="btn btn-institutional-primary">
                            Initiate Strategic Diligence
                        </a>
                    </div>
                </div>

            </div>
        </section>
    );
};
