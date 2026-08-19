"use client";

import React from "react";
import Image from "next/image";

interface ProjectProps {
  src: string;
  title: string;
  description: string;
  link: string;
}

const projectData: ProjectProps[] = [
  {
    src: "/cover_image_Medellin.jpg",
    title: "Advanced Data Engineering",
    description: "A modern portfolio website built with Next.js, featuring smooth animations and responsive design.",
    link: "https://github.com/mateorual/MADE_Project_23272477"
  },
  {
    src: "/Project_AnomalyDetection.png",
    title: "Deep Learning for Anomaly Detection",
    description: "Interactive card components with hover effects and dynamic content presentation.",
    link: "https://www.packtpub.com/en-us/product/tensorflow-developer-certificate-guide-9781803240138"
  },
  {
    src: "/SpaceWebsite.png",
    title: "Space Themed Website",
    description: "A space-themed website with immersive visuals and interactive elements for an engaging user experience.",
    link: "https://nextjs.org/"
  },
  {
    src: "/blackhole.webm",
    title: "ML Anomaly Detection",
    description: "Advanced machine learning system for detecting anomalies in data streams with real-time visualization.",
    link: "https://www.facebook.com/maruizal/"
  }
];

const LightProjects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center py-20"
      id="projects"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        My Projects
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-10 max-w-[1600px] mx-auto">
        {projectData.map((project, index) => (
          <div 
            key={index}
            className="bg-black/20 border border-white/10 rounded-xl overflow-hidden hover:border-white/30 transition-all duration-300 h-[400px]"
          >
            <a 
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <div className="flex flex-col h-full">
                <div className="relative w-full aspect-[16/9] overflow-hidden">
                  <Image
                    src={project.src}
                    alt={project.title}
                    fill
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
                
                <div className="p-6 flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                </div>
                
                <div className="px-6 pb-4">
                  <span className="inline-flex items-center text-sm text-cyan-400 hover:text-cyan-300 transition-colors group">
                    View Project
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>
          </div>
        ))}
      </div>
      
      <div className="mt-10 text-center">
        <p className="text-gray-400 text-sm">
          This is a lightweight version of the projects section to prevent memory issues.
        </p>
      </div>
    </div>
  );
};

export default LightProjects;
