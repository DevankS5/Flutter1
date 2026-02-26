"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from "lucide-react";

const contactCards = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+91 9754352051",
    href: "https://wa.me/919754352051",
    iconColor: "text-green-500",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9754352051",
    href: "tel:+919754352051",
    iconColor: "text-blue-500",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@flutteryourway.com",
    href: "mailto:info@flutteryourway.com",
    iconColor: "text-blue-500",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Remote — Worldwide",
    href: undefined,
    iconColor: "text-blue-500",
  },
];

const steps = [
  { number: "01", text: "Share your app idea with us" },
  { number: "02", text: "Get a free project assessment" },
  { number: "03", text: "Receive a tailored development plan" },
];

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden">
      {/* Part 1 — Dark CTA Block */}
      <div className="relative bg-slate-900 py-24 md:py-32 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-blue-600/[0.06] rounded-full blur-[100px]" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-mono text-xs tracking-[0.3em] uppercase text-blue-400"
          >
            08 — CONTACT
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight"
          >
            LET&apos;S BUILD SOMETHING
            <br />
            <span className="text-blue-400">AMAZING TOGETHER</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-lg text-slate-400 max-w-xl mx-auto"
          >
            Ready to bring your app idea to life? Book a free consultation with our experts and let&apos;s map out your project together.
          </motion.p>

          <motion.a
            href="https://cal.com/flutter-your-way/30min"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.04, boxShadow: "0 20px 60px rgba(37,99,235,0.4)" }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 mt-10 px-10 py-5 bg-blue-600 text-white rounded-full font-bold text-base hover:bg-blue-500 transition-all duration-300 animate-glow-pulse"
          >
            BOOK FREE CONSULTATION
            <ArrowRight className="w-5 h-5" />
          </motion.a>

          {/* Steps */}
          <div className="mt-14 flex flex-col md:flex-row items-center justify-center gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="glass-dark rounded-2xl px-6 py-4 flex items-center gap-3 min-w-[200px]"
              >
                <span className="font-mono text-xs text-blue-400 font-semibold">
                  {step.number}
                </span>
                <span className="text-sm text-slate-300">{step.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Part 2 — Contact info on light background */}
      <div className="bg-[#FAFBFE] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactCards.map((card, i) => {
              const Inner = (
                <>
                  <card.icon className={`w-6 h-6 ${card.iconColor} mb-3`} />
                  <p className="font-semibold text-slate-900">{card.label}</p>
                  <p className="text-sm text-slate-500 mt-0.5">{card.value}</p>
                </>
              );
              return (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  {card.href ? (
                    <a
                      href={card.href}
                      target={card.href.startsWith("http") ? "_blank" : undefined}
                      rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="glass-card rounded-2xl p-6 block hover:border-blue-200 hover:shadow-md hover:shadow-blue-600/5 transition-all duration-300 group"
                    >
                      {Inner}
                    </a>
                  ) : (
                    <div className="glass-card rounded-2xl p-6">{Inner}</div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
