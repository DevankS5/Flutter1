"use client";

import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionHeader } from "./section-header";

const projects = [
  {
    title: "Music Discovery App",
    client: "Atoon",
    year: "2024",
    tags: ["UI/UX", "iOS & Android", "Social"],
    industry: "Social / Music",
    description: "A next-gen music discovery platform with social sharing, curated playlists, and AI-powered recommendations.",
    gradient: "from-purple-600 via-blue-600 to-indigo-700",
    visual: "♪",
  },
  {
    title: "E-Learning Platform",
    client: "Al-Hind Institute",
    year: "2024",
    tags: ["E-Learning", "Dual-Language", "EdTech"],
    industry: "Education",
    description: "Bilingual (English/Arabic) e-learning app with video lessons, quizzes, live classes, and progress tracking.",
    gradient: "from-emerald-500 via-teal-600 to-cyan-700",
    visual: "🎓",
  },
  {
    title: "AI Beauty App",
    client: "FaceMax",
    year: "2025",
    tags: ["AI", "Mobile App", "ML"],
    industry: "AI / Wellness",
    description: "AI-powered skin analysis, personalized beauty routines, and AR try-on features for the modern self-care user.",
    gradient: "from-rose-500 via-pink-600 to-fuchsia-700",
    visual: "✨",
  },
  {
    title: "Ride-Hailing App",
    client: "Ladakh Tempo",
    year: "2024",
    tags: ["Dual App", "Backend", "Real-time"],
    industry: "Transportation",
    description: "Driver + rider dual-app with real-time GPS tracking, fare estimation, payment integration, and route optimization.",
    gradient: "from-orange-500 via-amber-600 to-yellow-600",
    visual: "🚗",
  },
  {
    title: "Social Music App",
    client: "Chorum",
    year: "2025",
    tags: ["Social", "iOS & Android", "Real-time"],
    industry: "Social / Music",
    description: "A platform for musicians to collaborate, share sessions, and build a following with live streaming capabilities.",
    gradient: "from-blue-600 via-violet-600 to-purple-700",
    visual: "🎸",
  },
  {
    title: "Location Discovery",
    client: "Pinpoint",
    year: "2025",
    tags: ["Geo-Social", "Real-time Engine", "Maps"],
    industry: "Social Discovery",
    description: "Discover hidden gems, local events, and connect with nearby communities using an intelligent location engine.",
    gradient: "from-cyan-500 via-blue-600 to-indigo-700",
    visual: "📍",
  },
];

export function Portfolio() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX - 160);
    mouseY.set(e.clientY - 90);
  };

  return (
    <section
      id="projects"
      className="section-padding bg-white relative"
      onMouseMove={handleMouseMove}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          mono="04 — PORTFOLIO"
          title="Featured Projects"
          subtitle="Discover how our technology-driven solutions empower businesses to grow, scale, and delight their users."
        />

        {/* Project rows list */}
        <div className="mt-16">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative border-t border-slate-100 py-7 md:py-10 group cursor-pointer last:border-b"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Year */}
                <span className="font-mono text-xs text-slate-400 flex-shrink-0 w-14">
                  {project.year}
                </span>

                {/* Title */}
                <motion.h3
                  animate={{ x: hoveredIndex === i ? 16 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="text-2xl md:text-4xl font-light tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors duration-300 flex-1"
                >
                  {project.title}
                  <span className="ml-3 text-base font-normal text-slate-400 group-hover:text-blue-400">
                    / {project.client}
                  </span>
                </motion.h3>

                {/* Industry + Tags */}
                <div className="flex items-center gap-3 flex-wrap">
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] px-3 py-1 border border-slate-200 rounded-full text-slate-500 group-hover:border-blue-200 group-hover:text-blue-500 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                  <ExternalLink
                    className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating image preview */}
        <motion.div
          className="fixed pointer-events-none z-50 w-80 h-52 rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/20"
          style={{ x: springX, y: springY }}
          animate={{
            opacity: hoveredIndex !== null ? 1 : 0,
            scale: hoveredIndex !== null ? 1 : 0.85,
          }}
          transition={{ duration: 0.25 }}
        >
          {hoveredIndex !== null && (
            <div
              className={`w-full h-full bg-gradient-to-br ${projects[hoveredIndex].gradient} flex items-center justify-center relative`}
            >
              <span className="text-8xl select-none">{projects[hoveredIndex].visual}</span>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white font-semibold">{projects[hoveredIndex].title}</p>
                <p className="text-white/70 text-xs mt-0.5">{projects[hoveredIndex].description.slice(0, 60)}...</p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
          )}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://cal.com/flutter-your-way/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 border border-blue-200 px-6 py-3 rounded-full hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200"
          >
            See All Projects
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
