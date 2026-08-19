"use client";

import { Socials } from "@/constants";
import Image from "next/image";
import React, { useState } from "react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <nav className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-50 px-4 md:px-10">
      <div className="w-full h-full flex flex-row items-center justify-between m-auto">
        <a href="#about-me" className="flex flex-row items-center">
          <Image
            src="/learning.png"
            alt="logo"
            width={50}
            height={50}
            className="cursor-pointer hover:animate-slowspin"
          />
          <span className="font-bold ml-[10px] hidden md:block text-gray-300">
            Data Science | Machine Learning
          </span>
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-gray-300"
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center justify-between w-auto h-auto border border-[#7042f861] bg-[#0300145e] px-[20px] py-[10px] rounded-full text-gray-200">
          <a href="#about-me" className="mx-4 cursor-pointer transition-colors duration-300 hover:text-purple-400">About me</a>
          <a href="#skills" className="mx-4 cursor-pointer transition-colors duration-300 hover:text-purple-400">Skills</a>
          <a href="#news" className="mx-4 cursor-pointer transition-colors duration-300 hover:text-purple-400">News</a>
          <a href="#projects" className="mx-4 cursor-pointer transition-colors duration-300 hover:text-purple-400">Projects</a>
          <a href="/Curriculum Vitae_MateoRuiz.pdf" target="_blank" rel="noopener noreferrer" className="mx-4 cursor-pointer transition-colors duration-300 hover:text-purple-400">CV</a>
          <a href="#contact" className="mx-4 cursor-pointer transition-colors duration-300 hover:text-purple-400">Contact</a>
        </div>

        {/* Social icons */}
        <div className="hidden md:flex flex-row gap-5">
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

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[65px] left-0 w-full bg-[#03001417] backdrop-blur-md">
          <div className="flex flex-col items-center py-4">
            <a href="#about-me" className="py-2 text-gray-300 transition-colors duration-300 hover:text-purple-400" onClick={toggleMobileMenu}>About me</a>
            <a href="#skills" className="py-2 text-gray-300 transition-colors duration-300 hover:text-purple-400" onClick={toggleMobileMenu}>Skills</a>
            <a href="#news" className="py-2 text-gray-300 transition-colors duration-300 hover:text-purple-400" onClick={toggleMobileMenu}>News</a>
            <a href="#projects" className="py-2 text-gray-300 transition-colors duration-300 hover:text-purple-400" onClick={toggleMobileMenu}>Projects</a>
            <a href="/Curriculum Vitae_MateoRuiz.pdf" target="_blank" rel="noopener noreferrer" className="py-2 text-gray-300 transition-colors duration-300 hover:text-purple-400" onClick={toggleMobileMenu}>CV</a>
            <a href="#contact" className="py-2 text-gray-300 transition-colors duration-300 hover:text-purple-400" onClick={toggleMobileMenu}>Contact</a>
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
