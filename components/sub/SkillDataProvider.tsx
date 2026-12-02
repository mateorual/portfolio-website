"use client"

import React from 'react'
import {motion} from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image';
import { IconType } from 'react-icons';
import { SiDatabricks, SiKubernetes, SiQuantconnect } from 'react-icons/si';

interface Props {
    src: string;
    width: number;
    height: number;
    index: number;
    skillName: string;
}

// Skills rendered from react-icons (brand colour) instead of an image in /public
const ICON_SKILLS: Record<string, { Icon: IconType; color: string }> = {
    "QuantConnect / LEAN": { Icon: SiQuantconnect, color: "#ff9d1b" },
    "Databricks": { Icon: SiDatabricks, color: "#ff3621" },
    "Kubernetes": { Icon: SiKubernetes, color: "#326ce5" },
};

const logoSize = "h-[40px] w-[40px] sm:h-[50px] sm:w-[50px] md:h-[60px] md:w-[60px] lg:h-[80px] lg:w-[80px]";

const SkillDataProvider = ({ src, width, height, index, skillName} : Props) => {
    const {ref, inView} = useInView({
        triggerOnce: true
    })

    const imageVariants = {
        hidden: {opacity: 0},
        visible: {opacity: 1}
    }

    const animationDelay = 0.3
    const iconSkill = ICON_SKILLS[skillName]
    const imageClassName = `${logoSize} object-contain ${
      skillName === "PyQt" ? "scale-125" : ""
    }`

  return (
  <motion.div
  ref={ref}
  initial="hidden"
  variants={imageVariants}
  animate={inView ? "visible" : "hidden"}
  custom={index}
  transition={{delay: index * animationDelay}}
  tabIndex={0}
  className="group flex flex-col items-center gap-2 rounded-xl border border-white/0 p-2 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/5 hover:shadow-lg hover:shadow-cyan-500/10 focus-within:border-cyan-400/30"
  >
    <span className="whitespace-nowrap rounded-full border border-cyan-400/30 bg-[#0c0a24]/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-cyan-100 shadow-sm shadow-cyan-500/10 transition-colors duration-300 group-hover:border-cyan-300/60 group-hover:text-white sm:text-xs">
      {skillName}
    </span>
    <div className={`flex items-center justify-center ${logoSize}`}>
      {iconSkill ? (
        <iconSkill.Icon
          aria-label={skillName}
          role="img"
          className={logoSize}
          style={{ color: iconSkill.color }}
        />
      ) : (
        <Image
          src={src}
          width={width}
          height={height}
          alt={skillName}
          loading="lazy"
          className={imageClassName}
        />
      )}
    </div>
  </motion.div>
  )
}

export default SkillDataProvider
