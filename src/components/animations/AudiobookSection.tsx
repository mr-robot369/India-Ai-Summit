"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Disc3 } from "lucide-react";

// Real audio data mapping
const AUDIOBOOK_CHAPTERS = [
    {
        id: "overview",
        num: "00",
        title: "Overview",
        sub: "The Prelude",
        audioPath: "/audio/CHAPTER 0 OVERVIEW.mp3",
        color: "from-[#FACC15] to-[#E8521A]",
        accent: "#FACC15"
    },
    {
        id: "about",
        num: "01",
        title: "About",
        sub: "The Vision",
        audioPath: "/audio/CHAPTER 1 ABOUT.mp3",
        color: "from-[#FF8C00] to-[#E8521A]",
        accent: "#FF8C00"
    },
    {
        id: "sutras",
        num: "02",
        title: "Sutras",
        sub: "Three Pillars",
        audioPath: "/audio/CHAPTER 2 3 SUTRAS.mp3",
        color: "from-[#00E5FF] to-[#008899]",
        accent: "#00E5FF"
    },
    {
        id: "manav",
        num: "03",
        title: "M.A.N.A.V.",
        sub: "Human-Centric AI",
        audioPath: "/audio/CHAPTER 3 MANAV FRAMEWORK.mp3",
        color: "from-[#22C55E] to-[#14803C]",
        accent: "#22C55E"
    },
    {
        id: "chakras",
        num: "04",
        title: "Chakras",
        sub: "Seven Domains",
        audioPath: "/audio/CHAPTER 4 7 CHAKRAS.mp3",
        color: "from-[#FACC15] to-[#CA8A04]",
        accent: "#FACC15"
    },
    {
        id: "discussions",
        num: "05",
        title: "Discussions",
        sub: "Live Panels",
        audioPath: "/audio/CHAPTER 5.mp3",
        color: "from-[#A855F7] to-[#7E22CE]",
        accent: "#A855F7"
    },
    {
        id: "impact",
        num: "06",
        title: "Impact",
        sub: "Outcomes",
        audioPath: "/audio/CHAPTER 6 IMPACT.mp3",
        color: "from-[#EC4899] to-[#BE185D]",
        accent: "#EC4899"
    },
    {
        id: "speakers",
        num: "07",
        title: "Speakers",
        sub: "Key Voices",
        audioPath: "/audio/CHAPTER 7 SPEAKERS.mp3",
        color: "from-[#3B82F6] to-[#1D4ED8]",
        accent: "#3B82F6"
    },
    {
        id: "models",
        num: "08",
        title: "Models",
        sub: "Indian AI",
        audioPath: "/audio/CHAPTER 8 AI MODEL.mp3",
        color: "from-[#F43F5E] to-[#BE123C]",
        accent: "#F43F5E"
    },
];

// Helper to format seconds into MM:SS
const formatTime = (timeInSeconds: number) => {
    if (isNaN(timeInSeconds)) return "00:00";
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = Math.floor(timeInSeconds % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export function AudiobookSection() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isMuted, setIsMuted] = useState(false);

    // For Custom 3D Tilt Wrapper
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-300, 300], [5, -5]);
    const rotateY = useTransform(x, [-300, 300], [-5, 5]);

    const activeChapter = AUDIOBOOK_CHAPTERS[activeIndex];
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Play/Pause Effect based on state
    useEffect(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.play().catch(e => console.log("Audio play blocked by browser:", e));
            } else {
                audioRef.current.pause();
            }
        }
    }, [isPlaying, activeIndex]);

    // Handle Time Update from Audio Element
    const handleTimeUpdate = () => {
        if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
        }
    };

    // Handle Meta Data Loaded (getting duration)
    const handleLoadedMetadata = () => {
        if (audioRef.current) {
            setDuration(audioRef.current.duration);
        }
    };

    // Auto-play next track when current ends
    const handleEnded = () => {
        if (activeIndex < AUDIOBOOK_CHAPTERS.length - 1) {
            setActiveIndex(activeIndex + 1);
            setIsPlaying(true);
        } else {
            setIsPlaying(false);
            setCurrentTime(0);
        }
    };

    // Scrubbing through timeline
    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const seekTime = Number(e.target.value);
        if (audioRef.current) {
            audioRef.current.currentTime = seekTime;
            setCurrentTime(seekTime);
        }
    };

    const handlePlayPause = () => setIsPlaying(!isPlaying);

    const handleNext = () => {
        if (activeIndex < AUDIOBOOK_CHAPTERS.length - 1) {
            setActiveIndex(activeIndex + 1);
            setIsPlaying(true);
        }
    };

    const handlePrev = () => {
        if (activeIndex > 0) {
            setActiveIndex(activeIndex - 1);
            setIsPlaying(true);
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        const mouseX = e.clientX - rect.left - rect.width / 2;
        const mouseY = e.clientY - rect.top - rect.height / 2;
        x.set(mouseX);
        y.set(mouseY);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <section className="relative w-full min-h-screen bg-[#02040A] text-white flex flex-col items-center justify-center py-24 px-4 sm:px-8 font-sans overflow-hidden perspective-[1500px]">
            {/* Ambient Background Glow */}
            <div
                className="absolute inset-0 z-0 pointer-events-none transition-colors duration-1000 opacity-20 mix-blend-screen blur-[120px]"
                style={{ background: `radial-gradient(circle at 75% 50%, ${activeChapter.accent}, transparent 60%)` }}
            ></div>

            {/* Hidden Audio Element */}
            <audio
                ref={audioRef}
                src={activeChapter.audioPath}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={handleEnded}
            />

            {/* 3D Tilt Wrapper */}
            <motion.div
                className="max-w-[1200px] w-full relative z-10 flex flex-col-reverse lg:flex-row gap-0 rounded-[2.5rem] bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden [transform-style:preserve-3d]"
                style={{ rotateX, rotateY }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                {/* LEFT: Chapter List */}
                <div className="w-full lg:w-5/12 flex flex-col justify-start p-6 sm:p-8 md:p-10 border-t lg:border-t-0 lg:border-r border-white/10 relative z-20 bg-[#0A0D14]/50">
                    <div className="mb-6 lg:mb-8">
                        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-bold mb-2">
                            Immersive Audio Experience
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-serif font-black tracking-tight">
                            Select <em className="not-italic !font-serif opacity-90 transition-colors duration-500" style={{ color: activeChapter.accent }}>Chapter</em>
                        </h2>
                    </div>

                    <div className="flex flex-col gap-2 relative max-h-[250px] md:max-h-[350px] lg:max-h-[450px] overflow-y-auto pr-4 no-scrollbar [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
                        {AUDIOBOOK_CHAPTERS.map((chap, idx) => {
                            const isActive = idx === activeIndex;
                            return (
                                <button
                                    key={chap.id}
                                    onClick={() => {
                                        setActiveIndex(idx);
                                        setIsPlaying(true);
                                    }}
                                    className={`group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${isActive
                                        ? "bg-white/10 border-white/20 shadow-[0_10px_30px_rgba(0,0,0,0.3)] scale-100"
                                        : "bg-transparent border-transparent hover:bg-white/5 hover:border-white/10 scale-[0.98] opacity-60 hover:opacity-100"
                                        }`}
                                    style={isActive ? { boxShadow: `inset 0 0 20px ${chap.accent}20, 0 10px 30px rgba(0,0,0,0.3)` } : {}}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-inner ${isActive ? 'text-white' : 'bg-white/5 text-white/40 group-hover:bg-white/10'}`} style={isActive ? { backgroundImage: `linear-gradient(to bottom right, ${chap.accent}, transparent)` } : {}}>
                                            {chap.num}
                                        </div>
                                        <div className="text-left">
                                            <h4 className={`font-black tracking-wide text-lg transition-colors ${isActive ? 'text-white' : 'text-white/70 group-hover:text-white'}`}>
                                                {chap.title}
                                            </h4>
                                            <p className={`text-[10px] uppercase tracking-widest font-bold mt-0.5 transition-colors ${isActive ? 'text-white/80' : 'text-[#FF8C00]'}`} style={isActive ? { color: chap.accent } : {}}>
                                                {chap.sub}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Active Track Audio Visualizer (Left Panel) */}
                                    {isActive && isPlaying && (
                                        <div className="flex items-end gap-[3px] h-4">
                                            <motion.div animate={{ height: [4, 12, 4] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1 rounded-full opacity-80" style={{ backgroundColor: chap.accent }}></motion.div>
                                            <motion.div animate={{ height: [8, 16, 8] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1 rounded-full opacity-80" style={{ backgroundColor: chap.accent }}></motion.div>
                                            <motion.div animate={{ height: [6, 10, 6] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1 rounded-full opacity-80" style={{ backgroundColor: chap.accent }}></motion.div>
                                        </div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* RIGHT: Player Interface */}
                <div className="w-full lg:w-7/12 flex items-center justify-center p-6 sm:p-8 md:p-14 relative overflow-hidden bg-gradient-to-br from-[#0C0D0F] to-[#02040A]">

                    {/* Visualizer Background (Right Panel) */}
                    <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-20">
                        <div className="flex items-end gap-2 h-32 md:h-48 w-full px-12 blur-[2px]">
                            {Array.from({ length: 12 }).map((_, i) => (
                                <motion.div
                                    key={i}
                                    animate={isPlaying ? {
                                        height: [
                                            Math.random() * 40 + 20,
                                            Math.random() * 100 + 50,
                                            Math.random() * 40 + 20
                                        ]
                                    } : { height: 10 }}
                                    transition={{
                                        repeat: Infinity,
                                        duration: Math.random() * 0.5 + 0.5,
                                        ease: "easeInOut"
                                    }}
                                    className="flex-1 rounded-t-lg transition-all duration-300"
                                    style={{ backgroundColor: activeChapter.accent }}
                                ></motion.div>
                            ))}
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeChapter.id}
                            initial={{ opacity: 0, scale: 0.9, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.9, x: -20 }}
                            transition={{ type: "spring", bounce: 0.4, duration: 0.8 }}
                            className="w-full max-w-[500px] relative z-10 flex flex-col [transform-style:preserve-3d]"
                        >

                            <div className="mb-12 relative z-10 [transform:translateZ(40px)]">
                                <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold tracking-[0.2em] uppercase mb-6 shadow-lg backdrop-blur-md" style={{ color: activeChapter.accent }}>
                                    Now Playing: Chapter {activeChapter.num}
                                </span>
                                <h3 className="text-3xl sm:text-5xl lg:text-6xl font-black mb-3 text-white drop-shadow-2xl leading-tight">
                                    {activeChapter.title}
                                </h3>
                                <p className="text-lg text-white/50 tracking-wide font-light">
                                    {activeChapter.sub}
                                </p>
                            </div>

                            <div className="relative z-10 bg-[#0C0D0F]/60 backdrop-blur-2xl p-6 md:p-8 rounded-[2rem] border border-white/5 shadow-2xl [transform:translateZ(50px)]">
                                {/* Timeline Progress Bar */}
                                <div className="mb-8">
                                    <div className="relative h-2 w-full bg-white/10 rounded-full md:mb-3 group cursor-pointer overflow-visible">
                                        <input
                                            type="range"
                                            min="0"
                                            max={duration || 100}
                                            value={currentTime}
                                            onChange={handleSeek}
                                            className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer z-20"
                                        />
                                        <div
                                            className="absolute top-0 left-0 h-full rounded-full transition-all ease-linear shadow-[0_0_15px_currentColor]"
                                            style={{ width: `${progressPercentage}%`, backgroundColor: activeChapter.accent, color: activeChapter.accent }}
                                        ></div>
                                        {/* Scrubber Dot */}
                                        <div
                                            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full transition-shadow duration-300 shadow-[0_0_15px_white] z-10 pointer-events-none scale-0 group-hover:scale-100"
                                            style={{ left: `calc(${progressPercentage}% - 8px)` }}
                                        ></div>
                                    </div>

                                    <div className="flex justify-between text-[11px] font-mono text-white/50 font-medium">
                                        <span>{formatTime(currentTime)}</span>
                                        <span>{formatTime(duration)}</span>
                                    </div>
                                </div>

                                {/* Custom Controls */}
                                <div className="flex items-center justify-between">
                                    <button onClick={toggleMute} className="text-white/40 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
                                        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                    </button>

                                    <div className="flex items-center gap-6 md:gap-8">
                                        <button
                                            onClick={handlePrev}
                                            disabled={activeIndex === 0}
                                            className="text-white/60 hover:text-white disabled:opacity-20 transition-all hover:scale-110 active:scale-95"
                                        >
                                            <SkipBack size={26} />
                                        </button>

                                        <button
                                            onClick={handlePlayPause}
                                            className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-white shadow-[0_0_40px_rgba(255,140,0,0.2)] hover:scale-110 active:scale-95 transition-all text-black relative"
                                            style={{ background: activeChapter.accent, boxShadow: `0 0 40px ${activeChapter.accent}60` }}
                                        >
                                            {/* Rotating ring around play button when playing */}
                                            {isPlaying && (
                                                <motion.div
                                                    animate={{ rotate: 360 }}
                                                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                                                    className="absolute inset-[-4px] rounded-full border-t-2 border-r-2 border-white/50"
                                                ></motion.div>
                                            )}
                                            {isPlaying ? <Pause size={30} fill="currentColor" /> : <Play size={30} fill="currentColor" className="ml-1.5" />}
                                        </button>

                                        <button
                                            onClick={handleNext}
                                            disabled={activeIndex === AUDIOBOOK_CHAPTERS.length - 1}
                                            className="text-white/60 hover:text-white disabled:opacity-20 transition-all hover:scale-110 active:scale-95"
                                        >
                                            <SkipForward size={26} />
                                        </button>
                                    </div>

                                    <div className="w-10"></div> {/* Spacer for perfect symmetry */}
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>
        </section>
    );
}
