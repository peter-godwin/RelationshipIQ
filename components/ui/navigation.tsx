"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, LogOut, Menu, Home, BarChart3, Plus, Shield } from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {navLinks} from "@/constants/static";

export function Navigation() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])


  return (
    <nav className={cn(
      "sticky top-0 z-50 transition-all duration-500 px-6 md:px-12 py-4",
      scrolled ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-white/5 py-3" : "bg-transparent py-5"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="relative">
             <div className="absolute inset-0 bg-rose-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
             <div className="relative w-10 h-10 bg-slate-950 dark:bg-white rounded-xl flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110">
                <Heart className="w-5 h-5 text-rose-500" />
             </div>
          </div>
          <span className="hidden sm:inline text-xl font-black tracking-tighter bg-gradient-to-r from-slate-950 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
            RelationshipIQ
          </span>
        </Link>

        <div className="hidden md:flex items-center bg-slate-100/50 dark:bg-white/5 p-1 rounded-2xl border border-slate-200/50 dark:border-white/5 backdrop-blur-sm">
          {navLinks.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-6 py-2 text-sm font-bold transition-all rounded-xl flex items-center gap-2",
                  isActive ? "text-slate-950 dark:text-white" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute inset-0 bg-white dark:bg-slate-800 shadow-sm rounded-xl border border-slate-200/50 dark:border-white/10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <Icon className={cn("w-4 h-4 relative z-10", isActive ? "text-rose-500" : "")} />
                <span className="relative z-10">{link.label}</span>
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
             <Shield className="size-3" />
             Encrypted
          </div>
          
          <Button variant="ghost" size="sm" className="hidden md:flex rounded-xl font-bold gap-2 text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden rounded-xl hover:bg-slate-100 dark:hover:bg-white/5">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="rounded-l-[2.5rem]">
              <SheetHeader>
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-4 mt-8">
                {navLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-4 p-5 rounded-2xl text-lg font-bold border transition-all",
                        pathname === link.href 
                          ? "bg-slate-950 text-white border-slate-950 shadow-xl" 
                          : "bg-slate-50 dark:bg-white/5 border-transparent text-slate-600"
                      )}
                    >
                      <Icon className="w-6 h-6" />
                      {link.label}
                    </Link>
                  )
                })}
                <div className="mt-auto pt-10">
                   <Button variant="outline" className="w-full h-14 rounded-2xl font-black gap-3 text-rose-500 border-rose-100 hover:bg-rose-50">
                     <LogOut className="w-5 h-5" />
                     Sign Out
                   </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}

