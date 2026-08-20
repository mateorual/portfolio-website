"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  src: string;
  title: string;
  description: string;
  link: string;
}

const ProjectMedia = ({
  src,
  title,
  isHovered = false,
}: {
  src: string;
  title: string;
  isHovered?: boolean;
}) => {
  const mediaClassName = `h-full w-full object-cover transition-all duration-500 ${
    isHovered ? 'scale-105 brightness-110' : ''
  }`;

  if (src.endsWith(".webm") || src.endsWith(".mp4")) {
    return (
      <video
        className={mediaClassName}
        src={src}
        aria-label={title}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={title}
      fill
      className={mediaClassName}
    />
  );
};

// Create a simplified version for static generation
const StaticPinProjectCard = ({ src, title, description, link }: Props) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="h-[470px] w-full flex items-center justify-center"
      aria-label={title}
    >
      <div className="w-full bg-black/20 border border-white/10 rounded-xl p-8">
        <div className="flex flex-col items-center justify-center w-full">
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg">
            <ProjectMedia src={src} title={title} />
          </div>
          
          <div className="mt-4 w-full">
            <h2 className="text-xl font-bold mb-2 text-white">
              {title}
            </h2>
            <p className="text-sm text-gray-300">{description}</p>
            
            <div className="mt-4 flex justify-between items-center">
              <div className="flex flex-wrap gap-2 max-w-[65%]">
                {/* Tool logos will be added dynamically in the interactive version */}
              </div>
              <span className="text-xs text-gray-400 flex items-center">
                View Details 
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>
    </a>
  );
};

const PinProjectCard = ({ src, title, description, link }: Props) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Static version for the server render and the first client render
  if (!isMounted) {
    return <StaticPinProjectCard src={src} title={title} description={description} link={link} />;
  }

  // Modified version with pin effect but ensuring content visibility
  return (
    <div
      className="h-[470px] w-full relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      {/* Regular card that's always visible */}
      <div 
        className={`w-full h-full bg-black/25 border rounded-xl p-6 transition-all duration-300 relative z-10 backdrop-blur-sm ${
          isHovered
            ? 'border-white/30 shadow-lg shadow-purple-500/10'
            : 'border-white/10'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg border border-white/10">
            <ProjectMedia src={src} title={title} isHovered={isHovered} />
            {isHovered && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            )}
          </div>
          
          <div className="mt-4 flex-grow">
            <h2 className={`text-xl font-bold mb-2 transition-all duration-300 ${isHovered ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500' : 'text-white'}`}>
              {title}
            </h2>
            <p
              className="text-sm leading-6 text-gray-300"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 4,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {description}
            </p>
          </div>
          
          <div className="mt-4 flex justify-between items-center">
            <div className="flex flex-wrap gap-2 max-w-[65%]">
              {/* Tool logos based on project title */}
              {title.includes("Data Engineering") && (
                <div className="flex flex-wrap gap-1">
                  <Image src="/python.png" alt="Python" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/pandas.svg" alt="Pandas" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/scikit_learn.svg" alt="Scikit-learn" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/gitlab.svg" alt="GitLab" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                </div>
              )}
              {title.includes("Deep Learning") && (
                <div className="flex flex-wrap gap-1">
                  <Image src="/PyTorch.svg" alt="PyTorch" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/scikit_learn.svg" alt="Scikit-learn" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/matplotlib.svg" alt="Matplotlib" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                </div>
              )}
              {title.includes("PubMed") && (
                <div className="flex flex-wrap gap-1">
                  <Image src="/python.png" alt="Python" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/stream.svg" alt="Streamlit" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/app.svg" alt="LLM app" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                </div>
              )}
              {title.includes("Website Portfolio") && (
                <div className="flex flex-wrap gap-1">
                  <Image src="/next.svg" alt="Next.js" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/react.png" alt="React" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/tailwind.png" alt="Tailwind" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                  <Image src="/ts.svg" alt="TypeScript" width={20} height={20} className="object-contain" style={{ height: 'auto' }} />
                </div>
              )}
            </div>
            <span className="text-xs text-gray-400 flex items-center">
              View Details 
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-1 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </div>
        </div>
      </div>
      
      {/* Pin effect overlay that appears on hover */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none z-20">
          <div className="relative w-full h-full">
            {/* Pin light beam effect */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: '150px' }}
                className="w-px bg-gradient-to-b from-transparent to-cyan-500 blur-[1px]"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[4px] h-[4px] rounded-full bg-cyan-400 blur-[2px]"
              />
            </div>
            
            {/* Pin label */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-6"
            >
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="relative flex items-center z-10 rounded-full bg-zinc-950 py-1 px-4 ring-1 ring-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="text-white text-xs font-bold">{title}</span>
                <span className="absolute -bottom-0 left-[1.125rem] h-px w-[calc(100%-2.25rem)] bg-gradient-to-r from-emerald-400/0 via-emerald-400/90 to-emerald-400/0"></span>
              </a>
            </motion.div>
          </div>
        </div>
      )}
      
      {/* Invisible link wrapper */}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-30"
        aria-label={title}
      ></a>
    </div>
  );
};

export default PinProjectCard;
