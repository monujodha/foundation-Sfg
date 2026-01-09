import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../images/dev.jpg';
import farmingImg from '../images/farming.png';
import organicImg from '../images/Organic.jpg';
import envImg from '../images/Environment.jpg';

import sanskritImg from '../images/sanskrit.jpg';
import sanskrit2Img from '../images/sanskrit2.png';

const DigitalCulture = () => {
    // State to track which card is expanded. null means none.
    // We can use an object or distinct states if we want multiple open. 
    // Using a simplistic approach: one internal state per card logic handled in render or individual states.
    // For simplicity in a single file component, I'll use a tracker object.
    const [expandedCards, setExpandedCards] = useState({
        soil: false,
        biodiversity: false,
        sustainable: false
    });

    const toggleCard = (cardKey) => {
        setExpandedCards(prev => ({
            ...prev,
            [cardKey]: !prev[cardKey]
        }));
    };

    return (
        <div className="font-sans antialiased text-gray-900 bg-white selection:bg-foundation-green/20">
            {/* Hero Section */}
            <div className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img src={heroImg} alt="Digital Culture" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
                </div>
                <div className="relative z-10 text-center px-4 md:px-0 max-w-5xl mx-auto">
                    <span className="text-foundation-green font-bold uppercase tracking-[0.3em] mb-4 block animate-fadeIn">Preserving Wisdom</span>
                    <h1 className="text-4xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-lg tracking-tight">
                        Digital Cultural <span className="text-transparent bg-clip-text bg-gradient-to-r from-foundation-green to-teal-400">Content</span>
                    </h1>
                    <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
                        Bridging ancient heritage with modern technology to preserve, educate, and inspire future generations.
                    </p>
                </div>
            </div>

            {/* Main Content Container */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-16 md:py-24 space-y-32">

                {/* Section 1: Sanskrit Education & Research */}
                <section>
                    <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-stretch">
                        <div className="w-full md:w-1/2 space-y-8">
                            <div className="border-l-[3px] border-foundation-green pl-6">
                                <span className="text-foundation-green font-bold uppercase tracking-wider text-sm mb-2 block">Our Heritage</span>
                                <h2 className="text-3xl md:text-5xl font-serif text-gray-900 leading-tight">Sanskrit Education & Research</h2>
                            </div>
                            <div className="bg-gradient-to-br from-gray-50 to-orange-50/30 p-8 rounded-3xl border border-foundation-orange/10 relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                                <div className="absolute top-0 right-0 -mr-8 -mt-8 text-9xl text-foundation-orange/5 rotate-12 pointer-events-none select-none">
                                    <i className="fa-solid fa-om"></i>
                                </div>
                                <p className="text-3xl md:text-3xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-foundation-orange to-red-600 leading-snug text-center font-bold relative z-10 py-2">
                                    "संस्कृतं सर्वेषां भाषाणां मध्ये सर्वाधिकं प्रमुखं मधुरं च दिव्यं च अस्ति।"
                                </p>
                                <p className="text-center text-gray-500 mt-5 font-medium text-sm tracking-widest uppercase relative z-10">
                                    Sanskrit is the most principal, sweet, and divine among all languages.
                                </p>
                            </div>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                We are dedicated to the preservation and propagation of Sanskrit by supporting traditional pathshalas and modern research institutes. Our goal is to make this ancient knowledge accessible and relevant to the contemporary world.
                            </p>
                        </div>
                        <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
                            {[
                                {
                                    title: "Vyakaran (Grammar)",
                                    icon: "fa-scroll",
                                    desc: "The foundation of Sanskrit lies in its rigorous grammatical structure. We support the study of Paninian grammar to preserve the purity and precision of Vedic expression."
                                },
                                {
                                    title: "Sahitya (Literature)",
                                    icon: "fa-feather-pointed",
                                    desc: "Exploring the vast ocean of classical Sanskrit literature, poetry, and drama. Focusing on the aesthetic (Rasa) and poetic (Chhandas) traditions."
                                },
                                {
                                    title: "Linguistics",
                                    icon: "fa-language",
                                    desc: "Scientific analysis of phonetics and etymology. Understanding Sanskrit as the mother of languages and its relevance in modern computational linguistics."
                                },
                                {
                                    title: "Philosophy",
                                    icon: "fa-om",
                                    desc: "Delving into the six systems of Indian philosophy (Darshanas). Connecting ancient spiritual wisdom with modern scientific inquiry and consciousness studies."
                                }
                            ].map((item, idx) => (
                                <div key={idx} className="p-6 rounded-3xl bg-gray-50 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                                    <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-foundation-green mb-4 group-hover:scale-110 transition-transform shadow-md">
                                        <i className={`fa-solid ${item.icon} text-2xl`}></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed font-medium">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Knowledge Repository */}
                    <div className="mt-20 bg-gray-900 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden group">
                        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')]"></div>
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left">
                            <div className="space-y-4 max-w-2xl">
                                <h3 className="text-2xl md:text-3xl font-serif text-white">Digital Knowledge Repository</h3>
                                <p className="text-gray-400 text-lg leading-relaxed">
                                    We are digitizing thousands of rare manuscripts and texts to create a global open-access library for scholars and students.
                                </p>
                            </div>
                            <button className="px-8 py-4 bg-foundation-green text-white rounded-full font-bold hover:bg-green-700 transition-colors shadow-lg shadow-foundation-green/30 flex items-center gap-3 group-hover:pl-6 group-hover:pr-10 duration-300 relative overflow-hidden">
                                <span className="relative z-10">Access Library</span>
                                <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform relative z-10"></i>
                                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out"></div>
                            </button>
                        </div>
                    </div>
                </section>

                {/* Section 2: Content Creation & Values */}
                <section>
                    <div className="flex flex-col md:flex-row-reverse gap-12 lg:gap-24 items-center">
                        <div className="w-full md:w-1/2 space-y-8">
                            <div className="border-r-[3px] border-foundation-orange pr-6 text-right">
                                <span className="text-foundation-orange font-bold uppercase tracking-wider text-sm mb-2 block">Values & Media</span>
                                <h2 className="text-3xl md:text-5xl font-serif text-gray-900 leading-tight">Content Creation & Values</h2>
                            </div>
                            <p className="text-lg text-gray-600 leading-relaxed text-right">
                                Leveraging modern media to spread positive values. We produce high-quality digital content that promotes ethical living, cultural pride, and social responsibility.
                            </p>
                            <div className="flex flex-wrap gap-3 justify-end">
                                {["Documentaries", "Short Films", "E-Books", "Podcasts"].map((tag, i) => (
                                    <span key={i} className="px-4 py-2 bg-foundation-orange/5 text-foundation-orange rounded-full text-sm font-semibold border border-foundation-orange/20 hover:bg-foundation-orange hover:text-white transition-colors cursor-default">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 grid gap-6">
                            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 border border-gray-50 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-foundation-orange/5 rounded-bl-[100%] transition-transform group-hover:scale-150 duration-500"></div>
                                {/* Increased visibility for mini sanskrit image */}
                                <img src={sanskritImg} alt="Sanskrit" className="absolute -bottom-6 -right-6 w-40 h-40 opacity-100 object-contain rotate-12 transition-transform group-hover:rotate-6 group-hover:scale-110" />
                                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3 relative z-10">
                                    <i className="fa-solid fa-video text-foundation-orange"></i>
                                    We Create
                                </h3>
                                <ul className="space-y-4 relative z-10">
                                    {[
                                        "Educational series on Indian history",
                                        "Stories of unsung heroes and changemakers",
                                        "Values-based animation for children"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-4 text-gray-600 group/item">
                                            <div className="w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center text-foundation-orange shrink-0 mt-0.5 group-hover/item:bg-foundation-orange group-hover/item:text-white transition-colors">
                                                <i className="fa-solid fa-check text-[10px]"></i>
                                            </div>
                                            <span className="text-lg font-medium relative z-10 bg-white/50 rounded-md px-1">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-gray-900 p-8 rounded-3xl text-white relative overflow-hidden group">
                                <div className="absolute inset-0 opacity-40 transition-opacity group-hover:opacity-50">
                                    <img src={sanskrit2Img} alt="Principles Background" className="w-full h-full object-cover" />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-transparent"></div>
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                                        <i className="fa-solid fa-heart text-foundation-orange"></i>
                                        Principles
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed text-sm">
                                        Content that heals, inspires, and unites rather than dividing. We strictly adhere to truth, non-violence, and cultural dignity in all our productions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 3: Biogas & Renewable Energy */}
                <section>
                    <div className="bg-foundation-green/5 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-foundation-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-10">
                            <div>
                                <span className="text-foundation-green font-bold uppercase tracking-wider text-sm mb-3 block">Sustainability</span>
                                <h2 className="text-3xl md:text-5xl font-serif text-gray-900 mb-6">Biogas & Renewable Energy</h2>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    Transforming waste into wealth. We are setting up community biogas plants to provide clean cooking fuel and organic manure to rural households.
                                </p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8 text-left">
                                {[
                                    { icon: "fa-fire-flame-simple", title: "Clean Fuel", desc: "Smoke-free kitchens for rural women." },
                                    { icon: "fa-recycle", title: "Zero Waste", desc: "Converting organic waste into energy." },
                                    { icon: "fa-seedling", title: "Organic Manure", desc: "By-product slurry is excellent fertilizer." }
                                ].map((card, idx) => (
                                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-foundation-green/10 hover:shadow-lg hover:border-foundation-green/30 transition-all duration-300">
                                        <i className={`fa-solid ${card.icon} text-3xl text-foundation-green mb-4`}></i>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2">{card.title}</h3>
                                        <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 4: Organic Farming & Environment (Refactored to 3-Column Grid with Accordion) */}
                <section>
                    <div className="space-y-16">
                        <div className="text-center max-w-3xl mx-auto space-y-4">
                            <span className="text-foundation-green font-bold uppercase tracking-wider text-sm">Eco-Consciousness</span>
                            <h2 className="text-4xl md:text-5xl font-serif text-gray-900">Organic Farming & Environment</h2>
                            <p className="text-xl text-gray-600 leading-relaxed font-light">
                                Chemical-free agriculture is not just a choice—it is a necessity for soil health, biodiversity, and human well-being.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24 align-top">
                            {/* Card 1: Soil Restoration */}
                            <div className="group flex flex-col gap-6">
                                <div className="w-full relative">
                                    <div className="aspect-[4/3] rounded-[2rem] overflow-hidden relative shadow-xl shadow-foundation-green/20">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-60"></div>
                                        <img src={farmingImg} alt="Soil Restoration" className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" />

                                        {/* Floating Icon Badge */}
                                        <div className="absolute -bottom-4 right-6 w-14 h-14 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-foundation-green text-2xl shadow-lg z-20">
                                            <i className="fa-solid fa-leaf"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full px-2">
                                    <span className="text-foundation-green font-bold uppercase tracking-widest text-[10px] mb-2 block">Regeneration</span>
                                    <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mb-4 leading-tight">Soil Restoration</h2>
                                    <div className="space-y-4 text-sm md:text-base text-gray-600 font-medium leading-relaxed">
                                        <p>
                                            Healthy soil is the foundation of life. It supports agriculture, stores carbon, conserves water, and sustains entire ecosystems. Our soil restoration initiatives focus on reviving degraded land through natural, regenerative practices that rebuild soil fertility while protecting the environment.
                                        </p>

                                        {/* Dropdown Content */}
                                        <div className={`grid transition-all duration-500 ease-in-out ${expandedCards.soil ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                            <div className="overflow-hidden space-y-4">
                                                <p>
                                                    By promoting the use of organic manure, cow-based natural inputs, composting, and bio-fertilizers, we help restore microbial life, improve soil structure, and increase long-term productivity. These methods reduce dependence on chemical fertilizers, prevent soil erosion, and enhance water retention—benefiting both farmers and the planet.
                                                </p>
                                                <p>
                                                    Our approach connects animal welfare with environmental regeneration. Resources from well-managed gaushalas are transformed into valuable inputs that return nutrients to the earth, creating a circular, sustainable system where waste becomes a resource.
                                                </p>
                                                <p className="text-gray-900 font-semibold border-l-4 border-foundation-green pl-3 italic">
                                                    Through community awareness, farmer collaboration, and data-backed practices, we are restoring soil health, strengthening rural livelihoods, and ensuring fertile land for future generations.
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => toggleCard('soil')}
                                            className="text-foundation-green font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:gap-3 transition-all mt-2 focus:outline-none"
                                        >
                                            {expandedCards.soil ? 'Read Less' : 'Read More'}
                                            <i className={`fa-solid fa-chevron-right transition-transform duration-300 ${expandedCards.soil ? 'rotate-90' : ''}`}></i>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2: Biodiversity */}
                            <div className="group flex flex-col gap-6">
                                <div className="w-full relative">
                                    <div className="aspect-[4/3] rounded-[2rem] overflow-hidden relative shadow-xl shadow-foundation-orange/20">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-60"></div>
                                        <img src={organicImg} alt="Biodiversity" className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" />

                                        {/* Floating Icon Badge */}
                                        <div className="absolute -bottom-4 right-6 w-14 h-14 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-foundation-orange text-2xl shadow-lg z-20">
                                            <i className="fa-solid fa-paw"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full px-2">
                                    <span className="text-foundation-orange font-bold uppercase tracking-widest text-[10px] mb-2 block">Preservation</span>
                                    <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mb-4 leading-tight">Biodiversity</h2>
                                    <div className="space-y-4 text-sm md:text-base text-gray-600 font-medium leading-relaxed">
                                        <p>
                                            Biodiversity is the foundation of a healthy planet. It includes the rich variety of plants, animals, microorganisms, and ecosystems that sustain life and maintain natural balance. Protecting biodiversity is essential not only for wildlife, but for food security, climate stability, and human well-being.
                                        </p>

                                        {/* Dropdown Content */}
                                        <div className={`grid transition-all duration-500 ease-in-out ${expandedCards.biodiversity ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                            <div className="overflow-hidden space-y-4">
                                                <p>
                                                    Our initiatives focus on conserving native species, protecting animal habitats, and restoring ecological systems that have been degraded by human activity. Through responsible animal care, land regeneration, and community engagement, we help create environments where diverse life forms can coexist and thrive.
                                                </p>
                                                <p>
                                                    By promoting sustainable practices and awareness, we encourage communities to become active stewards of nature. Every species plays a vital role, and the loss of even one can disrupt entire ecosystems. Safeguarding biodiversity ensures resilience against climate change and preserves the natural heritage we pass on to future generations.
                                                </p>
                                                <p className="text-gray-900 font-semibold border-l-4 border-foundation-orange pl-3 italic">
                                                    Protecting biodiversity is not just conservation—it is a commitment to life, balance, and the interconnected future of our planet.
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => toggleCard('biodiversity')}
                                            className="text-foundation-orange font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:gap-3 transition-all mt-2 focus:outline-none"
                                        >
                                            {expandedCards.biodiversity ? 'Read Less' : 'Read More'}
                                            <i className={`fa-solid fa-chevron-right transition-transform duration-300 ${expandedCards.biodiversity ? 'rotate-90' : ''}`}></i>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Card 3: Sustainable Future */}
                            <div className="group flex flex-col gap-6">
                                <div className="w-full relative">
                                    <div className="aspect-[4/3] rounded-[2rem] overflow-hidden relative shadow-xl shadow-teal-500/20">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10 transition-opacity duration-500 group-hover:opacity-60"></div>
                                        <img src={envImg} alt="Sustainable Future" className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" />

                                        {/* Floating Icon Badge */}
                                        <div className="absolute -bottom-4 right-6 w-14 h-14 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center text-teal-600 text-2xl shadow-lg z-20">
                                            <i className="fa-solid fa-earth-americas"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full px-2">
                                    <span className="text-teal-600 font-bold uppercase tracking-widest text-[10px] mb-2 block">Resilience</span>
                                    <h2 className="text-2xl md:text-3xl font-serif text-gray-900 mb-4 leading-tight">Sustainable Future</h2>
                                    <div className="space-y-4 text-sm md:text-base text-gray-600 font-medium leading-relaxed">
                                        <p>
                                            A sustainable future is built on responsible choices made today—for our environment, our animals, and our communities. Our work is dedicated to creating long-term solutions that protect natural resources while ensuring dignity, care, and opportunity for all forms of life.
                                        </p>

                                        {/* Dropdown Content */}
                                        <div className={`grid transition-all duration-500 ease-in-out ${expandedCards.sustainable ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                                            <div className="overflow-hidden space-y-4">
                                                <p>
                                                    By integrating animal welfare, soil restoration, renewable practices, and community participation, we promote systems that are resilient, regenerative, and scalable. From transforming organic waste into valuable resources to encouraging eco-friendly agriculture and ethical care models, our initiatives reduce environmental impact while strengthening local livelihoods.
                                                </p>
                                                <p>
                                                    We believe sustainability is not a single action, but a continuous process of balance—where economic growth, ecological health, and social responsibility coexist. Through innovation, education, and collaboration, we are laying the foundation for a future where nature thrives, communities prosper, and generations to come inherit a healthier planet.
                                                </p>
                                                <p className="text-gray-900 font-semibold border-l-4 border-teal-500 pl-3 italic">
                                                    Together, we are working toward a sustainable future that respects life, restores balance, and creates lasting impact.
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => toggleCard('sustainable')}
                                            className="text-teal-600 font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:gap-3 transition-all mt-2 focus:outline-none"
                                        >
                                            {expandedCards.sustainable ? 'Read Less' : 'Read More'}
                                            <i className={`fa-solid fa-chevron-right transition-transform duration-300 ${expandedCards.sustainable ? 'rotate-90' : ''}`}></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 max-w-4xl mx-auto mt-20 px-4 md:px-0">
                            {/* Background Watermark */}
                            <div className="absolute -top-16 -right-16 text-[12rem] text-foundation-green/5 rotate-12 pointer-events-none select-none">
                                <i className="fa-solid fa-seedling"></i>
                            </div>

                            <div className="relative pl-8 md:pl-12 border-l-[3px] border-gradient-to-b from-foundation-green via-foundation-green/30 to-transparent border-gray-200">
                                <span className="text-foundation-green font-bold uppercase tracking-[0.3em] mb-3 block text-xs">Our Mission</span>
                                <h2 className="text-3xl md:text-5xl text-gray-900 mb-10 tracking-tighter leading-tight">
                                    Restoring the <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-foundation-green to-teal-600">Natural Balance</span>
                                </h2>

                                <div className="space-y-8 text-lg text-gray-600 font-medium leading-relaxed max-w-3xl">
                                    <p className="text-xl text-gray-800 font-semibold">
                                        Nature thrives when every life is respected and every ecosystem is allowed to function in harmony. Our mission is rooted in restoring the natural balance between humans, animals, and the environment.
                                    </p>
                                    <p>
                                        Through compassionate animal care, professional gaushala management, and community-led conservation efforts, we work to protect vulnerable lives while strengthening ecological resilience. By ensuring ethical treatment of animals, promoting responsible coexistence, and supporting natural cycles of care and regeneration, we help rebuild harmony at both local and regional levels.
                                    </p>
                                    <p>
                                        Our approach recognizes that animal welfare, environmental health, and human well-being are deeply interconnected. When animals are cared for with dignity and ecosystems are respected, communities grow healthier, livelihoods become sustainable, and nature begins to heal.
                                    </p>

                                    <div className="pt-6">
                                        <Link to="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-foundation-green text-white rounded-full font-bold hover:bg-green-700 transition-all shadow-lg shadow-foundation-green/20 group">
                                            <span>Join the Movement</span>
                                            <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default DigitalCulture;
