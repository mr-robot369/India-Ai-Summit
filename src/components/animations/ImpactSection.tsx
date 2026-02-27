"use client";

import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { X } from "lucide-react";

const impacts = [
    {
        id: "econ",
        label: "Economic Growth",
        color: "from-[#FF8C00] to-[#E8521A]",
        accent: "#F97316",
        metrics: [
            { v: "$280B", k: "AI Sector Revenue (2025)", d: "India's AI sector is forecast to reach ~US$280 billion in annual revenues, cementing its position as a global AI powerhouse." },
            { v: "₹1.5L Cr", k: "Microsoft Investment", d: "Microsoft announced ₹1.5 lakh crore in new data centres and AI infrastructure projects in India." },
            { v: "₹2.9L Cr", k: "Amazon Investment", d: "Amazon pledged ₹2.9 lakh crore in AI and cloud expansion in India, creating hundreds of thousands of jobs." },
            { v: "₹1.25L Cr", k: "Google Investment", d: "Google committed ₹1.25 lakh crore in India AI and digital infrastructure, including expanded data centre capacity." },
            { v: "Trillions", k: "Total Announced", d: "Combined investment commitments from global tech firms across the summit ran into trillions of rupees." },
            { v: "Top Hub", k: "Investment Destination", d: "The summit consolidated India's position as the world's most attractive AI investment destination." }
        ]
    },
    {
        id: "partner",
        label: "Global Partnerships",
        color: "from-[#22C55E] to-[#14803C]",
        accent: "#22C55E",
        metrics: [
            { v: "89", k: "Countries Endorsed", d: "The New Delhi Declaration on AI for Impact was endorsed by 89 nations — a historic multilateral pledge." },
            { v: "Pax Silica", k: "Coalition Launched", d: "India launched the Pax Silica coalition — an international partnership framework for sovereign AI development." },
            { v: "20+", k: "Bilateral MoUs", d: "India signed AI cooperation agreements with 20+ nations on data sharing, AI safety research, and talent." },
            { v: "Neutral Bridge", k: "Strategic AI Positioning", d: "Analysis confirms the summit cements India's role as a 'neutral bridge' between advanced and emerging markets." },
            { v: "GPAI", k: "Global Partnership Leadership", d: "India took a leadership role in the Global Partnership on AI, hosting ministerial councils and setting priorities." },
            { v: "Workforce", k: "Global Readiness", d: "India launched international AI workforce readiness programs, exporting its skilling model to partner nations." }
        ]
    },
    {
        id: "infra",
        label: "Infrastructure",
        color: "from-[#00E5FF] to-[#00D4B4]",
        accent: "#00E5FF",
        metrics: [
            { v: "20,000", k: "New GPUs Added", d: "India announced addition of 20,000 new GPUs immediately under the IndiaAI mission." },
            { v: "100K GPU", k: "National Capacity Target", d: "The IndiaAI Compute Portal roadmap targets 100,000 GPU-equivalents accessible to Indian developers." },
            { v: "7,400+", k: "AIKosh Datasets", d: "The AIKosh open data platform was expanded to 7,400+ datasets spanning agriculture, healthcare, and languages." },
            { v: "IndiaAI", k: "Compute Portal", d: "The IndiaAI Compute Portal provides affordable GPU access to startups and researchers across India." },
            { v: "10 Pavilions", k: "AI Expo Showcase", d: "The 70,000 sq.m. AI Expo featured 10 thematic pavilions demonstrating AI across key sectors." },
            { v: "Sovereign", k: "Indigenous AI Strategy", d: "India articulated a clear sovereign AI infrastructure strategy — homegrown chips, domestic cloud, indigenous models." }
        ]
    },
    {
        id: "social",
        label: "Social Benefit",
        color: "from-[#a855f7] to-[#9955FF]",
        accent: "#9955FF",
        metrics: [
            { v: "30–50%", k: "Crop Yield Increase", d: "AI agricultural advisory apps demonstrated in AP and MP are reporting 30–50% crop yield increases." },
            { v: "Millions", k: "Farmers Reached", d: "AI chatbots on farmers' helplines and multilingual voice assistants are already reaching millions of farmers." },
            { v: "22 Languages", k: "BHASHINI Translation", d: "India's BHASHINI platform was scaled up — enabling AI services to reach 500M+ non-English-speaking Indians." },
            { v: "Compendia", k: "Knowledge Casebooks", d: "The government launched comprehensive casebooks of proven AI use-cases in Health, Energy, Education, etc." },
            { v: "YUVAi", k: "Youth AI Skilling", d: "India's YUVAi program for youth AI literacy was scaled nationally, targeting millions of young Indians." },
            { v: "Accessible", k: "AI for Disabilities", d: "Showcased AI tools for visual impairment, hearing loss, speech difficulties, and mobility challenges." }
        ]
    }
];

function TiltCard({
    src,
    alt,
    title,
    subtitle,
    className,
    delay,
    onClick
}: {
    src: string,
    alt: string,
    title: string;
    subtitle: string;
    className: string;
    delay: number;
    onClick: () => void;
}) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Subtle 3D rotation based on mouse position
    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();

        // Calculate mouse position relative to card center
        const mouseX = e.clientX - rect.left - rect.width / 2;
        const mouseY = e.clientY - rect.top - rect.height / 2;

        // Normalize coordinates to rough [-100, 100] range
        x.set((mouseX / rect.width) * 200);
        y.set((mouseY / rect.height) * 200);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay, type: "spring", bounce: 0.3 }}
            className={`relative group perspective-[1500px] w-full ${className}`}
        >
            <motion.div
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="w-full h-full relative cursor-pointer"
            >
                {/* Heavy Glassmorphism Container */}
                <div
                    className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 group-hover:bg-white/10 group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
                    onClick={onClick}
                >

                    {/* Glowing Edge Border on Hover (Saffron -> Teal) */}
                    <div
                        className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#FF8C00] via-transparent to-[#00E5FF] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20"
                        style={{ padding: '2px', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }}
                    ></div>

                    {/* Image Layer - Switched to object-contain and added padding so it fits in the box */}
                    <motion.div layoutId={`img-${src}`} className="absolute inset-0 z-0 p-6 flex items-start justify-center bg-[#02040A]/40">
                        <img
                            src={src}
                            alt={alt}
                            className="w-full h-[70%] object-contain opacity-80 mix-blend-screen group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700 scale-100 group-hover:scale-[1.02]"
                        />
                        {/* Dark Vignette / Gradient Overlay to ensure text readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#02040A] via-[#02040A]/60 to-transparent pointer-events-none transition-opacity duration-300 group-hover:opacity-0"></div>
                    </motion.div>

                    {/* Text Content Layer with 3D Depth */}
                    <div className="w-full h-full p-6 md:p-8 flex flex-col justify-end relative z-10 [transform:translateZ(40px)] pointer-events-none">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-black text-white tracking-wide mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                                {title}
                            </h3>
                            <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#00E5FF] font-black drop-shadow-md">
                                {subtitle}
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export function ImpactSection() {
    const [active, setActive] = useState(impacts[0]);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // Lock body scroll when modal is open
    if (typeof window !== 'undefined') {
        if (selectedImage) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }

    return (
        <section className="relative w-full min-h-screen bg-[#02040A] text-white flex flex-col items-center justify-center pt-24 pb-24 overflow-hidden font-sans [perspective:2000px]">

            {/* Environmental Polish: Faint, animated radial gradient casting light */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <motion.div
                    animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px] mix-blend-screen bg-gradient-to-br from-[#00E5FF] via-transparent to-[#FF8C00]"
                ></motion.div>

                {/* Secondary Background element from the content section */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.03),transparent_50%)] pointer-events-none"></div>
            </div>

            <div className="relative z-10 flex flex-col items-center w-full px-4 h-full max-w-[1400px] mx-auto">

                {/* Header Section */}
                <div className="text-center mb-12 md:mb-16 relative z-10 px-4">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter drop-shadow-xl leading-tight">
                        Impact & <em className="font-serif italic text-white/90 lowercase tracking-normal text-2xl sm:text-3xl md:text-5xl ml-1 md:ml-0">Outcomes</em>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 w-full relative z-10 perspective-[2000px] mb-24 px-4 md:px-0">

                    {/* Main Tall Card */}
                    <TiltCard
                        className="lg:col-span-8 lg:row-span-2 h-[300px] sm:h-[400px] lg:h-[600px]"
                        src="/images/market-size-2030.jpg"
                        alt="AI Market Size 2030"
                        title="India AI Market 2030"
                        subtitle="Projected to hit $280B"
                        delay={0.1}
                        onClick={() => setSelectedImage("/images/market-size-2030.jpg")}
                    />

                    {/* Top Right Card */}
                    <TiltCard
                        className="lg:col-span-4 h-[300px] lg:h-[284px]"
                        src="/images/industry-impact.jpg"
                        alt="Industry Impact"
                        title="Sector Transformation"
                        subtitle="Healthcare & Agriculture"
                        delay={0.3}
                        onClick={() => setSelectedImage("/images/industry-impact.jpg")}
                    />

                    {/* Bottom Right Card */}
                    <TiltCard
                        className="lg:col-span-4 h-[300px] lg:h-[284px]"
                        src="/images/ai-usage-growth.png"
                        alt="AI Usage Growth"
                        title="Adoption Growth"
                        subtitle="500M+ Users by 2027"
                        delay={0.5}
                        onClick={() => setSelectedImage("/images/ai-usage-growth.png")}
                    />

                </div>

                {/* Part 2: Detailed Content (3D Tabs & Metrics Grid) */}
                <div className="w-full flex flex-col items-center relative z-10 pt-12 border-t border-white/10">
                    <h3 className="text-[#00E5FF] text-xs font-bold tracking-[0.3em] uppercase mb-10 text-center">
                        Detailed Metrics
                    </h3>

                    {/* 3D Tabs */}
                    <div className="flex overflow-x-auto no-scrollbar gap-2 md:gap-4 p-2 rounded-2xl bg-white/5 border border-white/10 mb-8 md:mb-16 w-full max-w-full lg:max-w-4xl justify-start md:justify-center">
                        {impacts.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActive(tab)}
                                className={`relative px-4 py-2 md:px-6 md:py-3 rounded-xl text-[10px] md:text-xs uppercase font-bold tracking-widest transition-all whitespace-nowrap overflow-hidden shrink-0 ${active.id === tab.id ? "text-white" : "text-white/50 hover:text-white hover:bg-white/5"
                                    }`}
                            >
                                {active.id === tab.id && (
                                    <motion.div
                                        layoutId="activeImpactBg"
                                        className={`absolute inset-0 bg-gradient-to-r ${tab.color} opacity-80`}
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10 drop-shadow-md">{tab.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* 3D Grid Canvas for Content Metrics */}
                    <div className="w-full relative flex justify-center [transform-style:preserve-3d]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active.id}
                                className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 [transform-style:preserve-3d]"
                                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -30, scale: 0.95 }}
                                transition={{ duration: 0.4, staggerChildren: 0.1 }}
                            >
                                {active.metrics.map((metric, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: i * 0.05 }}
                                        className="group relative bg-[#0C0D0F]/80 backdrop-blur-xl p-6 md:p-8 rounded-3xl border border-white/5 hover:border-white/20 hover:bg-white/5 transition-all duration-300 overflow-hidden flex flex-col justify-center"
                                    >
                                        {/* Top colored line indicator */}
                                        <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: active.accent }}></div>

                                        <div className="relative z-10 w-full">
                                            <div className="font-bebas text-4xl lg:text-5xl tracking-wide mb-2 drop-shadow-lg" style={{ color: active.accent }}>
                                                {metric.v}
                                            </div>
                                            <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase text-white mb-2 md:mb-4 leading-relaxed line-clamp-2 md:line-clamp-1">
                                                {metric.k}
                                            </h4>
                                            <p className="text-[12px] md:text-[13px] text-white/60 font-light leading-relaxed">
                                                {metric.d}
                                            </p>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

            </div>

            {/* Fullscreen Image Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-xl p-4 sm:p-10 cursor-pointer"
                        onClick={() => setSelectedImage(null)}
                    >
                        {/* Close Button */}
                        <motion.button
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ delay: 0.2 }}
                            className="absolute top-6 right-6 lg:top-10 lg:right-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white backdrop-blur-md z-50 transition-colors"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImage(null);
                            }}
                        >
                            <X size={24} />
                        </motion.button>

                        <motion.div
                            layoutId={`img-${selectedImage}`}
                            className="relative w-full max-w-7xl max-h-[90vh] rounded-3xl overflow-hidden shadow-[0_0_100px_max(0px,30px)_rgba(0,229,255,0.15)] flex items-center justify-center p-4 bg-[#0A0D14]/50 border border-white/10 backdrop-blur-sm"
                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
                        >
                            <img
                                src={selectedImage}
                                alt="Expanded Visualization"
                                className="w-full h-full object-contain max-h-[85vh] rounded-xl"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
