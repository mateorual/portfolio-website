"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaEnvelope, FaGithub, FaLinkedin, FaCopy, FaCheck } from 'react-icons/fa';
import dynamic from 'next/dynamic';

// Dynamically import LeafletMap component
const LeafletMap = dynamic(() => import('./LeafletMap'), { 
  ssr: false,
  loading: () => <p>Loading map...</p>
});

const Contact: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = "maruizal.syr@gmail.com";

  useEffect(() => {
    setIsClient(true);  // Ensures the map only renders on the client
  }, []);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const mapCenter: [number, number] = [48.766070, 11.427446]; // Coordinates for Hanstraße 21, 85057 Ingolstadt

  return (
    <section id="contact" className="py-20 relative z-30">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0b2e] to-[#000000] opacity-90"></div>
      <div className="container mx-auto px-4 relative">
        <motion.h2 
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-12 flex justify-center items-center"
        >
          <span className="text-white mr-3">Get in</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500">
            Touch
          </span>
        </motion.h2>
        
        <div className="flex flex-col md:flex-row gap-12 justify-center">
          {/* Contact Info Card */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full md:w-2/3 lg:w-1/2 text-white"
          >
            <div className="bg-[#2a0e61] p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-semibold mb-6">Find Me Here</h3>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <FaMapMarkerAlt className="text-xl mr-4 text-indigo-400" />
                  <span className="text-lg">Ingolstadt, Germany</span>
                </div>
                
                <div className="flex items-center group">
                  <FaEnvelope className="text-xl mr-4 text-indigo-400" />
                  <span className="text-lg">{email}</span>
                  <button 
                    onClick={copyToClipboard}
                    className="ml-3 p-2 rounded-full hover:bg-indigo-700/30 transition-colors duration-300"
                    title="Copy email address"
                  >
                    {copied ? 
                      <FaCheck className="text-green-400" /> : 
                      <FaCopy className="text-indigo-400 group-hover:text-indigo-300" />
                    }
                  </button>
                  {copied && (
                    <span className="ml-2 text-sm text-green-400 animate-fade-in-out">
                      Copied!
                    </span>
                  )}
                </div>
                
                <a 
                  href="https://github.com/mateorual" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center hover:text-indigo-300 transition-colors duration-300"
                >
                  <FaGithub className="text-xl mr-4 text-indigo-400" />
                  <span className="text-lg">github.com/mateorual</span>
                </a>
                
                <a 
                  href="https://www.linkedin.com/in/mateoruizal/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center hover:text-indigo-300 transition-colors duration-300"
                >
                  <FaLinkedin className="text-xl mr-4 text-indigo-400" />
                  <span className="text-lg">linkedin.com/in/mateoruizal</span>
                </a>
              </div>
              
              <div className="mt-8 h-64 rounded-lg overflow-hidden shadow-lg border border-indigo-900/50">
                {isClient && <LeafletMap center={mapCenter} />}
              </div>
              
              <p className="mt-6 text-center text-indigo-200 italic">
                &quot;Swing by for a cup of colombian coffee, and let&apos;s stir up some exciting machine learning ideas!&quot;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
