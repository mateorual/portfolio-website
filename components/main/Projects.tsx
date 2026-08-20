"use client";

import React, { useEffect, useState } from "react";
import PinProjectCard from "../sub/PinProjectCard";
import SectionHeader from "../sub/SectionHeader";

const Projects = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center py-24 relative z-[35]"
      id="projects"
    >
      <SectionHeader
        eyebrow="Selected Work"
        title="My Projects"
        description="A curated set of applied projects across machine learning, data engineering, research software, and web development, with links to the code and demos behind each build."
        className="relative z-[50] mb-16"
      />

      {isMounted && (
        <div className="pointer-events-none absolute inset-0 z-[-1] opacity-10 blur-[1px]">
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

      <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 gap-8 px-6 md:px-10 max-w-[1400px] mx-auto">
        <PinProjectCard
          src="/cover_image_Medellin.jpg"
          title="Data Engineering / Data Science"
          description="End-to-end ETL and time-series analysis project on real estate market dynamics in Medellin, Colombia, combining data extraction, cleaning, transformation, and exploratory modeling."
          link="https://github.com/mateorual/MADE_Project_23272477"
        />
        <PinProjectCard
          src="/Project_AnomalyDetection.png"
          title="Deep Learning for Anomaly Detection"
          description="Reproducibility and extension of a CVPR anomaly detection method, with improvements focused on applying deep learning to industrial anomaly detection settings."
          link="https://github.com/mateorual/ML_Anomaly_Detection"
        />
        <PinProjectCard
          src="/pubmed-to-bedside-demo.webm"
          title="PubMed to Bedside App"
          description="RAG-based clinical literature assistant that parses patient cases, retrieves PubMed evidence, screens papers, and generates citation-audited answers grounded in biomedical literature."
          link="https://github.com/mateorual/PubMed_to_Beside_App"
        />
        <PinProjectCard
          src="/SpaceWebsite.png"
          title="Website Portfolio"
          description="Personal portfolio built with Next.js, React, TypeScript, Tailwind CSS, motion effects, and static deployment in mind to present projects, research, and contact paths clearly."
          link="https://github.com/mateorual/portfolio-website"
        />
      </div>
    </div>
  );
};

export default Projects;
