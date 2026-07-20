"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

export function Popover({ children }: any) {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="relative inline-block">
      {React.Children.map(children, (child) => {
        if (child.type === PopoverTrigger) return React.cloneElement(child, { onClick: () => setOpen(!open) })
        if (child.type === PopoverContent) return <AnimatePresence>{open && React.cloneElement(child, { close: () => setOpen(false) })}</AnimatePresence>
        return child
      })}
    </div>
  )
}

export function PopoverTrigger({ children, onClick }: any) {
  return <div onClick={onClick} className="cursor-pointer">{children}</div>
}

export function PopoverContent({ children, className, close }: any) {
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={close} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className={cn(
          "absolute z-50 mt-2 w-72 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/5 dark:bg-slate-900",
          className
        )}
      >
        {children}
      </motion.div>
    </>
  )
}
