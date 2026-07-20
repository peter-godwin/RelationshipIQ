"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export function Badge({ children, variant = "default", className }: any) {
  const variants = {
    default: "bg-slate-100 text-slate-900 dark:bg-white/5 dark:text-white",
    outline: "border border-slate-200 text-slate-900 dark:border-white/10 dark:text-white",
    rose: "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400",
  }
  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest", variants[variant as keyof typeof variants], className)}>
      {children}
    </span>
  )
}
