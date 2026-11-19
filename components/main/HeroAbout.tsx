"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

const highlights = [
  { value: "M.Sc. AI", label: "FAU Erlangen-Nürnberg, 2026" },
  { value: "1", label: "Peer-reviewed publication" },
  { value: "6", label: "Projects in ML, AI & quant finance" },
];
import { FaEnvelope, FaFileAlt, FaGithub, FaLinkedin } from "react-icons/fa";

const HeroAbout = () => {
  const [showMore, setShowMore] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLearnMoreClick = () => {
    setShowMore(!showMore);
  };

  return (
    <div className="flex flex-col items-center justify-center py-20 relative z-[35]" id="about-me">
      {isMounted && (
        <div className="absolute inset-0 w-full h-full z-[-1] opacity-20 overflow-hidden">
          <video
            className="w-full h-[200%] object-cover absolute bottom-0"
            autoPlay
            loop
            muted
            playsInline
            src="/blackhole.webm"
            style={{ transform: "scale(1.2)" }}
          />
        </div>
      )}

      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        About Me
      </h1>

      <motion.div
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 gap-10 px-10 max-w-6xl"
      >
        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col justify-center"
        >
          <motion.div
            variants={slideInFromTop}
            className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9] mb-6"
          >
            <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
            <h1 className="Welcome-text text-[15px]">
              Data Science · Machine Learning · Quantitative Finance
            </h1>
          </motion.div>

          <h2 className="text-3xl font-bold text-white mb-6">
            <span
              className="hover-effect text-xl md:text-2xl text-white block"
              style={{ fontSize: "2rem" }}
            >
              Hi! I&apos;m&nbsp;
              <ReactTyped
                strings={[
                  " Mateo",
                  " an AI/ML Engineer",
                  " a Data Scientist",
                  " a Quantitative Researcher",
                ]}
                typeSpeed={50}
                backSpeed={50}
                loop
              />
            </span>
          </h2>

          <motion.p
            variants={slideInFromLeft(0.8)}
            className="text-gray-300 mb-4"
          >
            I hold an M.Sc. in <a href="https://www.fau.eu/degree-program/artificial-intelligence-ai-m-sc/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Artificial Intelligence</a> at the <a href="https://www.fau.de/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Friedrich-Alexander-Universität Erlangen-Nürnberg</a>, where I focused on machine learning, data analytics, and applied statistics.
          </motion.p>

          <motion.p
            variants={slideInFromLeft(0.8)}
            className="text-gray-300 mb-4"
          >
            My strongest curiosity sits where data becomes decisions: using data science and machine learning to understand business problems, reveal patterns, and turn analytical, mathematical, and statistical thinking into practical strategy. I&apos;m especially drawn to finance, from data analytics and quantitative analysis to the ideas behind quantitative finance.
          </motion.p>

          {showMore && (
            <>
              <motion.p
                variants={slideInFromLeft(0.8)}
                className="text-gray-300 mb-4"
              >
                In my free time, I keep studying quantitative trading, reading about markets, models, risk, and systematic decision-making because it combines the kind of logic and uncertainty that genuinely excites me.
              </motion.p>

              <motion.p
                variants={slideInFromLeft(0.8)}
                className="text-gray-300 mb-4"
              >
                Away from the screen, I like sharing everyday adventures with my wife, spending time in nature, exercising, and watching soccer, especially while supporting Deportivo Independiente Medellín (DIM), one of the unluckiest teams in Colombian football, but still the one that keeps me loyal.
              </motion.p>
            </>
          )}

          <motion.dl
            variants={slideInFromLeft(0.9)}
            className="mt-4 grid grid-cols-3 gap-3"
          >
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 backdrop-blur-sm"
              >
                <dt className="text-lg font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 md:text-xl">
                  {item.value}
                </dt>
                <dd className="mt-0.5 text-xs leading-5 text-slate-400">{item.label}</dd>
              </div>
            ))}
          </motion.dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <motion.a
              variants={slideInFromLeft(1)}
              className="px-5 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full text-white font-medium hover:opacity-90 transition-opacity cursor-pointer"
              onClick={handleLearnMoreClick}
            >
              {showMore ? 'Show Less' : 'Learn More!'}
            </motion.a>
            <a
              href="https://github.com/mateorual"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/20 rounded-full text-white font-medium hover:bg-white/10 hover:border-cyan-400/40 transition-all"
            >
              <FaGithub /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/mateoruizal/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/20 rounded-full text-white font-medium hover:bg-white/10 hover:border-cyan-400/40 transition-all"
            >
              <FaLinkedin /> LinkedIn
            </a>
            <a
              href="/Curriculum Vitae_MateoRuiz.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/20 rounded-full text-white font-medium hover:bg-white/10 hover:border-cyan-400/40 transition-all"
            >
              <FaFileAlt /> CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/20 rounded-full text-white font-medium hover:bg-white/10 hover:border-cyan-400/40 transition-all"
            >
              <FaEnvelope /> Contact
            </a>
          </div>
        </motion.div>

        <motion.div
          variants={slideInFromRight(0.5)}
          className="flex justify-center items-center"
        >
          <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 blur-xl opacity-30 animate-pulse"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10">
              <Image
                src="/ProfileAbout.jpg"
                alt="Profile Picture"
                fill
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-4 -right-4 bg-black/80 backdrop-blur-sm p-3 rounded-lg border border-white/10">
              <div className="text-sm font-medium text-white">Mateo Ruiz Alvarez</div>
              <div className="text-xs text-gray-400">M.Sc. AI · Data Scientist</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroAbout;
