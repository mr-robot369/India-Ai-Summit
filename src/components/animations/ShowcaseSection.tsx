"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const discussions = [
    {
        id: "health",
        icon: "🫀",
        label: "Health",
        topic: "AI for Health",
        title: "Enhancing Diagnostics & Treatment Across India",
        desc: "Sessions explored how AI early-detection tools are transforming India's healthcare landscape — from tuberculosis screening in rural clinics to cancer detection in urban hospitals. Key demonstrations included AI diagnostic tools showing near-specialist-level accuracy at a fraction of the cost.",
        points: [
            "AI tools for early-stage TB and cancer detection deployed at PHCs",
            "Telemedicine AI connecting specialists to remote patients",
            "Drug discovery acceleration through AI-protein modeling",
            "Maternal and child health AI monitoring for ASHA workers"
        ]
    },
    {
        id: "agri",
        icon: "🌾",
        label: "Agriculture",
        topic: "AI in Agriculture",
        title: "Smart Farming Advisory for 140 Million Farmers",
        desc: "Smart farming advisory systems are improving sowing decisions, pest management, and yield outcomes across India's diverse agro-climatic zones. Sessions highlighted real deployments reporting 30–50% crop yield increases in Andhra Pradesh and MP using AI advisories delivered via simple voice calls.",
        points: [
            "AI-powered Kisan helplines providing voice-based crop guidance",
            "Satellite + AI for real-time soil moisture and crop health monitoring",
            "Market price prediction AI helping farmers sell at optimal times",
            "Climate-resilient crop recommendation systems"
        ]
    },
    {
        id: "edu",
        icon: "📚",
        label: "Education",
        topic: "AI in Education",
        title: "YUVAi & AI Curriculum Integration",
        desc: "India's YUVAi (Youth for Utthan and Vikas with AI) initiative was spotlighted alongside debates on integrating AI into the national curriculum. Sessions addressed how AI personalized learning can bridge the teacher shortage gap while ensuring quality education reaches government schools in every district.",
        points: [
            "YUVAi skilling program reaching millions of young Indians",
            "AI tutors adapting content to each student's pace and language",
            "NCERT's draft AI curriculum framework for schools",
            "AI accessibility tools for students with disabilities"
        ]
    },
    {
        id: "climate",
        icon: "🌍",
        label: "Climate",
        topic: "AI for Climate & Environment",
        title: "Building Climate-Resilient Systems with AI",
        desc: "With India highly vulnerable to climate change, sessions focused on how AI is becoming critical infrastructure for climate resilience — from enhanced monsoon forecasting to grid-level renewable energy optimization and disaster early-warning systems.",
        points: [
            "AI weather models improving flood and cyclone early warnings",
            "Smart grid AI optimizing India's renewable energy mix",
            "AI-powered deforestation and water stress monitoring",
            "Climate finance AI matching projects with green investors"
        ]
    },
    {
        id: "policy",
        icon: "⚖️",
        label: "Policy",
        topic: "Policy & Governance",
        title: "Frameworks for Responsible AI Governance",
        desc: "High-level policy sessions tackled data protection, digital sovereignty, and ethics — including the challenges of generative AI safety, regulatory coordination between nations, and ensuring AI governance reflects Global South interests alongside developed nation priorities.",
        points: [
            "Draft principles for India's national AI regulatory framework",
            "Generative AI safety: deepfakes, misinformation, data privacy",
            "Cross-border data flows and digital sovereignty",
            "New Delhi Declaration — a pledge for responsible AI endorsed by 89 countries"
        ]
    },
    {
        id: "inclusion",
        icon: "🗣️",
        label: "Inclusion",
        topic: "Inclusiveness & Languages",
        title: "BHASHINI & AI for Social Equity",
        desc: "India's linguistic diversity — 22 scheduled languages and hundreds of dialects — was framed as an asset, not a challenge. Sessions spotlighted the BHASHINI translation platform and vernacular AI tools enabling millions of non-English speakers to access government services, healthcare, and education through AI.",
        points: [
            "BHASHINI: Real-time translation across 22 Indian languages",
            "Voice AI for non-literate users in agriculture and healthcare",
            "AI tools addressing gender gaps in digital access",
            "AI for persons with disabilities: screen readers, sign language AI"
        ]
    },
    {
        id: "global",
        icon: "🌐",
        label: "Global Coop.",
        topic: "Global Cooperation",
        title: "Multilateral AI Initiatives & the New Delhi Declaration",
        desc: "Ministerial sessions aligned international AI standards and cooperation frameworks. 89 countries endorsed the New Delhi Declaration on AI for Impact. India also launched the Pax Silica coalition and workforce readiness programs as part of its vision of \"Non-Aligned AI\" — building bridges between competing global AI powers.",
        points: [
            "New Delhi Declaration: 89 nations pledging responsible, inclusive AI",
            "GPAI (Global Partnership on AI) council sessions",
            "Bilateral AI cooperation MoUs with 20+ nations",
            "India proposing permanent Global South AI governance voice"
        ]
    }
];

const impacts = [
    {
        id: "econ",
        label: "Economic Growth",
        color: "from-primary to-fuchsia-500",
        metrics: [
            { v: "$280B", k: "AI Sector Revenue (2025 Forecast)", d: "India's AI sector is forecast to reach ~US$280 billion in annual revenues, cementing its position as a global AI powerhouse and top destination for AI investment." },
            { v: "₹1.5L Cr", k: "Microsoft Investment Commitment", d: "Microsoft announced ₹1.5 lakh crore in new data centres and AI infrastructure projects in India — one of the largest single-company AI commitments in the Global South." },
            { v: "₹2.9L Cr", k: "Amazon Investment Commitment", d: "Amazon pledged ₹2.9 lakh crore in AI and cloud expansion in India, creating hundreds of thousands of direct and indirect jobs across the country." },
            { v: "₹1.25L Cr", k: "Google Investment Commitment", d: "Google committed ₹1.25 lakh crore in India AI and digital infrastructure, including expanded data centre capacity and AI research partnerships with IITs." },
            { v: "Trillions", k: "Total Investment Announced", d: "Combined investment commitments from global tech firms across the summit ran into trillions of rupees — transforming India's AI infrastructure landscape in a single week." },
            { v: "Top Hub", k: "India as Global AI Investment Destination", d: "The summit consolidated India's position as the world's most attractive AI investment destination for emerging market-focused tech strategies." }
        ]
    },
    {
        id: "partner",
        label: "Global Partnerships",
        color: "from-green-500 to-emerald-400",
        metrics: [
            { v: "89", k: "Countries Endorsed New Delhi Declaration", d: "The New Delhi Declaration on AI for Impact was endorsed by 89 nations — a historic multilateral pledge for responsible, inclusive AI development prioritizing the Global South." },
            { v: "Pax Silica", k: "Coalition for AI Cooperation", d: "India launched the Pax Silica coalition — an international partnership framework for sovereign AI development, shared compute, and workforce readiness across developing nations." },
            { v: "20+", k: "Bilateral AI MoUs Signed", d: "India signed AI cooperation agreements with 20+ nations on data sharing, AI safety research, talent exchange, and joint development of AI for development applications." },
            { v: "Neutral Bridge", k: "India's Strategic AI Positioning", d: "Analysis confirms the summit cements India's role as a \"neutral bridge\" between advanced economies and emerging markets — a unique and powerful position in global AI geopolitics." },
            { v: "GPAI", k: "Global Partnership on AI Leadership", d: "India took a leadership role in the Global Partnership on AI, hosting ministerial councils and setting agenda priorities that reflect developing world AI needs alongside G7 perspectives." },
            { v: "Workforce", k: "Global AI Readiness Programs", d: "India launched international AI workforce readiness programs, exporting its skilling model to partner nations seeking to build domestic AI talent pipelines." }
        ]
    },
    {
        id: "infra",
        label: "Infrastructure",
        color: "from-teal-400 to-cyan-500",
        metrics: [
            { v: "20,000", k: "New GPUs Added (IndiaAI Mission)", d: "India announced addition of 20,000 new GPUs immediately under the IndiaAI mission, as part of a roadmap toward 100,000 GPUs — democratizing compute access for startups and researchers." },
            { v: "100K GPU", k: "Target National Compute Capacity", d: "The IndiaAI Compute Portal roadmap targets 100,000 GPU-equivalents accessible to Indian developers at subsidized rates — matching or exceeding the compute access of many developed nations." },
            { v: "7,400+", k: "Datasets on AIKosh Platform", d: "The AIKosh open data platform was expanded to 7,400+ datasets spanning agriculture, healthcare, government, and language — the world's largest open Indian-language dataset repository." },
            { v: "IndiaAI", k: "Compute Portal for Startups", d: "The IndiaAI Compute Portal provides affordable GPU access to startups and researchers across India — leveling the playing field with well-funded global AI labs." },
            { v: "10 Pavilions", k: "AI Expo Thematic Pavilions", d: "The 70,000 sq.m. AI Expo featured 10 thematic pavilions demonstrating AI in healthcare, education, agriculture, sustainability, defence, governance, and more across all five summit days." },
            { v: "Sovereign", k: "Indigenous AI Infrastructure Strategy", d: "India articulated a clear sovereign AI infrastructure strategy — homegrown chips, domestic cloud, indigenous models — reducing dependency on foreign AI supply chains." }
        ]
    },
    {
        id: "social",
        label: "Social Benefit",
        color: "from-orange-500 to-amber-500",
        metrics: [
            { v: "30–50%", k: "Crop Yield Increase via AI Advisories", d: "AI agricultural advisory apps demonstrated in Andhra Pradesh and MP are reporting 30–50% crop yield increases — translating AI from conference rooms to farmer fields." },
            { v: "Millions", k: "Farmers Reached via AI Helplines", d: "AI chatbots on farmers' helplines and multilingual voice assistants are already reaching millions of farmers — providing crop guidance, market prices, and weather advisories in local languages." },
            { v: "22 Languages", k: "BHASHINI Translation Platform", d: "India's BHASHINI platform, covering 22 scheduled languages, was scaled up — enabling AI services to reach 500M+ non-English-speaking Indians across every state and union territory." },
            { v: "Casebooks", k: "AI Use-Case Compendia Published", d: "The government launched Knowledge Compendia — comprehensive casebooks of proven AI use-cases in Health, Energy, Education, Agriculture, Gender Empowerment, and Disabilities." },
            { v: "YUVAi", k: "Youth AI Skilling Initiative", d: "India's YUVAi program for youth AI literacy was scaled nationally, targeting millions of young Indians — building the next generation of AI creators, not just AI consumers." },
            { v: "Accessible", k: "AI for Persons with Disabilities", d: "Dedicated sessions and demonstrations showcased AI tools for visual impairment, hearing loss, speech difficulties, and mobility challenges — making digital India accessible to all." }
        ]
    }
];

const speakers = [
    { init: "NM", name: "Narendra Modi", role: "Prime Minister of India", quote: "Artificial intelligence marks a transformative chapter in human history. India is not just a part of the AI revolution, but is leading and shaping it.", ctx: "Inaugural Keynote Address", bg: "from-orange-500 to-amber-500" },
    { init: "SP", name: "Sundar Pichai", role: "CEO, Google & Alphabet", quote: "AI can improve billions of lives and solve some of the hardest problems in science… The best outcomes of AI are not guaranteed. We must pursue AI boldly, approach it responsibly, and work together.", ctx: "AI Leadership Panel", bg: "from-blue-500 to-green-500" },
    { init: "SA", name: "Sam Altman", role: "CEO, OpenAI", quote: "This will be one of the biggest markets for AI in the world… India will have a huge amount of influence.", ctx: "Global AI Markets Keynote", bg: "from-neutral-800 to-neutral-600" },
    { init: "DH", name: "Demis Hassabis", role: "CEO, Google DeepMind", quote: "It is a huge honor to be here today… gatherings have moved beyond optional discussions to becoming essential for the safe and collaborative development of AI.", ctx: "AI Safety & Collaboration Forum", bg: "from-blue-700 to-sky-700" },
    { init: "SN", name: "Shantanu Narayen", role: "CEO, Adobe", quote: "Given the number of people who use AI in India… I think the leadership that India can play… [we must ensure] provenance so that people can know what is real and what's fake.", ctx: "Responsible AI & Content Integrity Panel", bg: "from-red-600 to-red-800" },
    { init: "NN", name: "Nandan Nilekani", role: "Co-Founder, Infosys · Aadhaar Architect", quote: "Aadhaar proved India can build digital public infrastructure for 1.4 billion. Now we must build an AI Stack — open, inclusive, and sovereign. Not to follow Silicon Valley's script, but to write our own.", ctx: "Digital Public AI Infrastructure Session", bg: "from-green-800 to-emerald-900" }
];

export function ShowcaseSection() {
    const [activeDiscussion, setActiveDiscussion] = useState(discussions[0]);
    const [activeImpact, setActiveImpact] = useState(impacts[0]);

    return (
        <section className="bg-background relative py-32 overflow-hidden">

            {/* Background Gradients */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-[120px] pointer-events-none translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto px-6 md:px-12">

                {/* DISCUSSIONS MAP */}
                <div id="discussions" className="mb-40">
                    <div className="flex items-center gap-4 text-xs tracking-[0.3em] uppercase text-primary font-semibold mb-8">
                        <div className="w-8 h-[1px] bg-primary"></div>
                        04 &bull; Discussions
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.1] mb-6">
                        Key <span className="text-primary italic font-serif font-light">Summit Dialogues</span>
                    </h2>
                    <p className="text-lg text-foreground/70 font-light max-w-2xl leading-relaxed mb-16">
                        Over five days, 700+ sessions covered every dimension of AI's impact. Here are the central discussion tracks that shaped the summit's outcomes.
                    </p>

                    <div className="flex gap-2 p-2 rounded-2xl bg-white/5 border border-white/10 overflow-x-auto no-scrollbar mb-12">
                        {discussions.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveDiscussion(tab)}
                                className={`relative px-6 py-3 rounded-xl text-sm font-semibold tracking-wide transition-colors whitespace-nowrap ${activeDiscussion.id === tab.id ? "text-primary-foreground" : "text-foreground/60 hover:text-foreground/90 hover:bg-white/5"
                                    }`}
                            >
                                {activeDiscussion.id === tab.id && (
                                    <motion.div
                                        layoutId="activeDiscussionTab"
                                        className="absolute inset-0 bg-primary rounded-xl"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10 flex items-center gap-2">
                                    <span className="text-lg">{tab.icon}</span> {tab.label}
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="glass p-8 md:p-12 rounded-3xl border border-white/10 relative overflow-hidden min-h-[400px]">
                        {/* Large faded icon background */}
                        <div className="absolute -right-20 -bottom-20 text-[20vw] opacity-5 pointer-events-none select-none">
                            {activeDiscussion.icon}
                        </div>

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeDiscussion.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="max-w-3xl relative z-10"
                            >
                                <div className="text-xs tracking-widest uppercase text-primary font-bold mb-4">
                                    {activeDiscussion.topic}
                                </div>
                                <h3 className="text-3xl lg:text-4xl font-serif mb-6 text-foreground drop-shadow-md">
                                    {activeDiscussion.title}
                                </h3>
                                <p className="text-lg text-foreground/70 font-light leading-relaxed mb-8">
                                    {activeDiscussion.desc}
                                </p>
                                <ul className="space-y-4">
                                    {activeDiscussion.points.map((point, i) => (
                                        <li key={i} className="flex gap-4 text-foreground/80 font-light">
                                            <span className="text-primary mt-1">▸</span> {point}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>


                {/* IMPACT METRICS */}
                <div id="impact" className="mb-40">
                    <div className="flex items-center gap-4 text-xs tracking-[0.3em] uppercase text-primary font-semibold mb-8">
                        <div className="w-8 h-[1px] bg-primary"></div>
                        05 &bull; Impact
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.1] mb-6">
                        Summit <span className="text-primary italic font-serif font-light">Impact & Outcomes</span>
                    </h2>
                    <p className="text-lg text-foreground/70 font-light max-w-2xl leading-relaxed mb-16">
                        From trillion-rupee investment announcements to landmark international declarations, the summit produced tangible, measurable outcomes across economy, partnerships, infrastructure, and social good.
                    </p>

                    <div className="flex flex-wrap gap-4 mb-12">
                        {impacts.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveImpact(tab)}
                                className={`px-6 py-3 rounded-full text-sm font-semibold tracking-widest uppercase transition-all border ${activeImpact.id === tab.id
                                        ? "bg-primary border-primary text-primary-foreground shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                                        : "bg-white/5 border-white/10 text-foreground/60 hover:text-foreground hover:bg-white/10 hover:border-white/20"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeImpact.id}
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.02 }}
                            transition={{ duration: 0.4 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {activeImpact.metrics.map((metric, i) => (
                                <div key={i} className="glass p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                                    <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${activeImpact.color}`}></div>

                                    <div className={`text-4xl lg:text-5xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r ${activeImpact.color}`}>
                                        {metric.v}
                                    </div>
                                    <h4 className="text-sm font-bold tracking-widest uppercase text-foreground/90 mb-4 leading-relaxed">
                                        {metric.k}
                                    </h4>
                                    <p className="text-sm text-foreground/60 font-light leading-relaxed">
                                        {metric.d}
                                    </p>

                                    <div className={`absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-r ${activeImpact.color} opacity-10 blur-[40px] group-hover:opacity-20 transition-opacity`}></div>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>


                {/* SPEAKERS & QUOTES */}
                <div id="speakers">
                    <div className="flex items-center gap-4 text-xs tracking-[0.3em] uppercase text-primary font-semibold mb-8">
                        <div className="w-8 h-[1px] bg-primary"></div>
                        06 &bull; Speakers & Quotes
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.1] mb-6">
                        Voices That <span className="text-primary italic font-serif font-light">Shaped the Summit</span>
                    </h2>
                    <p className="text-lg text-foreground/70 font-light max-w-2xl leading-relaxed mb-16">
                        World leaders, AI visionaries, and industry pioneers gathered. These are the quotes that captured the summit's spirit and will define India's AI decade.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {speakers.map((spk, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="glass border border-white/10 rounded-3xl overflow-hidden group hover:border-primary/30 transition-colors"
                            >
                                <div className="p-6 border-b border-white/5 bg-white/[0.02] flex items-center gap-4">
                                    <div className={`w-14 h-14 rounded-full flex items-center justify-center font-serif text-xl font-bold text-white shadow-inner bg-gradient-to-br ${spk.bg} relative`}>
                                        {/* Ring highlight */}
                                        <div className="absolute inset-[-4px] rounded-full border border-white/20"></div>
                                        {spk.init}
                                    </div>
                                    <div>
                                        <h3 className="font-serif text-lg font-bold text-foreground">
                                            {spk.name}
                                        </h3>
                                        <div className="text-xs text-primary font-medium tracking-wide">
                                            {spk.role}
                                        </div>
                                    </div>
                                </div>

                                <div className="p-8 relative">
                                    <div className="absolute top-4 left-6 text-6xl font-serif text-primary/10 leading-none">"</div>
                                    <p className="text-sm md:text-base font-serif italic text-foreground/80 leading-relaxed relative z-10 pt-2">
                                        {spk.quote}
                                    </p>
                                    <cite className="block mt-6 text-[10px] tracking-[0.2em] uppercase text-foreground/50 font-mono font-semibold">
                                        {spk.ctx}
                                    </cite>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}
