import React from 'react';
import heroBg from '../images/health.png';

const Impact = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title text-white">Our Impact</h1>
                        <p className="hero-subtitle text-white">Why This Model Works</p>
                    </div>
                </div>
            </div>
            <section className="impact-sec py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="row g-4 mb-5">
                                <div className="col-md-6 col-lg-4">
                                    <div className="card h-100 border-0 shadow-sm">
                                        <div className="card-body text-center p-4">
                                            <div className="mb-3 text-success">
                                                <i className="fas fa-heart fa-2x"></i>
                                            </div>
                                            <h5 className="card-title fw-bold">Reduces Stray Cattle Distress</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 col-lg-4">
                                    <div className="card h-100 border-0 shadow-sm">
                                        <div className="card-body text-center p-4">
                                            <div className="mb-3 text-success">
                                                <i className="fas fa-carrot fa-2x"></i>
                                            </div>
                                            <h5 className="card-title fw-bold">Improves Food Quality Trust</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 col-lg-4">
                                    <div className="card h-100 border-0 shadow-sm">
                                        <div className="card-body text-center p-4">
                                            <div className="mb-3 text-success">
                                                <i className="fas fa-solar-panel fa-2x"></i>
                                            </div>
                                            <h5 className="card-title fw-bold">Generates Clean, Renewable Energy</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 col-lg-4">
                                    <div className="card h-100 border-0 shadow-sm">
                                        <div className="card-body text-center p-4">
                                            <div className="mb-3 text-success">
                                                <i className="fas fa-users fa-2x"></i>
                                            </div>
                                            <h5 className="card-title fw-bold">Creates Rural Employment</h5>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6 col-lg-4">
                                    <div className="card h-100 border-0 shadow-sm">
                                        <div className="card-body text-center p-4">
                                            <div className="mb-3 text-success">
                                                <i className="fas fa-book-reader fa-2x"></i>
                                            </div>
                                            <h5 className="card-title fw-bold">Preserves Knowledge Responsibly</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="text-center">
                                <h3 className="display-6 fw-bold text-dark">"Impact is measured in systems built—not events conducted."</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Impact;
