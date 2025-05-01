"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PinContainer } from "../ui/pin-container";
import { motion } from "framer-motion";

interface Props {
  src: string;
  title: string;
  description: string;
  link: string;
}

const PinProjectCard = ({ src, title, description, link }: Props) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="h-[550px] w-full flex items-center justify-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <PinContainer title={title} href={link} containerClassName="w-full" className="">
        <div className="flex flex-col items-center justify-center p-6 w-full">
          <div className="relative w-full h-80 overflow-hidden rounded-lg">
            <Image
              src={src}
              alt={title}
              fill
              className={`object-cover transition-all duration-500 ${isHovered ? 'scale-110 brightness-110' : ''}`}
            />
            {isHovered && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            )}
          </div>
          
          <motion.div 
            className="mt-6 w-full"
            animate={{
              y: isHovered ? -5 : 0,
              transition: { duration: 0.3 }
            }}
          >
            <h2 className={`text-2xl font-bold mb-3 transition-all duration-300 ${isHovered ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 transform scale-105' : 'text-white'}`}>
              {title}
            </h2>
            <p className="text-base text-gray-300">{description}</p>
            
            <div className="mt-6 flex justify-between items-center">
              <div className="flex space-x-2">
              <span className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-300 ${isHovered ? 'bg-purple-500/60 text-purple-100 transform translate-y-[-2px]' : 'bg-purple-500/20 text-purple-300'}`}>
                Project
              </span>
              <span className={`px-3 py-1.5 rounded-lg text-sm transition-all duration-300 ${isHovered ? 'bg-cyan-500/60 text-cyan-100 transform translate-y-[-2px]' : 'bg-cyan-500/20 text-cyan-300'}`}>
                Portfolio
              </span>
              </div>
              <motion.span 
                className="text-sm text-gray-400 flex items-center"
                animate={{
                  x: isHovered ? 5 : 0,
                  transition: { duration: 0.3 }
                }}
              >
                View Details 
                <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </motion.span>
            </div>
          </motion.div>
        </div>
      </PinContainer>
    </div>
  );
};

export default PinProjectCard;
