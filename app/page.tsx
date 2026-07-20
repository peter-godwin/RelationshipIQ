"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, Heart, LockKeyhole, TrendingDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {features, metrics, signals} from "@/constants/static";
import {landingPageContainerVariants, landingPageItemVariants} from "@/constants/motionVariant";


export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfaf7] text-slate-950 dark:bg-slate-950 dark:text-white relative ">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-50" />
      
      <section className="relative border-b border-slate-200/80 bg-[radial-gradient(circle_at_top_left,rgba(244,63,94,0.12),transparent_32%),linear-gradient(135deg,#fffaf5_0%,#f8fafc_48%,#eef7f5_100%)] dark:border-white/10 dark:bg-[radial-gradient(circle_at_top_left,rgba(244,63,94,0.14),transparent_32%),linear-gradient(135deg,#0f172a_0%,#111827_52%,#17211f_100%)]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-slate-950 text-white shadow-xl shadow-slate-950/20 dark:bg-white dark:text-slate-950">
              <Heart className="size-5 text-rose-400" />
            </span>
            <span className="text-xl font-bold tracking-tight">RelationshipIQ</span>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 sm:gap-4"
          >
            <Link href="/auth/login">
              <Button variant="ghost" className="cursor-pointer text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white font-medium">
                Log in
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button className="cursor-pointer  bg-slate-950 text-white shadow-xl shadow-slate-950/10 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100 rounded-lg px-6">
                Sign up
              </Button>
            </Link>
          </motion.div>
        </nav>

        <div className="mx-auto grid max-w-7xl gap-16 px-5 pb-24 pt-12 md:px-8 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:pb-32 lg:pt-20">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={landingPageContainerVariants}
            className="max-w-3xl"
          >

            <motion.h1 
              variants={landingPageItemVariants}
              className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-tight text-slate-950 md:text-8xl dark:text-white"
            >
              Understand your relationship with <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-orange-500">confidence</span>.
            </motion.h1>
            <motion.p 
              variants={landingPageItemVariants}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 md:text-2xl dark:text-slate-300/90"
            >
              RelationshipIQ turns sensitive assessment data into a refined risk profile, practical insights, and a focused plan for what to improve next.
            </motion.p>
            <motion.div 
              variants={landingPageItemVariants}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Link href="/auth/signup" className="w-full sm:w-auto">
                <Button size="lg" className="cursor-pointer h-14 w-full bg-rose-600 px-8 text-lg font-semibold text-white shadow-2xl shadow-rose-600/30 hover:bg-rose-700 transition-all hover:scale-[1.02] active:scale-[0.98] rounded-xl">
                  Start assessment
                  <ArrowRight className="size-5" />
                </Button>
              </Link>
              <Link href="/auth/login" className="cursor-pointer w-full sm:w-auto">
                <Button size="lg" variant="outline" className="cursor-pointer h-14 w-full border-slate-200 bg-white/50 px-8 text-lg font-semibold text-slate-900 shadow-sm backdrop-blur-md hover:bg-white sm:w-auto dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 rounded-xl transition-all">
                  View dashboard
                </Button>
              </Link>
            </motion.div>
            <motion.div 
              variants={landingPageItemVariants}
              className="mt-12 grid grid-cols-2 sm:grid-cols-3 max-w-xl gap-3 sm:gap-4"
            >
              {metrics.map((metric) => (
                <div key={metric.label} className="group rounded-2xl border border-white/80 bg-white/40 p-4 sm:p-5 shadow-sm backdrop-blur-md transition-all hover:bg-white/60 dark:border-white/5 dark:bg-white/5 dark:hover:bg-white/10">
                  <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{metric.label}</p>
                  <p className={`mt-1 sm:mt-2 text-xl sm:text-3xl font-bold ${metric.tone}`}>{metric.value}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            className="relative perspective-1000 mt-8 lg:mt-0"
          >
            <div className="rounded-[2rem] sm:rounded-3xl border border-white/60 bg-slate-950/90 p-2 sm:p-3 shadow-[0_32px_80px_rgba(0,0,0,0.3)] backdrop-blur-2xl dark:border-white/10">
              <div className="rounded-[1.5rem] sm:rounded-2xl border border-white/10 bg-gradient-to-br from-[#111827] via-[#1e293b] to-[#17221f] p-5 sm:p-8 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 blur-[80px] -mr-32 -mt-32" />
                
                <div className="flex items-center justify-between border-b border-white/10 pb-5 sm:pb-6 relative z-10">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Current profile</p>
                    <h2 className="mt-1 text-xl sm:text-2xl font-bold">Low risk, improving</h2>
                  </div>
                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 sm:px-4 sm:py-1.5 text-[10px] sm:text-sm font-bold text-emerald-300 border border-emerald-400/20">Healthy trend</span>
                </div>
                
                <div className="grid gap-5 py-6 sm:py-8 sm:grid-cols-[1fr_1.2fr] relative z-10">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 flex flex-col justify-center">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Probability</p>
                    <p className="mt-2 text-5xl sm:text-7xl font-black tracking-tighter text-white">28%</p>
                    <div className="mt-5 h-2 rounded-full bg-white/5 overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "28%" }}
                        transition={{ duration: 1.5, delay: 1 }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    {signals.map((signal, index) => (
                      <motion.div 
                        key={signal} 
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1 + (index * 0.1) }}
                        className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 sm:px-5 sm:py-4 hover:bg-white/[0.06] transition-colors"
                      >
                        <span className="text-xs sm:text-sm font-medium text-slate-300">{signal}</span>
                        <span className="flex items-center gap-2 text-[10px] sm:text-sm font-bold text-teal-300">
                          <CheckCircle2 className="size-3 sm:size-4" />
                          {index === 3 ? "watch" : "stable"}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="rounded-xl sm:rounded-2xl border border-rose-300/10 bg-rose-400/5 p-4 sm:p-5 relative overflow-hidden"
                >
                  <div className="absolute left-0 top-0 w-1 h-full bg-rose-500" />
                  <div className="flex items-start gap-3 sm:gap-4">
                    <TrendingDown className="mt-0.5 size-4 sm:size-5 text-rose-300" />
                    <div>
                      <p className="font-bold text-rose-50 text-[10px] sm:text-sm">Recommended focus</p>
                      <p className="mt-1 text-[11px] sm:text-sm leading-relaxed text-rose-100/70 italic">
                        "Schedule one uninterrupted conversation about money pressure this week."
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
            
            <div className="absolute -z-10 -bottom-12 -right-12 size-64 bg-rose-500/20 blur-[100px] rounded-full" />
            <div className="absolute -z-10 -top-12 -left-12 size-64 bg-sky-500/10 blur-[100px] rounded-full" />
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 lg:py-32 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end mb-16"
        >
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600 mb-4">Built for clarity</p>
            <h2 className="text-4xl font-bold tracking-tight md:text-5xl text-slate-900 dark:text-white">
              Premium insight without clinical coldness.
            </h2>
          </div>
          <p className="text-xl leading-relaxed text-slate-600 dark:text-slate-400">
            The experience is designed for sensitive decisions: direct enough to be useful, calm enough to keep people engaged, and structured enough to support repeat assessment.
          </p>
        </motion.div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div 
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03)] dark:border-white/5 dark:bg-white/[0.03] transition-all"
              >
                <div className="mb-8 flex size-14 items-center justify-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-950/20 dark:bg-white dark:text-slate-950 group-hover:scale-110 transition-transform">
                  <Icon className="size-6 text-rose-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="leading-relaxed text-slate-600 dark:text-slate-400 text-lg">{feature.description}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      <section className="mx-5 mb-24 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-7xl rounded-[2.5rem] border border-slate-200 bg-slate-950 px-8 py-20 text-white dark:border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.2)] overflow-hidden relative"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(244,63,94,0.15),transparent_40%)]" />
          
          <div className="relative z-10 flex flex-col items-center text-center gap-10">
            <div className="max-w-3xl">
              <p className="text-rose-300 font-bold uppercase tracking-widest text-sm mb-6">RelationshipIQ</p>
              <h2 className="text-4xl font-bold tracking-tight md:text-6xl mb-8">
                Start with a calmer, <span className="italic text-rose-200">clearer</span> assessment.
              </h2>
            </div>
            <Link href="/auth/signup">
              <Button size="lg" className="cursor-pointer h-16 bg-white px-10 text-xl font-bold text-slate-950 hover:bg-slate-100 hover:scale-105 transition-all active:scale-95 rounded-2xl shadow-2xl shadow-white/10">
                Create account
                <ArrowRight className="size-6" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
      
      <footer className="mx-auto max-w-7xl px-5 py-12 border-t border-slate-200 dark:border-white/10 text-center relative z-10">
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            &copy; {new Date().getFullYear()} RelationshipIQ. AI-powered relationship patterns. Private & Secure.
        </p>
      </footer>
    </main>
  )
}
