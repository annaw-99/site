"use client";

import { motion } from "motion/react"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black font-sans">
      <div className="flex flex-col items-start justify-center">
        <motion.h1 className="2xl:text-[96px] origin-[70%_70%] cursor-pointer"
        whileHover={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
        transition={{ duration: 1.0, ease: "easeInOut",}}>
          👋
        </motion.h1>
        <h1 className="text-white font-semibold 2xl:text-[96px]">Hello, I'm Anna *waves*</h1>
        <h3 className="text-white font-semibold 2xl:text-[56px] 2xl:max-w-7xl">
          I’m a software developer, app enthusiast, and boba lover.
        </h3>

        <h6 className="text-white font-semibold 2xl:text-[36px] 2xl:max-w-5xl 2xl:mt-[100px]">
          Check out my&nbsp;
          <a className="cursor-pointer underline" href="https://github.com/annaw-99" target="_blank" rel="noopener noreferrer">GitHub</a>, 
          find me on&nbsp;
          <a className="cursor-pointer underline" href="https://www.linkedin.com/in/tungyen-wang" target="_blank" rel="noopener noreferrer">LinkedIn</a>, 
          send me an&nbsp;
          <a className="cursor-pointer underline" href="mailto:annawang9909@gmail.com">email</a>, 
          saying ‘hi’, or scroll down to see some of my work.</h6>
      </div>
      
    </div>
  );
}
