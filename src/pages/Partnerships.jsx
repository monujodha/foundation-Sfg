import React from 'react';
import heroBg from '../images/Organic.jpg';

const Partnerships = () => {
    return (
        <main className="overflow-x-hidden">
            {/* Hero Section */}
            <div className="relative h-[500px] flex items-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear scale-105"
                    style={{ backgroundImage: `url(${heroBg})` }}
                >
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <span className="text-foundation-orange font-bold uppercase tracking-[0.3em] mb-4 block">Sri Gopesh Foundation</span>
                    <h1 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
                        Support & Partnerships
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-gray-200 font-medium">
                        How You Can Engage
                    </p>
                </div>
            </div>

            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-20">
                            <span className="text-foundation-green font-bold uppercase tracking-widest mb-4 block">Collaborate With Us</span>
                            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Ways to Engage With Us</h2>
                            <p className="text-xl text-gray-600 font-medium">
                                We welcome partners aligned with long-term, systematic impact.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 mb-16">
                            {[
                                { icon: 'fa-handshake', title: 'Institutional Partnerships', text: 'Collaborate on district-scale implementation models.' },
                                { icon: 'fa-building-columns', title: 'CSR Collaborations', text: 'Corporate Social Responsibility initiatives for sustainable growth.' },
                                { icon: 'fa-graduation-cap', title: 'Research & Academic Support', text: 'Scientific research and data analysis for ecosystem optimization.' },
                                { icon: 'fa-lightbulb', title: 'Knowledge Contribution', text: 'Expertise in organic agriculture, renewable energy, or culture.' },
                                { icon: 'fa-hand-holding-heart', title: 'Responsible Funding Support', text: 'Long-term financial backing for systemic stability.' }
                            ].map((item, idx) => (
                                <div key={idx} className="group p-8 rounded-3xl bg-gray-50 border border-gray-100 flex items-center gap-8 transition-all duration-300 hover:bg-white hover:shadow-2xl hover:border-foundation-green/10">
                                    <div className="w-20 h-20 rounded-2xl bg-white shadow-md flex items-center justify-center text-foundation-green text-3xl transition-transform group-hover:scale-110 group-hover:bg-foundation-green group-hover:text-white">
                                        <i className={`fa-solid ${item.icon}`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <h5 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h5>
                                        <p className="text-gray-600 font-medium leading-relaxed">{item.text}</p>
                                    </div>
                                    <div className="hidden md:block">
                                        <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-foundation-green group-hover:translate-x-1 transition-all"></i>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-12 rounded-[2.5rem] bg-foundation-green text-white text-center shadow-2xl shadow-foundation-green/20 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform"></div>
                            <p className="text-xl font-bold leading-relaxed relative z-10">
                                Interested in partnering? Reach out to us to build scalable, self-reliant systems together.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Partnerships;
