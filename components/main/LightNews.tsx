"use client";

import React from "react";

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

const LightNews = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full py-20">
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        Latest News & Updates
      </h1>

      <div className="w-full max-w-5xl px-4 md:px-0 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {newsItems.map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-xl border border-white/10 bg-black/30 p-6"
            >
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
              
              <h3 className="text-xl font-bold mb-3 text-white">
                {item.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed">{item.content}</p>
              
              <div className="h-1 w-full mt-6 rounded-full overflow-hidden opacity-40">
                <div className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 w-1/3" />
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <span className="text-gray-400 text-sm italic">
            Stay tuned for more updates and announcements
          </span>
        </div>
      </div>
    </div>
  );
};

export default LightNews;
