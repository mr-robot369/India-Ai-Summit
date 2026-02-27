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

const stats = [
    { num: "100+", label: "Countries" },
    { num: "~20", label: "Heads of State" },
    { num: "50+", label: "Ministers" },
    { num: "500K", label: "Participants" },
    { num: "700+", label: "Sessions" },
    { num: "70,000", label: "Sq.m. Expo" }
];



export function AboutThemeSection() {
    return (
        <section className="relative w-full min-h-screen bg-[#02040A] overflow-hidden flex flex-col items-center justify-start py-24 pb-48 [perspective:1200px]">
            {/* 3D Canvas Background deeply pushed back */}
            <div className="absolute inset-0 z-0 pointer-events-none mix-blend-screen opacity-60">
                <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                    <BackgroundShapes />
                </Canvas>
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-32">

                {/* --- 01. ABOUT SECTION --- */}
                <div>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        {/* Text Content */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="lg:col-span-7 flex flex-col justify-center"
                        >
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter leading-[1.1] text-white mb-8">
                                India Leads the <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF8C00] to-[#FFD700]">Global AI Conversation</span>
                            </h2>

                            <div className="space-y-6 text-white/70 font-light leading-relaxed text-lg">
                                <p>
                                    The <strong className="text-white font-medium">India AI Impact Summit 2026</strong> was a landmark five-day conference held at the <strong className="text-white font-medium">Bharat Mandapam, New Delhi (Feb 16–20, 2026)</strong>. As the <strong className="text-white font-medium">first-ever global AI summit hosted in the Global South</strong>, it brought together over 100 countries — including 15–20 heads of state and 50+ ministers — alongside top technology leaders, innovators, and citizens from every walk of life.
                                </p>
                                <p>
                                    Its purpose: to place India at the center of global AI policy, showcasing real-world AI solutions in industry and public services. Unlike summits that stay theoretical, this event was designed to <strong className="text-white font-medium">translate AI discussions into practical, people-centric outcomes</strong>.
                                </p>
                            </div>

                            <div className="my-10 pl-4 md:pl-6 border-l-4 border-[#FF8C00] py-4 bg-[#FF8C00]/5 rounded-r-xl w-full md:w-max pr-4 md:pr-12 shadow-[inset_0_0_20px_rgba(255,140,0,0.05)]">
                                <p className="font-serif italic text-xl md:text-2xl text-[#FFD700] leading-snug">
                                    "Sarvajan Hitaya, <br className="block sm:hidden" /> Sarvajan Sukhaya"
                                </p>
                                <p className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#FF8C00] mt-3 opacity-80">Welfare and Happiness for All</p>
                            </div>

                            <p className="text-white/70 font-light leading-relaxed text-lg mb-8">
                                The summit aligned with India's <strong className="text-white font-medium">Digital India</strong> and <strong className="text-white font-medium">IndiaAI missions</strong>, and the principle that AI must serve every citizen — not just the privileged few. With ~500,000 total participants including policymakers, CEOs, and students, this was truly a summit for all of Bharat.
                            </p>

                            {/* Fact Box */}
                            <div className="bg-[#FF8C00]/10 border border-[#FF8C00]/20 border-l-4 border-l-[#FF8C00] p-6 rounded-r-xl text-sm text-white/80 space-y-2 backdrop-blur-md shadow-lg">
                                <h4 className="text-[#FF8C00] uppercase tracking-widest font-bold text-xs mb-4">📍 Key Facts at a Glance</h4>
                                <ul className="space-y-3">
                                    <li className="flex items-start"><span className="text-[#FF8C00] mr-2">→</span> Venue: Bharat Mandapam, Pragati Maidan, New Delhi</li>
                                    <li className="flex items-start"><span className="text-[#FF8C00] mr-2">→</span> Dates: February 16–20, 2026 (5 days)</li>
                                    <li className="flex items-start"><span className="text-[#FF8C00] mr-2">→</span> First global AI summit hosted in the Global South</li>
                                    <li className="flex items-start"><span className="text-[#FF8C00] mr-2">→</span> AI Expo: 70,000 sq.m. with 300+ exhibitors, 10 thematic pavilions</li>
                                    <li className="flex items-start"><span className="text-[#FF8C00] mr-2">→</span> Sectors covered: Healthcare, Education, Agriculture, Climate, Governance</li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* Interactive Stats Grid */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="lg:col-span-5 h-full flex flex-col justify-center"
                        >
                            <div className="grid grid-cols-2 gap-4">
                                {stats.map((stat, i) => (
                                    <TiltCard key={i} className="cursor-default">
                                        <div className="bg-sky-950/30 backdrop-blur-xl border border-white/10 p-6 rounded-2xl relative overflow-hidden group hover:border-[#FFD700]/50 hover:bg-sky-900/50 transition-colors shadow-[0_10px_30px_rgba(0,0,0,0.5)] h-full flex flex-col justify-center">
                                            {/* Bottom glowing line effect */}
                                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF8C00] to-[#FFD700] scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>

                                            <span className="text-4xl md:text-5xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-br from-[#FF8C00] to-[#FFD700] drop-shadow-[0_0_10px_rgba(255,140,0,0.3)]">
                                                {stat.num}
                                            </span>
                                            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-2 font-semibold">
                                                {stat.label}
                                            </span>
                                        </div>
                                    </TiltCard>
                                ))}
                            </div>

                            {/* Why it Matters Callout */}
                            <div className="mt-8 p-6 border border-[#00E5FF]/20 bg-[#00E5FF]/5 rounded-xl backdrop-blur-md">
                                <p className="text-[#00E5FF] text-xs font-bold uppercase tracking-widest mb-3">Why It Matters</p>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    India is uniquely positioned as a <strong className="text-white">"neutral bridge"</strong> between advanced economies and emerging markets. This summit cements India's role not just as an AI user, but as a shaper of the global AI order — one that prioritizes inclusive development over narrow national or corporate interests.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>




            </div>
        </section>
    );
}

