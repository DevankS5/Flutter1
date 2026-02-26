"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Zap } from "lucide-react";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";

const plans = {
  "new-app": [
    {
      name: "Frontend Development",
      subtitle: "Basic App Package",
      price: "799",
      badge: null,
      features: [
        "Flutter UI implementation",
        "Up to 10 screens",
        "Basic animations & transitions",
        "Responsive design (iOS & Android)",
        "Source code delivery",
        "1 round of revisions",
        "14-day delivery",
      ],
    },
    {
      name: "MVP Development",
      subtitle: "Complete Starter Package",
      price: "2,499",
      badge: "Recommended",
      features: [
        "Everything in Frontend",
        "Backend API development",
        "Firebase / Supabase integration",
        "User auth & profiles",
        "Push notifications",
        "App Store submission (both stores)",
        "3 months post-launch support",
        "30-day delivery",
      ],
    },
    {
      name: "Full-Cycle Development",
      subtitle: "Everything You Need",
      price: "4,499",
      badge: null,
      features: [
        "Everything in MVP",
        "Custom UI/UX design (Figma)",
        "Advanced AI/ML features",
        "Payment gateway integration",
        "Admin dashboard",
        "Real-time features (chat, live)",
        "CI/CD pipeline setup",
        "6 months post-launch support",
        "45-day delivery",
      ],
    },
  ],
  maintenance: [
    {
      name: "Basic Maintenance",
      subtitle: "Essential Upkeep",
      price: "299",
      badge: null,
      features: [
        "Monthly platform updates",
        "Bug fixes & crash monitoring",
        "Performance optimization",
        "Security patches",
        "Monthly report",
        "48-hour response time",
      ],
    },
    {
      name: "Growth Maintenance",
      subtitle: "Ongoing Development",
      price: "699",
      badge: "Recommended",
      features: [
        "Everything in Basic",
        "2 new features per month",
        "A/B testing support",
        "Analytics integration",
        "Priority support (24hr)",
        "Quarterly strategy call",
        "App Store optimization",
      ],
    },
    {
      name: "Enterprise Maintenance",
      subtitle: "Full-Service Partnership",
      price: "1,299",
      badge: null,
      features: [
        "Everything in Growth",
        "Unlimited bug fixes",
        "Dedicated developer",
        "Custom feature sprints",
        "4-hour response SLA",
        "Monthly video reviews",
        "Server cost management",
        "Compliance & audit support",
      ],
    },
  ],
};

type TabKey = "new-app" | "maintenance";

export function Pricing() {
  const [activeTab, setActiveTab] = useState<TabKey>("new-app");

  return (
    <section id="pricing" className="section-padding bg-[#FAFBFE] relative">
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid-bg opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          mono="07 — PRICING"
          title="Choose Your Plan"
          subtitle="Transparent pricing to bring your app idea to life. Everything included to launch successfully."
        />

        {/* Tab switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mt-10 mb-14"
        >
          <div className="relative flex bg-slate-100 rounded-full p-1 gap-1">
            {(["new-app", "maintenance"] as TabKey[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 z-10",
                  activeTab === tab
                    ? "text-white"
                    : "text-slate-500 hover:text-slate-700"
                )}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute inset-0 bg-blue-600 rounded-full shadow-lg shadow-blue-600/25"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {tab === "new-app" ? "New App Development" : "App Maintenance"}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans[activeTab].map((plan, i) => {
            const isRecommended = plan.badge === "Recommended";
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={cn(
                  "relative rounded-2xl p-7 flex flex-col transition-all duration-300",
                  isRecommended
                    ? "glass-blue border-blue-300 shadow-xl shadow-blue-600/10 scale-[1.02]"
                    : "glass-card border-slate-200 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5"
                )}
              >
                {/* Recommended badge */}
                {isRecommended && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1 bg-blue-600 text-white text-xs font-mono tracking-wider rounded-full shadow-lg shadow-blue-600/30">
                    <Zap className="w-3 h-3" />
                    {plan.badge}
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                  <p className="text-sm text-slate-500 mt-1">{plan.subtitle}</p>
                </div>

                {/* Price */}
                <div className="mb-7 flex items-end gap-1">
                  <span className="text-slate-400 text-xl">$</span>
                  <span className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-none">
                    {plan.price}
                  </span>
                  <span className="text-slate-400 ml-1 mb-0.5">USD</span>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <CheckCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="https://cal.com/flutter-your-way/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "block w-full text-center py-3.5 rounded-full font-semibold text-sm transition-all duration-200",
                    isRecommended
                      ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/30"
                      : "border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50"
                  )}
                >
                  Start Your Project
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-slate-400 mt-10"
        >
          All prices in USD. Custom quotes available for enterprise projects.{" "}
          <a
            href="https://cal.com/flutter-your-way/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Talk to us about your budget →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
