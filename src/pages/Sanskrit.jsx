import React from 'react';
import heroBg from '../images/sanskrit.jpg';

const Sanskrit = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title text-white">Sanskrit Research & Education</h1>
                        <p className="hero-subtitle text-white">Reviving Knowledge for the Future</p>
                    </div>
                </div>
            </div>
            <section className="education-sec py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-lg-10">
                            <div className="text-center mb-5">
                                <p className="lead fs-4">"Sanskrit is not merely a classical language—it is a structured system of logic, science, and knowledge."</p>
                            </div>

                            <div className="row mb-5">
                                <div className="col-12">
                                    <div className="bg-white p-5 shadow-sm rounded text-center border-start border-5 border-warning">
                                        <h3 className="section-title mb-4">Our Institute Focuses On:</h3>
                                        <div className="row g-4">
                                            <div className="col-md-3 col-6">
                                                <div className="d-flex flex-column align-items-center">
                                                    <i className="fas fa-graduation-cap fa-2x text-warning mb-3"></i>
                                                    <h6 className="fw-bold">Sanskrit Education</h6>
                                                </div>
                                            </div>
                                            <div className="col-md-3 col-6">
                                                <div className="d-flex flex-column align-items-center">
                                                    <i className="fas fa-scroll fa-2x text-warning mb-3"></i>
                                                    <h6 className="fw-bold">Research & Scholarship</h6>
                                                </div>
                                            </div>
                                            <div className="col-md-3 col-6">
                                                <div className="d-flex flex-column align-items-center">
                                                    <i className="fas fa-laptop-code fa-2x text-warning mb-3"></i>
                                                    <h6 className="fw-bold">Computational Linguistics</h6>
                                                </div>
                                            </div>
                                            <div className="col-md-3 col-6">
                                                <div className="d-flex flex-column align-items-center">
                                                    <i className="fas fa-database fa-2x text-warning mb-3"></i>
                                                    <h6 className="fw-bold">Knowledge Digitization</h6>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="text-center">
                                <span className="d-inline-block px-4 py-2 bg-warning bg-opacity-25 rounded-pill text-dark fw-bold">
                                    We aim to position Sanskrit as a living intellectual resource, relevant to modern inquiry.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Sanskrit;
