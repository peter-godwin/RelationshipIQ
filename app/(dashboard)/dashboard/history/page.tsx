"use client"

import { Calendar, TrendingUp, TrendingDown, Filter, Download } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import {assessmentHistory} from "@/constants/static";
import {containerVariants, itemVariants} from "@/constants/motionVariant";

export default function HistoryPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-10 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-rose-500 mb-2">Temporal Analysis</p>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 dark:text-white tracking-tighter">Assessment History</h1>
          <p className="text-base sm:text-xl text-slate-500 dark:text-slate-400 mt-3 sm:mt-4 max-w-2xl leading-relaxed">
            Track your relationship patterns over time to identify long-term stability trends.
          </p>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <Button variant="outline" className="cursor-pointer flex-1 sm:flex-none rounded-xl border-slate-200 h-10 sm:h-12 px-4 sm:px-6 font-bold text-xs sm:text-sm flex gap-2">
            <Filter className="size-4" />
            Filter
          </Button>
          <Button variant="outline" className="cursor-pointer flex-1 sm:flex-none rounded-xl border-slate-200 h-10 sm:h-12 px-4 sm:px-6 font-bold text-xs sm:text-sm flex gap-2">
            <Download className="size-4" />
            Export
          </Button>
        </div>
      </div>

      <motion.div 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl rounded-[1.5rem] md:rounded-[2.5rem] border border-slate-200 dark:border-white/5 overflow-hidden shadow-[0_32px_64px_rgba(0,0,0,0.03)]"
      >
        <div className="hidden md:grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-4 px-10 py-8 border-b border-slate-100 dark:border-white/5 font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">
          <div>Assessment Date</div>
          <div>Risk Score</div>
          <div>Health Status</div>
          <div className="text-right">Relative Change</div>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          {assessmentHistory.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ backgroundColor: "rgba(0,0,0,0.01)" }}
              className="flex flex-col md:grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-4 px-6 py-6 md:px-10 md:py-8 transition-colors md:items-center group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="size-10 rounded-xl bg-slate-50 dark:bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                  <Calendar className="w-5 h-5 text-slate-400 group-hover:text-rose-500 transition-colors" />
                </div>
                <span className="text-slate-900 dark:text-white font-bold text-lg">{item.date}</span>
              </div>
              <div className="flex items-center justify-between md:block">
                <span className="md:hidden text-[10px] font-black uppercase tracking-widest text-slate-400">Score</span>
                <span className="text-2xl md:text-3xl font-black tracking-tighter bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent group-hover:from-rose-500 group-hover:to-orange-500 transition-all">
                  {item.score}%
                </span>
              </div>
              <div className="flex items-center justify-between md:block">
                <span className="md:hidden text-[10px] font-black uppercase tracking-widest text-slate-400">Status</span>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  item.trend === 'positive' ? 'bg-emerald-400/10 text-emerald-500 border border-emerald-400/20' : 
                  item.trend === 'negative' ? 'bg-rose-400/10 text-rose-500 border border-rose-400/20' : 
                  'bg-slate-100 dark:bg-white/5 text-slate-500 border border-slate-200 dark:border-white/10'
                }`}>
                  {item.status}
                </span>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-3 font-black tracking-tighter pt-4 md:pt-0 border-t border-slate-100 md:border-none dark:border-white/5">
                <span className="md:hidden text-[10px] font-black uppercase tracking-widest text-slate-400">Change</span>
                <div className="flex items-center gap-3">
                  <span className={`text-lg ${
                    item.trend === 'positive' ? 'text-emerald-500' : 
                    item.trend === 'negative' ? 'text-rose-500' : 
                    'text-slate-400'
                  }`}>
                    {item.change}
                  </span>
                  {item.change.startsWith("↓") ? (
                    <div className="size-8 rounded-lg bg-emerald-400/10 flex items-center justify-center">
                      <TrendingDown className="w-4 h-4 text-emerald-500" />
                    </div>
                  ) : item.change.startsWith("↑") ? (
                    <div className="size-8 rounded-lg bg-rose-400/10 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-rose-500" />
                    </div>
                  ) : (
                    <div className="size-8" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      <div className="rounded-[1.5rem] sm:rounded-[2.5rem] bg-slate-950 p-8 sm:p-12 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(244,63,94,0.1),transparent_50%)]" />
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold mb-2">Ready for a deeper dive?</h3>
            <p className="text-slate-400 text-base sm:text-lg">Compare your results with anonymous benchmarks.</p>
          </div>
          <Button size="lg" className="cursor-pointer h-14 sm:h-16 w-full lg:w-auto px-10 rounded-2xl bg-white text-slate-950 font-black text-base sm:text-lg hover:bg-slate-100 transition-all hover:scale-[1.02] active:scale-[0.98]">
            View Benchmarks
          </Button>
        </div>
      </div>
    </div>
  )
}
