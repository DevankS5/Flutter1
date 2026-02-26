"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeader } from "./section-header";

const stats = [
  { value: 50, suffix: "+", label: "Projects Completed", sublabel: "Delivered Products" },
  { value: 250, suffix: "K+", label: "Followers", sublabel: "Across All Channels" },
  { value: 30, suffix: "+", label: "Happy Clients", sublabel: "Satisfied Partners" },
  { value: 4, suffix: "+", label: "Years Experience", sublabel: "Building Flutter Apps" },
];

const reasons = [
  {
    number: "01",
    title: "Blazing Fast Delivery",
    description: "We ship production-ready apps in weeks, not months. Our streamlined process means no wasted time.",
  },
  {
    number: "02",
    title: "Flutter Specialists",
    description: "100% focused on Flutter — we live and breathe Dart. Our depth of expertise shows in every pixel.",
  },
  {
    number: "03",
    title: "AI-Powered Development",
    description: "We integrate AI features natively into your app — from smart recommendations to generative capabilities.",
  },
  {
    number: "04",
    title: "Transparent Process",
    description: "Daily updates, open Figma files, shared repositories. You're always in the loop, never in the dark.",
  },
  {
    number: "05",
    title: "Post-Launch Support",
    description: "We don't disappear after launch. Ongoing maintenance, performance tuning, and feature sprints included.",
  },
  {
    number: "06",
    title: "Proven Track Record",
    description: "50+ apps across 15+ industries with 5-star reviews from founders in the US, UK, India, and beyond.",
  },
];

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export function WhyUs() {
  return (
    <section id="why-us" className="relative bg-slate-900 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Gradient orb */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-blue-600/[0.07] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] bg-blue-400/[0.05] rounded-full blur-[80px]" />
      </div>

      {/* Section divider top */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#FAFBFE] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-[#FAFBFE]" />

      <div className="relative z-10 section-padding">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            mono="02 — WHY US"
            title="Passionate developers dedicated to empowering businesses with innovative tech."
            light
          />

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 mb-20">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-extrabold text-blue-400">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-2 font-semibold text-white text-sm">{stat.label}</p>
                <p className="mt-0.5 font-mono text-xs tracking-widest text-slate-500 uppercase">
                  {stat.sublabel}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Reasons grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reasons.map((reason, i) => (
              <motion.div
                key={reason.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="glass-dark rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300 hover:bg-slate-800/60"
              >
                <span className="font-mono text-xs text-blue-400/60 tracking-widest">
                  {reason.number}
                </span>
                <h3 className="text-lg font-semibold text-white mt-2 mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
