"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

const DialogContext = React.createContext<{ open: boolean; setOpen: (open: boolean) => void } | null>(null)

export function Dialog({ open, onOpenChange, children }: any) {
  return (
    <DialogContext.Provider value={{ open, setOpen: onOpenChange }}>
      {children}
    </DialogContext.Provider>
  )
}

export function DialogTrigger({ children, asChild }: any) {
  const { setOpen } = React.useContext(DialogContext)!
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, { onClick: () => setOpen(true) } as any)
  }
  return <button onClick={() => setOpen(true)}>{children}</button>
}

export function DialogContent({ children, className }: any) {
  const { open, setOpen } = React.useContext(DialogContext)!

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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={cn(
                "relative w-full max-w-lg overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white p-8 shadow-[0_40px_100px_rgba(0,0,0,0.2)] dark:border-white/5 dark:bg-slate-900",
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
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

export function DialogHeader({ className, ...props }: any) {
  return <div className={cn("mb-6 flex flex-col gap-2", className)} {...props} />
}

export function DialogTitle({ className, ...props }: any) {
  return <h2 className={cn("text-3xl font-black tracking-tighter", className)} {...props} />
}

export function DialogDescription({ className, ...props }: any) {
  return <p className={cn("text-slate-500 dark:text-slate-400 font-medium", className)} {...props} />
}
