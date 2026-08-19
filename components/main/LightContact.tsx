"use client";

import React, { useState } from 'react';
import { FaMapMarkerAlt, FaEnvelope, FaGithub, FaLinkedin, FaCopy, FaCheck } from 'react-icons/fa';

const LightContact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = "maruizal.syr@gmail.com";

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a0b2e] to-[#000000] opacity-90"></div>
      <div className="container mx-auto px-4 relative">
        <h2 className="text-4xl font-bold text-center mb-12 flex justify-center items-center">
          <span className="text-white mr-3">Get in</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500">
            Touch
          </span>
        </h2>
        
        <div className="flex flex-col md:flex-row gap-12 justify-center">
          {/* Contact Info Card */}
          <div className="w-full md:w-2/3 lg:w-1/2 text-white">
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
                    <span className="ml-2 text-sm text-green-400">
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
              
              <div className="mt-8 h-64 rounded-lg overflow-hidden shadow-lg border border-indigo-900/50 flex items-center justify-center bg-indigo-900/30">
                <div className="text-center">
                  <FaMapMarkerAlt className="text-4xl text-indigo-400 mx-auto mb-4" />
                  <p className="text-indigo-200">Ingolstadt, Germany</p>
                  <p className="text-xs text-indigo-300 mt-2">Map view disabled to conserve memory</p>
                </div>
              </div>
              
              <p className="mt-6 text-center text-indigo-200 italic">
                &quot;Swing by for a cup of colombian coffee, and let&apos;s stir up some exciting machine learning ideas!&quot;
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-10 text-center">
          <p className="text-gray-400 text-sm">
            This is a lightweight version of the contact section to prevent memory issues.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LightContact;
