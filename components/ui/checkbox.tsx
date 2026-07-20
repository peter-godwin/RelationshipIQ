"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function Checkbox({ checked, onCheckedChange, className }: any) {
  return (
    <button
      type="button"
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "flex size-6 items-center justify-center rounded-lg border-2 transition-all",
        checked ? "bg-rose-500 border-rose-500" : "bg-white border-slate-200 dark:bg-white/5 dark:border-white/10",
        className
      )}
    >
      {checked && (
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <Check className="size-4 text-white stroke-[4px]" />
        </motion.div>
      )}
    </button>
  )
}

export function Switch({ checked, onCheckedChange, className }: any) {
  return (
    <button
      type="button"
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative h-7 w-12 rounded-full transition-colors",
        checked ? "bg-rose-500" : "bg-slate-200 dark:bg-white/10",
        className
      )}
    >
      <motion.div
        animate={{ x: checked ? 22 : 4 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="absolute top-1 size-5 rounded-full bg-white shadow-md"
      />
    </button>
  )
}
