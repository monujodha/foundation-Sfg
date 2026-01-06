import React from 'react';

const Milk = () => {
    return (
        <>
            <div className="ot-hero-wrapper hero-1">
                <div className="container">
                    <div className="hero-style1">
                        <h1 className="hero-title">Pure & Fresh Milk</h1>
                        <p className="hero-subtitle">Milk for Society, Not Speculation</p>
                    </div>
                </div>
            </div>
            <section className="service-sec">
                <div className="container">
                    <div className="row">
                        <div className="col-12 mb-4">
                            <p className="lead">Milk is a basic nutritional requirement. Our focus is purity, transparency, and ethical sourcing.</p>
                        </div>
                        <div className="col-lg-6">
                            <h3>Key Principles</h3>
                            <ul>
                                <li>No adulteration</li>
                                <li>Ethical animal care</li>
                                <li>Local distribution</li>
                                <li>Stable pricing</li>
                            </ul>
                        </div>
                        <div className="col-lg-6">
                            <p>Revenue from milk supports daily operations, not profit extraction.</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Milk;
