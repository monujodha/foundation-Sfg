import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import logo from '../images/logo.png';

const Header = () => {
    const [isSticky, setIsSticky] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Cow Welfare', path: '/cow-welfare' },
        { name: 'Digital Culture', path: '/digital-culture' },
        { name: 'About Us', path: '/about' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <header className="fixed top-0 left-0 w-full z-[1000] bg-white shadow-sm transition-all duration-300">
            {/* Top Bar */}


            {/* Main Navbar */}
            <div className={`transition-all duration-300 ${isSticky ? 'py-2 bg-white/95 backdrop-blur-sm' : 'py-4'}`}>
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <Link to="/" className="flex items-center space-x-3 group">
                                <img
                                    src={logo}
                                    alt="Sri Gopesh Foundation"
                                    className="w-16 h-16 object-contain transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="flex flex-col">
                                    <span className="text-2xl font-black text-foundation-green leading-none tracking-tight">SRI GOPESH</span>
                                    <span className="text-lg font-bold text-foundation-gold leading-none tracking-wide">FOUNDATION</span>
                                </div>
                            </Link>
                        </div>

                        {/* Navigation Links */}
                        <nav className="hidden lg:flex items-center space-x-8">
                            {navLinks.map((link, idx) => (
                                !link.dropdown ? (
                                    <Link
                                        key={idx}
                                        to={link.path}
                                        className={`font-semibold transition-colors ${isActive(link.path) ? 'text-foundation-green' : 'text-gray-900 hover:text-foundation-green'}`}
                                    >
                                        {link.name}
                                    </Link>
                                ) : (
                                    <div key={idx} className="relative group h-full flex items-center">
                                        <button className={`flex items-center font-bold transition-colors py-8 ${link.dropdown.some(item => isActive(item.path)) ? 'text-foundation-green' : 'text-gray-900 hover:text-foundation-green'}`}>
                                            {link.name}
                                            <i className="fa-solid fa-chevron-down ml-2 text-[10px] transition-transform duration-300 group-hover:rotate-180"></i>
                                        </button>

                                        {/* Dropdown Menu */}
                                        <div className="absolute top-full left-0 w-64 hidden group-hover:block z-[1100]">
                                            <div className="pt-2"> {/* Gap buffer to prevent hover loss */}
                                                <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden ring-1 ring-black/5 translate-y-0 opacity-100 transition-all duration-300">
                                                    {link.dropdown.map((item, i) => (
                                                        <Link
                                                            key={i}
                                                            to={item.path}
                                                            className={`block px-6 py-4 text-sm font-bold transition-all duration-200 border-l-4 ${isActive(item.path) ? 'bg-foundation-green/5 text-foundation-green border-foundation-green' : 'text-gray-900 border-transparent hover:bg-gray-50 hover:text-foundation-green hover:border-foundation-green'}`}
                                                        >
                                                            {item.name}
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )
                            ))}
                        </nav>

                        {/* Mobile Toggle */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 text-gray-800 hover:text-foundation-green transition-colors"
                        >
                            <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Content */}
            <div className={`lg:hidden fixed inset-0 bg-white z-[999] transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                <div className="flex flex-col pt-24 px-6 space-y-6">
                    {navLinks.map((link, idx) => (
                        <div key={idx}>
                            {!link.dropdown ? (
                                <Link
                                    to={link.path}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`text-xl font-bold ${isActive(link.path) ? 'text-foundation-green' : 'text-gray-800'}`}
                                >
                                    {link.name}
                                </Link>
                            ) : (
                                <div className="space-y-4">
                                    <span className="text-gray-400 font-bold uppercase tracking-wider text-sm">{link.name}</span>
                                    <div className="flex flex-col space-y-3 pl-4">
                                        {link.dropdown.map((item, i) => (
                                            <Link
                                                key={i}
                                                to={item.path}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className={`text-lg font-semibold ${isActive(item.path) ? 'text-foundation-green' : 'text-gray-600'}`}
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </header>
    );
};

export default Header;
