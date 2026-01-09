import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../images/logo.png';

const Footer = () => {
    return (
        <footer className="relative bg-gray-900 text-white pt-10 pb-6 overflow-hidden">
            {/* Background Decor - Minimal */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-foundation-green/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">

                {/* Newsletter Row */}
                <div className="mb-8 pb-6 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="md:w-1/2">
                        <h2 className="text-2xl font-serif mb-1">Join our Community</h2>
                        <p className="text-gray-400 text-base hidden md:block">Stay updated with our latest initiatives.</p>
                    </div>
                    <div className="md:w-1/2 w-full max-w-md">
                        <form className="relative group">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-5 text-white placeholder-gray-500 focus:outline-none focus:border-foundation-green/50 focus:bg-white/10 transition-all text-sm backdrop-blur-sm"
                            />
                            <button className="absolute right-1.5 top-1.5 bottom-1.5 bg-foundation-green hover:bg-green-600 text-white px-5 rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-foundation-green/20">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-8">
                    {/* Brand Column */}
                    <div className="lg:col-span-4 space-y-4">
                        <Link to="/" className="inline-block group">
                            {/* Restricted Logo Size to prevent overflow */}
                            <div className="w-16 h-16 rounded-full bg-white p-2 flex items-center justify-center overflow-hidden">
                                <img src={logo} alt="Sri Gopesh Foundation" className="w-full h-full object-contain" />
                            </div>
                        </Link>
                        <p className="text-gray-400 leading-relaxed font-light text-base max-w-sm">
                            A self-sustaining ecosystem integrating food purity, animal welfare, renewable energy, and cultural wisdom.
                        </p>

                        {/* Legal / Reg Info */}
                        <div className="text-xs text-gray-500 font-mono bg-white/5 p-3 rounded border border-white/5">
                            <p className="mb-1">ROC Reg Sec8/25 NGO</p>
                            <p>CIN: U88900RJ2025NPL099152</p>
                        </div>

                        <div className="flex gap-3 pt-2">
                            {[
                                { icon: 'fa-facebook-f', link: '#' },
                                { icon: 'fa-twitter', link: '#' },
                                { icon: 'fa-instagram', link: '#' },
                                { icon: 'fa-youtube', link: '#' }
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.link}
                                    className="w-10 h-10 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-gray-400 hover:bg-foundation-green hover:text-white hover:border-foundation-green transition-all duration-300 hover:-translate-y-1 shadow-sm text-sm"
                                >
                                    <i className={`fa-brands ${social.icon}`}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Spacer */}
                    <div className="hidden lg:block lg:col-span-1"></div>

                    {/* Links Column 1 */}
                    <div className="lg:col-span-2">
                        <h3 className="text-lg font-serif text-white mb-4">Discover</h3>
                        <ul className="space-y-3">
                            {[
                                { name: 'About Us', path: '/about' },
                                { name: 'Our Mission', path: '/mission' },
                                { name: 'Leadership', path: '/leadership' },
                                { name: 'Impact Stories', path: '/impact' }
                            ].map((link, idx) => (
                                <li key={idx}>
                                    <Link to={link.path} className="text-gray-400 hover:text-foundation-orange transition-colors duration-300 flex items-center gap-2 group text-sm md:text-base">
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-foundation-orange transition-colors"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Links Column 2 */}
                    <div className="lg:col-span-2">
                        <h3 className="text-lg font-serif text-white mb-4">Initiatives</h3>
                        <ul className="space-y-3">
                            {[
                                { name: 'Pure Milk', path: '/cow-welfare' },
                                { name: 'Cow Welfare', path: '/cow-welfare' },
                                { name: 'Cultural Knowledge', path: '/digital-culture' },
                                { name: 'Sanskrit Research', path: '/digital-culture' },
                                { name: 'Renewable Energy', path: '/digital-culture' }
                            ].map((link, idx) => (
                                <li key={idx}>
                                    <Link to={link.path} className="text-gray-400 hover:text-foundation-green transition-colors duration-300 flex items-center gap-2 group text-sm md:text-base">
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-foundation-green transition-colors"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Column */}
                    <div className="lg:col-span-3">
                        <h3 className="text-lg font-serif text-white mb-4">Contact Us</h3>
                        <div className="space-y-5">
                            {/* Registered Office */}
                            <div className="flex items-start gap-3 text-gray-400">
                                <i className="fa-solid fa-map-pin text-foundation-green text-lg mt-1 shrink-0"></i>
                                <div>
                                    <p className="text-white font-medium mb-1 text-base">Registered Office</p>
                                    <p className="leading-snug text-sm">
                                        Pallu private sub market yard- 5th milestone, Pallu Arjunsar Road<br />Pallu - 335522
                                    </p>
                                </div>
                            </div>

                            {/* Correspondence Office */}
                            <div className="flex items-start gap-3 text-gray-400">
                                <i className="fa-solid fa-building text-foundation-green text-lg mt-1 shrink-0"></i>
                                <div>
                                    <p className="text-white font-medium mb-1 text-base">Correspondence Office</p>
                                    <p className="leading-snug text-sm">
                                        C-45 Bais Godam Industrial Area,<br />Jaipur - 302006
                                    </p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start gap-3 text-gray-400">
                                <i className="fa-solid fa-phone text-foundation-green text-lg mt-1 shrink-0"></i>
                                <div>
                                    <p className="text-white font-medium mb-1 text-base">Phone</p>
                                    <p className="text-sm font-medium text-gray-300">
                                        +91 95298 99999<br />
                                        +91 95297 99999
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 text-gray-400">
                                <i className="fa-solid fa-envelope text-foundation-green text-lg mt-1 shrink-0"></i>
                                <div>
                                    <p className="text-white font-medium mb-1 text-base">Email</p>
                                    <p className="text-sm">support@srigopesh.org</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10 bg-black/20 backdrop-blur-sm pt-4 pb-4">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                        <p>&copy; {new Date().getFullYear()} Sri Gopesh Foundation.</p>
                        <div className="flex gap-6">
                            <Link to="#" className="hover:text-white transition-colors">Privacy</Link>
                            <Link to="#" className="hover:text-white transition-colors">Terms</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
