"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

type AccordionContextValue = {
  value: string | string[]
  onValueChange: (value: string) => void
  type: "single" | "multiple"
}

const AccordionContext = React.createContext<AccordionContextValue | null>(null)

function useAccordion() {
  const context = React.useContext(AccordionContext)
  if (!context) {
    throw new Error("Accordion components must be wrapped in <Accordion />")
  }
  return context
}

interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple"
  defaultValue?: string | string[]
  value?: string | string[]
  onValueChange?: (value: any) => void
}

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ type = "single", defaultValue, value: valueProp, onValueChange, children, className, ...props }, ref) => {
    const [internalValue, setInternalValue] = React.useState<string | string[]>(
      defaultValue || (type === "multiple" ? [] : ""),
    )

    const isControlled = valueProp !== undefined
    const value = isControlled ? valueProp : internalValue

    const handleValueChange = React.useCallback(
      (itemValue: string) => {
        let newValue: string | string[]
        if (type === "single") {
          newValue = value === itemValue ? "" : itemValue
        } else {
          const currentValues = Array.isArray(value) ? value : []
          newValue = currentValues.includes(itemValue)
            ? currentValues.filter((v) => v !== itemValue)
            : [...currentValues, itemValue]
        }

        if (!isControlled) {
          setInternalValue(newValue)
        }
        onValueChange?.(newValue)
      },
      [isControlled, onValueChange, type, value],
    )

    return (
      <AccordionContext.Provider value={{ value, onValueChange: handleValueChange, type }}>
        <div ref={ref} className={cn("space-y-1", className)} {...props}>
          {children}
        </div>
      </AccordionContext.Provider>
    )
  },
)
Accordion.displayName = "Accordion"

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string
}

const AccordionItemContext = React.createContext<{ value: string } | null>(null)

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(({ value, className, ...props }, ref) => {
  return (
    <AccordionItemContext.Provider value={{ value }}>
      <div
        ref={ref}
        className={cn("border-b border-slate-200 dark:border-white/10 last:border-none", className)}
        {...props}
      />
    </AccordionItemContext.Provider>
  )
})
AccordionItem.displayName = "AccordionItem"

const AccordionTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ children, className, ...props }, ref) => {
    const { value, onValueChange, type } = useAccordion()
    const itemValue = React.useContext(AccordionItemContext)?.value
    
    if (!itemValue) throw new Error("AccordionTrigger must be used within AccordionItem")

    const isOpen = type === "single" 
      ? value === itemValue 
      : Array.isArray(value) && value.includes(itemValue)

    return (
      <button
        ref={ref}
        type="button"
        onClick={() => onValueChange(itemValue)}
        className={cn(
          "flex w-full items-center justify-between py-4 text-sm font-bold transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
          className,
        )}
        data-state={isOpen ? "open" : "closed"}
        {...props}
      >
        {children}
        <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-300" />
      </button>
    )
  },
)
AccordionTrigger.displayName = "AccordionTrigger"

const AccordionContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ children, className, ...props }, ref) => {
    const { value, type } = useAccordion()
    const itemValue = React.useContext(AccordionItemContext)?.value

    if (!itemValue) throw new Error("AccordionContent must be used within AccordionItem")

    const isOpen = type === "single" 
      ? value === itemValue 
      : Array.isArray(value) && value.includes(itemValue)

    return (
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            ref={ref}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden text-sm"
            {...props}
          >
            <div className={cn("pb-4 pt-0 text-slate-600 dark:text-slate-400 leading-relaxed", className)}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    )
  },
)
AccordionContent.displayName = "AccordionContent"

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
