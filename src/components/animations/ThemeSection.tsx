"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Float, Sphere, TorusKnot } from "@react-three/drei";
import React from "react";

function BackgroundShapes() {
    return (
        <group>
            {/* Ambient and glowing deep elements */}
            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={2}>
                <Sphere args={[1, 64, 64]} position={[-4, 1, -2]}>
                    <meshBasicMaterial color="#a855f7" wireframe transparent opacity={0.15} />
                </Sphere>
            </Float>

            <Float speed={2} rotationIntensity={1} floatIntensity={3}>
                <TorusKnot args={[1.5, 0.4, 128, 32]} position={[4, -1, -5]}>
                    <meshStandardMaterial
                        color="#00E5FF"
                        emissive="#00E5FF"
                        emissiveIntensity={0.5}
                        roughness={0.2}
                        metalness={0.8}
                        wireframe
                        transparent
                        opacity={0.2}
                    />
                </TorusKnot>
            </Float>

            <Float speed={1} rotationIntensity={0.2} floatIntensity={1}>
                <Sphere args={[2, 32, 32]} position={[0, -4, -8]}>
                    <meshBasicMaterial color="#FF8C00" wireframe transparent opacity={0.08} />
                </Sphere>
            </Float>

            {/* Added a deep glowing sphere to act as a center point */}
            <Float speed={0.5} rotationIntensity={0.1} floatIntensity={0.5}>
                <Sphere args={[10, 32, 32]} position={[0, 0, -20]}>
                    <meshBasicMaterial color="#0E1325" transparent opacity={0.6} />
                </Sphere>
            </Float>

            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
        </group>
    );
}

// 3D Parallax Card Component
const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateY,
                rotateX,
                transformStyle: "preserve-3d",
            }}
            className={className}
        >
            <div style={{ transform: "translateZ(30px)" }} className="w-full h-full">
                {children}
            </div>
        </motion.div>
    );
};

const sutras = [
    {
        icon: "🧑‍🤝‍🧑",
        title: "People",
        tagline: "AI for Every Citizen",
        desc: "Using AI to improve everyday lives — from AI-powered healthcare diagnostics and personalized education to job creation and skilling. No one left behind.",
        color: "from-orange-500/30 to-transparent",
        glow: "hover:shadow-[0_15px_40px_rgba(249,115,22,0.4)]",
        border: "border-orange-500/50 hover:border-orange-500",
        text: "text-orange-500",
        bullets: "✦ AI tutoring for students  ✦ AI health diagnostics  ✦ AI job matching portals"
    },
    {
        icon: "🌍",
        title: "Planet",
        tagline: "Sustainable Future",
        desc: "Applying AI for environmental protection — optimizing energy use, climate monitoring, disaster prediction, and building climate-resilient agricultural systems.",
        color: "from-emerald-500/30 to-transparent",
        glow: "hover:shadow-[0_15px_40px_rgba(34,197,94,0.4)]",
        border: "border-emerald-500/50 hover:border-emerald-500",
        text: "text-emerald-500",
        bullets: "✦ Solar power optimization  ✦ Climate forecasting AI  ✦ Green energy management"
    },
    {
        icon: "🚀",
        title: "Progress",
        tagline: "Economic Advancement",
        desc: "Driving innovation, economic growth, and social advancement — through AI-powered industry, research acceleration, and scaling of sovereign Indian AI capabilities.",
        color: "from-blue-500/30 to-transparent",
        glow: "hover:shadow-[0_15px_40px_rgba(59,130,246,0.4)]",
        border: "border-blue-500/50 hover:border-blue-500",
        text: "text-blue-500",
        bullets: "✦ Factory automation  ✦ AI research platforms  ✦ Startup ecosystem growth"
    }
];

export function ThemeSection() {
    return (
        <section className="relative w-full min-h-screen bg-[#02040A] overflow-hidden flex flex-col items-center justify-start py-24 pb-48 [perspective:1200px]">
            {/* 3D Canvas Background deeply pushed back */}
            <div className="absolute inset-0 z-0 pointer-events-none mix-blend-screen opacity-60">
                <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                    <BackgroundShapes />
                </Canvas>
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-32">

                {/* --- 02. THEME SECTION --- */}
                <div className="relative">
                    <div className="relative z-10">
                        <div className="mb-16">
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter leading-[1.1] text-white mb-6">
                                Three Sutras: <br />
                                <span className="text-[#FF8C00] font-serif italic font-normal">People, Planet, Progress</span>
                            </h2>
                            <p className="text-base md:text-lg text-white/60 font-light max-w-3xl">
                                India's vision anchors the summit in "Sarvajan Hitaya, Sarvajan Sukhaya" — welfare and happiness for all. This is expressed through three foundational pillars, or <em>Sutras</em>, that guide every session, initiative, and outcome.
                            </p>
                        </div>

                        {/* 3D Sutras Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {sutras.map((sutra, i) => (
                                <motion.div
                                    key={sutra.title}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: i * 0.2 }}
                                    className="h-full [perspective:1000px]"
                                >
                                    <TiltCard className="h-full">
                                        <div className={`h-full bg-sky-950/40 backdrop-blur-2xl p-8 border border-white/10 rounded-2xl relative overflow-hidden group transition-all duration-300 ${sutra.glow} cursor-default flex flex-col`}>
                                            {/* Top color bar */}
                                            <div className={`absolute left-0 right-0 top-0 h-1 bg-gradient-to-r ${sutra.color} scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500`}></div>

                                            <div className="text-6xl mb-6 filter drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform duration-500">
                                                {sutra.icon}
                                            </div>

                                            <h3 className={`text-3xl font-serif font-bold mb-2 ${sutra.text}`}>{sutra.title}</h3>
                                            <div className="text-[10px] tracking-[0.15em] uppercase text-white/50 font-bold mb-6">
                                                {sutra.tagline}
                                            </div>

                                            <p className="text-sm text-white/70 font-light leading-relaxed flex-grow">
                                                {sutra.desc}
                                            </p>

                                            <div className={`mt-6 p-4 bg-white/5 border-l-2 ${sutra.border} rounded-r-lg`}>
                                                <p className="text-[11px] leading-[1.8] text-white/60">
                                                    {sutra.bullets}
                                                </p>
                                            </div>
                                        </div>
                                    </TiltCard>
                                </motion.div>
                            ))}
                        </div>

                        {/* Quote Box */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="mt-20 p-10 border border-[#FFD700]/20 bg-[#FFD700]/5 rounded-2xl relative text-center max-w-4xl mx-auto shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md"
                        >
                            <span className="absolute -top-10 left-8 text-8xl font-serif text-[#FFD700]/20 select-none">"</span>
                            <p className="font-serif italic text-2xl md:text-3xl text-[#FFD700] leading-snug relative z-10">
                                Artificial intelligence marks a transformative chapter in human history. India is not just a part of the AI revolution, but is leading and shaping it.
                            </p>
                            <cite className="block mt-6 font-sans text-xs tracking-[0.2em] uppercase text-[#FF8C00] font-bold not-italic">
                                — Narendra Modi, Prime Minister of India &bull; Summit Inaugural Address
                            </cite>
                        </motion.div>
                    </div>
                </div>

            </div>
        </section>
    );
}
