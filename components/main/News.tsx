"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { slideInFromTop, slideInFromLeft, slideInFromRight } from "@/utils/motion";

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
    content: "Normalizing flows-based anomaly detection for congenital heart disease at the <a href='https://www.mad.tf.fau.de/' target='_blank' rel='noopener noreferrer' class='text-cyan-400 hover:underline'>Mad Lab</a>",
    category: "Update"
  }
];

const News = () => {
  const [activeItem, setActiveItem] = useState<number | null>(null);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full py-20 relative z-[35]">
      <motion.div
        variants={slideInFromTop}
        initial="hidden"
        animate="visible"
        className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10"
      >
        Latest News & Updates
      </motion.div>

      <div className="w-full max-w-5xl px-4 md:px-0 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={index % 2 === 0 ? slideInFromLeft(index * 0.2) : slideInFromRight(index * 0.2)}
              initial="hidden"
              animate="visible"
              className={`relative overflow-hidden rounded-xl border border-white/10 backdrop-blur-sm transition-all duration-300 ${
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
                
                <p 
                  className="text-gray-300 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: item.content }}
                />
                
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