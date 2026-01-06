import React from 'react';
import heroBg from '../images/farming.png';

const Biogas = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title text-white">Biogas & Cow-Based Industries</h1>
                        <p className="hero-subtitle text-white">Turning Waste into Value</p>
                    </div>
                </div>
            </div>
            <section className="biogas-sec py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            {/* Intro Section */}
                            <div className="text-center mb-5">
                                <p className="lead fs-4">"Every cow produces valuable biological resources daily."</p>
                                <p className="text-muted">At scale, this enables a self-sustaining economic ecosystem.</p>
                            </div>

                            {/* Resource Generation Grid */}
                            <div className="row g-4 mb-5">
                                <div className="col-md-3 col-sm-6">
                                    <div className="text-center p-4 h-100 bg-white shadow-sm rounded border-top border-4 border-success">
                                        <i className="fas fa-bolt text-success fa-3x mb-3"></i>
                                        <h5 className="fw-bold">Renewable Energy</h5>
                                    </div>
                                </div>
                                <div className="col-md-3 col-sm-6">
                                    <div className="text-center p-4 h-100 bg-white shadow-sm rounded border-top border-4 border-success">
                                        <i className="fas fa-leaf text-success fa-3x mb-3"></i>
                                        <h5 className="fw-bold">Organic Fertilizers</h5>
                                    </div>
                                </div>
                                <div className="col-md-3 col-sm-6">
                                    <div className="text-center p-4 h-100 bg-white shadow-sm rounded border-top border-4 border-success">
                                        <i className="fas fa-seedling text-success fa-3x mb-3"></i>
                                        <h5 className="fw-bold">Agricultural Inputs</h5>
                                    </div>
                                </div>
                                <div className="col-md-3 col-sm-6">
                                    <div className="text-center p-4 h-100 bg-white shadow-sm rounded border-top border-4 border-success">
                                        <i className="fas fa-box-open text-success fa-3x mb-3"></i>
                                        <h5 className="fw-bold">Eco-friendly Products</h5>
                                    </div>
                                </div>
                            </div>

                            {/* Biogas Backbone Section */}
                            <div className="bg-light p-5 rounded-3">
                                <h2 className="section-title text-center mb-4">Biogas as the Backbone</h2>
                                <div className="row align-items-center">
                                    <div className="col-md-6">
                                        <p className="lead">Biogas serves as the economic anchor of our ecosystem, providing stable value and reducing operational costs.</p>
                                    </div>
                                    <div className="col-md-6">
                                        <ul className="list-group list-group-flush bg-transparent">
                                            <li className="list-group-item bg-transparent d-flex align-items-center">
                                                <i className="fas fa-check-circle text-success me-3"></i> Reliable, continuous energy
                                            </li>
                                            <li className="list-group-item bg-transparent d-flex align-items-center">
                                                <i className="fas fa-check-circle text-success me-3"></i> Operational cost reduction
                                            </li>
                                            <li className="list-group-item bg-transparent d-flex align-items-center">
                                                <i className="fas fa-check-circle text-success me-3"></i> Revenue stability
                                            </li>
                                            <li className="list-group-item bg-transparent d-flex align-items-center">
                                                <i className="fas fa-check-circle text-success me-3"></i> Nutrient-rich organic slurry
                                            </li>
                                        </ul>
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

export default Biogas;
