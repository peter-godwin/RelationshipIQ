"use client"

import { motion } from "framer-motion"
import { Sparkles, ShieldCheck } from "lucide-react"
import {PredictionForm} from "@/components/ui/prediction-form";

export default function PredictionPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
             <div className="size-10 rounded-xl bg-rose-500/10 flex items-center justify-center">
                <Sparkles className="size-5 text-rose-500" />
             </div>
             <p className="text-xs font-black uppercase tracking-[0.3em] text-rose-500">AI Diagnostics</p>
          </div>
          <h1 className="text-5xl font-black text-slate-950 dark:text-white tracking-tighter leading-none">Relationship Assessment</h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 mt-6 leading-relaxed">
            Answer these 20 clinical markers to generate your unique relationship risk profile and stability trajectory.
          </p>
        </div>
        <div className="flex items-center gap-3 px-6 py-4 bg-white/50 dark:bg-white/5 rounded-3xl border border-slate-200/50 dark:border-white/5 backdrop-blur-sm">
           <ShieldCheck className="size-6 text-emerald-500" />
           <div className="text-left">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none">Security Status</p>
              <p className="text-xs font-bold text-slate-900 dark:text-white mt-1">100% Confidential</p>
           </div>
        </div>
      </motion.div>
      
      <PredictionForm />
    </div>
  )
}

