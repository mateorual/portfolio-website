"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import {
  slideInFromLeft,
  slideInFromRight,
  slideInFromTop,
} from "@/utils/motion";
import { SparklesIcon } from "@heroicons/react/24/solid";
import Image from "next/image";

const HeroContent = () => {
  const [showMore, setShowMore] = useState(false);

  const handleLearnMoreClick = () => {
    setShowMore(!showMore);
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      className="flex flex-col-reverse md:flex-row items-center justify-center px-6 md:px-20 mt-20 md:mt-40 w-full z-[20]"
    >
      <div className="h-full w-full flex flex-col gap-5 justify-center m-auto text-start">
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[8px] px-[7px] border border-[#7042f88b] opacity-[0.9]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[15px]">
            Machine Learning Engineer Portfolio
          </h1>
        </motion.div>

        <motion.div
          variants={slideInFromLeft(0.5)}
          className="flex flex-col gap-6 mt-6 text-4xl md:text-6xl font-bold text-white max-w-[600px] w-auto h-auto"
        >
          <span style={{ whiteSpace: "nowrap", display: "inline-block" }}>
            Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">Theory</span> and <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
              {" "}
              Real-World Innovation<br />{" "}
            </span>

            <span className="hover-effect text-xl md:text-2xl text-white block mt-4"
            style={{ fontSize: "2rem" }}>
              Hi! I&apos;m&nbsp; 
              <ReactTyped
                strings={[
                  " Mateo",
                  " Machine Learning Engineer",
                  " Data Scientist",
                ]}
                typeSpeed={50}
                backSpeed={50}
                loop
              />
            </span>
          </span>
        </motion.div>

        <motion.p
          variants={slideInFromLeft(0.8)}
          className="text-base md:text-lg text-gray-400 my-5 max-w-[600px]"
        >
          I&apos;m a master&apos;s student of Medical Data Science based in Germany. I&apos;m passionate about machine learning, mathematics, and statistics, driven by a natural curiosity 
          and a commitment to continuous self-improvement. My journey is fueled by a deep love for learning and evolving my skills, 
          always striving to push the boundaries of my knowledge.

          {showMore && (
            <>
              <br /><br />
              With a strong foundation in machine learning and statistical concepts, I tackle challenges with confidence and an open mind. I thrive
              in innovative environments and am dedicated to staying at the forefront of technology, reasons why I&apos;m seeking a role at an
              established tech company where I can further develop my expertise and contribute meaningfully.
              <br /><br />
              Let&apos;s connect and explore the endless possibilities of machine learning together!
            </>
          )}
        </motion.p>

        <motion.a
          variants={slideInFromLeft(1)}
          className="py-2 button-primary text-center text-white cursor-pointer rounded-lg max-w-[200px] mt-4"
          onClick={handleLearnMoreClick}
        >
          {showMore ? 'Show Less' : 'Learn More!'}
        </motion.a>
      </div>

      <motion.div
        variants={slideInFromRight(0.8)}
        className="w-full h-full flex justify-center items-center mb-10 md:mb-0"
      >
        <Image
          src="/mainIconsdark.svg"
          alt="work icons"
          height={400}
          width={400}
          className="w-[250px] h-[250px] md:w-[650px] md:h-[650px]"
        />
      </motion.div>
    </motion.div>
  );
};

export default HeroContent;