"use client";

import { motion } from "framer-motion";
import { Brain, Cpu, Globe } from "lucide-react";

const models = [
    {
        name: "Kruthika",
        type: "Foundational LLM",
        specs: "72B Parameters • 22 Languages",
        desc: "India's flagship open-source multimodal model trained on the BharatNLP dataset.",
        icon: <Brain size={48} className="text-[#FF8C00]" />,
        color: "from-[#FF8C00] to-amber-500"
    },
    {
        name: "Airavata",
        type: "Geo-spatial",
        specs: "Multi-modal Climate AI",
        desc: "A specialized model for high-resolution weather forecasting and disaster prediction.",
        icon: <Globe size={48} className="text-[#00E5FF]" />,
        color: "from-[#00E5FF] to-blue-600"
    },
    {
        name: "Dhanvantari",
        type: "Diagnostics LLM",
        specs: "Trained on 50M+ Records",
        desc: "Directly integrated with the Ayushman Bharat digital health stack for PHCs.",
        icon: <Cpu size={48} className="text-[#a855f7]" />,
        color: "from-purple-400 to-[#a855f7]"
    }
];

export function ModelsScheduleSection() {
    return (
        <section className="relative w-full h-screen bg-[#02040A] overflow-hidden flex flex-col items-center justify-center pt-24">
            {/* Background Orbs */}
            <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#FF8C00]/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2"></div>
            <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#00E5FF]/10 rounded-full blur-[100px] pointer-events-none translate-x-1/2"></div>

            <div className="flex items-center gap-4 text-xs tracking-[0.3em] uppercase text-[#00E5FF] font-semibold mb-6">
                <div className="w-8 h-[2px] bg-[#00E5FF]"></div>
                08 &bull; Sovereign Tech
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.1] mb-12 text-center text-white">
                Indian AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] to-[#a855f7] italic font-serif font-light">Models</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl px-8 w-full">
                {models.map((model, i) => (
                    <motion.div
                        key={model.name}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="group relative bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 overflow-hidden hover:border-white/30 transition-all cursor-pointer shadow-lg hover:shadow-2xl hover:-translate-y-2 [perspective:1000px]"
                    >
                        {/* Glowing Background gradient that reveals on hover */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${model.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>

                        <div className="mb-6 bg-white/5 p-4 rounded-xl inline-block border border-white/10 group-hover:scale-110 transition-transform [transform-style:preserve-3d]">
                            {model.icon}
                        </div>

                        <h3 className="text-3xl font-black mb-2 text-white">
                            {model.name}
                        </h3>

                        <div className="mb-6 space-y-1">
                            <div className="text-[10px] font-bold tracking-widest uppercase text-[#00E5FF]">
                                {model.type}
                            </div>
                            <div className="text-xs font-mono text-white/50 uppercase tracking-widest">
                                {model.specs}
                            </div>
                        </div>

                        <p className="text-sm text-white/70 font-light leading-relaxed">
                            {model.desc}
                        </p>

                        {/* Decorative circuit line */}
                        <div className="absolute right-0 bottom-8 w-16 h-[1px] bg-gradient-to-r from-transparent to-white/20"></div>
                        <div className="absolute right-8 bottom-0 w-[1px] h-16 bg-gradient-to-b from-transparent to-white/20"></div>
                    </motion.div>
                ))}
            </div>

            <p className="mt-12 text-[#FF8C00] text-xs font-bold uppercase tracking-widest animate-pulse">
                Select a model to view infrastructure
            </p>
        </section>
    );
}
