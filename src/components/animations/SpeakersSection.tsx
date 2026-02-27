"use client";

import { motion } from "framer-motion";

const speakers = [
    {
        init: "NM",
        name: "Narendra Modi",
        role: "Prime Minister of India",
        quote: "Artificial intelligence marks a transformative chapter in human history. India is not just a part of the AI revolution, but is leading and shaping it.",
        ctx: "Inaugural Keynote Address",
        gradient: "from-[#FF8C00] to-[#E8521A]",
        accent: "rgba(232,82,26,0.5)"
    },
    {
        init: "SP",
        name: "Sundar Pichai",
        role: "CEO, Google & Alphabet",
        quote: "AI can improve billions of lives and solve some of the hardest problems in science… The best outcomes of AI are not guaranteed. We must pursue AI boldly, approach it responsibly, and work together.",
        ctx: "AI Leadership Panel",
        gradient: "from-[#4285F4] to-[#34A853]",
        accent: "rgba(66,133,244,0.5)"
    },
    {
        init: "SA",
        name: "Sam Altman",
        role: "CEO, OpenAI",
        quote: "This will be one of the biggest markets for AI in the world… India will have a huge amount of influence.",
        ctx: "Global AI Markets Keynote",
        gradient: "from-[#F0C040] to-[#C8972A]",
        accent: "rgba(200,151,42,0.5)"
    },
    {
        init: "DH",
        name: "Demis Hassabis",
        role: "CEO, Google DeepMind",
        quote: "It is a huge honor to be here today… gatherings have moved beyond optional discussions to becoming essential for the safe and collaborative development of AI.",
        ctx: "AI Safety & Collaboration Forum",
        gradient: "from-[#1B6CA8] to-[#0D3F6B]",
        accent: "rgba(27,108,168,0.5)"
    },
    {
        init: "SN",
        name: "Shantanu Narayen",
        role: "CEO, Adobe",
        quote: "Given the number of people who use AI in India… I think the leadership that India can play… [we must ensure] provenance so that people can know what is real and what's fake.",
        ctx: "Responsible AI & Content Integrity",
        gradient: "from-[#CC0000] to-[#880000]",
        accent: "rgba(204,0,0,0.5)"
    },
    {
        init: "NN",
        name: "Nandan Nilekani",
        role: "Co-Founder, Infosys · Aadhaar",
        quote: "Aadhaar proved India can build digital public infrastructure for 1.4 billion. Now we must build an AI Stack — open, inclusive, and sovereign. Not to follow Silicon Valley's script, but to write our own.",
        ctx: "Digital Public AI Infrastructure",
        gradient: "from-[#22C55E] to-[#14803C]",
        accent: "rgba(34,197,94,0.5)"
    }
];

export function SpeakersSection() {
    return (
        <section className="relative w-full min-h-screen bg-[#02040A] text-white flex flex-col items-center justify-center pt-24 pb-24 overflow-hidden font-sans">

            {/* Background elements */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-[#02040A] via-transparent to-[#02040A]"></div>
                <div className="absolute top-1/4 left-[-10%] w-[40%] h-[40%] bg-[#FF8C00]/5 blur-[120px] rounded-full mix-blend-screen"></div>
                <div className="absolute bottom-1/4 right-[-10%] w-[40%] h-[40%] bg-[#C8972A]/5 blur-[120px] rounded-full mix-blend-screen"></div>
            </div>

            <div className="relative z-10 w-full flex flex-col items-center">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-serif mb-4 text-center leading-tight px-4 flex flex-col md:block">
                    Voices That <em className="not-italic text-[#FF8C00] font-black mt-2 md:mt-0">Shaped the Summit</em>
                </h2>
                <p className="text-white/50 text-sm md:text-base font-light max-w-2xl text-center mb-16 leading-relaxed px-4">
                    World leaders, AI visionaries, and industry pioneers gathered. These are the quotes that captured the summit's spirit and will define India's AI decade.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-[1400px] px-4 md:px-8 w-full [perspective:2000px]">
                    {speakers.map((spk, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, rotateY: 30, z: -100, y: 50 }}
                            whileInView={{ opacity: 1, rotateY: 0, z: 0, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7, delay: i * 0.1, type: "spring", bounce: 0.2 }}
                            whileHover={{
                                scale: 1.02,
                                rotateX: 2,
                                rotateY: -2,
                                z: 20,
                                transition: { duration: 0.3 }
                            }}
                            className="bg-[#0C0D0F]/80 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden group shadow-xl relative [transform-style:preserve-3d] flex flex-col h-full"
                        >
                            {/* Hover glow effect */}
                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" style={{ background: `radial-gradient(circle at 50% 0%, ${spk.accent}, transparent 70%)` }}></div>

                            {/* Top info section */}
                            <div className="p-6 md:p-8 bg-gradient-to-br from-white/[0.03] to-transparent border-b border-white/5 relative z-10 flex items-center gap-5">
                                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full flex shrink-0 items-center justify-center font-serif text-lg md:text-xl font-black text-white shadow-inner bg-gradient-to-br ${spk.gradient} relative overflow-hidden group-hover:shadow-[0_0_20px_var(--tw-shadow-color)] transition-shadow duration-500`} style={{ '--tw-shadow-color': spk.accent } as any}>
                                    <div className="absolute inset-0 bg-black/10"></div>
                                    <div className="absolute inset-[-1px] rounded-full border border-white/20"></div>
                                    <span className="relative z-10">{spk.init}</span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-serif text-lg md:text-xl font-bold text-white tracking-wide truncate">
                                        {spk.name}
                                    </h3>
                                    <div className="text-[10px] md:text-xs uppercase text-[#FF8C00] font-bold tracking-widest mt-1 truncate">
                                        {spk.role}
                                    </div>
                                </div>
                            </div>

                            {/* Quote body */}
                            <div className="p-6 md:p-8 relative z-10 flex-1 flex flex-col">
                                <div className="absolute top-2 left-6 text-7xl font-serif text-white/5 leading-none select-none group-hover:text-white/10 transition-colors duration-500">"</div>
                                <p className="text-sm md:text-[15px] font-serif italic text-white/80 leading-relaxed mb-6 pt-4 relative z-10 flex-1">
                                    {spk.quote}
                                </p>
                                <cite className="block text-[10px] tracking-widest uppercase text-[#C8972A] font-bold border-l-2 border-[#C8972A]/30 pl-3 not-italic mt-auto">
                                    {spk.ctx}
                                </cite>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
