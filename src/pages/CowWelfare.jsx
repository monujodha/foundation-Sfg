import React, { useState, useEffect } from 'react';
import heroBg from '../images/cow_hero_photo_real.png';
import goshalaImg from '../images/goshala.jpg';
import milkImg from '../images/milk.jpg';
import healthImg from '../images/health.png';
import posterImg from '../images/poster4.png';
import cowGroup from '../images/cowgroup.jpg';
import cowImg from '../images/cow.jpg';
import singleCowImg from '../images/singlecow.png';

const CowWelfare = () => {
    const [vetImageIndex, setVetImageIndex] = useState(0);
    const vetImages = [healthImg, goshalaImg];

    useEffect(() => {
        const interval = setInterval(() => {
            setVetImageIndex((prev) => (prev + 1) % vetImages.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);
    return (
        <main className="overflow-x-hidden">
            {/* Hero Section */}
            <div className="relative h-[550px] flex items-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear scale-105"
                    style={{ backgroundImage: `url(${heroBg})` }}
                >
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center pt-20">
                    <div className="mb-6">
                        <span className="inline-block py-2 px-6 rounded-full glass-card text-foundation-orange text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">
                            Sri Gopesh Foundation
                        </span>
                    </div>
                    <h2 className="text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight tracking-tighter drop-shadow-2xl">
                        <span className="block text-gradient-gold">Cow Welfare &</span>
                        <span className="block text-white mt-1">Gaushala</span>
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/90 font-medium drop-shadow-lg">
                        Structured Care at District Scale
                    </p>
                </div>
            </div>

            {/* Gaushala Infrastructure Section */}
            <section className="py-16 bg-white overflow-hidden">
                <div className="container mx-auto px-4 md:px-12 lg:px-24 w-full">
                    <div className="w-full">
                        <div className="text-center mb-16">
                            <i className="fa-solid fa-heart text-foundation-green/20 text-4xl mb-2 block"></i>
                            <h2 className="text-3xl md:text-4xl text-gray-900 mb-2 tracking-tight leading-tight">Professionalized Gaushala Management</h2>
                            <p className="text-lg text-gray-600 font-medium leading-relaxed max-w-3xl mx-auto">
                                Our approach moves beyond traditional shelters. We implement structured, scalable, and data-driven animal welfare systems to ensure dignity for every life.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-4">
                            {[
                                {
                                    icon: 'fa-utensils',
                                    title: 'Scientific Feeding',
                                    text: 'Tailored nutrition plans using hydroponic fodder and balanced minerals to ensure optimal metabolic health and immunity for every animal.',
                                    img: cowGroup
                                },
                                {
                                    icon: 'fa-house-chimney',
                                    title: 'Clean Shelters',
                                    text: 'Climate-appropriate housing with cross-ventilation, regular sanitization, and soft bedding to prevent stress and maintain an infection-free environment.',
                                    img: singleCowImg
                                },
                                {
                                    icon: 'fa-user-doctor',
                                    title: 'Trained Staff',
                                    text: 'Our dedicated caregivers undergo rigorous training in animal behavior and first aid, providing compassionate 24/7 support and real-time monitoring.',
                                    img: healthImg
                                },
                                {
                                    icon: 'fa-hospital-user',
                                    title: 'Rescue Care',
                                    text: 'A dignified rehabilitation space for abandoned and injured cattle, focusing on psychological recovery and long-term physiological well-being.',
                                    img: goshalaImg
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500">
                                    {/* Image Container */}
                                    <div className="relative h-60 overflow-hidden">
                                        <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                                        <div className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-foundation-green/90 backdrop-blur-sm shadow-lg flex items-center justify-center text-white text-lg z-10">
                                            <i className={`fa-solid ${item.icon}`}></i>
                                        </div>
                                    </div>
                                    {/* Content */}
                                    <div className="p-6">
                                        <h2 className="text-xl text-gray-900 leading-none mb-3 font-bold group-hover:text-foundation-green transition-colors">{item.title}</h2>
                                        <p className="text-sm text-gray-500 font-medium leading-relaxed">{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative mt-24 py-16 px-8 md:px-12 rounded-[2.5rem] bg-[#0d131a] border border-white/5 shadow-2xl overflow-hidden group">
                        {/* Subtle Background Elements */}
                        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #ffcc00 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                        <div className="absolute -top-24 -left-24 w-64 h-64 bg-foundation-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-foundation-green/5 rounded-full blur-[100px] pointer-events-none"></div>

                        <div className="relative z-10 max-w-4xl mx-auto text-center">
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-foundation-gold/10 text-foundation-gold text-[10px] font-black tracking-[0.4em] uppercase mb-8 border border-foundation-gold/20">
                                <span className="w-1.5 h-1.5 rounded-full bg-foundation-gold animate-pulse"></span>
                                Our Vision
                            </span>
                            <h2 className="text-2xl md:text-3xl lg:text-4xl text-white leading-[1.15] tracking-tight mb-8">
                                Our objective is <span className="text-transparent bg-clip-text bg-gradient-to-r from-foundation-gold via-white to-foundation-gold drop-shadow-sm">zero stray cattle distress</span> at the district level through systematic scaling.
                            </h2>
                            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-foundation-gold/40 to-transparent mx-auto"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Health & Veterinary Care Section */}
            <section className="py-12 bg-[#0d131a] text-white relative overflow-hidden">
                {/* Dot Grid Background */}
                <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: 'radial-gradient(#22c55e 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                }}></div>

                <div className="container mx-auto px-4 md:px-12 lg:px-24 w-full relative z-10">
                    <div className="w-full flex flex-col lg:flex-row-reverse items-center gap-12 md:gap-16">
                        <div className="lg:w-1/2">
                            <span className="text-foundation-green font-bold uppercase tracking-[0.3em] mb-3 block text-xs">Medical Standards</span>
                            <h2 className="text-3xl md:text-4xl mb-6 tracking-tighter leading-tight text-white drop-shadow-[0_2px_10px_rgba(34,197,94,0.3)]">Superior Veterinary Care</h2>
                            <p className="text-lg text-gray-300 mb-8 font-medium leading-relaxed">
                                Health is not just the absence of disease. We maintain rigorous medical protocols, regular checkups, and advanced nutrition management for every animal under our care.
                            </p>
                            <div className="space-y-3">
                                {[
                                    'Regular veterinary health audits',
                                    'Preventive vaccination & deworming',
                                    'Emergency medical infrastructure',
                                    'Advanced geriatric (elderly) cow care'
                                ].map((text, idx) => (
                                    <div key={idx} className="flex items-center space-x-5 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-foundation-green/40 transition-all group">
                                        <div className="w-6 h-6 rounded-full bg-foundation-green flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-foundation-green/20">
                                            <i className="fa-solid fa-check text-[10px]"></i>
                                        </div>
                                        <span className="text-base text-gray-200">{text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-1/2 w-full">
                            <div className="relative h-[350px] md:h-[450px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-3xl group">
                                {vetImages.map((img, idx) => (
                                    <img
                                        key={idx}
                                        src={img}
                                        alt={`Veterinary Health ${idx + 1}`}
                                        className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${idx === vetImageIndex ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-110 rotate-2'}`}
                                    />
                                ))}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                                <div className="absolute bottom-6 left-6 z-20">
                                    <div className="glass-card px-6 py-3 rounded-xl border border-white/10 flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-foundation-green animate-pulse"></div>
                                        <span className="text-foundation-green font-bold text-base tracking-wide whitespace-nowrap">24/7 Medical Monitoring</span>
                                    </div>
                                </div>
                                <div className="absolute bottom-6 right-6 z-20 flex gap-2">
                                    {vetImages.map((_, idx) => (
                                        <div key={idx} className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${idx === vetImageIndex ? 'bg-foundation-green w-4' : 'bg-white/30'}`}></div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pure & Fresh Milk Section */}
            <section className="py-10 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4 md:px-12 lg:px-24 w-full">
                    <div className="w-full">
                        <div className="flex flex-col lg:flex-row items-center gap-12 md:gap-20">
                            <div className="lg:w-4/12">
                                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl h-[350px] md:h-[450px] w-full max-w-sm mx-auto">
                                    <img src={milkImg} alt="Pure Milk Production" className="w-full h-full object-cover scale-105 transition-transform duration-1000 hover:scale-100" />
                                </div>
                            </div>
                            <div className="lg:w-7/12">
                                <span className="text-foundation-orange font-bold uppercase tracking-[0.3em] mb-3 block text-xs">Product Focus</span>
                                <h2 className="text-3xl md:text-4xl text-gray-900 mb-6 tracking-tighter leading-tight">Ethical Purity: <br />Pure & Fresh Milk</h2>
                                <p className="text-lg font-bold text-gray-600 mb-8 leading-relaxed italic border-l-4 border-foundation-green pl-6">
                                    "Milk is a basic nutritional requirement—not a speculative commodity."
                                </p>
                                <p className="text-gray-600 mb-10 leading-relaxed font-medium">
                                    Our mission is to restore the lost trust in dairy. We provide fresh, farm-to-table A2 milk that is handled with the highest standards of hygiene and care, ensuring every drop is as pure as nature intended.
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                                    {[
                                        { icon: 'fa-shield-halved', title: 'Zero Adulteration', text: '100% purity guaranteed, no additives.' },
                                        { icon: 'fa-hand-holding-heart', title: 'Non-Profit Model', text: 'All proceeds support animal welfare.' },
                                        { icon: 'fa-truck-fast', title: 'Farm Fresh', text: 'Direct delivery within hours of milking.' },
                                        { icon: 'fa-vial-circle-check', title: 'Lab Tested', text: 'Regular quality checks for safety.' }
                                    ].map((item, idx) => (
                                        <div key={idx} className="group flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-foundation-orange/10 flex items-center justify-center text-foundation-orange text-2xl group-hover:scale-110 transition-transform">
                                                <i className={`fa-solid ${item.icon}`}></i>
                                            </div>
                                            <div>
                                                <h2 className="text-lg text-gray-900 mb-1">{item.title}</h2>
                                                <p className="text-sm text-gray-600 font-medium">{item.text}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Poster / Vision Section (Split Layout) */}
            <section className="py-10 bg-white">
                <div className="container mx-auto px-4 md:px-12 lg:px-24 w-full">
                    <div className="w-full">
                        <div className="flex flex-col md:flex-row rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl bg-gray-900">
                            {/* Left Side: Content */}
                            <div className="md:w-1/2 px-8 py-12 md:p-16 flex flex-col justify-center relative bg-[#0d131a]">
                                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                                <div className="relative z-10">
                                    <span className="inline-block py-1.5 px-5 rounded-full glass-card text-foundation-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-8 border border-white/10">
                                        Support Our Mission
                                    </span>
                                    <h2 className="text-3xl md:text-4xl text-white mb-8 leading-tight">
                                        Together for <br />
                                        <span className="text-foundation-gold">Better Lives</span>
                                    </h2>
                                    <p className="text-lg text-white/70 font-medium mb-10 leading-relaxed">
                                        Your involvement helps us scale these systematic welfare models across every district.
                                    </p>
                                    <button className="px-10 py-4 bg-foundation-gold text-gray-900 rounded-xl font-black text-lg hover:bg-white hover:translate-y-[-4px] transition-all shadow-xl shadow-foundation-gold/20 active:scale-95">
                                        Get Involved
                                    </button>
                                </div>
                            </div>

                            {/* Right Side: Image */}
                            <div className="md:w-1/2 h-[300px] md:h-auto border-t md:border-t-0 md:border-l border-white/5 relative">
                                <img src={posterImg} alt="Our Vision" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/10"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main >
    );
};

export default CowWelfare;
