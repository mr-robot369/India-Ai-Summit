"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Info, Sparkles, Brain, Mic, Calendar, Rocket, BookOpen, Quote, Target, Users } from "lucide-react";

export function StitchHeroSection({ onSelect }: { onSelect: (sectionId: string) => void }) {
    const [rotation, setRotation] = useState(0);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-500, 500], [15, -15]);
    const rotateY = useTransform(x, [-500, 500], [-15, 15]);

    // Auto-rotate the carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setRotation((prev) => prev - 36); // 10 items total (360/10 = 36)
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const carouselItems = [
        { id: "about", icon: <Info size={36} />, title: "Ch 1: About", sub: "The Vision", delay: 0 },
        { id: "sutras", icon: <Sparkles size={36} className="text-[#00E5FF]" />, title: "Ch 2: Sutras", sub: "Three Sutras", delay: 40 },
        { id: "manav", icon: <Brain size={36} />, title: "Ch 3: MANAV", sub: "Human-Centric", delay: 80 },
        { id: "chakras", icon: <Target size={36} className="text-[#FF8C00]" />, title: "Ch 4: Chakras", sub: "Seven Pillars", delay: 120 },
        { id: "discussions", icon: <Mic size={36} className="text-[#00E5FF]" />, title: "Ch 5: Panels", sub: "Live Discussions", delay: 160 },
        { id: "impact", icon: <Rocket size={36} />, title: "Ch 6: Impact", sub: "Outcomes", delay: 200 },
        { id: "speakers", icon: <Quote size={36} className="text-[#FF8C00]" />, title: "Ch 7: Speakers", sub: "Insights", delay: 240 },
        { id: "models", icon: <Brain size={36} className="text-[#00E5FF]" />, title: "Ch 8: Models", sub: "Indian AI", delay: 280 },
        { id: "audiobook", icon: <BookOpen size={36} />, title: "Bonus: Audiobook", sub: "Listen Now", delay: 320 },
        { id: "architects", icon: <Users size={36} className="text-[#FACC15]" />, title: "Bonus: Architects", sub: "The Visionaries", delay: 360 },
    ];

    return (
        <motion.section
            onMouseMove={(e) => {
                if (typeof window !== "undefined") {
                    x.set(e.clientX - window.innerWidth / 2);
                    y.set(e.clientY - window.innerHeight / 2);
                }
            }}
            className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#02040A] text-slate-100 font-sans [perspective:1200px]"
        >
            <motion.div style={{ rotateX, rotateY }} className="absolute inset-0 w-full h-full [transform-style:preserve-3d]">
                {/* Background Particle Simulation Layer */}
                <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#00E5FF] rounded-full blur-[2px]"></div>
                    <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-[#FF8C00] rounded-full blur-[1px]"></div>
                    <div className="absolute bottom-1/4 left-1/2 w-1.5 h-1.5 bg-white rounded-full blur-[2px]"></div>
                    <div className="absolute top-2/3 left-10 w-1 h-1 bg-[#00E5FF] rounded-full"></div>
                    <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at center, rgba(0, 229, 255, 0.1) 0%, transparent 70%)' }}></div>
                    {/* Grid Lines */}
                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                </div>

                {/* 3D Cinematic Video Overlay */}
                <motion.video
                    initial={{ z: -800, scale: 1.8, opacity: 0 }}
                    animate={{ z: -300, scale: 1.4, opacity: 0.8 }}
                    transition={{ duration: 3, ease: "easeOut" }}
                    src="/videos/ai-summit-bg1.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-[150vh] object-cover transform-gpu"
                />

                {/* Depth Separators & Lighting */}
                <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.7)_70%)]" />
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#02040A] to-transparent z-10" />
            </motion.div>

            {/* Main Content */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center w-full mt-24 filter drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
                <div className="text-center mb-12">
                    <p className="text-[#00E5FF] text-xs font-bold tracking-[0.4em] uppercase mb-2">The Future is Here</p>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
                        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                        transition={{ duration: 1 }}
                        className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-none text-transparent bg-clip-text px-4"
                        style={{
                            backgroundImage: 'linear-gradient(135deg, #FF8C00 0%, #a855f7 100%)',
                            filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.5))'
                        }}
                    >
                        INDIA AI IMPACT SUMMIT 2026
                    </motion.h1>
                    <div className="h-1 w-24 bg-gradient-to-r from-[#FF8C00] to-[#00E5FF] mx-auto mt-6 rounded-full opacity-50"></div>
                </div>

                {/* 3D Holographic Ring Carousel Mockup */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.5, y: 150 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 2, ease: "easeOut" }}
                    className="relative w-full h-[400px] flex items-center justify-center select-none z-50 scale-[0.65] sm:scale-75 md:scale-100" style={{ perspective: '1200px' }}
                >
                    <div className="absolute w-32 h-32 bg-[#FF8C00]/20 blur-[60px] rounded-full pointer-events-none"></div>

                    <motion.div
                        className="relative w-full h-full flex justify-center items-center pointer-events-none"
                        animate={{ rotateY: rotation }}
                        transition={{ ease: "easeInOut", duration: 0.8 }}
                        style={{ transformStyle: "preserve-3d" }}
                    >
                        {carouselItems.map((card, i) => {
                            const currentRotY = card.delay;
                            return (
                                <div key={i}
                                    onClick={() => onSelect(card.id)}
                                    className="pointer-events-auto absolute w-[160px] h-[200px] bg-sky-950/40 backdrop-blur-2xl rounded-2xl p-4 flex flex-col items-center justify-center text-center border border-white/20 hover:border-[#00E5FF]/80 hover:bg-sky-900/60 hover:shadow-[0_0_50px_rgba(0,229,255,0.4)] transition-all cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.2)]"
                                    style={{
                                        transformStyle: 'preserve-3d',
                                        transform: `rotateY(${currentRotY}deg) translateZ(320px)`,
                                    }}
                                >
                                    <div className="mb-4 text-white filter drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
                                        {card.icon}
                                    </div>
                                    <h3 className="font-bold text-xs text-white tracking-widest uppercase mb-1">{card.title}</h3>
                                    {card.sub && <p className="text-[10px] text-white/50 tracking-[0.2em] font-medium uppercase mt-1">{card.sub}</p>}
                                </div>
                            );
                        })}
                    </motion.div>

                    <div className="absolute bottom-5 flex flex-col items-center pointer-events-none">
                        <div className="flex gap-1 mb-2">
                            <div className="w-2 h-2 bg-[#FF8C00] rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-white/20 rounded-full"></div>
                            <div className="w-2 h-2 bg-white/20 rounded-full"></div>
                        </div>
                        <p className="text-[10px] text-[#00E5FF] uppercase tracking-widest">Select to Explore</p>
                    </div>
                </motion.div>
            </div>

            {/* Deep space top/bottom fade */}
            <div className="absolute top-0 w-full h-1/3 bg-gradient-to-b from-[#00E5FF]/5 to-transparent pointer-events-none z-0"></div>
            <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-[#FF8C00]/10 to-transparent pointer-events-none z-0"></div>
        </motion.section>
    );
}

const pillars = [
    { title: "Human Capital Development", focus: "Strategic Goal: Skill India for the AI Era", desc: "Building a national AI talent pipeline through skilling, reskilling, and education reform. YUVAi initiative targets AI literacy for millions of youth. AI Centres of Excellence at IITs and NITs develop India's next-generation researchers, engineers, and AI entrepreneurs.", target: "Target: 5M AI-skilled professionals by 2027" },
    { title: "Social Inclusion & Equity", focus: "Strategic Goal: AI for Every Indian", desc: "Ensuring AI reaches underserved communities — rural populations, informal workers, women, persons with disabilities. BHASHINI platform delivers AI services across 22 scheduled languages, breaking the language barrier to digital India.", target: "Target: 500M+ non-English speakers served by 2026" },
    { title: "Safe & Trusted AI Governance", focus: "Strategic Goal: Responsible AI Frameworks", desc: "Establishing India's national AI regulatory principles, National AI Safety Institute, and leading international governance through the New Delhi Declaration. Building AI accountability mechanisms that protect citizens while enabling innovation.", target: "Outcome: 89-nation New Delhi Declaration signed" },
    { title: "Innovation & Sustainable Resilience", focus: "Strategic Goal: Scalable, Green AI Infrastructure", desc: "Developing resource-efficient, energy-conscious AI that works across India's diverse connectivity landscape — from smart cities to remote tribal regions. \"AI by design for efficiency\" — ensuring solutions scale without unsustainable resource demands.", target: "Target: Net-zero AI infrastructure roadmap by 2030" },
    { title: "Science, Research & Discovery", focus: "Strategic Goal: India as Global AI Research Hub", desc: "Accelerating scientific breakthroughs through AI — drug discovery, climate modelling, materials science, crop genetics, and space research. Open data collaboration across 50 central universities. Building India's reputation as a source, not just a consumer, of global AI research.", target: "Target: Top-5 global AI research output ranking by 2028" },
    { title: "Democratizing AI Access", focus: "Strategic Goal: Open AI Infrastructure for All", desc: "IndiaAI Compute Portal: 20,000 GPUs (→ 100,000 target) at subsidised rates for every Indian developer. AIKosh: 7,400+ open datasets for AI training. Open-source foundational models published freely.", target: "Infrastructure: 100,000-GPU national compute target" },
    { title: "Economic Growth & Social Good", focus: "Strategic Goal: AI-Driven GDP & Human Outcomes", desc: "Deploying AI across agriculture, healthcare, education and governance for measurable economic and human outcomes. AI advisor apps reporting 30–50% crop yield increases. AI diagnostics reaching every district hospital. Government scheme delivery AI eliminating corruption and delay.", target: "Target: $280B AI sector revenue · 10M AI jobs by 2030" }
];

export function StitchPillarsOrbs() {
    const [activeOrb, setActiveOrb] = useState<number | null>(null);

    return (
        <section className="py-24 bg-[#02040A] min-h-screen flex flex-col items-center justify-center scroll-mt-0 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #00E5FF 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>

            <h2 className="text-4xl text-[#FF8C00] font-bold mb-16 relative z-10 tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] to-[rgba(255,140,0,0.5)]">
                The 7 Strategic Pillars
            </h2>

            <div className="flex flex-wrap justify-center gap-8 max-w-5xl relative z-10 px-4">
                <AnimatePresence>
                    {pillars.map((pillar, i) => {
                        const isActive = activeOrb === i;
                        return (
                            <motion.div
                                key={i}
                                layout
                                onClick={() => setActiveOrb(isActive ? null : i)}
                                className={`cursor-pointer rounded-full flex items-center justify-center text-center p-6
                  bg-white/5 backdrop-blur-xl shadow-[inset_0_-10px_20px_rgba(0,0,0,0.3),0_10px_30px_rgba(0,0,0,0.5)]
                  border border-white/10 transition-shadow max-w-[calc(100vw-32px)] max-h-[calc(100vw-32px)]
                  ${isActive ? 'z-20 border-[#00E5FF]/40 shadow-[0_0_50px_rgba(0,229,255,0.4)]' : 'z-10 hover:shadow-[0_0_30px_rgba(255,140,0,0.4)] hover:border-[#FF8C00]/30'}
                `}
                                animate={{
                                    width: isActive ? 340 : 120,
                                    height: isActive ? 340 : 120,
                                    backgroundColor: isActive ? 'rgba(0,229,255,0.05)' : 'rgba(255,255,255,0.02)',
                                }}
                                transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
                            >
                                <div className="text-white font-bold drop-shadow-md p-4 mt-8 lg:mt-0">
                                    {isActive ? (
                                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                                            <h3 className="text-xl mb-4 text-[#00E5FF] tracking-wide">{pillar.title}</h3>
                                            <p className="text-xs text-white/80 font-bold mb-2 tracking-widest">{pillar.focus}</p>
                                            <p className="text-xs text-white/60 font-light mb-4 line-clamp-4 leading-relaxed">{pillar.desc}</p>
                                            <p className="text-[10px] text-[#FF8C00] font-bold uppercase tracking-widest bg-[#FF8C00]/10 py-1 px-3 rounded-full inline-block">{pillar.target}</p>
                                        </motion.div>
                                    ) : (
                                        <span className="text-lg font-light text-white/40 tracking-widest">0{i + 1}</span>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </section>
    );
}
