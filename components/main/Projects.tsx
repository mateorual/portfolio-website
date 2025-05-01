import React from "react";
import ProjectCard from "../sub/ProjectCard";
import PinProjectCard from "../sub/PinProjectCard";

const Projects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 relative z-[35]"
      id="projects"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-20">
        My Projects
      </h1>
      <div className="h-full w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 px-10 max-w-7xl mx-auto">
        <PinProjectCard
          src="/cover_image_Medellin.jpg"
          title="Data Engineering / Data Science"
          description="Project carried out for the Methods of Advanced Data Engineering course at FAU, which included a complete implementation of an ETL pipeline involving data extraction, cleansing, and manipulation, followed by analysis of time series data on the dynamics of the real estate market in Medellín, Colombia."
          link="https://github.com/mateorual/MADE_Project_23272477"
        />
        <PinProjectCard
          src="/Project_AnomalyDetection.png"
          title="Deep Learning for Anomaly Detection"
          description="Project carried out for the Advanced Machine Learning for Anomaly Detection course at FAU, which included the reproducibility of a paper from the 2022 Conference on Computer Vision and Pattern Recognition (CVPR), along with modifications and improvements to the source code and analysis of its applicability for anomaly detection in an industrial setting."
          link="https://github.com/mateorual/ML_Anomaly_Detection"
        />
        <PinProjectCard
          src="/Modern Next.js Portfolio"
          title="Website Portfolio"
          description="Development of my personal portfolio website, with a modern style and involving the use of tools such as CSS, HTML, and JavaScript"
          link="https://www.mateoruizal.com/"
        />
      </div>
    </div>
  );
};

export default Projects;
