"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

const TabsContext = React.createContext<{ value: string; onValueChange: (val: string) => void } | null>(null)

export function Tabs({ defaultValue, children, className }: any) {
  const [value, onValueChange] = React.useState(defaultValue)
  return (
    <TabsContext.Provider value={{ value, onValueChange }}>
      <div className={cn("space-y-4", className)}>{children}</div>
    </TabsContext.Provider>
  )
}

export function TabsList({ children, className }: any) {
  return (
    <div className={cn("inline-flex h-12 items-center justify-center rounded-2xl bg-slate-100 p-1 dark:bg-white/5", className)}>
      {children}
    </div>
  )
}

export function TabsTrigger({ value: triggerValue, children, className }: any) {
  const { value, onValueChange } = React.useContext(TabsContext)!
  const isActive = value === triggerValue

  return (
    <button
      onClick={() => onValueChange(triggerValue)}
      className={cn(
        "relative px-6 py-2 text-sm font-bold transition-all",
        isActive ? "text-slate-950 dark:text-white" : "text-slate-500 hover:text-slate-700",
        className
      )}
    >
      {isActive && (
        <motion.div
          layoutId="activeTab"
          className="absolute inset-0 rounded-xl bg-white shadow-sm dark:bg-slate-800"
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  )
}

export function TabsContent({ value: contentValue, children, className }: any) {
  const { value } = React.useContext(TabsContext)!
  if (value !== contentValue) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn("pt-4", className)}
    >
      {children}
    </motion.div>
  )
}
