"use client";

import React from "react";
import Image from "next/image";
import {
  Backend_skill,
  Frontend_skill,
  Skill_data,
} from "@/constants";

const LightSkills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden pb-40 py-20"
    >
      <h1 className="text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10">
        My Skills
      </h1>
      
      <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10">
        I specialize in machine learning, data science, and web development. Here are some of the technologies I work with:
      </p>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-8 max-w-4xl mx-auto">
        {/* Only show a subset of skills to reduce memory usage */}
        {[...Skill_data, ...Frontend_skill, ...Backend_skill].slice(0, 18).map((skill, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="relative w-[60px] h-[60px] mb-2">
              <Image
                src={skill.Image}
                alt={skill.skill_name || "Skill"}
                width={60}
                height={60}
                loading="lazy"
                className="object-contain"
              />
            </div>
            <p className="text-gray-400 text-sm text-center">{skill.skill_name || "Skill"}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <p className="text-gray-400 text-sm">
          This is a lightweight version of the skills section to prevent memory issues.
        </p>
      </div>
    </section>
  );
};

export default LightSkills;
