"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

const SheetContext = React.createContext<{ open: boolean; setOpen: (open: boolean) => void } | null>(null)

export function Sheet({ open, onOpenChange, children }: any) {
  return (
    <SheetContext.Provider value={{ open, setOpen: onOpenChange }}>
      {children}
    </SheetContext.Provider>
  )
}

export function SheetTrigger({ children, asChild }: any) {
  const { setOpen } = React.useContext(SheetContext)!
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: () => setOpen(true) } as any)
  }
  return <button onClick={() => setOpen(true)}>{children}</button>
}

export function SheetContent({ children, side = "right", className }: any) {
  const { open, setOpen } = React.useContext(SheetContext)!

  const variants = {
    right: { x: "100%" },
    left: { x: "-100%" },
    top: { y: "-100%" },
    bottom: { y: "100%" },
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm"
          />
          <motion.div
            initial={variants[side as keyof typeof variants]}
            animate={{ x: 0, y: 0 }}
            exit={variants[side as keyof typeof variants]}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className={cn(
              "fixed z-50 bg-white p-8 shadow-2xl dark:bg-slate-900 border-slate-200 dark:border-white/5",
              side === "right" && "inset-y-0 right-0 w-full max-w-md border-l",
              side === "left" && "inset-y-0 left-0 w-full max-w-md border-r",
              side === "top" && "inset-x-0 top-0 h-auto border-b",
              side === "bottom" && "inset-x-0 bottom-0 h-auto border-t",
              className
            )}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute right-6 top-6 rounded-full p-2 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            >
              <X className="size-5" />
            </button>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export function SheetHeader({ className, ...props }: any) {
  return <div className={cn("mb-8 flex flex-col gap-2", className)} {...props} />
}

export function SheetTitle({ className, ...props }: any) {
  return <h2 className={cn("text-3xl font-black tracking-tighter", className)} {...props} />
}
