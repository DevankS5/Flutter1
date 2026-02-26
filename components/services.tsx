"use client";

import { useRef, useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import {
  Rocket,
  Code2,
  Puzzle,
  Palette,
  Shield,
  Server,
} from "lucide-react";
import { SectionHeader } from "./section-header";

const services = [
  {
    icon: Rocket,
    title: "Startup & MVP Development",
    description:
      "Quickly validate your concept with a market-ready MVP that captures your core idea and reaches users fast. From zero to launch in weeks.",
    tags: ["Flutter", "Rapid Build", "MVPs"],
    featured: false,
  },
  {
    icon: Code2,
    title: "Full-Cycle Development",
    description:
      "End-to-end app creation: from design architecture and development to thorough testing and deployment on iOS and Android stores.",
    tags: ["iOS", "Android", "Full Stack"],
    featured: true,
  },
  {
    icon: Puzzle,
    title: "Custom Solutions",
    description:
      "Bespoke applications tailored to your unique business challenges. Whether it's complex integrations or niche workflows, we build it.",
    tags: ["Custom", "Enterprise", "API"],
    featured: false,
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Beautiful, intuitive interfaces that users love. We design with empathy — every pixel serves a purpose, every flow feels natural.",
    tags: ["Figma", "Prototyping", "Design System"],
    featured: false,
  },
  {
    icon: Shield,
    title: "App Maintenance",
    description:
      "Ongoing support, updates, and performance optimization. We keep your app healthy, secure, and ahead of platform requirements.",
    tags: ["Support", "Updates", "Performance"],
    featured: false,
  },
  {
    icon: Server,
    title: "Backend Development",
    description:
      "Scalable server infrastructure, REST & GraphQL APIs, real-time features, and database architecture built for growth.",
    tags: ["Firebase", "Supabase", "Node.js"],
    featured: false,
  },
];

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: "50%", y: "50%" });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: `${e.clientX - rect.left}px`,
      y: `${e.clientY - rect.top}px`,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden group ${className}`}
      style={
        {
          "--mouse-x": mousePos.x,
          "--mouse-y": mousePos.y,
        } as React.CSSProperties
      }
    >
      {/* Spotlight effect */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(37, 99, 235, 0.07), transparent 70%)`,
        }}
      />
      <div className="relative z-[2]">{children}</div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="section-padding bg-[#FAFBFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          mono="01 — SERVICES"
          title="Services We Provide"
          subtitle="We build robust apps through collaborative development that turns your vision into reality — fast, clean, and at scale."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <SpotlightCard
                className={`
                  h-full rounded-2xl border p-8 transition-all duration-300 cursor-default
                  hover:-translate-y-1 hover:shadow-lg
                  ${service.featured
                    ? "glass-blue border-blue-200 hover:shadow-blue-600/10 hover:border-blue-300"
                    : "bg-white border-slate-200 hover:border-blue-200 hover:shadow-blue-600/5"
                  }
                `}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                    service.featured ? "bg-blue-600" : "bg-blue-50"
                  }`}
                >
                  <service.icon
                    className={`w-7 h-7 ${
                      service.featured ? "text-white" : "text-blue-600"
                    }`}
                  />
                </div>

                {/* Featured badge */}
                {service.featured && (
                  <span className="inline-block mb-3 text-[10px] font-mono tracking-widest uppercase bg-blue-600/10 text-blue-600 px-2.5 py-1 rounded-full border border-blue-200/40">
                    Most Popular
                  </span>
                )}

                <h3 className="text-xl font-semibold text-slate-900 mb-3 leading-snug">
                  {service.title}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 bg-slate-100 text-slate-500 rounded-full border border-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-14"
        >
          <p className="text-slate-500 mb-4 text-sm">
            Need something custom? Let&apos;s talk.
          </p>
          <a
            href="https://cal.com/flutter-your-way/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-blue-600 text-white rounded-full font-semibold text-sm hover:bg-blue-700 transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/25"
          >
            Discuss Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
