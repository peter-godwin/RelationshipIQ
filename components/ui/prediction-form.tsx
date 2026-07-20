"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { PredictionResults } from "./prediction-results"
import { ChevronDown, ArrowRight, ShieldCheck, Zap, Heart, MessageCircle, Users, Target } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import {steps} from "@/constants/static";

export function PredictionForm() {
  const [formData, setFormData] = useState({
    relationshipLength: "1-2",
    communicationFrequency: 7,
    conflictResolution: "constructive",
    emotionalSupport: 7,
    financialCompatibility: 6,
    futureAlignment: "aligned",
    trustLevel: 8,
    independenceBalance: 6,
    intimacyLevel: 7,
    externalStressors: "low",
    familyDynamics: "supportive",
    partnerAttraction: 8,
    sharedInterests: 7,
    argumentFrequency: 3,
    jealousyLevel: 2,
    partnerEmpathy: 8,
    lifeStageAlignment: "aligned",
    socialSupport: "strong",
    chemicalConnection: 8,
    conflictResolutionAbility: 7,
  })
  const [submitted, setSubmitted] = useState(false)
  const [step, setStep] = useState(0)



  const calculateProbability = () => {
     let score = 30;
     if (formData.conflictResolution === "aggressive") score += 20;
     if (formData.trustLevel < 5) score += 15;
     if (formData.futureAlignment === "misaligned") score += 25;
     return Math.min(95, Math.max(5, score));
  }

  if (submitted) {
    return <PredictionResults data={formData} probability={calculateProbability()} onReset={() => { setSubmitted(false); setStep(0); }} />
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-4 gap-4">
        {steps.map((s, idx) => (
          <div key={idx} className="space-y-3">
             <div className={cn("h-1.5 rounded-full transition-all duration-500", step >= idx ? "bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.3)]" : "bg-slate-200 dark:bg-white/10")} />
             <div className="hidden md:block">
                <p className={cn("text-[10px] font-black uppercase tracking-widest transition-colors", step === idx ? "text-rose-500" : "text-slate-400")}>{s.title}</p>
             </div>
          </div>
        ))}
      </div>

      <Card className="overflow-hidden border-none shadow-[0_32px_64px_rgba(0,0,0,0.05)] dark:shadow-[0_32px_64px_rgba(0,0,0,0.3)] bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-[2.5rem]">
        <div className="h-2 w-full bg-gradient-to-r from-rose-500 via-pink-500 to-orange-500" />
        <CardHeader className="p-8 sm:p-10 pb-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col sm:flex-row items-center gap-6"
            >
              <div className="size-16 rounded-[1.5rem] bg-rose-500/10 flex items-center justify-center shrink-0">
                 {(() => {
                    const Icon = steps[step].icon
                    return <Icon className="size-8 text-rose-500" />
                 })()}
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-3xl font-black tracking-tighter">{steps[step].title}</h3>
                <p className="text-slate-500 dark:text-slate-400 font-bold mt-1 uppercase text-xs tracking-widest">{steps[step].desc}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </CardHeader>

        <CardContent className="p-8 sm:p-10 pt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {step === 0 && (
                <div className="grid gap-6 md:grid-cols-2">
                   {[
                     { id: "trustLevel", label: "Trust Level", desc: "Core confidence in partner reliability" },
                     { id: "intimacyLevel", label: "Intimacy Depth", desc: "Emotional and physical closeness" },
                     { id: "partnerAttraction", label: "Visceral Attraction", desc: "Strength of physical magnetism" },
                     { id: "chemicalConnection", label: "Chemistry Spark", desc: "The unexplainable connection" }
                   ].map((field) => (
                     <div key={field.id} className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 space-y-6">
                        <div className="flex justify-between items-start">
                           <div>
                              <Label className="text-lg font-bold">{field.label}</Label>
                              <p className="text-[10px] sm:text-xs text-slate-500 mt-1">{field.desc}</p>
                           </div>
                           <span className="text-3xl font-black text-rose-500">{(formData as any)[field.id]}</span>
                        </div>
                        <Slider 
                          value={[(formData as any)[field.id]]} 
                          onValueChange={(v) => setFormData({...formData, [field.id]: v[0]})} 
                          min={1} max={10} 
                        />
                     </div>
                   ))}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-8 sm:space-y-10">
                   <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5">
                      <Label className="text-xl font-black block mb-6">Conflict Resolution Style</Label>
                      <RadioGroup 
                        value={formData.conflictResolution} 
                        onValueChange={(v) => setFormData({...formData, conflictResolution: v})}
                        className="grid sm:grid-cols-3 gap-4"
                      >
                         {[
                           { val: "constructive", label: "Constructive", desc: "Open dialogue", icon: "✓" },
                           { val: "avoidant", label: "Avoidant", desc: "Withdrawal", icon: "−" },
                           { val: "aggressive", label: "High Tension", desc: "Escalation", icon: "!" }
                         ].map((opt) => (
                           <div key={opt.val} className="relative">
                              <RadioGroupItem value={opt.val} id={opt.val} className="peer sr-only" />
                              <Label htmlFor={opt.val} className="flex flex-col items-center p-6 rounded-2xl border-2 border-slate-100 dark:border-white/5 bg-white dark:bg-white/5 cursor-pointer peer-data-[state=checked]:border-rose-500 peer-data-[state=checked]:bg-rose-500/5 transition-all text-center">
                                 <span className="text-2xl font-black mb-2">{opt.icon}</span>
                                 <span className="font-bold">{opt.label}</span>
                                 <span className="text-[10px] text-slate-500 mt-1 uppercase font-black tracking-widest leading-tight">{opt.desc}</span>
                              </Label>
                           </div>
                         ))}
                      </RadioGroup>
                   </div>
                   <div className="grid gap-6 md:grid-cols-2">
                      <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 space-y-6">
                        <div className="flex justify-between items-center">
                           <Label className="text-lg font-bold">Communication Freq</Label>
                           <span className="text-3xl font-black text-rose-500">{formData.communicationFrequency}</span>
                        </div>
                        <Slider value={[formData.communicationFrequency]} onValueChange={(v) => setFormData({...formData, communicationFrequency: v[0]})} min={1} max={10} />
                      </div>
                      <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 space-y-6">
                        <div className="flex justify-between items-center">
                           <Label className="text-lg font-bold">Resolution Ability</Label>
                           <span className="text-3xl font-black text-rose-500">{formData.conflictResolutionAbility}</span>
                        </div>
                        <Slider value={[formData.conflictResolutionAbility]} onValueChange={(v) => setFormData({...formData, conflictResolutionAbility: v[0]})} min={1} max={10} />
                      </div>
                   </div>
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-6 md:grid-cols-2">
                   {[
                     { id: "financialCompatibility", label: "Financial Alignment", desc: "Shared goals and spending habits" },
                     { id: "socialSupport", label: "Social Support", desc: "Strength of friendships/community" }
                   ].map((field) => (
                     <div key={field.id} className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 space-y-6">
                        <div className="flex justify-between items-start">
                           <div>
                              <Label className="text-lg font-bold">{field.label}</Label>
                              <p className="text-[10px] text-slate-500 mt-1">{field.desc}</p>
                           </div>
                           <span className="text-3xl font-black text-rose-500">{(formData as any)[field.id]}</span>
                        </div>
                        <Slider value={[(formData as any)[field.id]]} onValueChange={(v) => setFormData({...formData, [field.id]: v[0]})} min={1} max={10} />
                     </div>
                   ))}
                   <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 space-y-6">
                      <Label className="text-lg font-bold">Family Dynamics</Label>
                      <Select value={formData.familyDynamics} onValueChange={(v) => setFormData({...formData, familyDynamics: v})}>
                         <SelectTrigger className="w-full h-14 rounded-xl border-2 font-bold px-6">
                            <SelectValue />
                         </SelectTrigger>
                         <SelectContent className="rounded-xl">
                            <SelectItem value="supportive">Supportive & Healthy</SelectItem>
                            <SelectItem value="neutral">Neutral / Distant</SelectItem>
                            <SelectItem value="difficult">Challenging / Stressful</SelectItem>
                            <SelectItem value="interfering">Overly Interfering</SelectItem>
                         </SelectContent>
                      </Select>
                   </div>
                   <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 space-y-6">
                      <Label className="text-lg font-bold">External Stressors</Label>
                      <Select value={formData.externalStressors} onValueChange={(v) => setFormData({...formData, externalStressors: v})}>
                         <SelectTrigger className="w-full h-14 rounded-xl border-2 font-bold px-6">
                            <SelectValue />
                         </SelectTrigger>
                         <SelectContent className="rounded-xl">
                            <SelectItem value="low">Low Impact</SelectItem>
                            <SelectItem value="moderate">Moderate Stress</SelectItem>
                            <SelectItem value="high">High Pressure</SelectItem>
                         </SelectContent>
                      </Select>
                   </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8">
                   <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5">
                      <Label className="text-xl font-black block mb-6">Future Alignment</Label>
                      <RadioGroup value={formData.futureAlignment} onValueChange={(v) => setFormData({...formData, futureAlignment: v})} className="grid md:grid-cols-3 gap-4">
                         {[
                           { val: "aligned", label: "Fully Aligned", desc: "Clear shared path", icon: "✓" },
                           { val: "somewhat", label: "Somewhat", desc: "Minor differences", icon: "∼" },
                           { val: "misaligned", label: "Misaligned", desc: "Divergent goals", icon: "✗" }
                         ].map((opt) => (
                           <div key={opt.val} className="relative">
                              <RadioGroupItem value={opt.val} id={opt.val} className="peer sr-only" />
                              <Label htmlFor={opt.val} className="flex flex-col items-center p-6 rounded-2xl border-2 border-slate-100 dark:border-white/5 bg-white dark:bg-white/5 cursor-pointer peer-data-[state=checked]:border-rose-500 peer-data-[state=checked]:bg-rose-500/5 transition-all text-center">
                                 <span className="text-2xl font-black mb-2">{opt.icon}</span>
                                 <span className="font-bold">{opt.label}</span>
                                 <span className="text-[10px] text-slate-500 mt-1 uppercase font-black tracking-widest">{opt.desc}</span>
                              </Label>
                           </div>
                         ))}
                      </RadioGroup>
                   </div>
                   <div className="grid gap-6 md:grid-cols-2">
                      <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 space-y-6">
                        <div className="flex justify-between items-center">
                           <Label className="text-lg font-bold">Shared Interests</Label>
                           <span className="text-3xl font-black text-rose-500">{formData.sharedInterests}</span>
                        </div>
                        <Slider value={[formData.sharedInterests]} onValueChange={(v) => setFormData({...formData, sharedInterests: v[0]})} min={1} max={10} />
                      </div>
                      <div className="p-6 sm:p-8 bg-slate-50/50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 space-y-6">
                        <div className="flex justify-between items-center">
                           <Label className="text-lg font-bold">Autonomy Balance</Label>
                           <span className="text-3xl font-black text-rose-500">{formData.independenceBalance}</span>
                        </div>
                        <Slider value={[formData.independenceBalance]} onValueChange={(v) => setFormData({...formData, independenceBalance: v[0]})} min={1} max={10} />
                      </div>
                   </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 sm:mt-12 flex flex-col md:flex-row gap-4 pt-10 border-t border-slate-100 dark:border-white/5">
             {step > 0 && (
                <Button variant="outline" size="lg" className="h-14 sm:h-16 px-8 rounded-2xl font-bold" onClick={() => setStep(step - 1)}>
                   Back
                </Button>
             )}
             <Button 
               size="lg" 
               className="h-14 sm:h-16 flex-1 rounded-2xl bg-slate-950 text-white font-black text-base sm:text-lg shadow-2xl transition-transform hover:scale-[1.02]"
               onClick={() => {
                  if(step < 3) setStep(step + 1)
                  else setSubmitted(true)
               }}
             >
                {step === 3 ? "Generate Final Profile" : "Continue Assessment"}
                <ArrowRight className="ml-2 size-5" />
             </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

