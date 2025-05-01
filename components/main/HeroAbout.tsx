"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

const HeroAbout = () => {
  const [showMore, setShowMore] = useState(false);

  const handleLearnMoreClick = () => {
    setShowMore(!showMore);
  };

  return (
    <div className="flex flex-col items-center justify-center py-20 relative z-[35]" id="about-me">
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
              Machine Learning Engineer Portfolio
            </h1>
          </motion.div>

          <h2 className="text-3xl font-bold text-white mb-6">
            <span className="hover-effect text-xl md:text-2xl text-white block"
            style={{ fontSize: "2rem" }}>
              Hi! I&apos;m&nbsp; 
              <ReactTyped
                strings={[
                  " Mateo",
                  " Machine Learning Engineer",
                  " Data Scientist",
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
            I&apos;m currently pursuing my M.Sc. in <a href="https://www.fau.eu/studiengang/artificial-intelligence-msc/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Artificial Intelligence</a> at the <a href="https://www.fau.de/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Friedrich-Alexander-Universität Erlangen-Nürnberg</a>, where neural networks and algorithms are my daily playground! I&apos;m passionate about machine learning, mathematics, and statistics, driven by a natural curiosity 
            and a commitment to continuous self-improvement. My journey is fueled by a deep love for learning and evolving my skills, 
            always striving to push the boundaries of my knowledge.
            I’m currently pursuing an M.Sc. in <a href="https://www.fau.eu/studiengang/artificial-intelligence-msc/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Artificial Intelligence</a> at the <a href="https://www.fau.de/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Friedrich-Alexander-Universität Erlangen-Nürnberg</a>, where I focus on machine learning, data analysis, and applied statistics. I'm particularly interested in how these tools can be used to better understand and solve problems in finance, business and medicine.
          </motion.p>
          
          <motion.p
            variants={slideInFromLeft(0.8)}
            className="text-gray-300 mb-4"
          >
            Outside of work and study, I enjoy exploring new places with my wife, watching football (I'm a proud Barcelona supporter), and cooking Colombian dishes. I find joy in small things, coffee, food and travel are a big part of how I recharge.
          </motion.p>

          {showMore && (
            <>
              <motion.p
                variants={slideInFromLeft(0.8)}
                className="text-gray-300 mb-4"
              >
                I stay curious by reading and watching content about the latest trends in AI, especially in finance-related topics like algorithmic trading, forecasting, and data-driven decision-making. I'm always looking for practical ways to apply what I learn and grow as a data-driven problem solver.
              </motion.p>
              
              <motion.p
                variants={slideInFromLeft(0.8)}
                className="text-gray-300 mb-4"
              >
                Let&apos;s connect and explore the endless possibilities of machine learning together!
              </motion.p>
            </>
          )}

          <div className="mt-8 flex space-x-4">
            <motion.a
              variants={slideInFromLeft(1)}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full text-white font-medium hover:opacity-90 transition-opacity cursor-pointer"
              onClick={handleLearnMoreClick}
            >
              {showMore ? 'Show Less' : 'Learn More!'}
            </motion.a>
            
            <a 
              href="#projects" 
              className="px-6 py-3 border border-white/20 rounded-full text-white font-medium hover:bg-white/10 transition-all"
            >
              View Projects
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
              <div className="text-sm font-medium text-white">Mateo</div>
              <div className="text-xs text-gray-400">ML Engineer</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroAbout;
