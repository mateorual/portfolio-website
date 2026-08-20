"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaEnvelope, FaGithub, FaLinkedin, FaCopy, FaCheck } from "react-icons/fa";
import dynamic from "next/dynamic";
import SectionHeader from "../sub/SectionHeader";

const LeafletMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => <p className="text-sm text-indigo-200">Loading map...</p>,
});

const Contact: React.FC = () => {
  const [isClient, setIsClient] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = "maruizal.syr@gmail.com";

  useEffect(() => {
    setIsClient(true);
  }, []);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const mapCenter: [number, number] = [48.766070, 11.427446];

  return (
    <section id="contact" className="py-24 relative z-30">
      <div className="absolute inset-0 bg-gradient-to-b from-[#130821] to-[#000000] opacity-90"></div>
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeader
            eyebrow="Contact"
            title="Get in Touch"
            description="The easiest paths to reach me, review my work, or continue a conversation around data, machine learning, and applied AI."
            className="mb-12"
          />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 justify-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full md:w-2/3 lg:w-1/2 text-white"
          >
            <div className="bg-[#160a34]/90 p-8 rounded-lg shadow-lg border border-white/10">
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
                    {copied ? (
                      <FaCheck className="text-green-400" />
                    ) : (
                      <FaCopy className="text-indigo-400 group-hover:text-indigo-300" />
                    )}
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
                &quot;Swing by for a cup of Colombian coffee, and let&apos;s stir up some exciting machine learning ideas!&quot;
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
