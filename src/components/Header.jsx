
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <header className="ot-header header-layout1">
            <div className="header-top">
                <div className="container">
                    <div className="row justify-content-center justify-content-lg-between align-items-center gy-2">
                        <div className="col-auto d-none d-lg-block">
                            <div className="header-links">
                                <ul>
                                    <li className="d-none d-xl-inline-block"><i className="fal fa-location-dot"></i><a
                                        href="https://www.google.com/maps">Ranch view Richardson, California 62639</a>
                                    </li>
                                    <li><i className="fal fa-envelope"></i><a
                                        href="mailto:support@seedo.com">support@seedo.com</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-auto">
                            <div className="header-links">
                                <ul>
                                    <li>
                                        <div className="social-links"><span className="social-title">Follow Us On :</span> <a
                                            href="https://www.facebook.com/"><i className="fab fa-facebook-f"></i></a> <a
                                                href="https://www.twitter.com/"><i className="fab fa-twitter"></i></a> <a
                                                    href="https://www.linkedin.com/"><i className="fab fa-linkedin-in"></i></a> <a
                                                        href="https://www.instagram.com/"><i className="fab fa-instagram"></i></a> <a
                                                            href="https://www.youtube.com/"><i className="fab fa-youtube"></i></a></div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`sticky-wrapper ${isSticky ? 'sticky' : ''}`}>
                <div className="menu-area">
                    <div className="container">
                        <div className="row align-items-center justify-content-between">
                            <div className="col-auto">
                                <div className="header-logo"><Link to="/"><img src="/assets/img/logo.svg"
                                    alt="Seedo" /></Link></div>
                            </div>
                            <div className="col-auto">
                                <nav className="main-menu d-none d-lg-inline-block">
                                    <ul>
                                        <li><Link to="/">Home</Link></li>
                                        <li><Link to="/about">About Us</Link></li>
                                        <li className="menu-item-has-children"><a href="#">Our Focus</a>
                                            <ul className="sub-menu">
                                                <li><Link to="/milk">Pure & Fresh Milk</Link></li>
                                                <li><Link to="/cow-welfare">Cow Welfare</Link></li>
                                                <li><Link to="/biogas">Biogas & Energy</Link></li>
                                                <li><Link to="/sanskrit">Sanskrit Education</Link></li>
                                                <li><Link to="/digital-culture">Digital Culture</Link></li>
                                            </ul>
                                        </li>
                                        <li><Link to="/impact">Impact</Link></li>
                                        <li><Link to="/partnerships">Partnerships</Link></li>
                                    </ul>
                                </nav><button type="button" className="ot-menu-toggle d-block d-lg-none"><i
                                    className="far fa-bars"></i></button>
                            </div>
                            <div className="col-auto d-none d-xl-block">
                                <div className="header-button"><button type="button" className="simple-icon searchBoxToggler"><i
                                    className="far fa-search"></i></button> <button type="button"
                                        className="simple-icon sideMenuCart"><span className="badge">5</span> <i
                                            className="fa-regular fa-cart-shopping"></i></button> <Link to="/contact"
                                                className="ot-btn style4">Get quote<i className="fas fa-chevrons-right ms-2"></i></Link></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
