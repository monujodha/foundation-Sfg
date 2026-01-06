import React from 'react';
import heroBg from '../images/dev.jpg';

const DigitalCulture = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title text-white">Digital Cultural Content</h1>
                        <p className="hero-subtitle text-white">Knowledge Through Modern Media</p>
                    </div>
                </div>
            </div>
            <section className="culture-sec py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <p className="lead text-center mb-5">"Cultural understanding must be accessible to future generations."</p>

                            <div className="row mb-5">
                                <div className="col-md-6 mb-4 mb-md-0">
                                    <div className="h-100 p-4 bg-light rounded shadow-sm">
                                        <h3 className="h4 text-danger mb-4"><i className="fas fa-video me-2"></i> We Create</h3>
                                        <ul className="list-group list-group-flush bg-transparent">
                                            <li className="list-group-item bg-transparent"><i className="fas fa-angle-right me-2 text-danger"></i> Educational infographics</li>
                                            <li className="list-group-item bg-transparent"><i className="fas fa-angle-right me-2 text-danger"></i> Animated learning content</li>
                                            <li className="list-group-item bg-transparent"><i className="fas fa-angle-right me-2 text-danger"></i> Short films and documentaries</li>
                                            <li className="list-group-item bg-transparent"><i className="fas fa-angle-right me-2 text-danger"></i> Children-friendly knowledge formats</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="h-100 p-4 bg-white border border-danger rounded shadow-sm">
                                        <h3 className="h4 text-dark mb-4"><i className="fas fa-check me-2"></i> Our Content Is</h3>
                                        <ul className="list-unstyled d-flex flex-column gap-3">
                                            <li className="d-flex align-items-center">
                                                <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                                                <span className="fs-5">Informative, not aggressive</span>
                                            </li>
                                            <li className="d-flex align-items-center">
                                                <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                                                <span className="fs-5">Educational, not sensational</span>
                                            </li>
                                            <li className="d-flex align-items-center">
                                                <i className="fas fa-check-circle text-success fa-lg me-3"></i>
                                                <span className="fs-5">Inclusive, not divisive</span>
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

export default DigitalCulture;
