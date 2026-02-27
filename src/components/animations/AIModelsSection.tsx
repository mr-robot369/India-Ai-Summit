"use client";

import { motion } from "framer-motion";

const models = [
    {
        id: "sarvam",
        name: "SarvamAI",
        dev: "Sarvam AI · Bengaluru",
        badge: "Voice LLM · 22 Languages",
        goal: "Build sovereign AI \"by design\" — entirely designed, built, and trained in India. At the summit, Sarvam unveiled voice-enabled language models covering all 22 Indian scheduled languages, letting users query by voice in their native tongue.",
        vision: "Co-founder Pratyush Kumar: \"Today we show we can bring our own AI to a billion Indians\" — highlighting the goal of serving a mostly non-English-speaking population with world-class AI.",
        impact: "Enables voice-driven services for rural users and reduces India's dependence on foreign language models. Makes AI accessible to the 600M+ Indians who are more comfortable speaking than typing.",
        prediction: "Expected to become the default voice AI layer for Indian government services, reaching 500M+ citizens in regional languages by 2027.",
        metrics: [
            { v: "22", k: "Languages" },
            { v: "Voice", k: "Input Native" },
            { v: "Sovereign", k: "By Design" }
        ],
        url: "https://www.sarvam.ai/",
        color: "from-[#F97316] to-[#E8521A]",
        accent: "rgba(249,115,22,0.4)"
    },
    {
        id: "gnani",
        name: "Gnani.ai — Vachana TTS",
        dev: "Gnani.ai · Bengaluru",
        badge: "Text-to-Speech · 12 Languages",
        goal: "Launched a TTS system that clones voices in 12 Indian languages from just a 10-second audio sample. Branded as \"voice models that truly understand India\" — handling regional accents and code-switching.",
        vision: "Create accessible voice interfaces for education and public services in local dialects — so a government notification, health advisory, or educational lesson can be heard in one's mother tongue.",
        impact: "Enables government departments, edtech platforms, and healthcare providers to rapidly generate high-quality audio content in regional dialects without studio recording costs.",
        prediction: "Vachana TTS projected to power 100M+ monthly audio interactions across edtech and government platforms in India by 2026 end.",
        metrics: [
            { v: "12", k: "Languages" },
            { v: "10sec", k: "Voice Clone" },
            { v: "Dialects", k: "Native Accent" }
        ],
        url: "https://www.gnani.ai/",
        color: "from-[#22C55E] to-[#14803C]",
        accent: "rgba(34,197,94,0.4)"
    },
    {
        id: "bharatgen",
        name: "BharatGen PARAM2-17B",
        dev: "BharatGen Consortium · NVIDIA Partnership",
        badge: "Foundation LLM · 17B MoE",
        goal: "A newly unveiled 17-billion-parameter MoE foundational model. Described as \"by Bharat, for Bharat\" — built in collaboration with NVIDIA on Indian data, for Indian applications.",
        vision: "BharatGen's CEO called it \"a pivotal moment for India's AI progress.\" The vision: a sovereign foundation model that powers government, agriculture, defence, and enterprise AI without dependence on foreign APIs.",
        impact: "Provides a foundation for India-centric AI applications — from UPSC exam preparation to agricultural advisory to government document processing — all in Indian context and languages.",
        prediction: "PARAM2 is projected to evolve to 70B+ parameters by 2027, becoming the backbone of India's sovereign AI infrastructure for critical government and public sector applications.",
        metrics: [
            { v: "17B", k: "Parameters" },
            { v: "MoE", k: "Architecture" },
            { v: "NVIDIA", k: "Partnership" }
        ],
        url: "https://bharatgen.com/",
        color: "from-[#3B82F6] to-[#1D4ED8]",
        accent: "rgba(59,130,246,0.4)"
    },
    {
        id: "bhashini",
        name: "BHASHINI",
        dev: "MeitY · Government of India",
        badge: "Translation Platform · 22 Languages",
        goal: "India's national language translation AI platform — enabling real-time translation, ASR, and TTS across all 22 scheduled Indian languages, breaking the language barrier to digital services.",
        vision: "Every government service, educational resource, and health advisory accessible in every Indian's mother tongue — from Kashmir to Kanyakumari, Kutch to Kohima.",
        impact: "Already integrated into hundreds of government portals and services. Powers live translation for parliamentary sessions, court proceedings, and emergency services. Serves 500M+ non-English-speaking Indians.",
        prediction: "BHASHINI to become the world's largest open multilingual AI platform by 2027, with 1 billion+ monthly translation interactions enabling India's fully multilingual digital economy.",
        metrics: [
            { v: "22", k: "Languages" },
            { v: "500M+", k: "Citizens Served" },
            { v: "Open", k: "Public Platform" }
        ],
        url: "https://bhashini.gov.in/",
        color: "from-[#00E5FF] to-[#008899]",
        accent: "rgba(0,229,255,0.4)"
    }
];

export function AIModelsSection() {
    return (
        <section className="relative w-full min-h-screen bg-[#02040A] text-white py-24 px-4 overflow-hidden font-sans [perspective:2000px]">
            {/* Background Effects */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-[#00E5FF]/5 to-transparent"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00E5FF]/5 blur-[120px] rounded-full mix-blend-screen"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10 w-full flex flex-col items-center">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 w-full"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-6 leading-tight">
                        Homegrown AI India <br />
                        <em className="not-italic text-[#00E5FF] font-black">Presented to the World</em>
                    </h2>
                    <p className="text-white/60 text-sm md:text-base font-light max-w-2xl mx-auto leading-relaxed">
                        India showcased several sovereign AI models — built in India, for India — challenging the notion that AI leadership requires Silicon Valley. These models speak India's languages, understand India's context, and serve India's billions.
                    </p>
                </motion.div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
                    {models.map((mod, i) => (
                        <motion.a
                            href={mod.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            key={mod.id}
                            initial={{ opacity: 0, rotateX: 20, y: 50, z: -50 }}
                            whileInView={{ opacity: 1, rotateX: 0, y: 0, z: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7, delay: i * 0.15, type: "spring", bounce: 0.3 }}
                            whileHover={{
                                scale: 1.02,
                                y: -5,
                                z: 30,
                                boxShadow: `0 20px 40px -10px ${mod.accent}`,
                                transition: { duration: 0.3 }
                            }}
                            className="group block relative bg-[#0C0D0F]/70 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden [transform-style:preserve-3d] transition-colors hover:border-white/30"
                        >
                            {/* Card Top / Header */}
                            <div className={`p-6 md:p-8 bg-gradient-to-br from-white/5 to-transparent border-b border-white/5 relative z-10 flex flex-col sm:flex-row sm:items-start justify-between gap-4`}>
                                <div>
                                    <h3 className="font-sans font-black text-2xl tracking-wide bg-clip-text text-transparent bg-gradient-to-r ${mod.color}" style={{ backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))` }}>
                                        <span className={`bg-clip-text text-transparent bg-gradient-to-r ${mod.color}`}>
                                            {mod.name}
                                        </span>
                                    </h3>
                                    <p className="text-[10px] md:text-xs uppercase tracking-widest text-white/50 mt-1">
                                        {mod.dev}
                                    </p>
                                </div>
                                <div className={`shrink-0 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest font-bold whitespace-nowrap self-start sm:self-auto`}>
                                    <span className={`bg-clip-text text-transparent bg-gradient-to-r ${mod.color}`}>{mod.badge}</span>
                                </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-6 md:p-8 relative z-10 flex flex-col h-full gap-6">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-bold uppercase tracking-widest text-white/40">🎯 Goal</span>
                                        <div className="flex-1 h-[1px] bg-white/10"></div>
                                    </div>
                                    <p className="text-sm md:text-[15px] text-white/70 leading-relaxed font-light">{mod.goal}</p>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-bold uppercase tracking-widest text-white/40">🔭 Vision</span>
                                        <div className="flex-1 h-[1px] bg-white/10"></div>
                                    </div>
                                    <p className="text-sm md:text-[15px] text-white/70 leading-relaxed font-light">{mod.vision}</p>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-bold uppercase tracking-widest text-white/40">⚡ Impact</span>
                                        <div className="flex-1 h-[1px] bg-white/10"></div>
                                    </div>
                                    <p className="text-sm md:text-[15px] text-white/70 leading-relaxed font-light">{mod.impact}</p>
                                </div>

                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-bold uppercase tracking-widest text-white/40">📈 Prediction</span>
                                        <div className="flex-1 h-[1px] bg-white/10"></div>
                                    </div>
                                    <p className="text-sm md:text-[15px] text-white/70 leading-relaxed font-light">{mod.prediction}</p>
                                </div>

                                {/* Metrics */}
                                <div className="mt-4 pt-6 border-t border-white/10 flex flex-wrap gap-6 md:gap-8 justify-between">
                                    {mod.metrics.map((m, idx) => (
                                        <div key={idx} className="flex flex-col">
                                            <span className={`font-sans font-black text-2xl md:text-3xl bg-clip-text text-transparent bg-gradient-to-r ${mod.color}`}>
                                                {m.v}
                                            </span>
                                            <span className="text-[10px] uppercase tracking-widest text-white/40 mt-1 font-bold">
                                                {m.k}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Hover Arrow Icon */}
                            <div className="absolute bottom-6 right-6 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 z-20">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 text-white`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                                    </svg>
                                </div>
                            </div>

                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
