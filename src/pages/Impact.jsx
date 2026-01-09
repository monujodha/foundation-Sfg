import React from 'react';
import heroBg from '../images/health.png';

const Impact = () => {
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
                    <div className="mb-8">
                        <span className="inline-block py-2 px-6 rounded-full glass-card text-foundation-orange text-xs md:text-sm font-bold tracking-[0.3em] uppercase">
                            Sri Gopesh Foundation
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight tracking-tighter drop-shadow-2xl">
                        <span className="block text-gradient-gold">Our</span>
                        <span className="block text-white mt-1">Impact</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl md:text-2xl text-white/90 font-medium drop-shadow-lg">
                        Why This Model Works
                    </p>
                </div>
            </div>

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-5xl mx-auto">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
                            {[
                                { icon: 'fa-heart', title: 'Reduces Stray Cattle Distress' },
                                { icon: 'fa-carrot', title: 'Improves Food Quality Trust' },
                                { icon: 'fa-solar-panel', title: 'Generates Clean Energy' },
                                { icon: 'fa-users', title: 'Creates Rural Employment' },
                                { icon: 'fa-book-open-reader', title: 'Preserves Knowledge' }
                            ].map((item, idx) => (
                                <div key={idx} className="group p-10 rounded-[2.5rem] bg-gray-50 text-center transition-all duration-500 hover:bg-white hover:shadow-2xl border border-transparent hover:border-foundation-green/10">
                                    <div className="w-20 h-20 rounded-3xl bg-white shadow-lg flex items-center justify-center mx-auto mb-8 transition-transform group-hover:scale-110 group-hover:bg-foundation-green group-hover:text-white">
                                        <i className={`fa-solid ${item.icon} text-3xl text-foundation-green transition-colors group-hover:text-white`}></i>
                                    </div>
                                    <h5 className="text-xl font-bold text-gray-900 leading-tight">
                                        {item.title}
                                    </h5>
                                </div>
                            ))}
                        </div>

                        <div className="text-center relative py-16 px-8 rounded-[3rem] bg-foundation-green/5 border border-foundation-green/10 overflow-hidden group">
                            <div className="absolute top-0 left-0 w-32 h-32 bg-foundation-green/10 rounded-full -translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-125"></div>
                            <div className="absolute bottom-0 right-0 w-32 h-32 bg-foundation-green/10 rounded-full translate-x-1/2 translate-y-1/2 transition-transform group-hover:scale-125"></div>

                            <h3 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight relative z-10">
                                "Impact is measured in systems built—<br className="hidden md:block" />not events conducted."
                            </h3>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Impact;
