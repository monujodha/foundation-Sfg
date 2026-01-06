import React from 'react';
import heroBg from '../images/cow.jpg';

const CowWelfare = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title text-white">Cow Welfare & Gaushala</h1>
                        <p className="hero-subtitle text-white">Structured Care at District Scale</p>
                    </div>
                </div>
            </div>
            <section className="welfare-sec py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <p className="lead text-center mb-5 fs-4">"Animal welfare must be organized, professional, and scalable."</p>

                            <div className="card border-0 shadow-sm p-4 mb-5">
                                <div className="card-body">
                                    <h3 className="card-title text-success mb-4">Our Gaushala Infrastructure Includes:</h3>
                                    <div className="row g-4">
                                        <div className="col-md-6">
                                            <div className="d-flex p-3 border rounded">
                                                <i className="fas fa-utensils text-success fa-2x me-3"></i>
                                                <div>
                                                    <h5 className="fw-bold">Scientific Feeding</h5>
                                                    <p className="mb-0 text-muted">Proper nutrition management.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="d-flex p-3 border rounded">
                                                <i className="fas fa-stethoscope text-success fa-2x me-3"></i>
                                                <div>
                                                    <h5 className="fw-bold">Veterinary Care</h5>
                                                    <p className="mb-0 text-muted">Preventive health & treatments.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="d-flex p-3 border rounded">
                                                <i className="fas fa-home text-success fa-2x me-3"></i>
                                                <div>
                                                    <h5 className="fw-bold">Clean Shelters</h5>
                                                    <p className="mb-0 text-muted">Climate-appropriate housing.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="d-flex p-3 border rounded">
                                                <i className="fas fa-user-md text-success fa-2x me-3"></i>
                                                <div>
                                                    <h5 className="fw-bold">Trained Staff</h5>
                                                    <p className="mb-0 text-muted">Accountable & skilled caretakers.</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="d-flex p-3 border rounded">
                                                <i className="fas fa-clinic-medical text-success fa-2x me-3"></i>
                                                <div>
                                                    <h5 className="fw-bold">Capacity Planning</h5>
                                                    <p className="mb-0 text-muted">Dedicated infrastructure for ageing and rescued animals.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="text-center p-4 bg-success text-white rounded">
                                <h4 className="mb-0">Our objective is zero stray cattle distress at the district level.</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default CowWelfare;
