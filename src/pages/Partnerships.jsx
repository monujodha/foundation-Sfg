import React from 'react';
import heroBg from '../images/Organic.jpg';

const Partnerships = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title text-white">Support & Partnerships</h1>
                        <p className="hero-subtitle text-white">How You Can Engage</p>
                    </div>
                </div>
            </div>
            <section className="partner-sec py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-8">
                            <div className="text-center mb-5">
                                <h2 className="mb-3">Ways to Engage With Us</h2>
                                <p className="text-muted">We welcome partners aligned with long-term impact.</p>
                            </div>

                            <div className="list-group shadow-sm mb-5">
                                <div className="list-group-item list-group-item-action p-4 d-flex align-items-center">
                                    <i className="fas fa-handshake fa-2x text-primary me-4"></i>
                                    <div>
                                        <h5 className="mb-1 fw-bold">Institutional Partnerships</h5>
                                        <p className="mb-0 small text-muted">Collaborate on district-scale implementation.</p>
                                    </div>
                                </div>
                                <div className="list-group-item list-group-item-action p-4 d-flex align-items-center">
                                    <i className="fas fa-building fa-2x text-primary me-4"></i>
                                    <div>
                                        <h5 className="mb-1 fw-bold">CSR Collaborations</h5>
                                        <p className="mb-0 small text-muted">Corporate Social Responsibility initiatives.</p>
                                    </div>
                                </div>
                                <div className="list-group-item list-group-item-action p-4 d-flex align-items-center">
                                    <i className="fas fa-university fa-2x text-primary me-4"></i>
                                    <div>
                                        <h5 className="mb-1 fw-bold">Research & Academic Support</h5>
                                        <p className="mb-0 small text-muted">Scientific research and data analysis.</p>
                                    </div>
                                </div>
                                <div className="list-group-item list-group-item-action p-4 d-flex align-items-center">
                                    <i className="fas fa-lightbulb fa-2x text-primary me-4"></i>
                                    <div>
                                        <h5 className="mb-1 fw-bold">Knowledge Contribution</h5>
                                        <p className="mb-0 small text-muted">Expertise in agriculture, energy, or culture.</p>
                                    </div>
                                </div>
                                <div className="list-group-item list-group-item-action p-4 d-flex align-items-center">
                                    <i className="fas fa-rupee-sign fa-2x text-primary me-4"></i>
                                    <div>
                                        <h5 className="mb-1 fw-bold">Responsible Funding Support</h5>
                                        <p className="mb-0 small text-muted">Long-term financial backing.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Partnerships;
