"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Smartphone,
  Palette,
  Server,
  Shield,
  Upload,
  Code,
  X,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  {
    icon: Smartphone,
    title: "Flutter App Development",
    description: "Cross-platform mobile apps with a single codebase",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that users love",
  },
  {
    icon: Server,
    title: "Backend Development",
    description: "Scalable server infrastructure & APIs",
  },
  {
    icon: Shield,
    title: "App Maintenance",
    description: "Ongoing support, updates, and performance optimization",
  },
  {
    icon: Upload,
    title: "App Store Submission",
    description: "End-to-end launch on iOS & Android stores",
  },
  {
    icon: Code,
    title: "Custom Solutions",
    description: "Bespoke applications tailored to your unique challenges",
  },
];

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services", hasDropdown: true },
  { label: "Why Us", href: "#why-us" },
  { label: "Projects", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4"
      >
        <div
          className={cn(
            "glass-nav rounded-full flex items-center justify-between w-full max-w-5xl px-5 h-14 transition-all duration-300",
            scrolled && "shadow-md shadow-slate-900/5"
          )}
        >
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 flex-shrink-0"
            onClick={() => setActiveLink("Home")}
          >
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
              className="w-8 h-8 flex items-center justify-center"
            >
              <FlutterBirdIcon />
            </motion.div>
            <span className="font-semibold text-slate-900 text-[15px] tracking-tight">
              Flutter<span className="text-blue-600">YourWay</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium tracking-wide transition-colors duration-200",
                      activeLink === link.label
                        ? "text-blue-600"
                        : "text-slate-600 hover:text-blue-600 hover:bg-blue-50/60"
                    )}
                    onClick={() => setActiveLink(link.label)}
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-300",
                        dropdownOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 4, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[420px] glass-card rounded-2xl p-3 shadow-xl shadow-blue-600/5"
                      >
                        <div className="grid grid-cols-2 gap-1">
                          {services.map((service) => (
                            <a
                              key={service.title}
                              href="#services"
                              className="flex items-start gap-3 p-3 rounded-xl hover:bg-blue-50 hover:ring-1 hover:ring-blue-200/60 transition-all duration-150 group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-blue-600/10">
                                <service.icon className="w-4 h-4 text-blue-600" />
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-slate-900">{service.title}</p>
                                <p className="text-xs text-slate-500 mt-0.5 leading-snug">{service.description}</p>
                              </div>
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveLink(link.label)}
                  className={cn(
                    "relative px-3 py-2 rounded-full text-sm font-medium tracking-wide transition-colors duration-200 group",
                    activeLink === link.label
                      ? "text-blue-600"
                      : "text-slate-600 hover:text-blue-600 hover:bg-blue-50/60"
                  )}
                >
                  {link.label}
                  {activeLink === link.label && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-600"
                    />
                  )}
                </a>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
              </span>
              Available
            </div>
            <a
              href="https://cal.com/flutter-your-way/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full hover:bg-blue-700 transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/25 hover:scale-[1.02] whitespace-nowrap"
            >
              Book Free Call
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label="Open navigation menu"
            onClick={() => setMobileOpen(true)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100/80 transition-colors"
          >
            <Menu className="w-5 h-5 text-slate-700" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />

            {/* Sheet */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              className="fixed top-0 right-0 h-full z-[70] w-[85vw] max-w-[400px] bg-white/95 backdrop-blur-xl shadow-2xl shadow-slate-900/10 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <FlutterBirdIcon />
                  <span className="font-semibold text-slate-900">
                    Flutter<span className="text-blue-600">YourWay</span>
                  </span>
                </div>
                <button
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-slate-100"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>

              {/* Links */}
              <nav className="flex-1 overflow-y-auto px-4 py-4">
                {navLinks.map((link, i) =>
                  link.hasDropdown ? (
                    <div key={link.label}>
                      <button
                        onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                        className="w-full flex items-center justify-between text-lg text-slate-700 hover:text-blue-600 py-3.5 px-2 border-b border-slate-100 transition-colors"
                      >
                        <motion.span
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.06 }}
                        >
                          {link.label}
                        </motion.span>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-300",
                            mobileServicesOpen && "rotate-180"
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileServicesOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4"
                          >
                            {services.map((s) => (
                              <a
                                key={s.title}
                                href="#services"
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center gap-2 py-2.5 text-sm text-slate-500 hover:text-blue-600"
                              >
                                <s.icon className="w-4 h-4 text-blue-500" />
                                {s.title}
                              </a>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      onClick={() => setMobileOpen(false)}
                      className="flex text-lg text-slate-700 hover:text-blue-600 py-3.5 px-2 border-b border-slate-100 transition-colors"
                    >
                      {link.label}
                    </motion.a>
                  )
                )}
              </nav>

              {/* CTA */}
              <div className="p-6 border-t border-slate-100">
                <a
                  href="https://cal.com/flutter-your-way/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors animate-glow-pulse"
                >
                  Book Free Consultation
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function FlutterBirdIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Flutter-style "F" / bird shape */}
      <rect width="28" height="28" rx="8" fill="#E8F0FE" />
      <path
        d="M7 7L14.5 14.5L7 22H11.5L19 14.5L11.5 7H7Z"
        fill="#2563EB"
      />
      <path
        d="M12 14.5L16 18.5H20.5L16.5 14.5L20.5 10.5H16L12 14.5Z"
        fill="#60A5FA"
      />
    </svg>
  );
}
