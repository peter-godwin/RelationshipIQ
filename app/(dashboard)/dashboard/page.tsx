"use client"

import Link from "next/link"
import { ArrowRight, BarChart3, Calendar, CheckCircle2, ShieldCheck, Sparkles, TrendingDown, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import Loader from "@/components/ui/loader"
import { motion, AnimatePresence } from "framer-motion"
import {focusAreas, recentAssessments, scoreCards} from "@/constants/static";
import {dashboardContainerVariants, dashboardItemVariants} from "@/constants/motionVariant";
import {Counter} from "@/components/counter/counter";


export default function DashboardPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1200)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={dashboardContainerVariants}
      className="mx-auto max-w-7xl space-y-10 pb-20"
    >
      <motion.section 
        variants={dashboardItemVariants}
        className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-[linear-gradient(135deg,#0f172a_0%,#1e293b_50%,#2d1b24_100%)] text-white shadow-[0_32px_64px_rgba(0,0,0,0.2)] dark:border-white/5"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 blur-[100px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 blur-[80px] -ml-32 -mb-32" />
        
        <div className="grid gap-8 p-6 md:p-12 lg:grid-cols-[1.2fr_0.8fr] relative z-10">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-medium text-rose-100 backdrop-blur-md">
              <ShieldCheck className="size-4" />
              Confidential relationship dashboard
            </div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl leading-[1.1]">
              Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Godwin</span>
            </h1>
            <p className="mt-4 sm:mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-slate-300">
              Your profile is showing positive movement. The primary focus for this cycle is <span className="text-rose-200 font-semibold underline decoration-rose-500/30 underline-offset-4">financial stress reduction</span>.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/dashboard/prediction" className="w-full sm:w-auto">
                <Button size="lg" className="cursor-pointer h-12 sm:h-14 w-full bg-white text-slate-950 hover:bg-slate-100 sm:w-auto rounded-xl px-8 font-bold text-base sm:text-lg shadow-xl shadow-white/5">
                  New assessment
                  <ArrowRight className="size-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="cursor-pointer h-12 sm:h-14 w-full border-white/10 bg-white/5 text-white hover:bg-white/10 sm:w-auto rounded-xl px-8 font-bold text-base sm:text-lg backdrop-blur-sm">
                <Calendar className="size-5" />
                Schedule check-in
              </Button>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="rounded-2xl sm:rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden flex flex-col justify-center"
          >
            <div className="absolute top-0 right-0 p-4">
               <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300 border border-emerald-400/20">
                Low Risk
              </span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">Relationship risk</p>
            <div className="flex items-baseline gap-2">
              <p className="text-6xl sm:text-8xl font-black tracking-tighter">
                <Counter value={28} />%
              </p>
              <p className="text-xs font-semibold text-emerald-300 bg-emerald-400/10 px-2 py-0.5 rounded-md border border-emerald-400/20">
                <TrendingDown className="inline size-3 mr-1" />
                -8%
              </p>
            </div>
            <div className="mt-6 sm:mt-8 h-2.5 sm:h-3 rounded-full bg-white/5 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "28%" }}
                transition={{ duration: 1.5, delay: 0.6 }}
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-sky-400" 
              />
            </div>
            <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-2 sm:gap-4 ">
              {[
                { label: "Signal", val: "Strong" },
                { label: "Data", val: "12 runs" },
                { label: "Next", val: "7 days" }
              ].map((item) => (
                <div key={item.label} className="text-center rounded-xl sm:rounded-2xl bg-white/5 p-3 sm:p-4 border border-white/5">
                  <p className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">{item.label}</p>
                  <p className="text-xs sm:text-sm font-bold">{item.val}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section variants={dashboardItemVariants} className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {scoreCards.map((card, idx) => {
          const Icon = card.icon
          return (
            <motion.div 
              key={card.label}
              whileHover={{ y: -5 }}
              className="group rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.02)] dark:border-white/5 dark:bg-white/[0.03] transition-all"
            >
              <div className="flex items-start justify-between mb-4 sm:mb-6">
                <div className={`flex size-12 sm:size-14 items-center justify-center rounded-xl sm:rounded-2xl ${card.bgColor} transition-transform group-hover:scale-110`}>
                  <Icon className={`size-6 sm:size-7 ${card.tone}`} />
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">{card.label}</p>
                  <p className="mt-1 sm:mt-2 text-3xl sm:text-4xl font-black tracking-tight text-slate-950 dark:text-white">{card.value}</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                {card.detail}
              </p>
            </motion.div>
          )
        })}
      </motion.section>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <motion.section variants={dashboardItemVariants} className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.02)] dark:border-white/5 dark:bg-white/[0.03]">
          <div className="flex items-center justify-between gap-4 mb-6 sm:mb-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-rose-500">Priority insights</p>
              <h2 className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold tracking-tight">This week</h2>
            </div>
            <div className="size-10 sm:size-12 rounded-xl sm:rounded-2xl bg-amber-50 dark:bg-amber-500/10 flex items-center justify-center">
              <Sparkles className="size-5 sm:size-6 text-amber-500" />
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="group rounded-2xl border border-rose-100 bg-rose-50/50 p-5 sm:p-6 dark:border-rose-400/10 dark:bg-rose-400/5 transition-all hover:bg-rose-50 dark:hover:bg-rose-400/10">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="size-9 sm:size-10 rounded-lg sm:rounded-xl bg-white dark:bg-rose-500/20 flex items-center justify-center shadow-sm flex-shrink-0">
                  <TrendingDown className="size-4 sm:size-5 text-rose-600 dark:text-rose-300" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">Financial pressure</p>
                  <p className="mt-1 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">Your lowest scoring area is not severe, but it is a likely source of conflict.</p>
                </div>
              </div>
            </div>
            
            <div className="group rounded-2xl border border-slate-200 p-5 sm:p-6 dark:border-white/5 transition-all hover:bg-slate-50 dark:hover:bg-white/5">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="size-9 sm:size-10 rounded-lg sm:rounded-xl bg-slate-100 dark:bg-emerald-500/20 flex items-center justify-center shadow-sm flex-shrink-0">
                  <CheckCircle2 className="size-4 sm:size-5 text-emerald-500" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-base sm:text-lg leading-tight">Repair attempts</p>
                  <p className="mt-1 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">Follow-up responses show better recovery after disagreement than before.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        <motion.section variants={dashboardItemVariants} className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.02)] dark:border-white/5 dark:bg-white/[0.03]">
          <div className="flex items-center justify-between gap-4 mb-6 sm:mb-10">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Signal health</p>
              <h2 className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold tracking-tight">Analytics</h2>
            </div>
            <div className="size-10 sm:size-12 rounded-xl sm:rounded-2xl bg-slate-100 dark:bg-white/10 flex items-center justify-center">
              <BarChart3 className="size-5 sm:size-6 text-slate-400" />
            </div>
          </div>
          
          <div className="space-y-6 sm:space-y-8">
            {focusAreas.map((area, index) => (
              <div key={area.label} className="group">
                <div className="mb-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{area.label}</span>
                    <span className={`px-1.5 py-0.5 rounded-md text-[8px] sm:text-[10px] font-black uppercase tracking-tighter ${area.score > 70 ? 'bg-emerald-400/10 text-emerald-500' : area.score > 50 ? 'bg-amber-400/10 text-amber-500' : 'bg-rose-400/10 text-rose-500'}`}>
                      {area.score > 70 ? 'Optimal' : area.score > 50 ? 'Steady' : 'Action'}
                    </span>
                  </div>
                  <span className="text-xs sm:text-sm font-black tracking-tighter text-slate-950 dark:text-white">{area.score}%</span>
                </div>
                <div className="h-2.5 sm:h-3 rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${area.score}%` }}
                    transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                    className={`h-full rounded-full ${area.color} shadow-[0_0_15px_-3px_rgba(0,0,0,0.1)]`} 
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      <motion.section variants={dashboardItemVariants} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.02)] dark:border-white/5 dark:bg-white/[0.03]">
        <div className="flex flex-col gap-4 border-b border-slate-200 px-6 sm:px-8 py-5 sm:py-6 dark:border-white/5 md:flex-row md:items-center md:justify-between bg-slate-50/50 dark:bg-white/5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Assessment log</p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight">Recent history</h2>
          </div>
          <Button variant="outline" className="cursor-pointer h-10 sm:h-11 rounded-xl border-slate-200 bg-white px-5 sm:px-6 font-bold text-sm sm:text-base text-slate-950 shadow-sm hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10">
            View full history
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          {recentAssessments.map((assessment, index) => (
            <motion.div 
              key={assessment.date} 
              whileHover={{ backgroundColor: "rgba(0,0,0,0.01)" }}
              className="grid gap-3 sm:gap-6 px-6 sm:px-8 py-5 sm:py-6 grid-cols-[1fr_auto] sm:grid-cols-[1fr_auto_auto] items-center transition-colors"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <div className={`size-2.5 sm:size-3 rounded-full ${assessment.accent} shadow-[0_0_10px_rgba(0,0,0,0.1)]`} />
                <div>
                  <p className="text-base sm:text-lg font-bold text-slate-950 dark:text-white leading-tight">{assessment.date}</p>
                  <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">{assessment.status}</p>
                </div>
              </div>
              <div className="text-right sm:text-left row-start-1 col-start-2 sm:row-auto sm:col-auto">
                <p className="text-2xl sm:text-3xl font-black tracking-tighter text-slate-950 dark:text-white">{assessment.probability}</p>
              </div>
              <div className="flex justify-end col-span-2 sm:col-auto pt-1 sm:pt-0">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold ${assessment.trend.includes('better') ? 'bg-emerald-400/10 text-emerald-500' : 'bg-slate-100 text-slate-500 dark:bg-white/5'}`}>
                  {assessment.trend}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  )
}
