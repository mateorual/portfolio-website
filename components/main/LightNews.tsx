"use client";

import React from "react";

interface NewsItem {
  id: number;
  date: string;
  title: string;
  content: string;
  category: string;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    date: "April 2025",
    title: "Working on a Research Project",
    content: "Normalizing flows-based anomaly detection for congenital heart disease.",
    category: "Update"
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
