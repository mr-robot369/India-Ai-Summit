"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, User, Users, GraduationCap } from "lucide-react";

// Interactive 3D Tilt for CUH Logo
function TiltLogo() {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [25, -25]);
    const rotateY = useTransform(x, [-100, 100], [-25, 25]);

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            style={{ x: 0, y: 0, rotateX, rotateY, transformStyle: "preserve-3d" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={{ scale: 1.15 }}
            transition={{ type: "spring", bounce: 0.4 }}
            className="w-28 h-28 mx-auto mt-4 relative group flex items-center justify-center cursor-pointer perspective-[1000px] z-20"
        >
            <img
                src="/images/cuh-logo.png"
                alt="CUH Logo"
                className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(255,140,0,0.4)] pointer-events-none"
            />
        </motion.div>
    );
}

// Subtle floating particle effects for Card 1
function Particles() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);

    if (!mounted) return null;

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl z-0">
            {Array.from({ length: 15 }).map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ y: 0, opacity: 0, scale: 0 }}
                    animate={{
                        y: [-20, -120],
                        opacity: [0, 1, 0],
                        scale: [0, 1.5, 0],
                        x: Math.random() * 40 - 20,
                    }}
                    transition={{
                        duration: Math.random() * 3 + 3,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                        ease: "easeOut"
                    }}
                    className="absolute w-1.5 h-1.5 rounded-full bg-gradient-to-t from-[#FF8C00] to-[#FACC15] blur-[1px]"
                    style={{
                        left: `${Math.random() * 100}%`,
                        bottom: "0%",
                    }}
                />
            ))}
        </div>
    );
}

const CARDS = [
    {
        id: "creators",
        render: (isActive: boolean) => (
            <div className={`relative h-full flex flex-col items-center justify-center p-8 bg-[#0C0D0F]/80 backdrop-blur-xl border-2 rounded-[2rem] shadow-2xl transition-all duration-700 overflow-hidden ${isActive ? 'border-[#FF8C00]/60 shadow-[0_0_50px_rgba(255,140,0,0.25)]' : 'border-white/5 shadow-none'}`}>
                {isActive && <Particles />}

                <div className="relative z-10 flex flex-col items-center">
                    <User size={48} className={`mb-6 ${isActive ? 'text-[#FF8C00] drop-shadow-[0_0_10px_rgba(255,140,0,0.8)]' : 'text-white/40'} transition-colors duration-500`} strokeWidth={1.5} />

                    <h3 className="text-xs tracking-[0.3em] uppercase text-white/50 font-bold mb-6 text-center">
                        Vision & Development
                    </h3>

                    <h2 className="text-3xl md:text-3xl lg:text-4xl text-center font-black pb-2 leading-tight">
                        <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#FACC15] via-[#FF8C00] to-[#E8521A] drop-shadow-md">
                            Anubhav Shukla
                        </span>
                        <br />
                        <span className="text-lg md:text-xl font-serif text-white/30 italic my-2 block">&</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#FACC15] via-[#FF8C00] to-[#E8521A] drop-shadow-md">
                            Bhanu
                        </span>
                    </h2>
                </div>
            </div>
        )
    },
    {
        id: "collab",
        render: (isActive: boolean) => (
            <div className={`relative h-full flex flex-col items-center justify-center p-8 bg-[#0B0D19]/80 backdrop-blur-xl border-2 rounded-[2rem] shadow-2xl transition-all duration-700 overflow-hidden ${isActive ? 'border-[#00E5FF]/60 shadow-[0_0_50px_rgba(0,229,255,0.25)]' : 'border-white/5 shadow-none'}`}>
                <div className={`absolute inset-0 bg-gradient-to-br from-[#00E5FF]/10 to-transparent pointer-events-none transition-opacity duration-700 ${isActive ? 'opacity-100' : 'opacity-0'}`}></div>

                <div className="relative z-10 flex flex-col items-center w-full">
                    <Users size={48} className={`mb-6 ${isActive ? 'text-[#00E5FF] drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]' : 'text-white/40'} transition-colors duration-500`} strokeWidth={1.5} />

                    <h3 className="text-xs tracking-[0.3em] uppercase text-white/50 font-bold mb-8 text-center px-4 leading-relaxed">
                        Interdisciplinary Collaboration
                    </h3>

                    <div className="flex flex-col gap-6 text-center w-full px-4">
                        <div className={`p-4 rounded-xl border border-white/5 bg-white/5 ${isActive ? 'shadow-[0_0_20px_rgba(0,229,255,0.1)]' : ''} transition-shadow`}>
                            <h4 className={`text-sm sm:text-base lg:text-lg font-bold ${isActive ? 'text-white' : 'text-white/60'} tracking-wide leading-relaxed`}>Department of <br /> Computer Science & IT</h4>
                        </div>

                        <div className="w-12 h-[1px] bg-[#00E5FF]/50 mx-auto"></div>

                        <div className={`p-4 rounded-xl border border-white/5 bg-white/5 ${isActive ? 'shadow-[0_0_20px_rgba(0,229,255,0.1)]' : ''} transition-shadow`}>
                            <h4 className={`text-sm sm:text-base lg:text-lg font-bold ${isActive ? 'text-white' : 'text-white/60'} tracking-wide leading-relaxed`}>Department of <br /> Economics</h4>
                        </div>
                    </div>
                </div>
            </div>
        )
    },
    {
        id: "guidance",
        render: (isActive: boolean) => (
            <div className={`relative h-full flex flex-col items-center justify-start pt-12 p-8 bg-[#0C0D0F]/80 backdrop-blur-xl border-2 rounded-[2rem] shadow-2xl transition-all duration-700 overflow-hidden ${isActive ? 'border-white/60 shadow-[0_0_50px_rgba(255,255,255,0.15)]' : 'border-white/5 shadow-none'}`}>

                <div className="relative z-10 flex flex-col items-center w-full flex-grow">
                    <GraduationCap size={44} className={`mb-4 ${isActive ? 'text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]' : 'text-white/40'} transition-colors duration-500`} strokeWidth={1.5} />

                    <h3 className="text-xs tracking-[0.3em] text-center uppercase text-white/50 font-bold mb-6">
                        Under the Guidance Of
                    </h3>

                    <div className="flex flex-col gap-5 text-center w-full">
                        <div>
                            <h4 className={`text-xl sm:text-2xl font-black ${isActive ? 'text-white' : 'text-white/70'}`}>Prof. Singara Singh</h4>
                            <p className="text-[10px] tracking-widest text-[#00E5FF] uppercase font-bold mt-1">HOD, CS/IT</p>
                        </div>
                        <div className="flex justify-center">
                            <span className="text-white/20 font-serif italic text-sm">&</span>
                        </div>
                        <div>
                            <h4 className={`text-xl sm:text-2xl font-black ${isActive ? 'text-white' : 'text-white/70'}`}>Prof. Sumit Kumar</h4>
                            <p className="text-[10px] tracking-widest text-[#00E5FF] uppercase font-bold mt-1">HOD, Economics</p>
                        </div>
                    </div>
                </div>

                <div className="w-full pt-4 mt-auto border-t border-white/10 text-center relative z-20">
                    <p className="text-[9px] text-white/50 uppercase tracking-widest font-bold mb-2">Central University of Haryana (CUH)</p>
                    <TiltLogo />
                </div>
            </div>
        )
    }
];

export function ArchitectsSection() {
    const [activeIndex, setActiveIndex] = useState(0);

    const next = () => setActiveIndex((p) => Math.min(p + 1, CARDS.length - 1));
    const prev = () => setActiveIndex((p) => Math.max(p - 1, 0));

    // Support keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <section className="relative w-full min-h-screen bg-[#02040A] flex flex-col items-center justify-center overflow-hidden pt-24 pb-12 font-sans selection:bg-[#FF8C00] selection:text-white">
            {/* Atmospheric Background & Slow Moving Orb */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#02040A] via-transparent to-[#02040A]"></div>
                <motion.div
                    animate={{
                        x: [0, 100, -100, 0],
                        y: [0, -50, 50, 0],
                        scale: [1, 1.1, 0.9, 1]
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full blur-[150px] mix-blend-screen opacity-50"
                    style={{
                        background: `radial-gradient(circle, ${activeIndex === 1 ? '#00E5FF' : '#FF8C00'}, transparent 70%)`
                    }}
                />
            </div>

            <div className="relative z-10 flex flex-col items-center w-full px-4 h-full">

                {/* Header */}
                <div className="text-center mb-10 md:mb-16">
                    <p className="text-[#FF8C00] text-xs font-bold tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-3">
                        <span className="w-8 h-[1px] bg-[#FF8C00]"></span>
                        The People
                        <span className="w-8 h-[1px] bg-[#FF8C00]"></span>
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tighter drop-shadow-xl leading-tight px-4">
                        The Architects <br className="hidden md:block" />
                        <em className="font-serif italic text-white/90 lowercase tracking-normal text-2xl sm:text-3xl md:text-5xl ml-1 md:ml-0">behind the</em> Vision
                    </h2>
                </div>

                {/* 3D Cover-Flow Carousel Container */}
                <div className="relative w-full max-w-[1400px] flex items-center justify-center perspective-[2000px] h-[500px] sm:h-[550px]">
                    {CARDS.map((card, i) => {
                        const diff = i - activeIndex;
                        const isCenter = diff === 0;
                        const offset = Math.max(-2, Math.min(2, diff));
                        const absOffset = Math.abs(offset);

                        // Carousel layout math tailored for Cover-Flow
                        const xOffset = offset * 280; // Distance between slots horizontally
                        const zOffset = isCenter ? 0 : -250 - (absOffset * 100); // Push back side cards
                        const rotateYOffset = offset * -35; // Tilt side cards away towards center

                        return (
                            <motion.div
                                key={card.id}
                                animate={{
                                    x: xOffset,
                                    z: zOffset,
                                    rotateY: rotateYOffset,
                                    scale: isCenter ? 1 : 0.85,
                                    opacity: isCenter ? 1 : 0.3,
                                    filter: isCenter ? "blur(0px)" : "blur(6px)",
                                    zIndex: 10 - absOffset,
                                }}
                                transition={{ type: "spring", bounce: 0.25, duration: 0.9 }}
                                className="absolute w-[300px] sm:w-[360px] lg:w-[400px] h-[450px] sm:h-[500px] cursor-pointer"
                                onClick={() => setActiveIndex(i)}
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                {card.render(isCenter)}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Navigation Controls */}
                <div className="mt-12 md:mt-16 flex items-center gap-6 md:gap-10 relative z-20">
                    <button
                        onClick={prev}
                        disabled={activeIndex === 0}
                        className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 hover:border-[#FF8C00]/50 hover:scale-105 active:scale-95 transition-all shadow-lg backdrop-blur-md"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    {/* Dots Tracker */}
                    <div className="flex gap-4 p-3 px-6 rounded-full bg-black/40 border border-white/10 backdrop-blur-xl">
                        {CARDS.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveIndex(i)}
                                className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ease-out ${i === activeIndex
                                    ? i === 1 ? 'bg-[#00E5FF] shadow-[0_0_15px_#00E5FF] scale-150' : 'bg-[#FF8C00] shadow-[0_0_15px_#FF8C00] scale-150'
                                    : 'bg-white/20 hover:bg-white/50'
                                    }`}
                                aria-label={`Go to slide ${i + 1}`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={next}
                        disabled={activeIndex === CARDS.length - 1}
                        className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 hover:border-[#FF8C00]/50 hover:scale-105 active:scale-95 transition-all shadow-lg backdrop-blur-md"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>

            </div>
        </section>
    );
}
