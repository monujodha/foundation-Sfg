import React from 'react';

const About = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1">
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title">About Us</h1>
                        <p className="hero-subtitle">Our Philosophy & Approach</p>
                    </div>
                </div>
            </div>
            <section className="about-sec">
                <div className="container">
                    <div className="row">
                        <div className="col-12 mb-5">
                            <h2>Our Philosophy</h2>
                            <p className="lead">Social problems cannot be solved sustainably through emotion alone. They require systems, scale, and discipline.</p>
                            <p>Sri Gopesh Foundation blends:</p>
                            <ul>
                                <li>Ethical values</li>
                                <li>Scientific planning</li>
                                <li>Professional operations</li>
                                <li>Long-term vision</li>
                            </ul>
                            <p>Our work is designed to remain relevant, functional, and impactful for decades.</p>
                        </div>
                        <div className="col-12">
                            <h2>Our Approach</h2>
                            <p>We believe:</p>
                            <ul>
                                <li>Welfare must be economically supported</li>
                                <li>Culture must evolve with time</li>
                                <li>Sustainability must be measurable</li>
                                <li>Institutions must outlive individuals</li>
                            </ul>
                            <p>This philosophy guides every decision we take.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
