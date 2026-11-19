"use client";

import React, { useEffect, useState } from "react";
import { FaBrain, FaChartLine, FaCode } from "react-icons/fa";
import PinProjectCard, { ProjectTool } from "../sub/PinProjectCard";
import SectionHeader from "../sub/SectionHeader";

interface Project {
  title: string;
  description: string;
  link: string;
  src: string | string[];
  fit?: "cover" | "contain";
  tools: ProjectTool[];
}

interface ProjectGroup {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: {
    number: string;
    iconBox: string;
    line: string;
  };
  projects: Project[];
}

const tool = {
  python: { src: "/python.png", alt: "Python" },
  numpy: { src: "/numpy.svg", alt: "NumPy" },
  pandas: { src: "/pandas.svg", alt: "pandas" },
  sklearn: { src: "/scikit_learn.svg", alt: "scikit-learn" },
  matplotlib: { src: "/matplotlib.svg", alt: "Matplotlib" },
  pytorch: { src: "/PyTorch.svg", alt: "PyTorch" },
  gitlab: { src: "/gitlab.svg", alt: "GitLab" },
  streamlit: { src: "/stream.svg", alt: "Streamlit" },
  llm: { src: "/app.svg", alt: "LLM app" },
  next: { src: "/next.svg", alt: "Next.js" },
  react: { src: "/react.png", alt: "React" },
  tailwind: { src: "/tailwind.png", alt: "Tailwind CSS" },
  ts: { src: "/ts.svg", alt: "TypeScript" },
};

const projectGroups: ProjectGroup[] = [
  {
    id: "ml-data-science",
    title: "Machine Learning & Data Science",
    description:
      "From raw data pipelines to deep models: extracting signal from messy data and validating what the models actually learn.",
    icon: <FaBrain />,
    accent: {
      number: "text-purple-300",
      iconBox: "border-purple-400/30 bg-purple-500/10 text-purple-300",
      line: "from-purple-500/60",
    },
    projects: [
      {
        src: "/cover_image_Medellin.jpg",
        title: "Data Engineering / Data Science",
        description:
          "End-to-end ETL and time-series analysis project on real estate market dynamics in Medellin, Colombia, combining data extraction, cleaning, transformation, and exploratory modeling.",
        link: "https://github.com/mateorual/MADE_Project_23272477",
        tools: [tool.python, tool.pandas, tool.sklearn, tool.gitlab],
      },
      {
        src: "/Project_AnomalyDetection.png",
        title: "Deep Learning for Anomaly Detection",
        description:
          "Reproducibility and extension of a CVPR anomaly detection method, with improvements focused on applying deep learning to industrial anomaly detection settings.",
        link: "https://github.com/mateorual/ML_Anomaly_Detection",
        tools: [tool.pytorch, tool.sklearn, tool.matplotlib],
      },
    ],
  },
  {
    id: "ai-software",
    title: "AI Applications & Software",
    description:
      "Turning models into usable products: LLM-powered tools and carefully engineered web experiences.",
    icon: <FaCode />,
    accent: {
      number: "text-cyan-300",
      iconBox: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
      line: "from-cyan-500/60",
    },
    projects: [
      {
        src: "/pubmed-to-bedside-demo.webm",
        title: "PubMed to Bedside App",
        description:
          "RAG-based clinical literature assistant that parses patient cases, retrieves PubMed evidence, screens papers, and generates citation-audited answers grounded in biomedical literature.",
        link: "https://github.com/mateorual/PubMed_to_Beside_App",
        tools: [tool.python, tool.streamlit, tool.llm],
      },
      {
        src: "/SpaceWebsite.png",
        title: "Website Portfolio",
        description:
          "Personal portfolio built with Next.js, React, TypeScript, Tailwind CSS, motion effects, and static deployment in mind to present projects, research, and contact paths clearly.",
        link: "https://github.com/mateorual/portfolio-website",
        tools: [tool.next, tool.react, tool.tailwind, tool.ts],
      },
    ],
  },
  {
    id: "quant-finance",
    title: "Quantitative Finance",
    description:
      "Systematic trading and portfolio research built on walk-forward backtests, realistic trading costs, and honest statistical inference.",
    icon: <FaChartLine />,
    accent: {
      number: "text-emerald-300",
      iconBox: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
      line: "from-emerald-500/60",
    },
    projects: [
      {
        src: [
          "/projects/regime_lookahead.webp",
          "/projects/regime_regimes.webp",
          "/projects/regime_signals.webp",
        ],
        fit: "contain",
        title: "Regime-Aware Trend Following",
        description:
          "Tests whether hidden-Markov regime filters really improve momentum, Donchian and Kalman trend signals on 18 ETFs and SPY, using walk-forward HMMs and block-bootstrap inference to measure how much apparent alpha is just look-ahead bias.",
        link: "https://github.com/mateorual/regime-aware-trend-following",
        tools: [tool.python, tool.numpy, tool.pandas, tool.matplotlib],
      },
      {
        src: [
          "/projects/portfolio_wealth.webp",
          "/projects/portfolio_frontier.webp",
          "/projects/portfolio_weights.webp",
        ],
        fit: "contain",
        title: "Portfolio Construction Lab",
        description:
          "Walk-forward comparison of 1/N, minimum variance, Markowitz, Black-Litterman and risk parity on global ETFs and Indian equities, with optimisers written from first principles, transaction costs, and bootstrap inference.",
        link: "https://github.com/mateorual/portfolio-construction-lab",
        tools: [tool.python, tool.numpy, tool.pandas, tool.sklearn, tool.matplotlib],
      },
    ],
  },
];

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
        description="A curated set of applied projects grouped into machine learning, AI software, and quantitative finance, with links to the code and demos behind each build."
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

      <div className="w-full max-w-[1100px] mx-auto px-6 md:px-8 flex flex-col gap-20">
        {projectGroups.map((group, groupIndex) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`}>
            <div className="mb-7 flex items-start gap-4">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-lg ${group.accent.iconBox}`}
              >
                {group.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-xs tracking-[0.2em] ${group.accent.number}`}>
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                  <h3
                    id={`${group.id}-title`}
                    className="text-xl font-semibold text-white md:text-2xl"
                  >
                    {group.title}
                  </h3>
                  <div
                    className={`hidden h-px flex-1 bg-gradient-to-r to-transparent sm:block ${group.accent.line}`}
                  />
                </div>
                <p className="mt-1.5 max-w-2xl text-sm leading-6 text-slate-400">
                  {group.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              {group.projects.map((project) => (
                <PinProjectCard key={project.title} {...project} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default Projects;
