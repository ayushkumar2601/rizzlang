"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { Boxes } from "./ui/background-boxes";

export function BackgroundBoxesDemo() {
  return (
    <div className="h-120 relative w-full overflow-hidden 
                    bg-gray-50 dark:bg-slate-900 
                    flex flex-col items-center justify-center">
      
      {/* Gradient mask overlay */}
      <div className="absolute inset-0 w-full h-full 
                      bg-white dark:bg-black 
                      z-20 [mask-image:radial-gradient(transparent,white)] 
                      pointer-events-none " />

      <Boxes />

      {/* Heading */}
      <h1
        className={cn(
          "md:text-8xl text-xl font-semibold relative z-20 ",
          "text-gray-800 dark:text-white"
        )}
      >
        GENz is Awwwesome
      </h1>

      {/* Subtitle */}
      <p
        className="text-center md:text-2xl text-xl mt-2 text-gray-600 dark:text-neutral-300 
                   relative z-20 "
      >
        Discover your very own coding language written in brainrot
      </p>
    </div>
  );
}
