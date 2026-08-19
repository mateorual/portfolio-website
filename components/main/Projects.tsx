"use client";
import React, { useEffect, useState } from "react";
import ProjectCard from "../sub/ProjectCard";
import PinProjectCard from "../sub/PinProjectCard";

const Projects = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center py-20 relative z-[35]"
      id="projects"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10 mb-32 relative z-[50]">
        My Projects
      </h1>
      
      {/* Background video for projects section */}
      {isMounted && (
        <div className="absolute inset-0 w-full h-full z-[-1] opacity-20">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            src="/encryption.webm"
          />
        </div>
      )}
      
      <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 px-10 max-w-[1600px] mx-auto">
        <PinProjectCard
          src="/cover_image_Medellin.jpg"
          title="Data Engineering / Data Science"
          description="Project carried out for the Methods of Advanced Data Engineering course at FAU, which included a complete implementation of an ETL pipeline involving data extraction, cleansing, and manipulation, followed by analysis of time series data on the dynamics of the real estate market in Medellín, Colombia."
          link="https://github.com/mateorual/MADE_Project_23272477"
        />
        <PinProjectCard
          src="/Project_AnomalyDetection.png"
          title="Deep Learning for Anomaly Detection"
          description="Project carried out for the Advanced Machine Learning for Anomaly Detection (AD) course at FAU, which included the reproducibility of a CVPR paper from 2022 , along with improvements to the source code and its applicability for AD in an industrial setting."
          link="https://github.com/mateorual/ML_Anomaly_Detection"
        />
        <PinProjectCard
          src="/SpaceWebsite.png"
          title="Website Portfolio"
          description="Development of my personal portfolio website, with a modern style and involving the use of tools such as CSS, HTML, and JavaScript. It showcases some of the main projects I have worked on"
          link="https://github.com/mateorual/portfolio-website"
        />
      </div>
    </div>
  );
};

export default Projects;
