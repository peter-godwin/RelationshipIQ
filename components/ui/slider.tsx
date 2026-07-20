"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onValueChange?: (value: number[]) => void
}

const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, min = 0, max = 100, step = 1, value, defaultValue, onValueChange, ...props }, ref) => {
    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = parseFloat(e.target.value)
      onValueChange?.([val])
    }

    const currentVal = Array.isArray(value) ? value[0] : (value as number) || (Array.isArray(defaultValue) ? defaultValue[0] : (defaultValue as number)) || 0
    const percentage = ((currentVal - Number(min)) / (Number(max) - Number(min))) * 100

    return (
      <div className={cn("relative flex w-full touch-none items-center select-none py-4", className)}>
        {/* Progress Track Background */}
        <div className="absolute h-1.5 w-full rounded-full bg-slate-200 dark:bg-white/10" />
        
        {/* Colored Progress Fill */}
        <motion.div 
          className="absolute h-1.5 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.4)]"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />

        {/* Native Input (Hidden but Functional) */}
        <input
          type="range"
          ref={ref}
          min={min}
          max={max}
          step={step}
          value={currentVal}
          onChange={handleInput}
          className="relative z-10 w-full h-1.5 opacity-0 cursor-pointer"
          {...props}
        />
        
        {/* Visual Thumb */}
        <motion.div 
          className="absolute size-5 rounded-full bg-white border-2 border-rose-500 shadow-lg pointer-events-none z-20"
          animate={{ left: `calc(${percentage}% - 10px)` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      </div>
    )
  }
)
Slider.displayName = "Slider"

export { Slider }
