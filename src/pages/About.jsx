import React from 'react';
import heroBg from '../images/sas2.jpg';

const About = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title text-white">About Sri Gopesh Foundation</h1>
                        <p className="hero-subtitle text-white">Purpose-Driven. Systems-Oriented. Long-Term.</p>
                    </div>
                </div>
            </div>
            <section className="about-sec py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            {/* Philosophy Section */}
                            <div className="mb-5">
                                <span className="sub-title text-success">Our Philosophy</span>
                                <h2 className="mb-4">Systems, Scale, and Discipline</h2>
                                <p className="lead mb-4">Social problems cannot be solved sustainably through emotion alone. They require systems, scale, and discipline.</p>
                                <p className="mb-3">Sri Gopesh Foundation blends:</p>
                                <div className="row g-4 mb-4">
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-center p-3 bg-light rounded">
                                            <i className="fas fa-heart text-success me-3 fa-lg"></i>
                                            <h5 className="mb-0">Ethical Values</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-center p-3 bg-light rounded">
                                            <i className="fas fa-flask text-success me-3 fa-lg"></i>
                                            <h5 className="mb-0">Scientific Planning</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-center p-3 bg-light rounded">
                                            <i className="fas fa-tasks text-success me-3 fa-lg"></i>
                                            <h5 className="mb-0">Professional Operations</h5>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-center p-3 bg-light rounded">
                                            <i className="fas fa-eye text-success me-3 fa-lg"></i>
                                            <h5 className="mb-0">Long-term Vision</h5>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-muted">Our work is designed to remain relevant, functional, and impactful for decades.</p>
                            </div>

                            {/* Approach Section */}
                            <div className="mt-5">
                                <span className="sub-title text-success">Our Approach</span>
                                <h2 className="mb-4">Guiding Principles</h2>
                                <p className="lead mb-4">We believe that for any solution to be lasting, it must follow these core tenets:</p>
                                <ul className="list-group list-group-flush mb-4">
                                    <li className="list-group-item bg-transparent py-3 lead"><i className="fas fa-check-circle text-success me-3"></i> Welfare must be economically supported</li>
                                    <li className="list-group-item bg-transparent py-3 lead"><i className="fas fa-check-circle text-success me-3"></i> Culture must evolve with time</li>
                                    <li className="list-group-item bg-transparent py-3 lead"><i className="fas fa-check-circle text-success me-3"></i> Sustainability must be measurable</li>
                                    <li className="list-group-item bg-transparent py-3 lead"><i className="fas fa-check-circle text-success me-3"></i> Institutions must outlive individuals</li>
                                </ul>
                                <div className="alert alert-success border-0 bg-success bg-opacity-10">
                                    <p className="mb-0 text-success fw-bold text-center"> These principles guide every decision we take—from infrastructure to education.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;
