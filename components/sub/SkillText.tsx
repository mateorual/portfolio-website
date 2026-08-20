"use client"
import React from 'react'
import {motion} from 'framer-motion'
import { slideInFromLeft, slideInFromRight, slideInFromTop } from '@/utils/motion'
import { SparklesIcon } from '@heroicons/react/24/solid'

const SkillText = () => {
  return (
    <div className='w-full h-auto flex flex-col items-center justify-center'>
        <motion.div
          variants={slideInFromTop}
          className="Welcome-box py-[10px] px-[9px] border border-[#7042f88b] opacity-[0.9]"
        >
          <SparklesIcon className="text-[#b49bff] mr-[10px] h-5 w-5" />
          <h1 className="Welcome-text text-[18px]">
            Skills toolbox
          </h1>
        </motion.div>

        <motion.div
        variants={slideInFromLeft(0.5)}
        className='text-[30px] text-white font-medium mt-[10px] text-center mb-[15px]'
        >
            Transforming Data into Insights with <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500">
    Cutting-Edge Tools
  </span>
        </motion.div>

        <p className="max-w-3xl px-4 text-center text-sm leading-7 text-slate-300 md:text-base">
          A compact overview of the languages, libraries, cloud tools, and quantitative workflows I use to move from messy data to reliable models and interpretable results.
        </p>
        
        <motion.div
        variants={slideInFromRight(0.5)}
        className='cursive text-[25px] text-gray-200 mb-10 mt-[18px] text-center'
        >
            &quot;Once you stop learning, you start dying.&quot;
            
        </motion.div>
    </div>
  )
}

export default SkillText
