"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { slideInFromTop } from "@/utils/motion";
import SectionHeader from "../sub/SectionHeader";

const CV = () => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const openPreview = () => {
    setIsPreviewOpen(true);
  };

  const closePreview = () => {
    setIsPreviewOpen(false);
  };

  return (
    <div className="flex flex-col items-center justify-center py-24 relative z-[35]" id="cv">
      <SectionHeader
        eyebrow="Resume"
        title="Curriculum Vitae"
        description="A concise overview of my education, technical profile, projects, and professional experience."
        className="mb-12"
      />
      
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={slideInFromTop}
        className="flex flex-col items-center max-w-4xl w-full px-4"
      >
        <div className="w-full bg-[#0300145e] border border-[#7042f861] rounded-xl p-6 md:p-10 shadow-lg shadow-purple-500/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                My Professional Resume
              </h2>
              <p className="text-gray-300 mb-6">
                View or download my complete curriculum vitae to learn more about my education, 
                skills, and professional experience.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={openPreview}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full text-white font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                  Preview CV
                </button>
                
                <a 
                  href="/Curriculum Vitae_MateoRuiz.pdf" 
                  download
                  className="px-6 py-3 border border-white/20 rounded-full text-white font-medium hover:bg-white/10 transition-all flex items-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                  Download CV
                </a>
              </div>
            </div>
            
            <div className="relative w-[120px] h-[150px] md:w-[180px] md:h-[220px] flex-shrink-0">
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-500 to-cyan-500 blur-md opacity-30"></div>
              <div className="relative h-full w-full rounded-lg overflow-hidden border-2 border-white/10 flex items-center justify-center bg-black/40">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <div className="absolute bottom-2 left-0 right-0 text-center text-xs text-white/80 font-medium">CV.pdf</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* PDF Preview Modal */}
      {isPreviewOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4"
          onClick={closePreview} // Close when clicking the background
        >
          <div 
            className="relative w-full max-w-5xl h-[80vh] bg-white rounded-lg"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the content
          >
            <button 
              onClick={closePreview}
              className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors z-[101]"
              aria-label="Close preview"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <iframe 
              src="/Curriculum Vitae_MateoRuiz.pdf" 
              className="w-full h-full rounded-lg"
              title="CV Preview"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default CV;
