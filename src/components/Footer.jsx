
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer-wrapper footer-layout1" data-bg-src="/assets/img/bg/footer_bg_1.html">
            <div className="widget-area">
                <div className="container">
                    <div className="row justify-content-between">
                        <div className="col-md-6 col-xl-4">
                            <div className="widget footer-widget">
                                <div className="ot-widget-about">
                                    <div className="about-logo"><Link to="/"><img src="/assets/img/logo-footer.html"
                                        alt="Sri Gopesh Foundation" /></Link></div>
                                    <p className="about-text">Sri Gopesh Foundation is a district-scale, self-sustaining ecosystem integrating food purity, animal welfare, renewable energy, education, and cultural knowledge into a single, scalable model.</p>
                                    <div className="ot-social"><a href="#"><i
                                        className="fab fa-facebook-f"></i></a> <a href="#"><i
                                            className="fab fa-twitter"></i></a> <a href="#"><i
                                                className="fab fa-linkedin-in"></i></a> <a href="#"><i
                                                    className="fab fa-whatsapp"></i></a></div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-xl-4">
                            <div className="widget widget_nav_menu footer-widget">
                                <h3 className="widget_title">Quick Links</h3>
                                <div className="menu-all-pages-container">
                                    <ul className="menu">
                                        <li><Link to="/about">About Us</Link></li>
                                        <li><Link to="/milk">Pure & Fresh Milk</Link></li>
                                        <li><Link to="/cow-welfare">Cow Welfare</Link></li>
                                        <li><Link to="/biogas">Biogas & Energy</Link></li>
                                        <li><Link to="/sanskrit">Sanskrit Education</Link></li>
                                        <li><Link to="/digital-culture">Digital Culture</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-6 col-xl-4">
                            <div className="widget footer-widget">
                                <h3 className="widget_title">Contact Us</h3>
                                <div className="ot-widget-contact">
                                    <div className="info-box">
                                        <div className="info-box_icon"><i className="fas fa-location-dot"></i></div>
                                        <p className="info-box_text">Ranch view Richardson, California 62639</p>
                                    </div>
                                    <div className="info-box">
                                        <div className="info-box_icon"><i className="fas fa-phone"></i></div>
                                        <p className="info-box_text"><a href="tel:+11234567890" className="info-box_link">+(1) 123
                                            456 7890</a></p>
                                    </div>
                                    <div className="info-box">
                                        <div className="info-box_icon"><i className="fas fa-envelope"></i></div>
                                        <p className="info-box_text"><a href="mailto:support@srigopesh.org"
                                            className="info-box_link">support@srigopesh.org</a></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="copyright-wrap bg-style1" data-bg-src="/assets/img/bg/copyright_bg_1.html">
                <div className="container">
                    <div className="row justify-content-between align-items-center">
                        <div className="col-lg-6">
                            <p className="copyright-text"><i className="fal fa-copyright"></i> Copyright 2026 by <Link
                                to="/">Sri Gopesh Foundation</Link>. All rights reserved.</p>
                        </div>
                        <div className="col-lg-6 text-end d-none d-lg-block">
                            <div className="footer-links">
                                <ul>
                                    <li><Link to="/about">Terms & Condition</Link></li>
                                    <li><Link to="/about">Privacy & Policy</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
