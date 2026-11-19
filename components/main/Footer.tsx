"use client";

import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const sectionLinks = [
  { label: "About", href: "#about-me" },
  { label: "Skills", href: "#skills" },
  { label: "News", href: "#news" },
  { label: "Projects", href: "#projects" },
  { label: "CV", href: "#cv" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/mateorual", icon: <FaGithub /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mateoruizal/", icon: <FaLinkedin /> },
  { label: "Email", href: "mailto:maruizal.syr@gmail.com", icon: <FaEnvelope /> },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-[35] w-full border-t border-white/10 bg-[#030014]/60 backdrop-blur-sm text-gray-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/60 to-transparent" />

      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="text-center md:text-left">
          <p className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
            Mateo Ruiz Alvarez
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Data Science · Machine Learning · Quantitative Finance
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          {sectionLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-slate-400 transition-colors duration-300 hover:text-cyan-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex justify-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={social.label}
              title={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-white/5">
        <p className="mx-auto max-w-6xl px-6 py-5 text-center text-xs text-slate-500" suppressHydrationWarning>
          &copy; {year} Mateo Ruiz Alvarez. All rights reserved. Built with Next.js &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
