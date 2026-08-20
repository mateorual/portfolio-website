"use client";

import React from "react";
import HeroAbout from "@/components/main/HeroAbout";
import Skills from "@/components/main/Skills";
import News from "@/components/main/News";
import Projects from "@/components/main/Projects";
import CV from "@/components/main/CV";
import Contact from "@/components/main/Contact";

export default function Home() {
  // Full version with all components
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-8 md:gap-12">
        {/* About Section */}
        <section id="about">
          <HeroAbout />
        </section>
        
        {/* Skills Section */}
        <Skills />
        
        {/* News Section */}
        <section id="news">
          <News />
        </section>
        
        {/* Projects Section */}
        <section id="projects">
          <Projects />
        </section>
        
        {/* CV Section */}
        <section id="cv">
          <CV />
        </section>
        
        {/* Contact Section */}
        <section id="contact">
          <Contact />
        </section>
      </div>
    </main>
  );
}
