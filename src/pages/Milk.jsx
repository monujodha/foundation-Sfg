import React from 'react';
import heroBg from '../images/milk.jpg';

const Milk = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title text-white">Pure & Fresh Milk</h1>
                        <p className="hero-subtitle text-white">Milk for Society, Not Speculation</p>
                    </div>
                </div>
            </div>
            <section className="service-sec py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="text-center mb-5">
                                <p className="lead fs-3 fw-bold text-dark">"Milk is a basic nutritional requirement—not a speculative commodity."</p>
                                <p className="text-muted">Our focus is on purity, transparency, and ethical sourcing.</p>
                            </div>

                            <div className="row g-4 align-items-center">
                                <div className="col-lg-6">
                                    <div className="bg-light p-5 rounded-3 h-100">
                                        <h3 className="section-title mb-4">Key Principles</h3>
                                        <ul className="list-unstyled">
                                            <li className="d-flex align-items-center mb-3">
                                                <i className="fas fa-tint text-primary me-3 fa-lg"></i>
                                                <span className="fs-5">Zero adulteration</span>
                                            </li>
                                            <li className="d-flex align-items-center mb-3">
                                                <i className="fas fa-hand-holding-heart text-primary me-3 fa-lg"></i>
                                                <span className="fs-5">Ethical and dignified animal care</span>
                                            </li>
                                            <li className="d-flex align-items-center mb-3">
                                                <i className="fas fa-map-marker-alt text-primary me-3 fa-lg"></i>
                                                <span className="fs-5">Local production and distribution</span>
                                            </li>
                                            <li className="d-flex align-items-center mb-3">
                                                <i className="fas fa-rupee-sign text-primary me-3 fa-lg"></i>
                                                <span className="fs-5">Stable and fair pricing</span>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="bg-primary bg-opacity-10 p-5 rounded-3 h-100 d-flex align-items-center justify-content-center">
                                        <div className="text-center">
                                            <i className="fas fa-donate fa-3x text-primary mb-3"></i>
                                            <h4 className="fw-bold">Non-Profit Model</h4>
                                            <p className="lead mb-0">Revenue from milk supports daily operations and welfare, not profit extraction.</p>
                                        </div>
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

export default Milk;
