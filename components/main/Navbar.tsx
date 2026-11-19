"use client";

import { Socials } from "@/constants";
import Image from "next/image";
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const navItems = [
    { label: "About me", href: "#about-me" },
    { label: "Skills", href: "#skills" },
    { label: "News", href: "#news" },
    { label: "Projects", href: "#projects" },
    { label: "CV", href: "#cv" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/40 bg-[#03001455] backdrop-blur-md z-50 px-4 md:px-10 border-b border-white/5">
      <div className="w-full h-full flex flex-row items-center justify-between m-auto">
        <a
          href="#about-me"
          className="group flex flex-row items-center gap-3"
          aria-label="Mateo Ruiz Alvarez, back to top"
        >
          <Image
            src="/learning.png"
            alt="logo"
            width={50}
            height={50}
            className="cursor-pointer group-hover:animate-slowspin"
          />
          <span className="hidden md:block rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 p-[2px] shadow-lg shadow-purple-500/20 transition-shadow duration-300 group-hover:shadow-cyan-500/30">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#030014] text-sm font-bold tracking-wider text-white">
              MR
            </span>
          </span>
        </a>

        <button
          className="md:hidden text-gray-300"
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className="hidden md:flex items-center justify-between w-auto h-auto border border-[#7042f861] bg-[#0300147a] px-[20px] py-[10px] rounded-full text-gray-200">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="mx-4 cursor-pointer transition-colors duration-300 hover:text-purple-400"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex flex-row gap-5">
          {Socials.map((social) => (
            <a href={social.url} key={social.name} target="_blank" rel="noopener noreferrer">
              <Image
                src={social.src}
                alt={social.name}
                width={24}
                height={24}
                className="cursor-pointer transition-transform duration-300 hover:-translate-y-0.5"
              />
            </a>
          ))}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[65px] left-0 w-full bg-[#030014ee] backdrop-blur-md border-b border-white/10">
          <div className="flex flex-col items-center py-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="py-2 text-gray-300 transition-colors duration-300 hover:text-purple-400"
                onClick={toggleMobileMenu}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="flex justify-center gap-5 py-4">
            {Socials.map((social) => (
              <a href={social.url} key={social.name} target="_blank" rel="noopener noreferrer">
                <Image
                  src={social.src}
                  alt={social.name}
                  width={24}
                  height={24}
                  className="cursor-pointer"
                />
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
