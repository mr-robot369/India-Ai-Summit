"use client";

import { motion } from "framer-motion";
import { Download, PlayCircle, BookOpen } from "lucide-react";

export function ManavSection() {
    const letters = [
        {
            id: "m",
            letter: "M",
            word: "Mission-Driven",
            title: "Mission-Driven AI",
            desc: "AI development must align with national missions — healthcare, education, agriculture, and smart cities.",
            example: "e.g., Deploying AI diagnostics in 100,000 rural clinics.",
            color: "from-[#FF6B35] to-[#FF8C00]",
            border: "border-[#FF6B35]",
            text: "text-[#FF6B35]"
        },
        {
            id: "a1",
            letter: "A",
            word: "Accessible",
            title: "Accessible to All",
            desc: "Models must be open-source where possible, subsidized for startups, and multimodal to support 22 official languages.",
            example: "e.g., Bhashini voice interfaces for non-literate farmers.",
            color: "from-[#F0C040] to-[#E8A317]",
            border: "border-[#F0C040]",
            text: "text-[#F0C040]"
        },
        {
            id: "n",
            letter: "N",
            word: "Neutral",
            title: "Neutral & Unbiased",
            desc: "Data governance and algorithmic design must be free from historical biases and geopolitical interference.",
            example: "e.g., Sovereign AI models trained on diverse Indian datasets.",
            color: "from-[#22C55E] to-[#16A34A]",
            border: "border-[#22C55E]",
            text: "text-[#22C55E]"
        },
        {
            id: "a2",
            letter: "A",
            word: "Accountable",
            title: "Accountable Systems",
            desc: "Clear liability frameworks, explainable AI mandates for public sector use, and strict deepfake regulation.",
            example: "e.g., Mandatory AI watermarking for public media.",
            color: "from-[#00D4B4] to-[#00A896]",
            border: "border-[#00D4B4]",
            text: "text-[#00D4B4]"
        },
        {
            id: "v",
            letter: "V",
            word: "Value-Centric",
            title: "Value-Centric Outcomes",
            desc: "Success is measured not by parameter count, but by social impact metrics — lives saved, yields increased.",
            example: "e.g., AI evaluated on ROI for marginalized communities.",
            color: "from-[#9955FF] to-[#7E22CE]",
            border: "border-[#9955FF]",
            text: "text-[#9955FF]"
        }
    ];

    return (
        <section className="relative min-h-[120vh] w-full bg-gradient-to-b from-[#080B18] via-[#0E1325] to-[#0A1A12] flex flex-col items-center pt-16 pb-32 overflow-hidden font-sans">

            {/* Background Globe/Crosshair */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full border border-white/5 opacity-50 pointer-events-none z-0 flex items-center justify-center">
                <div className="absolute inset-10 md:inset-20 rounded-full border border-[#FF8C00]/10 flex items-center justify-center">
                    <div className="absolute inset-10 md:inset-20 rounded-full border border-[#00E5FF]/10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#FF8C00]/5 via-[#00E5FF]/5 to-transparent blur-2xl"></div>
                </div>
                {/* Crosshairs */}
                <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-[#FF8C00]/20 to-transparent"></div>
                <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-[#00E5FF]/20 to-transparent"></div>
            </div>

            <div className="relative z-10 max-w-7xl w-full px-6 md:px-12 mx-auto flex flex-col items-center mt-32">

                {/* Intro Badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#E8521A]/20 to-[#C8972A]/10 border border-[#E8521A]/30 mb-12 shadow-[0_0_20px_rgba(232,82,26,0.15)]"
                >
                    <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse"></span>
                    <span className="text-[10px] md:text-xs tracking-[0.2em] uppercase font-bold text-[#F97316]">M.A.N.A.V. Framework</span>
                </motion.div>

                {/* Big Acronym */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap md:flex-nowrap items-center w-full max-w-4xl justify-between px-2 mb-20 gap-2 md:gap-0"
                >
                    {letters.map((l, i) => (
                        <div key={l.id} className="flex items-center">
                            <div className="flex flex-col items-center cursor-default group px-1 sm:px-2 md:px-4">
                                <span className={`text-5xl sm:text-6xl md:text-8xl font-black font-bebas leading-none ${l.text} transition-all duration-300 group-hover:drop-shadow-[0_0_30px_rgba(255,140,0,0.5)] bg-gradient-to-b ${l.color} bg-clip-text text-transparent filter`}>
                                    {l.letter}
                                </span>
                                <span className="text-[9px] md:text-xs tracking-[0.15em] uppercase text-white/50 mt-3 font-semibold group-hover:text-white transition-colors">
                                    {l.word}
                                </span>
                            </div>
                            {i < letters.length - 1 && (
                                <span className="hidden md:block text-white/10 text-2xl font-light mx-2">•</span>
                            )}
                        </div>
                    ))}
                </motion.div>

                {/* 3D Flip Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 w-full [perspective:1000px] mb-24">
                    {letters.map((l, i) => (
                        <motion.div
                            key={l.id}
                            initial={{ opacity: 0, rotateY: -30, z: -100 }}
                            whileInView={{ opacity: 1, rotateY: 0, z: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, delay: i * 0.1, type: "spring", bounce: 0.4 }}
                            className="group h-[320px] w-full [perspective:1000px] cursor-pointer"
                        >
                            <div className="relative w-full h-full text-center transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

                                {/* Front Face */}
                                <div className={`absolute inset-0 w-full h-full [backface-visibility:hidden] bg-white/[0.02] backdrop-blur-md border border-white/5 border-t-[3px] ${l.border} rounded-xl flex flex-col items-center justify-center p-4 sm:p-6 shadow-xl`}>
                                    <div className="flex-1 flex flex-col items-center justify-center">
                                        <span className={`text-6xl sm:text-7xl font-black font-bebas leading-none ${l.text} drop-shadow-md mb-2 sm:mb-4`}>
                                            {l.letter}
                                        </span>
                                        <h3 className={`font-serif text-lg font-bold ${l.text} mb-2`}>{l.word}</h3>
                                        <p className="text-[10px] tracking-widest uppercase text-white/40 leading-relaxed font-semibold">
                                            Core Principle {i + 1}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 mt-auto text-[9px] tracking-[0.2em] uppercase text-white/30 group-hover:text-white/60 transition-colors">
                                        <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-white/60"></span>
                                        Flip to read
                                    </div>
                                </div>

                                {/* Back Face */}
                                <div className={`absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-[#0C0D0F]/90 backdrop-blur-2xl border border-white/10 border-t-[3px] ${l.border} rounded-xl flex flex-col items-start justify-center p-6 shadow-[0_20px_40px_rgba(0,0,0,0.6)] text-left`}>
                                    <h4 className={`font-serif text-xl font-bold ${l.text} mb-4`}>{l.title}</h4>
                                    <p className="text-xs text-white/70 leading-relaxed mb-6 font-medium">
                                        {l.desc}
                                    </p>
                                    <div className={`mt-auto w-full p-3 bg-white/5 border-l-2 ${l.border} rounded-r-md`}>
                                        <p className={`text-[10px] leading-relaxed italic ${l.text} opacity-90`}>
                                            {l.example}
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Why it Matters & Blockquote */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 w-full max-w-5xl bg-white/[0.01] border w-full border-white/5 rounded-3xl p-6 sm:p-8 md:p-12 mb-20 shadow-2xl backdrop-blur-sm"
                >
                    <div className="flex flex-col">
                        <h3 className="font-serif text-3xl font-bold text-white mb-6">Why It Matters</h3>
                        <p className="text-sm leading-relaxed text-white/60 mb-6 font-medium">
                            The M.A.N.A.V. framework is India's sovereign response to unregulated AI proliferation. It dictates that AI cannot simply exist to optimize corporate efficiency; it must serve the populace.
                        </p>
                        <ul className="flex flex-col gap-4">
                            {['Guides 100,000+ national GPU allocations', 'Enforces strict data sovereignty for Indian citizens', 'Prioritizes rural health and agritech deployments'].map((item, i) => (
                                <li key={i} className="flex items-start gap-4 text-sm text-white/70">
                                    <span className="text-[#FF8C00] text-xl leading-none">✦</span>
                                    <span className="pt-0.5">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative p-8 md:p-10 bg-gradient-to-br from-[#E8521A]/10 to-[#C8972A]/5 border border-[#E8521A]/20 rounded-2xl flex flex-col justify-center shadow-inner overflow-hidden">
                        <span className="absolute -top-4 -left-2 text-[120px] font-serif leading-none text-[#E8521A]/10 select-none">"</span>
                        <blockquote className="relative z-10 font-serif text-xl italic leading-relaxed text-white/90">
                            Technology without humanity is machinery. M.A.N.A.V. ensures that as India builds the AI of the future, we prioritize human welfare above computational scale.
                        </blockquote>
                        <cite className="relative z-10 block mt-8 font-sans text-xs tracking-[0.2em] uppercase text-[#F0C040] font-bold">
                            — National AI Steering Committee, 2026
                        </cite>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
