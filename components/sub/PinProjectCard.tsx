"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export interface ProjectTool {
  src: string;
  alt: string;
}

interface Props {
  /** A single image/video, or several images that rotate as a slideshow. */
  src: string | string[];
  title: string;
  description: string;
  link: string;
  tools?: ProjectTool[];
  /** "contain" keeps charts and diagrams fully visible on a light canvas. */
  fit?: "cover" | "contain";
}

const SLIDE_INTERVAL_MS = 4000;

const isVideo = (src: string) => src.endsWith(".webm") || src.endsWith(".mp4");

const ProjectMedia = ({
  src,
  title,
  fit = "cover",
  isHovered = false,
  animate = true,
}: {
  src: string | string[];
  title: string;
  fit?: "cover" | "contain";
  isHovered?: boolean;
  animate?: boolean;
}) => {
  const sources = Array.isArray(src) ? src : [src];
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!animate || sources.length < 2) return;
    const id = setInterval(() => {
      setActive((current) => (current + 1) % sources.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [animate, sources.length]);

  const fitClass = fit === "contain" ? "object-contain" : "object-cover";
  const mediaClassName = `h-full w-full ${fitClass} transition-all duration-500 ${
    isHovered ? "scale-105 brightness-110" : ""
  }`;

  if (sources.length === 1 && isVideo(sources[0])) {
    return (
      <video
        className={mediaClassName}
        src={sources[0]}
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
    <div className={`relative h-full w-full ${fit === "contain" ? "bg-[#fcfcfb]" : ""}`}>
      {sources.map((source, index) => (
        <div
          key={source}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={index !== active}
        >
          <Image
            src={source}
            alt={`${title} figure ${index + 1}`}
            fill
            sizes="(min-width: 768px) 540px, 100vw"
            className={mediaClassName}
          />
        </div>
      ))}

      {sources.length > 1 && (
        <div className="absolute bottom-2 right-2 z-10 flex gap-1.5 rounded-full bg-black/50 px-2 py-1 backdrop-blur-sm">
          {sources.map((source, index) => (
            <span
              key={source}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                index === active ? "w-4 bg-cyan-300" : "w-1.5 bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ToolLogos = ({ tools }: { tools?: ProjectTool[] }) => {
  if (!tools || tools.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {tools.map((tool) => (
        <Image
          key={tool.alt}
          src={tool.src}
          alt={tool.alt}
          title={tool.alt}
          width={20}
          height={20}
          className="object-contain"
          style={{ height: "auto" }}
        />
      ))}
    </div>
  );
};

const ViewDetails = ({ isHovered = false }: { isHovered?: boolean }) => (
  <span className="text-xs text-gray-400 flex items-center shrink-0">
    View Details
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={`h-4 w-4 ml-1 transition-transform duration-300 ${isHovered ? "translate-x-1" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  </span>
);

const clampStyle: React.CSSProperties = {
  display: "-webkit-box",
  WebkitLineClamp: 4,
  WebkitBoxOrient: "vertical",
  overflow: "hidden",
};

// Simplified version for static generation and the first client render
const StaticPinProjectCard = ({ src, title, description, link, tools, fit }: Props) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="h-full w-full flex"
      aria-label={title}
    >
      <div className="w-full bg-black/25 border border-white/10 rounded-xl p-5 flex flex-col">
        <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg border border-white/10">
          <ProjectMedia src={src} title={title} fit={fit} animate={false} />
        </div>
        <div className="mt-4 flex-grow">
          <h3 className="text-lg font-bold mb-2 text-white">{title}</h3>
          <p className="text-sm leading-6 text-gray-300" style={clampStyle}>
            {description}
          </p>
        </div>
        <div className="mt-4 flex justify-between items-center gap-4">
          <ToolLogos tools={tools} />
          <ViewDetails />
        </div>
      </div>
    </a>
  );
};

const PinProjectCard = (props: Props) => {
  const { src, title, description, link, tools, fit } = props;
  const [isHovered, setIsHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Static version for the server render and the first client render
  if (!isMounted) {
    return <StaticPinProjectCard {...props} />;
  }

  return (
    <div
      className="h-full w-full relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      {/* Regular card that's always visible */}
      <div
        className={`w-full h-full bg-black/25 border rounded-xl p-5 transition-all duration-300 relative z-10 backdrop-blur-sm ${
          isHovered ? "border-white/30 shadow-lg shadow-purple-500/10" : "border-white/10"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg border border-white/10">
            <ProjectMedia src={src} title={title} fit={fit} isHovered={isHovered} />
            {isHovered && (
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            )}
          </div>

          <div className="mt-4 flex-grow">
            <h3
              className={`text-lg font-bold mb-2 transition-all duration-300 ${
                isHovered
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500"
                  : "text-white"
              }`}
            >
              {title}
            </h3>
            <p className="text-sm leading-6 text-gray-300" style={clampStyle}>
              {description}
            </p>
          </div>

          <div className="mt-4 flex justify-between items-center gap-4">
            <ToolLogos tools={tools} />
            <ViewDetails isHovered={isHovered} />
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
                animate={{ opacity: 1, height: "150px" }}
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
                className="relative flex items-center z-10 rounded-full bg-zinc-950 py-1 px-4 ring-1 ring-white/10 whitespace-nowrap"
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
