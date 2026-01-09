import React from 'react';
import heroBg from '../images/images2.png';
import logoImg from '../images/logo2.png';

const About = () => {
    return (
        <main className="overflow-x-hidden">
            {/* Hero Section */}
            <div className="relative h-[600px] flex items-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear scale-105"
                    style={{ backgroundImage: `url(${heroBg})` }}
                >
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center pt-20">
                    {/* Logo with premium container */}
                    <div className="mb-8 animate-fadeInDown">
                        <div className="w-32 h-32 md:w-40 md:h-40 mx-auto bg-white rounded-full p-4 shadow-2xl flex items-center justify-center relative z-10">
                            <img src={logoImg} alt="Sri Gopesh Foundation" className="w-full h-full object-contain" />
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight tracking-tighter drop-shadow-2xl">
                        <span className="block text-gradient-gold">About Our &</span>
                        <span className="block text-white mt-1">Purpose</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-xl md:text-2xl text-white/90 font-medium drop-shadow-lg">
                        Purpose-Driven. Systems-Oriented. Long-Term.
                    </p>
                </div>
            </div>

            <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
                {/* Background Logo Watermark - Adjusted opacity */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.05] pointer-events-none z-0">
                    <img src={logoImg} alt="" className="w-full h-full object-contain" />
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-7xl mx-auto">
                        {/* Who We Are Section - Cleaned up */}
                        <div className="mb-24 text-center">
                            <div className="inline-block p-2 px-4 bg-foundation-green/10 rounded-full text-foundation-green font-bold text-sm tracking-widest uppercase mb-6">
                                Who We Are
                            </div>
                            <h2 className="text-4xl md:text-6xl font-medium text-gray-900 mb-8 leading-tight">
                                <span className="block">Sri Gopesh Foundation</span>
                                <span className="block text-2xl md:text-3xl text-foundation-orange mt-2 font-serif italic">A Purpose-Driven Solution</span>
                            </h2>

                            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed font-medium max-w-4xl mx-auto">
                                We are a purpose-driven institution working on long-term solutions rather than short-term charity.
                            </p>
                            <p className="text-xl text-gray-600 mb-12 leading-relaxed font-medium max-w-4xl mx-auto">
                                We design and operate self-reliant systems that:
                            </p>

                            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                                {[
                                    'Serve society through essential needs',
                                    'Protect animals with dignity',
                                    'Create renewable economic value',
                                    'Preserve and transmit knowledge'
                                ].map((item, idx) => (
                                    <li key={idx} className="flex flex-col items-center gap-4 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-lg transition-all text-center group">
                                        <div className="w-12 h-12 rounded-full bg-foundation-green/10 flex items-center justify-center text-foundation-green shrink-0 group-hover:bg-foundation-green group-hover:text-white transition-colors">
                                            <i className="fa-solid fa-check text-lg"></i>
                                        </div>
                                        <span className="text-lg font-bold text-gray-800">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <p className="p-6 bg-foundation-orange/5 rounded-2xl text-gray-800 font-bold border-l-4 border-foundation-orange text-lg inline-block max-w-4xl">
                                Our approach ensures continuity across generations.
                            </p>
                        </div>

                        {/* Philosophy Section */}
                        <div className="mb-24 text-center">
                            <div className="flex flex-col items-center mb-12 gap-6">
                                <div className="max-w-3xl">
                                    <span className="text-foundation-green font-bold uppercase tracking-widest mb-4 block">Our Philosophy</span>
                                    <h2 className="text-4xl md:text-5xl font-medium text-gray-900 tracking-tight">Systems, Scale, and Discipline</h2>
                                </div>
                                <div className="w-24 h-1.5 bg-foundation-green rounded-full"></div>
                            </div>

                            <p className="text-2xl text-gray-600 mb-16 leading-relaxed font-medium italic max-w-4xl mx-auto">
                                "Social problems cannot be solved sustainably through emotion alone. They require systems, scale, and discipline."
                            </p>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                                {[
                                    { icon: 'fa-heart', title: 'Ethical Values', text: 'Rooted in timeless wisdom and compassion.', color: 'text-foundation-green', bg: 'bg-foundation-green/10' },
                                    { icon: 'fa-flask', title: 'Scientific Planning', text: 'Data-driven approaches for maximum impact.', color: 'text-foundation-orange', bg: 'bg-foundation-orange/10' },
                                    { icon: 'fa-tasks', title: 'Professional Operations', text: 'High efficiency in every district unit.', color: 'text-blue-600', bg: 'bg-blue-50' },
                                    { icon: 'fa-eye', title: 'Long-term Vision', text: 'Designed to outlast generations.', color: 'text-purple-600', bg: 'bg-purple-50' }
                                ].map((item, idx) => (
                                    <div key={idx} className="group p-8 rounded-[2rem] bg-white border border-gray-100 shadow-lg shadow-gray-200/40 hover:shadow-2xl hover:border-foundation-green/30 hover:-translate-y-2 transition-all duration-500 relative overflow-hidden text-left">
                                        <div className={`absolute top-0 right-0 w-24 h-24 ${item.bg} rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-150 duration-700`}></div>
                                        <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center ${item.color} text-2xl mb-6 relative z-10 shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                                            <i className={`fa-solid ${item.icon}`}></i>
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{item.title}</h3>
                                        <p className="text-gray-600 font-medium leading-relaxed relative z-10 text-base">{item.text}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-center">
                                <p className="p-10 bg-gradient-to-r from-foundation-green/5 to-transparent rounded-[2rem] text-gray-700 font-medium border-l-[6px] border-foundation-green text-xl relative max-w-5xl text-left">
                                    <i className="fa-solid fa-quote-left text-foundation-green/20 text-4xl absolute top-4 left-6"></i>
                                    <span className="relative z-10 pl-6 block">Our work is designed to remain relevant, functional, and impactful for decades. We don't just build shelters; we build ecosystems.</span>
                                </p>
                            </div>
                        </div>

                        {/* Approach Section */}
                        <div className="relative text-center">
                            {/* Background Elements */}
                            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-foundation-orange/5 via-transparent to-transparent -z-10"></div>

                            <div className="py-10 md:py-16">
                                <span className="text-foundation-green font-bold uppercase tracking-widest mb-4 block">Our Approach</span>
                                <h2 className="text-4xl md:text-5xl font-medium text-gray-900 mb-12 tracking-tight">Guiding Principles</h2>
                                <p className="text-xl text-gray-600 mb-16 leading-relaxed font-medium max-w-3xl mx-auto">
                                    We believe that for any solution to be lasting, it must follow these core tenets:
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 text-left">
                                    {[
                                        { title: 'Economically Supported', text: 'Welfare must be financially sustainable.', icon: 'fa-hand-holding-dollar', color: 'bg-emerald-100 text-emerald-700' },
                                        { title: 'Evolving Culture', text: 'Culture must evolve with time and context.', icon: 'fa-book-open-reader', color: 'bg-amber-100 text-amber-700' },
                                        { title: 'Measurable Impact', text: 'Sustainability must be quantifiable.', icon: 'fa-chart-line', color: 'bg-blue-100 text-blue-700' },
                                        { title: 'Institutional Longevity', text: 'Institutions must outlive individuals.', icon: 'fa-landmark', color: 'bg-rose-100 text-rose-700' }
                                    ].map((item, idx) => (
                                        <div key={idx} className="flex flex-col items-start p-8 bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group h-full">
                                            <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center flex-shrink-0 mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
                                                <i className={`fa-solid ${item.icon} text-2xl`}></i>
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-foundation-green transition-colors">{item.title}</h3>
                                                <p className="text-gray-600 font-medium text-sm">{item.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>


                                <div className="bg-foundation-green p-10 rounded-3xl text-center shadow-xl shadow-foundation-green/20 overflow-hidden relative group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform"></div>
                                    <p className="text-white text-lg font-bold leading-relaxed relative z-10">
                                        These principles guide every decision we take—from infrastructure development to educational curriculum.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;
