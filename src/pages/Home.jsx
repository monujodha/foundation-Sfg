import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import milkImg from '../images/mlik2.jpg';
import cowImg from '../images/cowgroup.jpg';
import sanskritImg from '../images/sanskrit.jpg';
import organicImg from '../images/singlecow.png';
import bg1HD from '../images/bg1_hd.png';
import EnvironmentImg from '../images/farming.png';
import posterImg from '../images/bg1.png';
import homeBannerImg from '../images/home_hero_banner.png';
const Home = () => {
    const heroSlides = [
        {
            image: homeBannerImg,
            subtitle: "Sri Gopesh Foundation",
            title1: "Building Sustainable Systems",
            title2: "for Society & Future",
            text: "Ancient wisdom and modern technology must work together to solve today’s structural social challenges. Sri Gopesh Foundation is a district-scale, self-sustaining ecosystem integrating food purity, animal welfare, renewable energy, education, and cultural knowledge."
        },
        {
            image: bg1HD,
            subtitle: "District-Scale Ecosystem",
            title1: "Self-Sustaining",
            title2: "Integrated Model",
            text: "Integrating food purity, animal welfare, renewable energy, education, and cultural knowledge."
        },
        {
            image: posterImg,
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
        <main className="overflow-x-hidden">
            {/* HERO SLIDER SECTION */}
            <div className="relative w-full h-[800px] overflow-hidden bg-black">
                {heroSlides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                    >
                        {/* Background Image with Zoom Animation */}
                        <div
                            className={`absolute inset-0 bg-cover bg-center bg-no-nowrap transition-transform duration-[6000ms] ease-linear ${index === currentSlide ? 'scale-110' : 'scale-100'}`}
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            {/* Dark Overlay */}
                            <div className="absolute inset-0 bg-black/60"></div>
                        </div>

                        {/* Hero Content */}
                        <div className="relative h-full container mx-auto px-4 flex flex-col justify-center items-center text-center text-white pt-24">
                            <div className={`mt-10 transform transition-all duration-1000 delay-300 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                                <span className="inline-block py-2 px-6 rounded-full glass-card text-foundation-orange text-xs md:text-sm font-bold mb-6 tracking-[0.3em] uppercase">
                                    {slide.subtitle}
                                </span>
                            </div>

                            <h2 className={`text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight tracking-tight drop-shadow-2xl transform transition-all duration-1000 delay-500 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                                <span className="block text-gradient-gold">{slide.title1}</span>
                                <span className="block text-white mt-1">{slide.title2}</span>
                            </h2>

                            <p className={`max-w-xl md:max-w-2xl text-base md:text-lg text-white/80 font-medium leading-relaxed mb-12 transform transition-all duration-1000 delay-700 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                                {slide.text}
                            </p>

                        </div>
                    </div>
                ))}

                {/* Slider Navigation Dots */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
                    {heroSlides.map((_, idx) => (
                        <button
                            key={idx}
                            onClick={() => setCurrentSlide(idx)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentSlide ? 'bg-foundation-orange w-8' : 'bg-white/50 hover:bg-white'}`}
                        />
                    ))}
                </div>
            </div>

            {/* THE CHALLENGE SECTION */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-20">
                        <span className="text-foundation-green font-bold uppercase tracking-wider mb-4 block">The Challenge</span>
                        <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Interconnected District Issues</h2>
                        <div className="w-24 h-1.5 bg-foundation-green mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                        {[
                            {
                                id: '01',
                                title: 'Stray Cattle Distress',
                                desc: 'Large populations of stray and abandoned cattle requiring structured care.',
                                icon: 'feature_card_1.svg'
                            },
                            {
                                id: '02',
                                title: 'Food Quality Trust',
                                desc: 'Food adulteration and declining nutritional trust in society.',
                                icon: 'feature_card_2.svg'
                            },
                            {
                                id: '03',
                                title: 'Rising Energy Costs',
                                desc: 'Fragmented energy solutions and rising costs for rural economies.',
                                icon: 'feature_card_3.svg'
                            },
                            {
                                id: '04',
                                title: 'Knowledge Loss',
                                desc: 'Loss of traditional knowledge systems and cultural heritage.',
                                icon: 'fa-solid fa-book-open'
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="group p-8 rounded-3xl bg-gray-50 border border-transparent hover:border-foundation-green/20 hover:bg-white hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                                <div className="w-16 h-16 rounded-2xl bg-foundation-green/10 flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:bg-foundation-green group-hover:text-white">
                                    {item.id === '04' ? (
                                        <i className={`${item.icon} text-3xl text-foundation-green transition-colors group-hover:text-white`}></i>
                                    ) : (
                                        <img src={`/assets/img/icon/${item.icon}`} alt={item.title} className="w-8 h-8 group-hover:invert group-hover:brightness-0" />
                                    )}
                                </div>
                                <span className="text-foundation-orange font-bold text-sm uppercase tracking-widest mb-2 block">Issue {item.id}</span>
                                <h2 className="text-2xl text-gray-900 mb-4 tracking-tight">{item.title}</h2>
                                <p className="text-gray-600 leading-relaxed font-medium">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ABOUT SECTION (Who We Are) */}
            <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col xl:flex-row items-center gap-16">
                        <div className="w-full xl:w-1/2">
                            <div className="relative">
                                {/* Decorative Blur */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-foundation-green/10 blur-[100px] rounded-full"></div>

                                <div className="relative z-10 p-6">
                                    {/* The Image with stylized leaf-like corners */}
                                    <div className="relative rounded-[0_120px_0_120px] overflow-hidden shadow-2xl group">
                                        <img src="/assets/img/normal/about_1_1.png" alt="About Us" className="w-full h-auto transition-transform duration-700 group-hover:scale-105" />
                                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                                    </div>

                                    {/* Floating Badge - Matches Image Style */}
                                    <div className="absolute -bottom-6 right-0 bg-white p-6 md:p-8 rounded-[2rem] shadow-2xl flex items-center space-x-5 border border-gray-50">
                                        <div className="w-14 h-14 rounded-2xl bg-foundation-green flex items-center justify-center text-white shadow-lg shadow-foundation-green/20">
                                            <i className="fa-solid fa-users-viewfinder text-2xl"></i>
                                        </div>
                                        <div>
                                            <span className="block text-3xl font-black text-gray-900 leading-none tracking-tight">100+</span>
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Unit Scale</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full xl:w-1/2">
                            <div className="max-w-xl">
                                <span className="text-foundation-green font-black uppercase tracking-[0.2em] text-sm mb-6 block">Who We Are</span>
                                <h2 className="text-5xl md:text-6xl text-gray-900 mb-8 leading-tight">Purpose-Driven Solution</h2>

                                <p className="text-lg text-gray-600 mb-8 leading-relaxed font-medium opacity-90">
                                    Sri Gopesh Foundation is a purpose-driven institution working on long-term solutions rather than short-term charity.
                                </p>

                                <p className="text-gray-600 mb-10 leading-relaxed font-medium opacity-80">
                                    We design and operate self-reliant systems that ensure continuity across generations:
                                </p>

                                {/* 2-Column Benefits List */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-10 mb-12">
                                    {[
                                        'Serve society through essential needs',
                                        'Protect animals with dignity',
                                        'Create renewable economic value',
                                        'Preserve and transmit knowledge'
                                    ].map((text, idx) => (
                                        <div key={idx} className="flex items-start space-x-3 group">
                                            <div className="w-5 h-5 rounded-full bg-foundation-green/10 flex items-center justify-center text-foundation-green flex-shrink-0 mt-0.5 group-hover:bg-foundation-green group-hover:text-white transition-colors">
                                                <i className="fa-solid fa-check text-[10px]"></i>
                                            </div>
                                            <span className="text-gray-800 text-sm leading-tight">{text}</span>
                                        </div>
                                    ))}
                                </div>

                                <Link to="/about" className="inline-flex items-center space-x-2 px-8 py-4 bg-foundation-green text-white font-bold rounded-full hover:bg-gray-900 transition-all duration-300 shadow-xl hover:shadow-gray-900/20 group uppercase tracking-widest text-xs">
                                    <span>Discover More</span>
                                    <i className="fa-solid fa-arrow-right transition-transform group-hover:translate-x-1"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROCESS SECTION (Integrated District Model) */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-20">
                        <span className="text-foundation-green font-bold uppercase tracking-wider mb-4 block">Our Model</span>
                        <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Integrated District Ecosystem</h2>
                        <p className="text-xl text-gray-600 font-medium">Each district unit operates as a closed-loop circular ecosystem.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                        {[
                            { id: '01', icon: 'about_feature_1.svg', title: 'Structured Care', text: '~15,000 stray cows under structured care.' },
                            { id: '02', icon: 'feature_card_1.svg', title: 'Productive Support', text: '~25,000 productive and support cows.' },
                            { id: '03', icon: 'feature_card_3.svg', title: 'Infrastructure Scale', text: 'Designed for ~50,000 animals for stability.' },
                            { id: '04', icon: 'feature_card_2.svg', title: 'Stability', text: 'Ensuring rotation, healthcare & emergency capacity.' }
                        ].map((item, idx) => (
                            <div key={idx} className="relative group p-10 rounded-[2.5rem] bg-gray-50 hover:bg-white hover:shadow-2xl transition-all duration-500 text-center">
                                <span className="absolute top-8 right-8 text-6xl font-black text-foundation-green/10 transition-colors group-hover:text-foundation-green/20">
                                    {item.id}
                                </span>
                                <div className="w-24 h-24 rounded-3xl bg-white shadow-xl flex items-center justify-center mx-auto mb-8 transform transition-transform group-hover:rotate-6">
                                    <img src={`/assets/img/icon/${item.icon}`} alt={item.title} className="w-12 h-12" />
                                </div>
                                <h2 className="text-2xl text-gray-900 mb-4 tracking-tight">{item.title}</h2>
                                <p className="text-gray-600 leading-relaxed font-medium">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* WHAT MAKES US SUSTAINABLE SECTION */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="w-full lg:w-1/2 relative h-[500px]">
                            {/* Visual Collage - Tailwind Equivalent */}
                            <div className="absolute top-0 left-0 w-4/5 h-4/5 rounded-[2.5rem] overflow-hidden shadow-2xl z-10 hover:z-20 transform hover:-translate-y-2 transition-all duration-500">
                                <img src={cowImg} alt="Cow Welfare" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute top-20 right-0 w-2/5 h-2/5 rounded-3xl overflow-hidden shadow-2xl z-20 hover:z-30 transform hover:-translate-y-2 transition-all duration-500 border-4 border-white">
                                <img src={organicImg} alt="Organic Farming" className="w-full h-full object-cover" />
                            </div>
                            <div className="absolute bottom-0 right-10 w-2/5 h-2/5 rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-20 hover:z-30 transform hover:-translate-y-2 transition-all duration-500">
                                <img src={milkImg} alt="Pure Milk" className="w-full h-full object-cover" />
                            </div>
                        </div>
                        <div className="w-full lg:w-1/2">
                            <span className="text-foundation-green font-bold uppercase tracking-wider mb-4 block">Sustainability</span>
                            <h2 className="text-4xl md:text-5xl text-gray-900 mb-8 tracking-tight">The Self-Reliant Framework</h2>
                            <p className="text-xl text-gray-600 mb-12 font-medium">Our model ensures that every input is optimized and every output serves a greater purpose.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {[
                                    { icon: 'fa-home', val: '~15,000', label: 'Stray Cows Care' },
                                    { icon: 'fa-hand-holding-heart', val: '~25,000', label: 'Productive Support' },
                                    { icon: 'fa-solar-panel', val: 'Renewable', label: 'Energy Systems' },
                                    { icon: 'fa-graduation-cap', val: 'Structured', label: 'Skill Centers' }
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center space-x-4 p-6 bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                        <div className="w-14 h-14 rounded-2xl bg-foundation-green/10 flex items-center justify-center text-foundation-green text-2xl flex-shrink-0">
                                            <i className={`fa-solid ${item.icon}`}></i>
                                        </div>
                                        <div>
                                            <span className="block text-2xl font-black text-gray-900 leading-none">{item.val}</span>
                                            <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">{item.label}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* WORK PROCESS SECTION */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-20">
                        <span className="text-foundation-green font-handwriting text-2xl mb-4 block">Integrated Model</span>
                        <h2 className="text-4xl md:text-5xl text-gray-900">Our 4-Step Systematic Process</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                        {[
                            { id: '01', title: 'District Planning', icon: 'fa-hand-holding-seedling', desc: 'Mapping regional needs for cattle rescue, energy stability, and education.' },
                            { id: '02', title: 'Systematic Setup', icon: 'fa-microscope', desc: 'Deploying standardized gaushalas, research centers, and biogas units.' },
                            { id: '03', title: 'Ethical Harvesting', icon: 'fa-seedling', desc: 'Generating pure A2 milk, organic fertilizers, and renewable bio-energy.' },
                            { id: '04', title: 'Direct Impact', icon: 'fa-box-open', desc: 'Delivering unadulterated products and ancient wisdom directly to society.' }
                        ].map((item, idx) => (
                            <div key={idx} className="relative group text-center px-4">
                                {/* Step Circle */}
                                <div className="relative w-64 h-64 mx-auto rounded-full border-2 border-foundation-green/20 group-hover:border-foundation-green group-hover:shadow-2xl transition-all duration-500 flex flex-col items-center justify-center p-8 bg-white z-10">
                                    {/* Leaf Number Tab */}
                                    <div className="absolute top-2 left-6 bg-foundation-orange text-white w-12 h-10 rounded-br-[2rem] rounded-tl-[1rem] flex items-center justify-center font-black text-sm shadow-lg transform -rotate-12 group-hover:rotate-0 transition-transform">
                                        {item.id}
                                    </div>

                                    {/* Icon */}
                                    <div className="w-16 h-16 mb-6 flex items-center justify-center text-foundation-green text-4xl group-hover:scale-110 transition-transform duration-500">
                                        <i className={`fa-solid ${item.icon}`}></i>
                                    </div>

                                    {/* Text Content */}
                                    <h2 className="text-xl text-gray-900 mb-2">{item.title}</h2>
                                    <p className="text-gray-500 text-xs font-semibold leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>

                                {/* Connecting Line (Desktop Only) */}
                                {idx < 3 && (
                                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-foundation-green/20 to-transparent z-0"></div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FOCUS AREAS SECTION */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-20">
                        <span className="text-foundation-green font-bold uppercase tracking-wider mb-4 block">Our Pillars</span>
                        <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">Our Focus Areas</h2>
                        <div className="w-24 h-1.5 bg-foundation-green mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-center">
                        {[
                            { img: milkImg, icon: 'fa-glass-whiskey', title: 'Pure & Fresh Milk', text: 'Milk for society, not speculation. No adulteration, ethical care, and stable pricing.', link: '/cow-welfare' },
                            { img: cowImg, icon: 'fa-hands-helping', title: 'District Cow Welfare', text: 'Structured care for stray cows, cleaner shelters, and zero distress at district level.', link: '/cow-welfare' },
                            { img: EnvironmentImg, icon: 'fa-leaf', title: 'Renewable Energy', text: 'Turning waste into value. Biogas provides reliable energy and organic fertilizers.', link: '/digital-culture' },
                            { img: sanskritImg, icon: 'fa-book-reader', title: 'Sanskrit Research', text: 'Reviving knowledge for the future. Education, research, and computational linguistics.', link: '/digital-culture' },
                            { img: organicImg, icon: 'fa-video', title: 'Cultural Knowledge', text: 'Knowledge through modern media. Educational infographics, films, and inclusive content.', link: '/digital-culture' }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100">
                                <div className="relative h-64 overflow-hidden">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-foundation-green flex items-center justify-center text-white text-3xl shadow-2xl opacity-0 group-hover:opacity-100 transform scale-0 group-hover:scale-100 transition-all duration-500">
                                        <i className={`fa-solid ${item.icon}`}></i>
                                    </div>
                                </div>
                                <div className="p-10">
                                    <h2 className="text-2xl text-gray-900 mb-4 leading-tight group-hover:text-foundation-green transition-colors">
                                        {item.title}
                                    </h2>
                                    <p className="text-gray-600 font-medium mb-8 leading-relaxed">
                                        {item.text}
                                    </p>
                                    <Link to={item.link} className="inline-flex items-center space-x-2 text-foundation-green font-bold group/link">
                                        <span>Read More</span>
                                        <i className="fa-solid fa-angles-right text-xs transition-transform group-hover/link:translate-x-1"></i>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BRAND SECTION */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                    <span className="text-foundation-green font-bold uppercase tracking-wider mb-4 block">Our Collaborators</span>
                    <h2 className="text-3xl md:text-4xl text-gray-900 mb-12">Trusted Brands & Partners</h2>
                    <div className="flex flex-wrap justify-center items-center gap-12 sm:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                        {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                            <div key={num} className="w-28 sm:w-36 h-16 flex items-center justify-center">
                                <img src={`/assets/img/brand/brand_1_${num}.html`} alt="Partner" className="max-h-full max-w-full object-contain" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BLOG SECTION */}
            {/* <section className="py-24 bg-white overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-20">
                        <span className="text-foundation-green font-bold uppercase tracking-wider mb-4 block">Blog & News</span>
                        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">Latest Updates</h2>
                        <div className="w-24 h-1.5 bg-foundation-green mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[
                            { img: milkImg, date: '16 Jan', cat: 'Dairy', title: 'Pure & Fresh Desi Cow Milk: Why it Matters', link: '/milk' },
                            { img: organicImg, date: '17 Jan', cat: 'Farming', title: 'The Long-Term Benefits of Organic Farming', link: '/biogas' },
                            { img: cowImg, date: '18 Jan', cat: 'Welfare', title: 'Standardizing Cow Care in District Units', link: '/cow-welfare' }
                        ].map((post, idx) => (
                            <div key={idx} className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100">
                                <div className="relative h-64 overflow-hidden">
                                    <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                    <div className="absolute top-6 left-6 bg-foundation-green text-white px-4 py-2 rounded-xl font-bold text-sm shadow-xl">
                                        {post.date}
                                    </div>
                                </div>
                                <div className="p-10">
                                    <div className="flex items-center space-x-2 text-foundation-orange font-bold text-xs uppercase tracking-widest mb-4">
                                        <i className="fa-solid fa-tag"></i>
                                        <span>{post.cat}</span>
                                    </div>
                                    <h2 className="text-2xl text-gray-900 mb-6 leading-tight group-hover:text-foundation-green transition-colors">
                                        <Link to={post.link}>{post.title}</Link>
                                    </h2>
                                    <Link to={post.link} className="flex items-center space-x-3 text-gray-900 font-bold hover:text-foundation-green transition-all group/btn">
                                        <span>Read More</span>
                                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center transition-all group-hover/btn:bg-foundation-green group-hover/btn:text-white">
                                            <i className="fa-solid fa-arrow-right"></i>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section> */}

            {/* TESTIMONIAL SECTION */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-20">
                        <span className="text-foundation-green font-bold uppercase tracking-wider mb-4 block">Testimonials</span>
                        <h2 className="text-4xl md:text-5xl text-gray-900 mb-6">What Our Community Says</h2>
                        <div className="w-24 h-1.5 bg-foundation-green mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {[
                            { name: 'Dr. Rahul Sharma', role: 'Medical Practitioner', text: 'The purity of milk provided by Sri Gopesh Foundation is unparalleled. It is exactly what our modern society needs for holistic health.', img: milkImg },
                            { name: 'Amit Jodha', role: 'Local Farmer Partner', text: 'The integrated model has not only provided a home for cattle but has transformed how we look at renewable energy in our village.', img: cowImg },
                            { name: 'Angela Janet', role: 'Community Supporter', text: 'I love the transparency and dedication of this foundation. They are truly making a difference at the grassroots level.', img: sanskritImg }
                        ].map((testi, idx) => (
                            <div key={idx} className="p-10 rounded-[2.5rem] bg-white relative group shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100">
                                <div className="absolute -top-6 -left-6 w-12 h-12 bg-foundation-orange rounded-full flex items-center justify-center text-white text-2xl shadow-xl z-20">
                                    <i className="fa-solid fa-quote-left"></i>
                                </div>
                                <p className="text-gray-600 font-medium italic mb-10 leading-relaxed text-lg">"{testi.text}"</p>
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 rounded-2xl bg-gray-200 overflow-hidden ring-4 ring-foundation-green/10">
                                        <img src={testi.img} alt={testi.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h2 className="text-gray-900 leading-none mb-2">{testi.name}</h2>
                                        <span className="text-foundation-green font-bold text-xs uppercase tracking-widest">{testi.role}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;
