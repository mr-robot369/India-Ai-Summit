"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

const stats = [
    { label: "Countries Represented", target: 100, suffix: "+" },
    { label: "Heads of State", target: 20, suffix: "" },
    { label: "Gov. Ministers", target: 50, suffix: "+" },
    { label: "Sessions", target: 700, suffix: "+" },
    { label: "Exhibitors", target: 300, suffix: "+" },
    { label: "Total Participants", target: 500000, suffix: "+" },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });

    const value = useMotionValue(0);
    const springValue = useSpring(value, {
        damping: 30,
        stiffness: 100,
        mass: 1
    });

    useEffect(() => {
        if (inView) {
            value.set(target);
        }
    }, [inView, value, target]);

    useEffect(() => {
        return springValue.on("change", (latest) => {
            if (ref.current) {
                if (target >= 10000) {
                    ref.current.textContent = Math.round(latest).toLocaleString('en-IN') + suffix;
                } else {
                    ref.current.textContent = Math.round(latest).toString() + suffix;
                }
            }
        });
    }, [springValue, suffix, target]);

    return <span ref={ref}>0{suffix}</span>;
}

export function StatsSection() {
    return (
        <section className="relative z-20 bg-background/80 backdrop-blur-2xl border-y border-white/5 py-12 md:py-16 overflow-hidden">
            {/* Subtle ambient light */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center divide-x-0 md:divide-x divide-white/5">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="px-4"
                        >
                            <div className="text-4xl md:text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-primary to-primary/50 mb-2 drop-shadow-[0_0_15px_rgba(168,85,247,0.3)]">
                                <AnimatedNumber target={stat.target} suffix={stat.suffix} />
                            </div>
                            <div className="text-xs uppercase tracking-widest text-foreground/50 font-bold max-w-[120px] mx-auto leading-tight">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
