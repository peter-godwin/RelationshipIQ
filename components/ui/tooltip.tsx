"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export function Tooltip({ children, content }: any) {
  const [open, setOpen] = React.useState(false)
  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 5 }}
            className="absolute z-50 px-3 py-1.5 text-xs font-bold text-white bg-slate-950 rounded-lg shadow-xl -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap"
          >
            {content}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-950 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
