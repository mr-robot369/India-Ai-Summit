"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Icons ---
const AshokaChakra = () => (
    <svg viewBox="0 0 100 100" className="w-full h-full text-[#00E5FF] animate-[spin_20s_linear_infinite] drop-shadow-[0_0_15px_rgba(0,229,255,0.8)] opacity-90">
        <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5" />
        <circle cx="50" cy="50" r="8" fill="currentColor" className="drop-shadow-[0_0_10px_#00E5FF]" />
        {Array.from({ length: 24 }).map((_, i) => (
            <line
                key={i}
                x1="50" y1="50"
                x2={50 + 46 * Math.cos(i * 15 * Math.PI / 180)}
                y2={50 + 46 * Math.sin(i * 15 * Math.PI / 180)}
                stroke="currentColor"
                strokeWidth="1.5"
                opacity="0.8"
            />
        ))}
    </svg>
);

const SVGIcon = ({ d }: { d: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-8 h-8 text-white drop-shadow-md" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
    </svg>
);

// --- Data ---
const nodesData = [
    {
        id: "hc",
        title: "Human Capital",
        desc: "Building a national AI talent pipeline through skilling, reskilling, and education reform. YUVAi initiative targets AI literacy for millions.",
        color: "#FF4444",
        angle: -90,
        radius: 280,
        icon: "M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z",
    },
    {
        id: "inc",
        title: "Social Inclusion",
        desc: "Ensuring AI reaches underserved communities — rural populations, informal workers, women, persons with disabilities.",
        color: "#FF8800",
        angle: -38,
        radius: 360,
        icon: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 7a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
    },
    {
        id: "safe",
        title: "Safe & Trusted AI",
        desc: "Establishing India's national AI regulatory principles, National AI Safety Institute, and leading international governance.",
        color: "#FFDD00",
        angle: 25,
        radius: 300,
        icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4",
    },
    {
        id: "sci",
        title: "Science & Research",
        desc: "Accelerating scientific breakthroughs through AI — drug discovery, climate modelling, materials science, crop genetics.",
        color: "#22C55E",
        angle: 90,
        radius: 280,
        icon: "M12 2v20 M17 5l-10 14 M7 5l10 14 M12 12m-2 0a2 2 0 104 0 2 2 0 10-4 0",
    },
    {
        id: "res",
        title: "Innovation Resilience",
        desc: "Developing resource-efficient, energy-conscious AI that works across India's diverse connectivity landscape.",
        color: "#22BBFF",
        angle: 155,
        radius: 360,
        icon: "M9 18h6 M10 22h4 M12 2v1 M12 7v1 M19 12h1 M4 12H3 M16.95 7.05l-.71.71 M7.76 16.24l-.71.71 M16.95 16.95l-.71-.71 M7.76 7.76l-.71-.71",
    },
    {
        id: "dem",
        title: "Democratizing AI",
        desc: "IndiaAI Compute Portal: 20,000 GPUs at subsidised rates for every Indian developer. AIKosh: 7,400+ open datasets.",
        color: "#4466FF",
        angle: 215,
        radius: 300,
        icon: "M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z M12 14v4 M12 14A2 2 0 1112 10 2 2 0 0112 14z",
    },
    {
        id: "eco",
        title: "Economic Growth",
        desc: "Deploying AI across agriculture, healthcare, education and governance for measurable economic and human outcomes.",
        color: "#9955FF",
        angle: 250,
        radius: 360,
        icon: "M18 20V10 M12 20V4 M6 20v-6 M3 22h18 M12 4l-4 4 M12 4l4 4",
    }
];

// Straight lines for data beaming in 3D
const getLinePath = (cx: number, cy: number, tx: number, ty: number) => {
    const angle = Math.atan2(ty - cy, tx - cx);
    const startX = cx + 70 * Math.cos(angle);
    const startY = cy + 70 * Math.sin(angle);
    return `M ${startX} ${startY} L ${tx} ${ty}`;
};

export function MindMapSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeNode, setActiveNode] = useState<typeof nodesData[0] | null>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setActiveNode(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("resize", checkMobile);
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const canvasW = 1200;
    const canvasH = 1200;
    const cx = canvasW / 2;
    const cy = canvasH / 2;

    return (
        <section className="relative w-full min-h-[120vh] bg-[#02040A] overflow-hidden font-sans flex items-center justify-center [perspective:2000px]">

            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#02040A_70%)] z-10 pointer-events-none"></div>

            {/* Mobile View - Vertical List (Hidden on desktop) */}
            <div className="md:hidden w-full px-4 relative z-20 flex flex-col gap-4 pb-12">
                <div className="text-center mb-8">
                    <p className="text-[#00E5FF] text-[10px] uppercase tracking-[0.3em] font-bold mb-3">7 Chakras</p>
                    <h2 className="text-3xl font-serif text-white">Seven Domains</h2>
                </div>
                {nodesData.map((node, i) => (
                    <motion.div
                        key={`mobile-${node.id}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md relative overflow-hidden"
                    >
                        <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: node.color }}></div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center bg-black/40 border border-white/10 shadow-inner" style={{ boxShadow: `inset 0 0 15px ${node.color}30` }}>
                                <SVGIcon d={node.icon} />
                            </div>
                            <div>
                                <span className="text-[9px] uppercase tracking-widest font-bold" style={{ color: node.color }}>Pillar {(i + 1).toString().padStart(2, '0')}</span>
                                <h3 className="text-xl font-bold text-white leading-tight">{node.title}</h3>
                            </div>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed font-light pl-2 border-l border-white/10">
                            {node.desc}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Central HUD Panel when a node is active (Desktop Only) */}
            <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none w-full max-w-xl px-4">
                <AnimatePresence mode="wait">
                    {activeNode && (
                        <motion.div
                            key={activeNode.id}
                            initial={{ opacity: 0, scale: 0.8, y: 50, rotateX: -20 }}
                            animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 30, rotateX: 10 }}
                            transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
                            className="bg-black/60 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 shadow-[0_0_80px_rgba(0,0,0,0.8)] pointer-events-auto relative overflow-hidden"
                        >
                            <div className="absolute inset-0 opacity-10 bg-gradient-to-br from-white/20 to-transparent"></div>
                            <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: activeNode.color }}></div>
                            <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none" style={{ backgroundColor: activeNode.color }}></div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg border border-white/20" style={{ backgroundColor: `${activeNode.color}30`, borderColor: `${activeNode.color}50` }}>
                                            <SVGIcon d={activeNode.icon} />
                                        </div>
                                        <div>
                                            <span className="text-[10px] uppercase tracking-[0.3em] font-bold" style={{ color: activeNode.color }}>Pillar {(nodesData.findIndex(n => n.id === activeNode.id) + 1).toString().padStart(2, '0')}</span>
                                            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1 font-serif">{activeNode.title}</h2>
                                        </div>
                                    </div>
                                    <button onClick={() => setActiveNode(null)} className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-colors">
                                        &times;
                                    </button>
                                </div>

                                <div className="w-full h-[1px] bg-white/10 mb-6"></div>

                                <p className="text-base text-white/80 leading-relaxed font-light mb-8">
                                    {activeNode.desc}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* 3D Isometric Hologram Canvas (Desktop Only) */}
            <motion.div
                className="hidden md:block relative z-0 [transform-style:preserve-3d]"
                style={{ width: canvasW, height: canvasH }}
                initial={{ rotateX: 60, scale: 0.3, y: 150, opacity: 0 }}
                whileInView={{ rotateX: 35, scale: isMobile ? 0.3 : 0.8, y: isMobile ? -50 : 0, opacity: 1 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
            >
                {/* 3D Base Grid Rings */}
                <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                    <div className="absolute w-[900px] h-[900px] border border-white/10 rounded-full border-dashed"></div>
                    <div className="absolute w-[700px] h-[700px] border-[2px] border-[#00E5FF]/20 rounded-full"></div>
                    <div className="absolute w-[500px] h-[500px] border border-white/5 rounded-full border-dashed"></div>
                </div>

                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible [transform:translateZ(50px)]">
                    <defs>
                        <linearGradient id="beamGrad" gradientUnits="userSpaceOnUse" x1={cx} y1={cy} x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                        </linearGradient>
                        <filter id="neonGlow">
                            <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Data Beam Lines */}
                    {nodesData.map((node, i) => {
                        const rad = node.angle * Math.PI / 180;
                        const tx = cx + node.radius * Math.cos(rad);
                        const ty = cy + node.radius * Math.sin(rad);
                        const isActive = activeNode?.id === node.id || !activeNode;

                        return (
                            <g key={`beam-${node.id}`} style={{ opacity: isActive ? 1 : 0.2, transition: 'opacity 0.5s' }}>
                                {/* Base track line */}
                                <path
                                    d={getLinePath(cx, cy, tx, ty)}
                                    stroke="url(#beamGrad)"
                                    strokeWidth="1.5"
                                    opacity="0.2"
                                    fill="none"
                                />
                                {/* Pulsing light beam */}
                                <motion.path
                                    d={getLinePath(cx, cy, tx, ty)}
                                    stroke={node.color}
                                    strokeWidth="3"
                                    fill="none"
                                    filter="url(#neonGlow)"
                                    strokeDasharray="20 400"
                                    animate={{ strokeDashoffset: [400, 0] }}
                                    transition={{ duration: 3, ease: "linear", repeat: Infinity, delay: i * 0.4 }}
                                />
                            </g>
                        );
                    })}
                </svg>

                {/* Central Futuristic Core */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 [transform-style:preserve-3d]">
                    {/* Base glowing plate flat on canvas */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] bg-[#00E5FF]/5 rounded-full backdrop-blur-md border border-[#00E5FF]/20 shadow-[0_0_50px_rgba(0,229,255,0.2)]"></div>

                    {/* Elevated Chakra that stands up facing the user */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] flex items-center justify-center [transform:translateZ(60px)_rotateX(-35deg)] drop-shadow-[0_0_20px_#00E5FF]">
                        <AshokaChakra />
                    </div>
                </div>

                {/* 3D Floating Orbs (Cosmic Wheels) */}
                {nodesData.map((node, i) => {
                    const rad = node.angle * Math.PI / 180;
                    const tx = cx + node.radius * Math.cos(rad);
                    const ty = cy + node.radius * Math.sin(rad);
                    const isActive = activeNode?.id === node.id;
                    const isMuted = activeNode && !isActive;

                    return (
                        <div
                            key={node.id}
                            className="absolute z-20 [transform-style:preserve-3d] cursor-pointer group"
                            style={{ left: tx, top: ty }}
                            onClick={() => setActiveNode(node)}
                        >
                            {/* Intro translation + Constant slight bobbing */}
                            <motion.div
                                initial={{ scale: 0, translateZ: 0 }}
                                whileInView={{ scale: 1, translateZ: isActive ? 100 : 50 }}
                                animate={
                                    isActive
                                        ? { scale: 1.1, opacity: 1, translateZ: 120 }
                                        : isMuted
                                            ? { scale: 0.8, opacity: 0.4, translateZ: 50 }
                                            : { translateZ: [50, 65, 50], scale: 1, opacity: 1 }
                                }
                                viewport={{ once: true }}
                                transition={isActive || isMuted ? { duration: 0.6, type: "spring" } : { translateZ: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 } }}
                                className="absolute w-[120px] h-[120px] -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d]"
                            >
                                {/* Glowing Base shadow flat on canvas */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-black/60 blur-2xl rounded-full" style={{ boxShadow: `0 0 60px ${node.color}60` }}></div>

                                {/* Billboarding Node Content (Counter-rotates to face camera perfectly) */}
                                <div className="absolute inset-0 z-10 [transform:rotateX(-35deg)]">
                                    <div className="relative w-full h-full flex items-center justify-center drop-shadow-2xl group-hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all">

                                        {/* Intricate 3D Chakra Wheel implementation */}
                                        <motion.div
                                            animate={{ rotateZ: 360 }}
                                            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
                                            className="w-full h-full pointer-events-none"
                                        >
                                            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                                                <defs>
                                                    {/* Outer Ring Metal Material */}
                                                    <linearGradient id={`gold-${node.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                                        <stop offset="0%" stopColor="#C8972A" />
                                                        <stop offset="50%" stopColor="#8A6615" />
                                                        <stop offset="100%" stopColor="#F0C040" />
                                                    </linearGradient>
                                                    {/* Central Dark Metal Material */}
                                                    <linearGradient id={`dark-${node.id}`} x1="0%" y1="100%" x2="100%" y2="0%">
                                                        <stop offset="0%" stopColor="#0A0B10" />
                                                        <stop offset="100%" stopColor="#2A2C38" />
                                                    </linearGradient>
                                                </defs>

                                                {/* Outer Gold/Metal Rim framework */}
                                                <circle cx="50" cy="50" r="48" fill="none" stroke={`url(#gold-${node.id})`} strokeWidth="3" />
                                                <circle cx="50" cy="50" r="44" fill="url(#dark-inc)" stroke="#fff" strokeOpacity="0.1" strokeWidth="1" />

                                                {/* Holographic Glowing Inner Plate */}
                                                <circle cx="50" cy="50" r="38" fill={node.color} opacity="0.15" />

                                                {/* 12 Ornate Spokes spanning from Hub to Rim */}
                                                {Array.from({ length: 12 }).map((_, spokeIdx) => {
                                                    const angle = (spokeIdx * 30 * Math.PI) / 180;
                                                    const x1 = 50 + 10 * Math.cos(angle);
                                                    const y1 = 50 + 10 * Math.sin(angle);
                                                    const x2 = 50 + 44 * Math.cos(angle);
                                                    const y2 = 50 + 44 * Math.sin(angle);
                                                    return (
                                                        <g key={`spoke-${spokeIdx}`}>
                                                            {/* Thick structural spoke */}
                                                            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={`url(#gold-${node.id})`} strokeWidth="2" strokeLinecap="round" />
                                                            {/* Holographic energy line parallel to spoke */}
                                                            <line x1="50" y1="50" x2={50 + 38 * Math.cos(angle + 0.1)} y2={50 + 38 * Math.sin(angle + 0.1)} stroke={node.color} strokeWidth="1" opacity="0.6" strokeDasharray="2 2" />
                                                        </g>
                                                    )
                                                })}

                                                {/* Defined Central Hub */}
                                                <circle cx="50" cy="50" r="10" fill={`url(#gold-${node.id})`} />
                                                <circle cx="50" cy="50" r="6" fill="#0A0B10" className="opacity-90" />

                                                {/* Hub Energy Core */}
                                                <circle cx="50" cy="50" r="3" fill={node.color} className="animate-pulse" style={{ filter: `drop-shadow(0 0 5px ${node.color})` }} />

                                                {/* Protective glass orb overlay */}
                                                <circle cx="50" cy="50" r="48" fill="url(#beamGrad)" opacity="0.1" />
                                            </svg>
                                        </motion.div>

                                        {/* Original Line-art icon floating suspended safely in the dead center */}
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] opacity-90 scale-75">
                                            <SVGIcon d={node.icon} />
                                        </div>

                                    </div>

                                    {/* Floating Label beneath node */}
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 text-center w-max px-5 py-2.5 bg-black/80 backdrop-blur-3xl border border-white/10 rounded-[100px] shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                                        <span className="text-xs font-bold tracking-widest uppercase text-white drop-shadow-md">
                                            {node.title}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    );
                })}
            </motion.div>
        </section>
    );
}
