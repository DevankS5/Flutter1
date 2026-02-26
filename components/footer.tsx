"use client";

import { Linkedin, Twitter, Instagram, Github } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Home", href: "#" },
    { label: "Why Us", href: "#why-us" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact Us", href: "#contact" },
  ],
  Services: [
    { label: "Flutter Development", href: "#services" },
    { label: "UI/UX Design", href: "#services" },
    { label: "App Maintenance", href: "#services" },
    { label: "Backend Development", href: "#services" },
    { label: "App Store Submission", href: "#services" },
    { label: "Custom Solutions", href: "#services" },
  ],
};

const socials = [
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter/X" },
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Github, href: "https://github.com", label: "GitHub" },
];

export function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <FlutterBirdIcon />
              <span className="font-semibold text-slate-900 text-[15px]">
                Flutter<span className="text-blue-600">YourWay</span>
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-6">
              Crafting exceptional mobile experiences with Flutter. We transform your ideas into elegant, high-performance applications that users love.
            </p>
            <div className="flex items-center gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow us on ${social.label}`}
                  className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-300 hover:scale-110 transition-all duration-200"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-5 text-sm tracking-wide uppercase">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.Product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-5 text-sm tracking-wide uppercase">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.Services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-500 hover:text-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-5 text-sm tracking-wide uppercase">
              Get in Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+919754352051"
                  className="text-sm text-slate-500 hover:text-blue-600 transition-colors"
                >
                  +91 9754352051
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@flutteryourway.com"
                  className="text-sm text-slate-500 hover:text-blue-600 transition-colors"
                >
                  info@flutteryourway.com
                </a>
              </li>
              <li>
                <span className="text-sm text-slate-500">
                  Working remotely worldwide
                </span>
              </li>
            </ul>

            <div className="mt-8">
              <a
                href="https://cal.com/flutter-your-way/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-full hover:bg-blue-700 transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/25"
              >
                Book Free Call
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-slate-500">
            © 2026 Flutter Your Way. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-slate-400">
            <a href="#" className="hover:text-slate-600 transition-colors">Privacy Policy</a>
            <span>·</span>
            <a href="#" className="hover:text-slate-600 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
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
      <rect width="28" height="28" rx="8" fill="#E8F0FE" />
      <path d="M7 7L14.5 14.5L7 22H11.5L19 14.5L11.5 7H7Z" fill="#2563EB" />
      <path d="M12 14.5L16 18.5H20.5L16.5 14.5L20.5 10.5H16L12 14.5Z" fill="#60A5FA" />
    </svg>
  );
}
