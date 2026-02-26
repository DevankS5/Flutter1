"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "./section-header";

const testimonials = [
  {
    name: "Matthew West",
    role: "CEO — Bloom Journal (1M+ Followers)",
    initials: "MW",
    color: "from-blue-600 to-indigo-600",
    quote:
      "I appreciate the hard work and dedication your team has done for this app. You guys delivered an outstanding product and made the process seamless. Truly exceptional quality.",
    rating: "5.0",
    stars: 5,
  },
  {
    name: "Ashish Sharma",
    role: "CTO — TechLand",
    initials: "AS",
    color: "from-violet-600 to-blue-600",
    quote:
      "Their seamless integration of APIs and payment gateways contributed to advanced features. Their innovative mindset, commitment to quality, and effective communication make them an asset to any project.",
    rating: "4.8",
    stars: 5,
  },
  {
    name: "Anurag Bezboruah",
    role: "CEO — Finixia Dedecons",
    initials: "AB",
    color: "from-cyan-600 to-blue-600",
    quote:
      "Absolute win for my team, only possible because of the high-end application delivered. Very satisfied with their work and professionalism throughout the project. Highly recommend them.",
    rating: "5.0",
    stars: 5,
  },
  {
    name: "Sarah Thompson",
    role: "Founder — EduReach Global",
    initials: "ST",
    color: "from-emerald-600 to-teal-600",
    quote:
      "From our first call to launch day, Flutter Byte was exceptional. The app they built exceeded every expectation — beautiful design, smooth performance, delivered ahead of schedule.",
    rating: "5.0",
    stars: 5,
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const prev = () => {
    setIsAutoPlaying(false);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setIsAutoPlaying(false);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  return (
    <section id="testimonials" className="section-padding bg-[#FAFBFE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          mono="05 — TESTIMONIALS"
          title="Real stories from businesses we've helped build, launch, and grow."
        />

        <div
          className="mt-16 relative max-w-3xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Card */}
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="glass-card rounded-3xl p-8 md:p-12"
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonials[current].color} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}
                  >
                    {testimonials[current].initials}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 text-lg">
                      {testimonials[current].name}
                    </h4>
                    <p className="text-sm text-slate-500">{testimonials[current].role}</p>
                  </div>
                </div>

                {/* Quote mark */}
                <div className="text-blue-200 text-7xl font-serif leading-none mb-2 -mt-2">
                  &ldquo;
                </div>

                <p className="text-lg md:text-xl text-slate-700 leading-relaxed mb-8 italic">
                  {testimonials[current].quote}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-extrabold text-blue-600">
                    {testimonials[current].rating}
                  </span>
                  <div className="flex gap-0.5">
                    {[...Array(testimonials[current].stars)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-blue-500 fill-blue-500"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setIsAutoPlaying(false); setCurrent(i); }}
                  className={`transition-all duration-300 rounded-full ${
                    i === current
                      ? "w-6 h-2 bg-blue-600"
                      : "w-2 h-2 bg-slate-300 hover:bg-blue-400"
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 rounded-full border border-slate-200 hover:border-blue-300 hover:bg-blue-50 flex items-center justify-center transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 text-slate-600" />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
