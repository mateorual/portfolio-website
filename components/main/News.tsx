"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { slideInFromTop, slideInFromLeft, slideInFromRight } from "@/utils/motion";
import SectionHeader from "../sub/SectionHeader";

interface NewsItem {
  id: number;
  date: string;
  title: string;
  content: React.ReactNode;
  category: string;
}

const newsItems: NewsItem[] = [
  {
    id: 5,
    date: "November 2026",
    title: "New Quantitative Finance Projects",
    content: (
      <>
        Published two systematic-trading research projects: <a href="https://github.com/mateorual/regime-aware-trend-following" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Regime-Aware Trend Following</a>, which measures how much look-ahead bias inflates HMM regime filters, and <a href="https://github.com/mateorual/portfolio-construction-lab" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Portfolio Construction Lab</a>, a walk-forward comparison of six portfolio construction methods.
      </>
    ),
    category: "Project"
  },
  {
    id: 4,
    date: "November 2026",
    title: "M.Sc. in Artificial Intelligence Completed",
    content: (
      <>
        Graduated with an M.Sc. in <a href="https://www.fau.eu/degree-program/artificial-intelligence-ai-m-sc/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Artificial Intelligence</a> from the <a href="https://www.fau.de/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Friedrich-Alexander-Universität Erlangen-Nürnberg (FAU)</a> at the beginning of November 2026.
      </>
    ),
    category: "Milestone"
  },
  {
    id: 1,
    date: "July 2026",
    title: "M.Sc. Thesis Completed",
    content: (
      <>
        Completed and successfully presented my thesis, <span className="italic">Machine Learning-Based Recognition and Differentiation of Porcine Voice Acoustics for Longitudinal Assessment of Laryngeal Surgical Outcomes</span>, carried out in cooperation with <a href="https://www.ucla.edu/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">UCLA</a>.
      </>
    ),
    category: "Thesis"
  },
  {
    id: 2,
    date: "July 2026",
    title: "Co-Authored Paper Published",
    content: (
      <>
        The paper <a href="https://onlinelibrary.wiley.com/doi/10.1002/lary.70738" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Vocal Outcomes After Cell-Based Outer Vocal Fold Implant in Porcine Bilateral Vocal Fold Resection</a>, for which I was a co-author, is now available online in <span className="italic">The Laryngoscope</span>.
      </>
    ),
    category: "Publication"
  },
  {
    id: 3,
    date: "Completed",
    title: "Research Project at IDEA Lab",
    content: (
      <>
        Completed a research project with the <a href="https://www.idea.tf.fau.eu/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">IDEA Lab</a> on Tabular Foundation Models for machine-learning-based prediction of risk and prognostic factors for liver metastasis from pancreatic neuroendocrine tumors. The code is available on <a href="https://github.com/mateorual/TabPFN_Liver_Metastasis" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">GitHub</a>.
      </>
    ),
    category: "Research"
  }
];

const News = () => {
  const [activeItem, setActiveItem] = useState<number | null>(null);

  return (
    <div className="flex flex-col items-center justify-center w-full py-24 relative z-[35]">
      <motion.div variants={slideInFromTop} initial="hidden" animate="visible">
        <SectionHeader
          eyebrow="Recent Highlights"
          title="Latest News & Updates"
          description="Research milestones, publications, and ongoing work that reflect where my interests in applied machine learning are moving next."
          className="mb-14"
        />
      </motion.div>

      <div className="w-full max-w-6xl px-4 md:px-0 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={index % 2 === 0 ? slideInFromLeft(index * 0.2) : slideInFromRight(index * 0.2)}
              initial="hidden"
              animate="visible"
              className={`relative overflow-hidden rounded-xl border border-white/10 backdrop-blur-sm transition-all duration-300 ${
                newsItems.length % 2 === 1 && index === 0 ? 'md:col-span-2' : ''
              } ${
                activeItem === item.id 
                  ? 'bg-gradient-to-br from-purple-900/40 to-cyan-900/40 scale-[1.02] shadow-lg shadow-purple-500/20' 
                  : 'bg-black/30 hover:bg-black/40'
              }`}
              onMouseEnter={() => setActiveItem(item.id)}
              onMouseLeave={() => setActiveItem(null)}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    item.category === 'Update' ? 'bg-purple-500/30 text-purple-200' :
                    item.category === 'Project' ? 'bg-cyan-500/30 text-cyan-200' :
                    item.category === 'Event' ? 'bg-amber-500/30 text-amber-200' :
                    'bg-emerald-500/30 text-emerald-200'
                  }`}>
                    {item.category}
                  </span>
                  <span className="text-gray-400 text-sm">{item.date}</span>
                </div>
                
                <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 ${
                  activeItem === item.id 
                    ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400' 
                    : 'text-white'
                }`}>
                  {item.title}
                </h3>
                
                <p className="text-gray-300 leading-relaxed">{item.content}</p>
                
                <div className={`h-1 w-full mt-6 rounded-full overflow-hidden ${
                  activeItem === item.id ? 'opacity-100' : 'opacity-40'
                }`}>
                  <div 
                    className={`h-full bg-gradient-to-r from-purple-500 to-cyan-500 transition-all duration-700 ${
                      activeItem === item.id ? 'w-full' : 'w-1/3'
                    }`}
                  />
                </div>
              </div>
              
              {activeItem === item.id && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-0 left-0 w-full h-full">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full filter blur-3xl transform -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-500/10 rounded-full filter blur-3xl transform translate-y-1/2 -translate-x-1/2" />
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          variants={slideInFromTop}
          initial="hidden"
          animate="visible"
          className="mt-12 text-center"
        >
          <span className="text-gray-400 text-sm italic">
            Stay tuned for more updates and announcements
          </span>
        </motion.div>
      </div>
    </div>
  );
};

export default News;
