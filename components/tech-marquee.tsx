"use client";

import { motion } from "framer-motion";

const ROW_1 = [
  "FLUTTER", "DART", "FIREBASE", "SUPABASE", "REST API", "GRAPHQL",
  "BLOC", "RIVERPOD", "PROVIDER", "GETX", "ANIMATIONS", "HIVE",
  "FLUTTER", "DART", "FIREBASE", "SUPABASE", "REST API", "GRAPHQL",
  "BLOC", "RIVERPOD", "PROVIDER", "GETX", "ANIMATIONS", "HIVE",
  "FLUTTER", "DART", "FIREBASE", "SUPABASE", "REST API", "GRAPHQL",
  "BLOC", "RIVERPOD", "PROVIDER", "GETX", "ANIMATIONS", "HIVE",
  "FLUTTER", "DART", "FIREBASE", "SUPABASE", "REST API", "GRAPHQL",
  "BLOC", "RIVERPOD", "PROVIDER", "GETX", "ANIMATIONS", "HIVE",
];

const ROW_2 = [
  "CROSS-PLATFORM", "PERFORMANCE", "SCALABILITY", "CLEAN CODE", "CI/CD",
  "TESTING", "PIXEL-PERFECT", "RESPONSIVE", "NATIVE FEEL", "AI-POWERED",
  "CROSS-PLATFORM", "PERFORMANCE", "SCALABILITY", "CLEAN CODE", "CI/CD",
  "TESTING", "PIXEL-PERFECT", "RESPONSIVE", "NATIVE FEEL", "AI-POWERED",
  "CROSS-PLATFORM", "PERFORMANCE", "SCALABILITY", "CLEAN CODE", "CI/CD",
  "TESTING", "PIXEL-PERFECT", "RESPONSIVE", "NATIVE FEEL", "AI-POWERED",
  "CROSS-PLATFORM", "PERFORMANCE", "SCALABILITY", "CLEAN CODE", "CI/CD",
  "TESTING", "PIXEL-PERFECT", "RESPONSIVE", "NATIVE FEEL", "AI-POWERED",
];

function MarqueeItem({ text }: { text: string }) {
  return (
    <span
      className="text-5xl md:text-7xl font-light tracking-tight whitespace-nowrap mx-6 cursor-default select-none transition-all duration-300 group/text"
      style={{
        WebkitTextStroke: "1px rgba(37, 99, 235, 0.18)",
        color: "transparent",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.color = "#2563EB";
        (el.style as unknown as Record<string, string>)["WebkitTextStroke"] = "none";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.color = "transparent";
        (el.style as unknown as Record<string, string>)["WebkitTextStroke"] = "1px rgba(37, 99, 235, 0.18)";
      }}
    >
      {text}
      <span
        className="mx-6"
        style={{
          WebkitTextStroke: "1px rgba(203, 213, 225, 0.5)",
          color: "transparent",
        }}
      >
        •
      </span>
    </span>
  );
}

export function TechMarquee() {
  return (
    <section className="relative overflow-hidden py-16 md:py-20 bg-white border-y border-slate-100">
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-8"
      >
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-slate-400">
          06 — TECH STACK
        </span>
        <p className="text-slate-500 text-sm mt-2">
          The technologies we use to build world-class apps
        </p>
      </motion.div>

      {/* Row 1 — Scrolls Left */}
      <div
        className="relative overflow-hidden py-3"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="flex w-fit animate-marquee-left hover:[animation-play-state:paused]">
          {ROW_1.map((item, i) => (
            <MarqueeItem key={`r1-${i}`} text={item} />
          ))}
        </div>
      </div>

      {/* Row 2 — Scrolls Right */}
      <div
        className="relative overflow-hidden py-3 mt-2"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="flex w-fit animate-marquee-right hover:[animation-play-state:paused]">
          {ROW_2.map((item, i) => (
            <MarqueeItem key={`r2-${i}`} text={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
