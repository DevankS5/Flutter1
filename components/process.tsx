"use client";

import { motion } from "framer-motion";
import { Phone, Palette, Code2, CheckCircle, Rocket, ArrowRight } from "lucide-react";
import { SectionHeader } from "./section-header";
const steps = [
  {
    number: "01",
    icon: Phone,
    title: "Discovery Call",
    description:
      "We learn your vision and requirements to define a clear strategy, timeline, and technology roadmap.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Design",
    description:
      "We craft the right UI/UX strategy and present interactive mockups for approval before writing a single line of code.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Development",
    description:
      "Our developers turn approved designs into clean, scalable, and well-tested Flutter code with weekly deliverables.",
  },
  {
    number: "04",
    icon: CheckCircle,
    title: "Testing & QA",
    description:
      "Rigorous testing ensures your app is bug-free, performant, and works flawlessly across all devices and OS versions.",
  },
  {
    number: "05",
    icon: Rocket,
    title: "Launch",
    description:
      "We handle App Store & Play Store submission end-to-end, from metadata and screenshots to review and approval.",
  },
];

export function Process() {
  return (
    <section id="process" className="section-padding bg-[#FAFBFE] relative">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid-bg opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          mono="03 — PROCESS"
          title="Our streamlined process for building high-quality Flutter apps."
          subtitle="From first conversation to App Store launch — a workflow built for speed and quality."
        />

        {/* Desktop horizontal timeline */}
        <div className="hidden lg:flex items-start justify-between gap-4 mt-20 relative">
          {/* Connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            className="absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-blue-300 via-blue-200 to-blue-300 origin-left z-0"
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative flex flex-col items-center text-center max-w-[190px] z-10"
            >
              {/* Step circle */}
              <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-mono text-sm font-bold mb-5 shadow-lg shadow-blue-600/30 relative">
                {step.number}
                <div className="absolute inset-0 rounded-full border-2 border-blue-400/30 scale-[1.3] opacity-50" />
              </div>

              <step.icon className="w-7 h-7 text-blue-500 mb-3" />
              <h4 className="font-semibold text-slate-900 mb-2 tracking-tight">
                {step.title}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile vertical timeline */}
        <div className="lg:hidden mt-12 relative">
          <div className="absolute left-7 top-0 bottom-0 w-px bg-gradient-to-b from-blue-300 to-blue-100" />
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative flex gap-5 pl-0 mb-10 last:mb-0"
            >
              {/* Circle on line */}
              <div className="relative flex-shrink-0 w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center font-mono text-sm font-bold shadow-lg shadow-blue-600/25 z-10">
                {step.number}
              </div>
              <div className="pt-2">
                <h4 className="font-semibold text-slate-900 mb-1.5">{step.title}</h4>
                <p className="text-sm text-slate-500 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-20"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
            LET&apos;S TRANSFORM YOUR IDEA INTO REALITY
          </h3>
          <a
            href="https://cal.com/flutter-your-way/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 animate-glow-pulse"
          >
            BOOK A FREE CONSULTATION
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
