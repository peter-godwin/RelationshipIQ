"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { 
  TrendingDown, 
  TrendingUp, 
  Heart, 
  MessageCircle, 
  Users, 
  Zap, 
  Shield, 
  RefreshCcw, 
  Download, 
  Share2, 
  Sparkles, 
  AlertCircle,
  ArrowRight
} from "lucide-react"
import { cn } from "@/lib/utils"

export function PredictionResults({ data, probability, onReset }: any) {
  const getRiskStatus = (p: number) => {
    if (p < 25) return { label: "Very Low", color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" }
    if (p < 50) return { label: "Moderate", color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" }
    return { label: "Critical", color: "text-rose-500", bg: "bg-rose-500/10", border: "border-rose-500/20" }
  }

  const status = getRiskStatus(probability)

  const analysisCategories = [
    { title: "Trust & Safety", score: data.trustLevel * 10, icon: Shield, color: "bg-emerald-500" },
    { title: "Communication", score: data.communicationFrequency * 10, icon: MessageCircle, color: "bg-sky-500" },
    { title: "Compatibility", score: data.financialCompatibility * 10, icon: Users, color: "bg-amber-500" },
    { title: "Intimacy", score: data.intimacyLevel * 10, icon: Heart, color: "bg-rose-500" },
  ]

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="rounded-[2.5rem] border-none bg-slate-950 text-white overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 blur-[120px] -mr-48 -mt-48" />
          <CardContent className="p-8 sm:p-14 relative z-10">
             <div className="flex items-center gap-3 mb-8">
                <div className="size-10 rounded-xl bg-white/10 flex items-center justify-center">
                   <Sparkles className="size-5 text-rose-400" />
                </div>
                <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400">Analysis Complete</p>
             </div>

             <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14">
                <div className="relative size-48 sm:size-64 flex-shrink-0">
                   <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="transparent" stroke="currentColor" strokeWidth="8" className="text-white/5" />
                      <motion.circle 
                         cx="50" cy="50" r="45" fill="transparent" stroke="url(#gradient)" strokeWidth="8" 
                         strokeDasharray="282.7"
                         initial={{ strokeDashoffset: 282.7 }}
                         animate={{ strokeDashoffset: 282.7 - (282.7 * probability) / 100 }}
                         transition={{ duration: 2, ease: "easeOut" }}
                         strokeLinecap="round"
                      />
                      <defs>
                         <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#f43f5e" />
                            <stop offset="100%" stopColor="#fb923c" />
                         </linearGradient>
                      </defs>
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <p className="text-5xl sm:text-7xl font-black tracking-tighter">{probability}%</p>
                      <p className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-slate-500">Risk Level</p>
                   </div>
                </div>

                <div className="space-y-6 text-center lg:text-left flex-1">
                   <h2 className="text-3xl sm:text-4xl md:text-4xl font-black tracking-tight leading-[1.1]">
                      Your relationship is in the <span className={cn(status.color)}>{status.label}</span> zone.
                   </h2>
                   <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
                      Based on current communication patterns and alignment markers, your trajectory is <span className="text-white font-bold">stable</span> but requires minor strategic adjustments.
                   </p>
                   <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                      <div className={cn("px-4 py-2 rounded-full border font-bold text-[10px] sm:text-xs flex items-center gap-2", status.bg, status.color, status.border)}>
                         <AlertCircle className="size-3" />
                         Status: {status.label} Risk
                      </div>
                      <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 font-bold text-[10px] sm:text-xs flex items-center gap-2">
                         <TrendingUp className="size-3 text-emerald-400" />
                         Confidence: 94%
                      </div>
                   </div>
                </div>
             </div>
          </CardContent>
        </Card>

        <div className="grid gap-6">
           {analysisCategories.map((cat, idx) => (
             <motion.div 
                key={cat.title}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + (idx * 0.1) }}
                className="p-6 rounded-[2rem] border border-slate-200 dark:border-white/5 bg-white/50 dark:bg-white/5 backdrop-blur-sm"
             >
                <div className="flex items-center justify-between mb-4">
                   <div className="flex items-center gap-3">
                      <div className={cn("size-10 rounded-xl flex items-center justify-center text-white shadow-lg", cat.color)}>
                         <cat.icon className="size-5" />
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">{cat.title}</span>
                   </div>
                   <span className="text-base sm:text-lg font-black">{cat.score}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden">
                   <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.score}%` }}
                      transition={{ duration: 1.5, delay: 0.5 + (idx * 0.1) }}
                      className={cn("h-full rounded-full shadow-[0_0_8px_rgba(0,0,0,0.2)]", cat.color)}
                   />
                </div>
             </motion.div>
           ))}
        </div>
      </section>

      <section className="space-y-8">
         <div className="text-center sm:text-left">
            <h3 className="text-3xl font-black tracking-tight">Strategic Action Plan</h3>
            <p className="text-slate-500 mt-2 font-medium">Recommended focus areas for the next 30 days.</p>
         </div>

         <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Conflict Resolution", desc: "Prioritize \"Repair Attempts\" during disagreements. Avoid the withdrawal phase.", impact: "High Impact" },
              { title: "Financial Check-in", desc: "Schedule a 30-minute sync to align on upcoming quarterly expenses.", impact: "Sustenance" },
              { title: "Quality Time", desc: "Introduce one recurring shared activity without digital distractions.", impact: "Emotional Bond" }
            ].map((rec, idx) => (
               <div key={idx} className="p-8 rounded-[2rem] border-2 border-slate-100 dark:border-white/5 bg-white dark:bg-white/5 space-y-4 hover:border-rose-500/20 transition-all group hover:shadow-xl hover:shadow-black/5">
                  <div className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 text-[10px] font-black uppercase tracking-widest w-fit">
                     {rec.impact}
                  </div>
                  <h4 className="text-xl font-bold">{rec.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{rec.desc}</p>
                  <Button variant="ghost" className="w-full justify-start px-0 font-bold text-slate-400 group-hover:text-rose-500 transition-colors">
                     View Deep Dive <ArrowRight className="ml-2 size-4" />
                  </Button>
               </div>
            ))}
         </div>
      </section>

      <div className="pt-10 flex flex-col sm:flex-row items-center justify-center gap-4 border-t border-slate-100 dark:border-white/5">
         <Button size="lg" className="h-16 px-10 rounded-2xl bg-slate-950 text-white font-black shadow-2xl w-full sm:w-auto cursor-pointer" onClick={onReset}>
            <RefreshCcw className="mr-2 size-5" />
            Recalculate Analysis
         </Button>
         <Button variant="outline" size="lg" className="h-16 px-10 rounded-2xl font-bold w-full sm:w-auto cursor-pointer">
            <Download className="mr-2 size-5" />
            Save as PDF
         </Button>
         <Button variant="outline" size="lg" className="h-16 px-10 rounded-2xl font-bold w-full sm:w-auto cursor-pointer">
            <Share2 className="mr-2 size-5" />
            Share Profile
         </Button>
      </div>
    </motion.div>
  )
}

