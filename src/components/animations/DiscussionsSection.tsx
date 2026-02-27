"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const discussions = [
    {
        id: "health",
        icon: "🫀",
        topic: "AI for Health",
        title: "Enhancing Diagnostics & Treatment",
        desc: "Exploring how AI early-detection tools are transforming India's healthcare landscape — from tuberculosis screening in rural clinics to cancer detection in urban hospitals.",
        color: "from-[#FF4444] to-[#CC0000]",
        accent: "#FF4444",
        points: ["Early-stage TB and cancer detection at PHCs", "Telemedicine AI connecting specialists", "Drug discovery acceleration", "Maternal and child health monitoring"]
    },
    {
        id: "agri",
        icon: "🌾",
        topic: "AI in Agriculture",
        title: "Smart Advisory for 140M Farmers",
        desc: "Smart farming advisory systems are improving sowing decisions, pest management, and yield outcomes across India's diverse agro-climatic zones.",
        color: "from-[#22C55E] to-[#14803C]",
        accent: "#22C55E",
        points: ["AI-powered Kisan voice helplines", "Real-time soil & crop health monitoring via satellite", "Market price prediction AI", "Climate-resilient crop recommendations"]
    },
    {
        id: "edu",
        icon: "📚",
        topic: "AI in Education",
        title: "YUVAi & Curriculum Integration",
        desc: "India's YUVAi initiative and the integration of AI personalized learning to bridge the teacher shortage gap and ensure quality education reaches every district.",
        color: "from-[#F0C040] to-[#C8972A]",
        accent: "#F0C040",
        points: ["YUVAi skilling reaching millions of youth", "AI tutors adapting to pace and language", "NCERT's draft AI curriculum framework", "Accessibility tools for disabilities"]
    },
    {
        id: "climate",
        icon: "🌍",
        topic: "AI for Climate",
        title: "Building Climate-Resilient Systems",
        desc: "AI is becoming critical infrastructure for climate resilience — from enhanced monsoon forecasting to grid-level renewable energy optimization.",
        color: "from-[#00D4B4] to-[#008F7A]",
        accent: "#00D4B4",
        points: ["AI weather models for flood/cyclone warnings", "Smart grid AI optimizing renewable energy mix", "Deforestation and water stress monitoring", "Climate finance project matching"]
    },
    {
        id: "policy",
        icon: "⚖️",
        topic: "Policy & Governance",
        title: "Responsible AI Governance Frameworks",
        desc: "Tackling data protection, digital sovereignty, and generative AI safety while ensuring global governance reflects Global South interests.",
        color: "from-[#FF8C00] to-[#CC5500]",
        accent: "#FF8C00",
        points: ["Draft principles for national AI regulation", "Generative AI safety & deepfake policies", "Digital sovereignty & cross-border data", "89-nation New Delhi Declaration"]
    },
    {
        id: "inclusion",
        icon: "🗣️",
        topic: "Inclusiveness",
        title: "BHASHINI & Social Equity",
        desc: "Leveraging India's linguistic diversity. Vernacular AI tools enabling millions of non-English speakers to access government services.",
        color: "from-[#9955FF] to-[#6611CC]",
        accent: "#9955FF",
        points: ["BHASHINI real-time translation for 22 languages", "Voice AI for non-literate agricultural users", "Addressing gender gaps in digital access", "Sign language AI and screen readers"]
    },
    {
        id: "global",
        icon: "🌐",
        topic: "Global Coop.",
        title: "Multilateral AI Initiatives",
        desc: "Aligning international AI standards. India launched the Pax Silica coalition and workforce readiness programs to build bridges between AI powers.",
        color: "from-[#3B82F6] to-[#1D4ED8]",
        accent: "#3B82F6",
        points: ["89 nations pledging responsible AI", "GPAI ministerial council leadership", "Bilateral AI MoUs with 20+ nations", "Proposing permanent Global South voice"]
    },
];

export function DiscussionsSection() {
    const [active, setActive] = useState(discussions[0]);

    return (
        <section className="relative w-full min-h-screen bg-[#02040A] text-white flex flex-col items-center justify-center pt-24 pb-20 overflow-hidden font-sans">

            {/* Subtle mesh/noise overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")` }}></div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-12 flex flex-col items-center md:mb-16 text-center leading-tight px-4">
                Key <em className="not-italic text-[#FF8C00] font-black mt-2 md:mt-0">Summit Dialogues</em>
            </h2>

            {/* Split Layout Container */}
            <div className="w-full max-w-7xl px-4 lg:px-8 relative z-20 flex flex-col xl:flex-row gap-8 lg:gap-12 items-start justify-center">

                {/* Scrollable Tabs - LEFT */}
                <div className="w-full xl:w-[320px] flex flex-row xl:flex-col gap-2 p-2 rounded-2xl bg-[#090B14] border border-white/5 overflow-x-auto xl:overflow-y-auto no-scrollbar shrink-0 shadow-2xl relative xl:sticky xl:top-32 self-start">

                    {discussions.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActive(tab)}
                            className={`relative w-max xl:w-full px-5 py-3 md:px-6 lg:py-5 rounded-xl text-left uppercase font-bold tracking-widest transition-all overflow-hidden flex items-center gap-3 md:gap-4 group shrink-0 ${active.id === tab.id ? "text-white bg-white/5" : "text-white/40 hover:text-white hover:bg-white/[0.02]"
                                }`}
                        >
                            {active.id === tab.id && (
                                <>
                                    <motion.div
                                        layoutId="activeDiscTab"
                                        className="absolute inset-0 bg-white/5"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                    <motion.div
                                        layoutId="activeDiscTabIndicator"
                                        className="absolute left-0 top-0 bottom-0 w-1.5 rounded-r-full"
                                        style={{ backgroundColor: tab.accent }}
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                </>
                            )}
                            {/* Hover highlight for inactive tabs */}
                            {active.id !== tab.id && (
                                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl"></div>
                            )}
                            <span className="relative z-10 text-xl lg:text-3xl drop-shadow-md xl:w-10 text-center opacity-80 group-hover:opacity-100 transition-opacity shrink-0">{tab.icon}</span>
                            <span className="relative z-10 drop-shadow-md text-[10px] lg:text-[11px] tracking-[0.14em] leading-relaxed xl:w-full whitespace-nowrap xl:whitespace-normal">
                                {tab.topic}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Dynamic 3D Display Card - RIGHT */}
                <div className="w-full xl:w-[800px] flex-1 relative [perspective:2000px] z-10 self-stretch">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active.id}
                            initial={{ opacity: 0, rotateX: -5, y: 30, scale: 0.98 }}
                            animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                            exit={{ opacity: 0, rotateX: 5, y: -30, scale: 0.98 }}
                            transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
                            className="relative bg-[#0C0D0F]/90 backdrop-blur-2xl p-8 md:p-12 lg:p-16 rounded-[2rem] border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden [transform-style:preserve-3d] h-full flex flex-col justify-center"
                        >
                            {/* Ambient Glows */}
                            <div className={`absolute -right-20 -top-20 w-80 h-80 blur-[100px] opacity-[0.15] pointer-events-none transition-colors duration-700 bg-${active.accent.replace('#', 'bg-[calc(%)')}`}></div>
                            <div className="absolute -left-20 -bottom-20 w-80 h-80 blur-[100px] opacity-[0.05] pointer-events-none bg-white"></div>

                            {/* Top Line Indicator */}
                            <motion.div
                                layoutId="discTopLine"
                                className="absolute top-0 left-0 right-0 h-1.5"
                                style={{ backgroundColor: active.accent }}
                            ></motion.div>

                            <div className="relative z-10 flex flex-col md:flex-row gap-8 lg:gap-14 items-start xl:items-center">

                                {/* Massive Icon / Theme Identifier */}
                                <div className="hidden md:flex flex-col items-center justify-center shrink-0">
                                    <motion.div
                                        initial={{ scale: 0, rotate: -45 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ type: "spring", delay: 0.2 }}
                                        className="w-36 h-36 lg:w-44 lg:h-44 rounded-[2rem] bg-white/[0.02] flex items-center justify-center text-7xl lg:text-8xl shadow-inner border border-white/5 relative"
                                    >
                                        <div className={`absolute inset-0 blur-3xl opacity-20 bg-gradient-to-br ${active.color}`}></div>
                                        <span style={{ filter: `drop-shadow(0 0 15px ${active.accent})` }}>{active.icon}</span>
                                    </motion.div>
                                </div>

                                {/* Content Block */}
                                <div className="flex-1 [transform:translateZ(40px)]">
                                    <div className="text-[10px] md:text-[11px] tracking-[0.25em] uppercase font-bold mb-4 md:mb-6 flex items-center gap-3" style={{ color: active.accent }}>
                                        <span className="w-6 h-[1px]" style={{ backgroundColor: active.accent }}></span>
                                        {active.topic}
                                    </div>

                                    <h3 className="text-3xl md:text-5xl lg:text-[3.5rem] font-serif text-white mb-6 lg:mb-8 leading-[1.1] tracking-tight">
                                        {active.title}
                                    </h3>

                                    <p className="text-sm md:text-base lg:text-lg text-white/60 font-light leading-relaxed mb-8 lg:mb-10 max-w-2xl border-l-[3px] border-white/10 pl-5 lg:pl-6">
                                        {active.desc}
                                    </p>

                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 lg:gap-y-5 gap-x-6">
                                        {active.points.map((point, i) => (
                                            <motion.li
                                                key={i}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.3 + (i * 0.1) }}
                                                className="flex gap-3 text-white/80 font-medium text-xs md:text-[13px] tracking-wide leading-relaxed"
                                            >
                                                <span className="mt-[3px] flex-shrink-0" style={{ color: active.accent }}>▸</span>
                                                {point}
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Huge background watermark icon */}
                            <div className="absolute -right-20 -bottom-20 text-[25rem] opacity-[0.02] select-none pointer-events-none leading-none z-0">
                                {active.icon}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

        </section>
    );
}
