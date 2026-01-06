import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import milkImg from '../images/milk.jpg';
import cowImg from '../images/cow.jpg';
import sanskritImg from '../images/sanskrit.jpg';
import organicImg from '../images/Organic.jpg';
import EnvironmentImg from '../images/Environment.jpg';

const Home = () => {
    const heroSlides = [
        {
            image: EnvironmentImg,
            subtitle: "Sri Gopesh Foundation",
            title1: "Building Sustainable Systems",
            title2: "for Society & Future",
            text: "Ancient wisdom and modern technology must work together to solve today’s structural social challenges."
        },
        {
            image: cowImg,
            subtitle: "District-Scale Ecosystem",
            title1: "Self-Sustaining",
            title2: "Integrated Model",
            text: "Integrating food purity, animal welfare, renewable energy, education, and cultural knowledge."
        },
        {
            image: organicImg,
            subtitle: "Purpose-Driven",
            title1: "Long-Term",
            title2: "Solutions",
            text: "We design and operate self-reliant systems that ensure continuity across generations."
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000); // 5 seconds as requested

        return () => clearInterval(interval);
    }, [heroSlides.length]);

    return (
        <>
            {/* NEW HERO SLIDER SECTION */}
            <div className="hero-slider-container">
                {heroSlides.map((slide, index) => (
                    <div
                        key={index}
                        className={`hero-slide-new ${index === currentSlide ? 'active' : ''}`}
                    >
                        <div
                            className="hero-bg-new"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        ></div>
                        <div className="container h-100">
                            <div className="hero-content-new">
                                <span className="hero-animate-subtitle">{slide.subtitle}</span>
                                <h1 className="hero-animate-title">
                                    <span className="d-block">{slide.title1}</span>
                                    <span className="d-block">{slide.title2}</span>
                                </h1>
                                <p className="hero-animate-text">{slide.text}</p>
                                <div className="hero-animate-btn btn-group">
                                    <Link to="/about" className="ot-btn style3 me-3">Explore Our Model</Link>
                                    <Link to="/impact" className="ot-btn style4">Our Impact</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* FEATURE SECTION (The Challenge) */}
            <section className="feature-sec1" style={{ padding: '80px 0' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">The Challenge</span>
                            <h2 className="sec-title">Interconnected District Issues</h2>
                        </div>
                    </div>
                    <div className="row gy-4 justify-content-center">
                        <div className="col-xl-3 col-md-6">
                            <div className="feature-card">
                                <div className="box-icon">
                                    <img src="/assets/img/icon/feature_card_1.svg" alt="icon" />
                                </div>
                                <div className="media-body">
                                    <p className="box-subtitle">Issue 01</p>
                                    <h3 className="box-title">Stray Cattle Distress</h3>
                                    <p className="mb-0">Large populations of stray and abandoned cattle requiring structured care.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6">
                            <div className="feature-card">
                                <div className="box-icon">
                                    <img src="/assets/img/icon/feature_card_2.svg" alt="icon" />
                                </div>
                                <div className="media-body">
                                    <p className="box-subtitle">Issue 02</p>
                                    <h3 className="box-title">Food Quality Trust</h3>
                                    <p className="mb-0">Food adulteration and declining nutritional trust in society.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6">
                            <div className="feature-card">
                                <div className="box-icon">
                                    <img src="/assets/img/icon/feature_card_3.svg" alt="icon" />
                                </div>
                                <div className="media-body">
                                    <p className="box-subtitle">Issue 03</p>
                                    <h3 className="box-title">Rising Energy Costs</h3>
                                    <p className="mb-0">Fragmented energy solutions and rising costs for rural economies.</p>
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6">
                            <div className="feature-card">
                                <div className="box-icon">
                                    <i className="fas fa-book-open fa-3x text-success mb-3"></i>
                                </div>
                                <div className="media-body">
                                    <p className="box-subtitle">Issue 04</p>
                                    <h3 className="box-title">Knowledge Loss</h3>
                                    <p className="mb-0">Loss of traditional knowledge systems and cultural heritage.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT SECTION (Who We Are) */}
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
                                <p className="mb-4">We design and operate self-reliant systems that ensure continuity across generations:</p>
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
                                            <span>Preserve and transmit knowledge</span>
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

            {/* PROCESS SECTION (Integrated District Model) */}
            <section className="process-sec" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">Our Model</span>
                            <h2 className="sec-title">Integrated District Ecosystem</h2>
                            <p>Each district unit operates as a closed-loop circular ecosystem.</p>
                        </div>
                    </div>
                    <div className="row justify-content-center">
                        <div className="col-xl-3 col-md-6">
                            <div className="process-card">
                                <div className="process-icon">
                                    <span className="process-num">01</span>
                                    <img src="/assets/img/icon/about_feature_1.svg" alt="Rescue" width="60" />
                                </div>
                                <h3 className="box-title">Structured Care</h3>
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
                                <p className="process-text">~25,000 productive and support cows.</p>
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6">
                            <div className="process-card">
                                <div className="process-icon">
                                    <span className="process-num">03</span>
                                    <img src="/assets/img/icon/feature_card_3.svg" alt="Scale" width="60" />
                                </div>
                                <h3 className="box-title">Infrastructure Scale</h3>
                                <p className="process-text">Designed for ~50,000 animals for stability.</p>
                            </div>
                        </div>
                        <div className="col-xl-3 col-md-6">
                            <div className="process-card">
                                <div className="process-icon">
                                    <span className="process-num">04</span>
                                    <img src="/assets/img/icon/feature_card_2.svg" alt="Continuity" width="60" />
                                </div>
                                <h3 className="box-title">Stability</h3>
                                <p className="process-text">Ensuring rotation, healthcare & emergency capacity.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* WHAT MAKES US SUSTAINABLE SECTION */}
            <section className="sustainability-sec py-5 bg-white">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-6 mb-5 mb-xl-0">
                            <div className="img-collage-3">
                                {/* Main Image: Cow/Environment */}
                                <img src={cowImg} alt="Cow Welfare" className="main-img" />
                                {/* Top Right: Farming */}
                                <img src={organicImg} alt="Organic Farming" className="small-img-1" />
                                {/* Bottom Right: Milk */}
                                <img src={milkImg} alt="Pure Milk" className="small-img-2" />
                            </div>
                        </div>
                        <div className="col-xl-6">
                            <div className="ps-xl-5">
                                <span className="sub-title text-success">Our Model</span>
                                <h2 className="sec-title mb-4">Integrated District Ecosystem</h2>
                                <p className="lead mb-4">Each district unit operates as a closed-loop circular ecosystem.</p>

                                <div className="impact-grid">
                                    <div className="impact-item">
                                        <div className="icon-circle">
                                            <i className="fas fa-home"></i>
                                        </div>
                                        <div>
                                            <h4>~15,000</h4>
                                            <p>Stray Cows Care</p>
                                        </div>
                                    </div>
                                    <div className="impact-item">
                                        <div className="icon-circle">
                                            <i className="fas fa-hand-holding-heart"></i>
                                        </div>
                                        <div>
                                            <h4>~25,000</h4>
                                            <p>Productive Support</p>
                                        </div>
                                    </div>
                                    <div className="impact-item">
                                        <div className="icon-circle">
                                            <i className="fas fa-warehouse"></i>
                                        </div>
                                        <div>
                                            <h4>~50,000</h4>
                                            <p>Total Capacity</p>
                                        </div>
                                    </div>
                                    <div className="impact-item">
                                        <div className="icon-circle">
                                            <i className="fas fa-recycle"></i>
                                        </div>
                                        <div>
                                            <h4>100%</h4>
                                            <p>Closed Loop</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-4 p-3 bg-light rounded border-start border-4 border-success">
                                    <p className="mb-0 small text-muted"> <i className="fas fa-info-circle text-success me-2"></i> This scale ensures operational stability, rotation, healthcare, and emergency capacity.</p>
                                </div>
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
            <section className="blog-sec" style={{ padding: '80px 0', background: '#f8f9fa' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">Blog & News</span>
                            <h2 className="sec-title">Latest Updates</h2>
                        </div>
                    </div>
                    <div className="row g-4">
                        {/* Card 1: Milk */}
                        <div className="col-xl-4 col-md-6">
                            <div className="blog-card-new">
                                <div className="blog-img-box">
                                    <img src={milkImg} alt="Pure Desi Cow Milk" />
                                    <div className="blog-date">16 Jan</div>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-tag">
                                        <i className="fas fa-glass-whiskey"></i> Dairy
                                    </div>
                                    <h3 className="blog-title">
                                        <Link to="/milk" className="text-decoration-none">Pure & Fresh Desi Cow Milk: Why it Matters</Link>
                                    </h3>
                                    <Link to="/milk" className="read-more-btn">
                                        Read More <i className="fas fa-arrow-right"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Organic */}
                        <div className="col-xl-4 col-md-6">
                            <div className="blog-card-new">
                                <div className="blog-img-box">
                                    <img src={organicImg} alt="Organic Farming" />
                                    <div className="blog-date">17 Jan</div>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-tag">
                                        <i className="fas fa-leaf"></i> Farming
                                    </div>
                                    <h3 className="blog-title">
                                        <Link to="/biogas" className="text-decoration-none">The Long-Term Benefits of Organic Farming</Link>
                                    </h3>
                                    <Link to="/biogas" className="read-more-btn">
                                        Read More <i className="fas fa-arrow-right"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Card 3: Cow Welfare */}
                        <div className="col-xl-4 col-md-6">
                            <div className="blog-card-new">
                                <div className="blog-img-box">
                                    <img src={cowImg} alt="Cow Welfare" />
                                    <div className="blog-date">18 Jan</div>
                                </div>
                                <div className="blog-content">
                                    <div className="blog-tag">
                                        <i className="fas fa-heart"></i> Welfare
                                    </div>
                                    <h3 className="blog-title">
                                        <Link to="/cow-welfare" className="text-decoration-none">Serving Gaumatra: A Spiritual & Social Duty</Link>
                                    </h3>
                                    <Link to="/cow-welfare" className="read-more-btn">
                                        Read More <i className="fas fa-arrow-right"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* OUR FOCUS AREAS (Services) */}
            <section className="service-sec-new" style={{ padding: '80px 0', background: '#fff' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">Our Pillars</span>
                            <h2 className="sec-title">Our Focus Areas</h2>
                        </div>
                    </div>
                    <div className="row g-4 justify-content-center">
                        {/* Area 1: Milk */}
                        <div className="col-xl-4 col-md-6">
                            <div className="service-card-new">
                                <div className="service-img-new">
                                    <img src={milkImg} alt="Pure Milk" />
                                    <div className="service-icon-new">
                                        <i className="fas fa-glass-whiskey fa-2x text-white"></i>
                                    </div>
                                </div>
                                <div className="service-content-new">
                                    <h3 className="box-title">Pure & Fresh Milk</h3>
                                    <p>Milk for society, not speculation. No adulteration, ethical care, and stable pricing.</p>
                                    <Link to="/milk" className="read-more-btn-new">Read More <i className="fas fa-angle-double-right ms-1"></i></Link>
                                </div>
                            </div>
                        </div>

                        {/* Area 2: Welfare */}
                        <div className="col-xl-4 col-md-6">
                            <div className="service-card-new">
                                <div className="service-img-new">
                                    <img src={cowImg} alt="Cow Welfare" />
                                    <div className="service-icon-new">
                                        <i className="fas fa-hands-helping fa-2x text-white"></i>
                                    </div>
                                </div>
                                <div className="service-content-new">
                                    <h3 className="box-title">District Cow Welfare</h3>
                                    <p>Structured care for stray cows, cleaner shelters, and zero distress at district level.</p>
                                    <Link to="/cow-welfare" className="read-more-btn-new">Read More <i className="fas fa-angle-double-right ms-1"></i></Link>
                                </div>
                            </div>
                        </div>

                        {/* Area 3: Biogas */}
                        <div className="col-xl-4 col-md-6">
                            <div className="service-card-new">
                                <div className="service-img-new">
                                    <img src={EnvironmentImg} alt="Biogas" />
                                    <div className="service-icon-new">
                                        <i className="fas fa-leaf fa-2x text-white"></i>
                                    </div>
                                </div>
                                <div className="service-content-new">
                                    <h3 className="box-title">Renewable Energy</h3>
                                    <p>Turning waste into value. Biogas provides reliable energy and organic fertilizers.</p>
                                    <Link to="/biogas" className="read-more-btn-new">Read More <i className="fas fa-angle-double-right ms-1"></i></Link>
                                </div>
                            </div>
                        </div>

                        {/* Area 4: Sanskrit */}
                        <div className="col-xl-4 col-md-6">
                            <div className="service-card-new">
                                <div className="service-img-new">
                                    <img src={sanskritImg} alt="Sanskrit" />
                                    <div className="service-icon-new">
                                        <i className="fas fa-book-reader fa-2x text-white"></i>
                                    </div>
                                </div>
                                <div className="service-content-new">
                                    <h3 className="box-title">Sanskrit Research</h3>
                                    <p>Reviving knowledge for the future. Education, research, and computational linguistics.</p>
                                    <Link to="/sanskrit" className="read-more-btn-new">Read More <i className="fas fa-angle-double-right ms-1"></i></Link>
                                </div>
                            </div>
                        </div>

                        {/* Area 5: Digital Culture */}
                        <div className="col-xl-4 col-md-6">
                            <div className="service-card-new">
                                <div className="service-img-new">
                                    <img src={organicImg} alt="Digital Culture" />
                                    <div className="service-icon-new">
                                        <i className="fas fa-video fa-2x text-white"></i>
                                    </div>
                                </div>
                                <div className="service-content-new">
                                    <h3 className="box-title">Cultural Knowledge</h3>
                                    <p>Knowledge through modern media. Educational infographics, films, and inclusive content.</p>
                                    <Link to="/digital-culture" className="read-more-btn-new">Read More <i className="fas fa-angle-double-right ms-1"></i></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >

            {/* TESTIMONIAL SECTION (Replicated Design) */}
            < section className="testi-sec-new" style={{ padding: '40px 0 100px', background: '#fff' }}>
                <div className="container">
                    <div className="row justify-content-center mb-5">
                        <div className="col-lg-8 text-center">
                            <span className="sub-title text-success">Customer Feedback</span>
                            <h2 className="sec-title">What our Customer say</h2>
                        </div>
                    </div>
                    <div className="row g-4">
                        {/* Testimonial 1 */}
                        <div className="col-lg-4 col-md-6">
                            <div className="testi-card-new">
                                <div className="testi-img-box">
                                    <img src={cowImg} alt="User" />
                                </div>
                                <div className="testi-quote-icon">
                                    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="testi-quote-outline">
                                        <path d="M30,30 L20,30 Q10,30 10,40 L10,70 Q10,80 20,80 L40,80 Q50,80 50,70 L50,60 L30,60 L30,40 L50,40 L50,20 L30,20 Z" stroke="currentColor" fill="none" />
                                        <path d="M80,30 L70,30 Q60,30 60,40 L60,70 Q60,80 70,80 L90,80 Q100,80 100,70 L100,60 L80,60 L80,40 L100,40 L100,20 L80,20 Z" stroke="currentColor" fill="none" />
                                    </svg>
                                </div>
                                <h3 className="testi-card-name">Harold Marlin</h3>
                                <span className="testi-card-role">CEO of Farmery</span>
                                <p className="testi-card-text">"This website is a fantastic resource for both novice and experienced farmers and organic fresh food seekers."</p>
                                <div className="testi-bg-pattern"></div>
                            </div>
                        </div>

                        {/* Testimonial 2 */}
                        <div className="col-lg-4 col-md-6">
                            <div className="testi-card-new">
                                <div className="testi-img-box">
                                    <img src={milkImg} alt="User" />
                                </div>
                                <div className="testi-quote-icon">
                                    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="testi-quote-outline">
                                        <path d="M30,30 L20,30 Q10,30 10,40 L10,70 Q10,80 20,80 L40,80 Q50,80 50,70 L50,60 L30,60 L30,40 L50,40 L50,20 L30,20 Z" stroke="currentColor" fill="none" />
                                        <path d="M80,30 L70,30 Q60,30 60,40 L60,70 Q60,80 70,80 L90,80 Q100,80 100,70 L100,60 L80,60 L80,40 L100,40 L100,20 L80,20 Z" stroke="currentColor" fill="none" />
                                    </svg>
                                </div>
                                <h3 className="testi-card-name">Angela Janet</h3>
                                <span className="testi-card-role">Senior Farmer</span>
                                <p className="testi-card-text">"I love the user-friendly interface of this agriculture site. It is easy to navigate and get products from store."</p>
                                <div className="testi-bg-pattern"></div>
                            </div>
                        </div>

                        {/* Testimonial 3 */}
                        <div className="col-lg-4 col-md-6">
                            <div className="testi-card-new">
                                <div className="testi-img-box">
                                    <img src={sanskritImg} alt="User" />
                                </div>
                                <div className="testi-quote-icon">
                                    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="testi-quote-outline">
                                        <path d="M30,30 L20,30 Q10,30 10,40 L10,70 Q10,80 20,80 L40,80 Q50,80 50,70 L50,60 L30,60 L30,40 L50,40 L50,20 L30,20 Z" stroke="currentColor" fill="none" />
                                        <path d="M80,30 L70,30 Q60,30 60,40 L60,70 Q60,80 70,80 L90,80 Q100,80 100,70 L100,60 L80,60 L80,40 L100,40 L100,20 L80,20 Z" stroke="currentColor" fill="none" />
                                    </svg>
                                </div>
                                <h3 className="testi-card-name">Ricardo Adrian</h3>
                                <span className="testi-card-role">CEO at Organo</span>
                                <p className="testi-card-text">"This agriculture website stands out for its commitment to environmental sustainability for good health."</p>
                                <div className="testi-bg-pattern"></div>
                            </div>
                        </div>

                    </div>
                </div>
            </section >

        </>
    );

};

export default Home;
