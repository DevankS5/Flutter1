"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { WavesBackground } from "./waves-background";

const HEADLINE_WORDS = [
  { text: "STOP", color: "text-slate-900" },
  { text: "PLANNING.", color: "text-slate-900" },
  { text: "START", color: "text-slate-900" },
  { text: "LAUNCHING.", color: "text-slate-900" },
  { text: "WE", color: "text-slate-900" },
  { text: "BUILD", color: "text-slate-900" },
  { text: "APPS", color: "text-slate-900" },
  { text: "THAT", color: "text-blue-600" },
  { text: "GO", color: "text-blue-600" },
  { text: "LIVE", color: "text-blue-600" },
  { text: "FAST", color: "text-blue-600" },
];

const PHONE_CARDS = [
  { label: "Conversions +240%", gradient: "from-blue-400 to-blue-600", delay: 0 },
  { label: "Users 120K+", gradient: "from-indigo-400 to-blue-600", delay: 0.3 },
  { label: "Rating 4.9★", gradient: "from-blue-500 to-cyan-500", delay: 0.6 },
  { label: "Retention 92%", gradient: "from-violet-400 to-blue-500", delay: 0.15 },
  { label: "Revenue 3x", gradient: "from-blue-400 to-indigo-600", delay: 0.45 },
];

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.88]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Animated Wave Background */}
      <div className="absolute inset-0 z-0 opacity-50">
        <WavesBackground />
      </div>

      {/* Radial gradient overlays */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-radial from-blue-100/40 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gradient-radial from-blue-50/50 via-transparent to-transparent rounded-full blur-2xl" />
      </div>

      {/* Subtle dot grid */}
      <div className="absolute inset-0 z-[1] dot-grid-bg opacity-30 pointer-events-none" />

      {/* Gradient fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-48 z-[2] bg-gradient-to-b from-transparent to-[#FAFBFE]" />

      {/* Main content */}
      <motion.div
        style={{ opacity: contentOpacity, scale: contentScale, y: contentY }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-20 flex flex-col items-center"
      >
        {/* Badge pill */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/60 text-blue-600 font-mono text-xs tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Flutter App Development Agency
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="text-center font-extrabold leading-[0.92] tracking-tight text-[44px] sm:text-[56px] md:text-[72px] lg:text-[88px] xl:text-[96px] mb-8">
          {/* Line 1: STOP PLANNING */}
          <span className="flex flex-wrap justify-center gap-x-[0.25em] mb-[0.05em]">
            {["STOP", "PLANNING."].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="text-slate-900 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </span>

          {/* Line 2: START LAUNCHING */}
          <span className="flex flex-wrap justify-center gap-x-[0.25em] mb-[0.05em]">
            {["START", "LAUNCHING."].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.5, delay: 0.44 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="text-slate-900 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </span>

          {/* Line 3: WE BUILD APPS */}
          <span className="flex flex-wrap justify-center gap-x-[0.25em] mb-[0.05em]">
            {["WE", "BUILD", "APPS"].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.5, delay: 0.58 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="text-slate-900 inline-block"
              >
                {word}
              </motion.span>
            ))}
          </span>

          {/* Line 4: THAT GO LIVE FAST — Blue glow */}
          <span className="flex flex-wrap justify-center gap-x-[0.25em]">
            {["THAT", "GO", "LIVE", "FAST"].map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.5, delay: 0.72 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="text-blue-600 inline-block"
                style={{
                  textShadow: "0 0 80px rgba(37,99,235,0.3), 0 0 40px rgba(37,99,235,0.15)",
                }}
              >
                {word}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="max-w-2xl mx-auto text-center text-lg md:text-xl text-slate-500 leading-relaxed mb-10"
        >
          We craft AI-powered Flutter apps that help startups and SMEs move faster and grow smarter.
          From idea to App Store in weeks, not months.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.05 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.a
            href="https://cal.com/flutter-your-way/30min"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, boxShadow: "0 20px 50px rgba(37,99,235,0.35)" }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold text-base shadow-lg shadow-blue-600/25 hover:bg-blue-700 transition-all duration-300 animate-glow-pulse"
          >
            GET A FREE QUOTE
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-2 px-8 py-4 border border-slate-200 text-slate-700 rounded-full font-semibold text-base hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300"
          >
            <Play className="w-4 h-4 fill-current" />
            VIEW PORTFOLIO
          </motion.a>
        </motion.div>

        {/* Phone Mockup Grid */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex items-end justify-center gap-3 md:gap-4 w-full max-w-4xl"
        >
          {PHONE_CARDS.map((card, i) => (
            <PhoneMockup key={i} card={card} index={i} />
          ))}
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-slate-400"
        >
          <span className="flex items-center gap-2">
            <span className="w-4 h-px bg-slate-300" />
            50+ Apps Delivered
            <span className="w-4 h-px bg-slate-300" />
          </span>
          <span className="flex items-center gap-2">
            30+ Happy Clients
          </span>
          <span className="flex items-center gap-2">
            4.9★ Average Rating
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-blue-400/60 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function PhoneMockup({
  card,
  index,
}: {
  card: { label: string; gradient: string; delay: number };
  index: number;
}) {
  const isCenter = index === 2;
  const sideOffset = Math.abs(index - 2);

  return (
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration: 3.5 + sideOffset * 0.5,
        repeat: Infinity,
        delay: card.delay,
        ease: "easeInOut",
      }}
      whileHover={{ y: -12, transition: { duration: 0.3 } }}
      className={`
        relative flex-shrink-0 rounded-[2rem] border border-slate-200/80 bg-white/60 backdrop-blur-md
        shadow-xl shadow-slate-900/5 overflow-hidden
        transition-all duration-500 hover:shadow-2xl hover:shadow-blue-600/10
        ${isCenter
          ? "w-[100px] sm:w-[130px] md:w-[160px] h-[180px] sm:h-[230px] md:h-[290px] z-10 scale-105"
          : sideOffset === 1
          ? "w-[90px] sm:w-[115px] md:w-[140px] h-[160px] sm:h-[205px] md:h-[255px]"
          : "hidden sm:block w-[80px] sm:w-[100px] md:w-[120px] h-[145px] sm:h-[185px] md:h-[225px] opacity-80"
        }
        ${index < 2 ? (sideOffset === 2 ? "-rotate-6" : "-rotate-2") : index > 2 ? (sideOffset === 2 ? "rotate-6" : "rotate-2") : ""}
      `}
    >
      {/* Phone content */}
      <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-90`} />

      {/* Phone header */}
      <div className="absolute top-3 left-0 right-0 flex justify-center">
        <div className="w-16 h-4 rounded-full bg-black opacity-20" />
      </div>

      {/* App UI mockup content */}
      <div className="absolute inset-0 flex flex-col justify-end p-3">
        {/* Fake UI bars */}
        <div className="space-y-1.5 mb-3">
          <div className="h-1.5 rounded-full bg-white/30 w-4/5" />
          <div className="h-1.5 rounded-full bg-white/20 w-3/5" />
          <div className="h-1.5 rounded-full bg-white/25 w-2/3" />
        </div>

        {/* Stat label */}
        <div className="glass-dark rounded-xl px-2.5 py-1.5">
          <p className="text-white text-[9px] font-mono font-medium tracking-wide">
            {card.label}
          </p>
        </div>
      </div>

      {/* Shine overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none" />
    </motion.div>
  );
}
