import React from 'react';
import { Link } from 'react-router-dom';
import milkImg from '../images/milk.jpg';
import cowImg from '../images/cow.jpg';
import sanskritImg from '../images/sanskrit.jpg';
import organicImg from '../images/Organic.jpg';
import EnvironmentImg from '../images/Environment.jpg';

const Home = () => {
    return (
        <>
            {/* HER SECTION */}
            <div className="ot-hero-wrapper hero-1 hero-4">
                <div className="hero-slider ot-carousel">
                    <div className="ot-hero-slide">
                        <div className="ot-hero-bg" data-bg-src={EnvironmentImg} style={{ backgroundImage: `url(${EnvironmentImg})` }}></div>
                        <div className="container z-index-common">
                            <div className="hero-style1">
                                <span className="hero-subtitle">Sri Gopesh Foundation</span>
                                <h1 className="hero-title">
                                    <span className="title1">Building Sustainable Systems</span>
                                    <span className="title2">for Society & Future</span>
                                </h1>
                                <p className="hero-text">
                                    Ancient wisdom and modern technology must work together to solve today’s structural social challenges.
                                </p>
                                <div className="btn-group">
                                    <Link to="/about" className="ot-btn style3">Explore Our Model</Link>
                                    <Link to="/impact" className="ot-btn style4">Our Impact</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* FEATURE SECTION (3 Cards - The Challenge) */}
            <section className="feature-sec1" style={{ padding: '80px 0' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">The Challenge</span>
                            <h2 className="sec-title">Interconnected Issues</h2>
                        </div>
                    </div>
                    <div className="row gy-4 justify-content-center">
                        <div className="col-xl-4 col-md-6">
                            <div className="feature-card">
                                <div className="box-icon">
                                    <img src="/assets/img/icon/feature_card_1.svg" alt="icon" />
                                </div>
                                <div className="media-body">
                                    <p className="box-subtitle">Issue 01</p>
                                    <h3 className="box-title">Stray & Abandoned Cattle</h3>
                                    <p className="mb-0">Studies show ~15,000 stray cows per district requiring structured care.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-md-6">
                            <div className="feature-card">
                                <div className="box-icon">
                                    <img src="/assets/img/icon/feature_card_2.svg" alt="icon" />
                                </div>
                                <div className="media-body">
                                    <p className="box-subtitle">Issue 02</p>
                                    <h3 className="box-title">Food Quality & Trust</h3>
                                    <p className="mb-0">Rising food adulteration and declining nutritional trust in society.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-md-6">
                            <div className="feature-card">
                                <div className="box-icon">
                                    <img src="/assets/img/icon/feature_card_3.svg" alt="icon" />
                                </div>
                                <div className="media-body">
                                    <p className="box-subtitle">Issue 03</p>
                                    <h3 className="box-title">Rising Energy Costs</h3>
                                    <p className="mb-0">Need for renewable energy solutions to sustain rural economies.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT SECTION (Leaf Mask) */}
            <section className="about-sec-home" style={{ padding: '80px 0', background: '#f9f9f9' }}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-6 mb-5 mb-xl-0">
                            <div className="about-img-box">
                                <div className="about-img-1">
                                    <img src="/assets/img/normal/about_1_1.png" alt="About Us" />
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="ps-xl-5">
                                <span className="sub-title text-success">Who We Are</span>
                                <h2 className="sec-title mb-4">Purpose-Driven Solution</h2>
                                <p className="lead mb-4">Sri Gopesh Foundation is a purpose-driven institution working on long-term solutions rather than short-term charity.</p>
                                <p className="mb-4">We design and operate self-reliant systems that:</p>
                                <div className="row gy-3">
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-center">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <span>Serve society through essential needs</span>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-center">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <span>Protect animals with dignity</span>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-center">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <span>Create renewable economic value</span>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="d-flex align-items-center">
                                            <i className="fas fa-check-circle text-success me-2"></i>
                                            <span>Preserve knowledge responsibly</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-5">
                                    <Link to="/about" className="ot-btn">Discover More</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROCESS SECTION (4 Circles - Integrated Model) */}
            <section className="process-sec" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">Work Process</span>
                            <h2 className="sec-title">Our Integrated District Model</h2>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-xl-3 col-md-6">
                            <div className="process-card">
                                <div className="process-icon">
                                    <span className="process-num">01</span>
                                    <img src="/assets/img/icon/about_feature_1.svg" alt="Rescue" width="60" />
                                </div>
                                <h3 className="box-title">Rescue & Shelter</h3>
                                <p className="process-text">~15,000 stray cows under structured care.</p>
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6">
                            <div className="process-card">
                                <div className="process-icon">
                                    <span className="process-num">02</span>
                                    <img src="/assets/img/icon/feature_card_1.svg" alt="Productive" width="60" />
                                </div>
                                <h3 className="box-title">Productive Support</h3>
                                <p className="process-text">~25,000 productive cows supporting.</p>
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6">
                            <div className="process-card">
                                <div className="process-icon">
                                    <span className="process-num">03</span>
                                    <img src="/assets/img/icon/feature_card_3.svg" alt="Energy" width="60" />
                                </div>
                                <h3 className="box-title">Value Creation</h3>
                                <p className="process-text">Converting waste to Biogas & Energy.</p>
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6">
                            <div className="process-card">
                                <div className="process-icon">
                                    <span className="process-num">04</span>
                                    <img src="/assets/img/icon/feature_card_2.svg" alt="Sustainability" width="60" />
                                </div>
                                <h3 className="box-title">Sustainability</h3>
                                <p className="process-text">A closed-loop system ensuring continuity.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FOCUS AREAS (Extra Grid) */}
            <section className="focus-sec py-5 bg-light">
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-12 text-center">
                            <h2 className="sec-title">Our Focus Areas</h2>
                        </div>
                    </div>
                    <div className="row g-4">
                        <div className="col-md-4">
                            <div className="bg-white p-4 rounded text-center h-100 shadow-sm">
                                <h4 className="mb-3">Pure & Fresh Milk</h4>
                                <p>For society, sourced ethically and transparently.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="bg-white p-4 rounded text-center h-100 shadow-sm">
                                <h4 className="mb-3">Renewable Energy</h4>
                                <p>Generatng clean power through Biogas plants.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="bg-white p-4 rounded text-center h-100 shadow-sm">
                                <h4 className="mb-3">Sanskrit & Culture</h4>
                                <p>Reviving ancient knowledge for modern times.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* BRAND SECTION */}
            <section className="brand-sec" style={{ padding: '80px 0', background: '#f8f8f8' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">Our Collaborators</span>
                            <h2 className="sec-title">Trusted Brands & Partners</h2>
                        </div>
                    </div>
                    <div className="row justify-content-center align-items-center g-4">
                        <div className="col-auto">
                            <div className="brand-img">
                                <img src="/assets/img/brand/brand_1_1.html" alt="Brand Name" />
                            </div>
                        </div>
                        <div className="col-auto">
                            <div className="brand-img">
                                <img src="/assets/img/brand/brand_1_2.html" alt="Brand Name" />
                            </div>
                        </div>
                        <div className="col-auto">
                            <div className="brand-img">
                                <img src="/assets/img/brand/brand_1_3.html" alt="Brand Name" />
                            </div>
                        </div>
                        <div className="col-auto">
                            <div className="brand-img">
                                <img src="/assets/img/brand/brand_1_4.html" alt="Brand Name" />
                            </div>
                        </div>
                        <div className="col-auto">
                            <div className="brand-img">
                                <img src="/assets/img/brand/brand_1_5.html" alt="Brand Name" />
                            </div>
                        </div>
                        <div className="col-auto">
                            <div className="brand-img">
                                <img src="/assets/img/brand/brand_1_6.html" alt="Brand Name" />
                            </div>
                        </div>
                        <div className="col-auto">
                            <div className="brand-img">
                                <img src="/assets/img/brand/brand_1_7.html" alt="Brand Name" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* BLOG SECTION */}
            <section className="blog-sec" style={{ padding: '80px 0' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">Blog & News</span>
                            <h2 className="sec-title">Latest Updates</h2>
                        </div>
                    </div>
                    <div className="row g-4">
                        {/* Card 1: Milk */}
                        <div className="col-xl-3 col-lg-4 col-md-6 mb-4">
                            <div className="blog-box card h-100 shadow-sm border-0">
                                <div className="blog-img position-relative overflow-hidden">
                                    <img src={milkImg} alt="Pure Milk" className="card-img-top w-100" />
                                </div>
                                <div className="blog-content p-4">
                                    <div className="blog-meta mb-2 d-flex justify-content-between align-items-center">
                                        <Link to="/milk" className="text-decoration-none text-success small"><i className="fas fa-tags me-1"></i>Dairy</Link>
                                        <span className="text-muted small">16 Jan</span>
                                    </div>
                                    <h3 className="box-title fs-5 fw-bold mb-2">
                                        <Link to="/milk" className="text-decoration-none text-dark">Pure & Fresh Desi Cow Milk</Link>
                                    </h3>
                                    <Link to="/milk" className="link-btn text-success fw-bold text-decoration-none d-flex align-items-center">
                                        Read More<i className="fas fa-arrow-right ms-2"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Organic */}
                        <div className="col-xl-3 col-lg-4 col-md-6 mb-4">
                            <div className="blog-box card h-100 shadow-sm border-0">
                                <div className="blog-img position-relative overflow-hidden">
                                    <img src={organicImg} alt="Organic Farming" className="card-img-top w-100" />
                                </div>
                                <div className="blog-content p-4">
                                    <div className="blog-meta mb-2 d-flex justify-content-between align-items-center">
                                        <Link to="/biogas" className="text-decoration-none text-success small"><i className="fas fa-tags me-1"></i>Farming</Link>
                                        <span className="text-muted small">17 Jan</span>
                                    </div>
                                    <h3 className="box-title fs-5 fw-bold mb-2">
                                        <Link to="/biogas" className="text-decoration-none text-dark">Benefits of Organic Farming</Link>
                                    </h3>
                                    <Link to="/biogas" className="link-btn text-success fw-bold text-decoration-none d-flex align-items-center">
                                        Read More<i className="fas fa-arrow-right ms-2"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 3: Cow Welfare */}
                        <div className="col-xl-3 col-lg-4 col-md-6 mb-4">
                            <div className="blog-box card h-100 shadow-sm border-0">
                                <div className="blog-img position-relative overflow-hidden">
                                    <img src={cowImg} alt="Cow Welfare" className="card-img-top w-100" />
                                </div>
                                <div className="blog-content p-4">
                                    <div className="blog-meta mb-2 d-flex justify-content-between align-items-center">
                                        <Link to="/cow-welfare" className="text-decoration-none text-success small"><i className="fas fa-tags me-1"></i>Welfare</Link>
                                        <span className="text-muted small">18 Jan</span>
                                    </div>
                                    <h3 className="box-title fs-5 fw-bold mb-2">
                                        <Link to="/cow-welfare" className="text-decoration-none text-dark">Serving Gaumatra</Link>
                                    </h3>
                                    <Link to="/cow-welfare" className="link-btn text-success fw-bold text-decoration-none d-flex align-items-center">
                                        Read More<i className="fas fa-arrow-right ms-2"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>

                                                {/* Card 4: Sanskrit */}

                                                <div className="col-xl-3 col-lg-4 col-md-6 mb-4">

                                                    <div className="blog-box card h-100 shadow-sm border-0">

                                                        <div className="blog-img position-relative overflow-hidden">

                                                            <img src={sanskritImg} alt="Sanskrit" className="card-img-top w-100" />

                                                        </div>

                                                        <div className="blog-content p-4">

                                                            <div className="blog-meta mb-2 d-flex justify-content-between align-items-center">

                                                                <Link to="/sanskrit" className="text-decoration-none text-success small"><i className="fas fa-tags me-1"></i>Education</Link>

                                                                <span className="text-muted small">19 Jan</span>

                                                            </div>

                                                            <h3 className="box-title fs-5 fw-bold mb-2">

                                                                <Link to="/sanskrit" className="text-decoration-none text-dark">Reviving Sanskrit Wisdom</Link>

                                                            </h3>

                                                            <Link to="/sanskrit" className="link-btn text-success fw-bold text-decoration-none d-flex align-items-center">

                                                                Read More<i className="fas fa-arrow-right ms-2"></i>

                                                            </Link>

                                                        </div>

                                                    </div>

                                                </div>

                                            </div>
                </div>
            </section>

            {/* TESTIMONIAL SECTION */}
            <section className="testimonial-sec" style={{ padding: '80px 0', background: '#f9f9f9' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">Testimonials</span>
                            <h2 className="sec-title">What Our Supporters Say</h2>
                        </div>
                    </div>
                            <div className="testi-card">
                                <div className="testi-card_img">
                                    <img src="/assets/img/testimonial/testi_1_1.html" alt="Supporter 1" />
                                </div>
                                <div className="testi-card_content">
                                    <p className="testi-card_text">"Sri Gopesh Foundation's work with cow welfare is truly inspiring. Their systematic approach ensures genuine impact."</p>
                                    <h4 className="testi-card_name">Ramesh Kumar</h4>
                                    <span className="testi-card_desig">Local Farmer</span>
                                </div>
                            </div>
                        <div className="testi-card">
                                <div className="testi-card_content">
                                    <p className="testi-card_text">"The pure milk initiative has brought transparency and trust back into our community's food supply."</p>
                                    <h4 className="testi-card_name">Priya Sharma</h4>
                                    <span className="testi-card_desig">Community Member</span>
                                </div>
                            </div>
                        </div>
                            <div className="testi-card">
                                <div className="testi-card_img">
                                    <img src="/assets/img/testimonial/testi_1_3.html" alt="Supporter 3" />
                                </div>
                                <div className="testi-card_content">
                                    <p className="testi-card_text">"Their biogas plants are a model for sustainable rural development. A true game-changer!"</p>
                                    <h4 className="testi-card_name">Anil Singh</h4>
                                    <span className="testi-card_desig">Environmental Activist</span>
                                </div>
                            </div>
                        <div className="testi-card">
                                <div className="testi-card_img">
                                    <img src="/assets/img/testimonial/testi_1_4.html" alt="Supporter 4" />
                                </div>
                                <div className="testi-card_content">
                                    <p className="testi-card_text">"Reviving Sanskrit through modern methods is a brilliant step towards preserving our cultural heritage."</p>
                                    <h4 className="testi-card_name">Dr. S. K. Gupta</h4>
                                    <span className="testi-card_desig">Sanskrit Scholar</span>
                            </div>
                        </div>
                    
                    
            </section>
            
        </>
    );
    
};

export default Home;
