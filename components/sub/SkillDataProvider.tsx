"use client"

import React from 'react'
import {motion} from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image';
import { SiQuantconnect } from 'react-icons/si';

interface Props {
    src: string;
    width: number;
    height: number;
    index: number;
    skillName: string;
}

const SkillDataProvider = ({ src, width, height, index, skillName} : Props) => {
    const {ref, inView} = useInView({
        triggerOnce: true
    })

    const imageVariants = {
        hidden: {opacity: 0},
        visible: {opacity: 1}
    }

    const animationDelay = 0.3
    const imageClassName = `h-[40px] w-[40px] object-contain sm:h-[50px] sm:w-[50px] md:h-[60px] md:w-[60px] lg:h-[80px] lg:w-[80px] ${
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
  className="group relative flex items-center justify-center rounded-xl border border-white/0 p-2 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/5 hover:shadow-lg hover:shadow-cyan-500/10 focus-within:border-cyan-400/30"
  >
    {skillName.includes("QuantConnect") ? (
      <SiQuantconnect
        aria-label="QuantConnect"
        className="h-[40px] w-[40px] text-[#ff9d1b] sm:h-[50px] sm:w-[50px] md:h-[60px] md:w-[60px] lg:h-[80px] lg:w-[80px]"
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
    <span className="pointer-events-none absolute -bottom-9 left-1/2 z-40 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-zinc-950/95 px-2.5 py-1 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
      {skillName}
    </span>
  </motion.div>
  )
}

export default SkillDataProvider
