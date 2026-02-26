"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  mono: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export function SectionHeader({ mono, title, subtitle, light = false }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="text-center"
    >
      <span
        className={`font-mono text-xs tracking-[0.3em] uppercase ${
          light ? "text-blue-300" : "text-slate-400"
        }`}
      >
        {mono}
      </span>

      <h2
        className={`text-4xl md:text-5xl lg:text-[56px] font-bold tracking-tight leading-tight mt-3 ${
          light ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`max-w-2xl mx-auto mt-4 text-lg leading-relaxed ${
            light ? "text-slate-400" : "text-slate-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
