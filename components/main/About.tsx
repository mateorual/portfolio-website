"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { slideInFromLeft, slideInFromRight } from "@/utils/motion";

const About = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 relative z-[35]" id="about-me">
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        About Me
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-10 max-w-6xl">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={slideInFromLeft(0.5)}
          className="flex flex-col justify-center"
        >
          <h2 className="text-3xl font-bold text-white mb-6">
            AI Engineer & Data Scientist
          </h2>
          <p className="text-gray-300 mb-4">
            Currently pursuing my M.Sc. in <a href="https://www.fau.eu/studiengang/artificial-intelligence-msc/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Artificial Intelligence</a> at the <a href="https://www.fau.de/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Friedrich-Alexander-Universität Erlangen-Nürnberg</a>, where I&apos;m turning complex algorithms into my daily playground. When I&apos;m not wrestling with neural networks, you&apos;ll find me diving into the fascinating world of data analytics.
          </p>
          <p className="text-gray-300 mb-4">
            I&apos;m passionate about harnessing the power of machine learning and data analytics to drive smart business decisions. There&apos;s something magical about transforming raw data into actionable insights that can reshape strategies and create real-world impact.
          </p>
          <p className="text-gray-300">
            In my free time, I enjoy exploring the intersection of AI and finance—a domain where algorithms meet markets in fascinating ways. Whether it&apos;s predicting market trends or optimizing investment strategies, I find the potential of AI in finance endlessly intriguing. I&apos;m always up for a good conversation about the latest ML research paper or financial technology innovations!
          </p>
          
          <div className="mt-8 flex space-x-4">
            <a 
              href="#contact" 
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full text-white font-medium hover:opacity-90 transition-opacity"
            >
              Contact Me
            </a>
            <a 
              href="#projects" 
              className="px-6 py-3 border border-white/20 rounded-full text-white font-medium hover:bg-white/10 transition-all"
            >
              View Projects
            </a>
          </div>
        </motion.div>
        
        <motion.div 
          initial="hidden"
          animate="visible"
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
      </div>
    </div>
  );
};

export default About;
