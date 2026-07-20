"use client"

import type React from "react"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, CheckCircle2, Heart, LockKeyhole, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {Spinner} from "@/components/ui/spinner";

export default function ResetPasswordPage() {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match")
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-[#fbfaf7] dark:bg-slate-950 flex items-center justify-center p-5">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center space-y-8"
        >
          <div className="size-20 rounded-[2rem] bg-emerald-500/10 flex items-center justify-center mx-auto text-emerald-500 shadow-xl shadow-emerald-500/10">
            <CheckCircle2 className="size-10" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-slate-950 dark:text-white">Password updated</h1>
          <p className="text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400">
            Your security credentials have been successfully updated. You can now sign in with your new password.
          </p>
          <Link href="/auth/login">
            <Button size="lg" className="cursor-pointer h-16 w-full rounded-2xl bg-slate-950 text-white text-lg font-black shadow-2xl">
              Proceed to login
              <ArrowRight className="size-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7] dark:bg-slate-950 flex items-center justify-center p-5 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto grid min-h-[600px] max-w-6xl w-full overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-[0_40px_100px_rgba(0,0,0,0.08)] dark:border-white/5 dark:bg-slate-900/50 backdrop-blur-xl lg:grid-cols-[0.9fr_1fr] relative z-10"
      >
        <section className="flex items-center justify-center p-8 sm:p-16">
          <div className="w-full max-w-md">
            <Link href="/" className="mb-12 flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950 shadow-xl shadow-slate-950/20">
                <Heart className="size-6 text-rose-400" />
              </span>
              <span className="text-2xl font-black tracking-tighter">RelationshipIQ</span>
            </Link>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <p className="text-xs font-black uppercase tracking-[0.3em] text-rose-600 dark:text-rose-400">Security Update</p>
              <h1 className="mt-4 text-4xl font-black tracking-tighter text-slate-950 dark:text-white">Reset password</h1>
              <p className="mt-4 text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                Create a strong, unique password to secure your relationship data.
              </p>
            </motion.div>

            <form onSubmit={handleSubmit} className="mt-10 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">New Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="h-14 w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-6 font-bold text-slate-950 outline-none transition-all focus:border-rose-500/30 focus:bg-white dark:border-white/5 dark:bg-white/5 dark:text-white dark:focus:bg-white/10"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Confirm New Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="h-14 w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-6 font-bold text-slate-950 outline-none transition-all focus:border-rose-500/30 focus:bg-white dark:border-white/5 dark:bg-white/5 dark:text-white dark:focus:bg-white/10"
                />
              </div>

              <div className="cursor-pointer pt-6">
                <Button type="submit" className="h-16 w-full rounded-2xl bg-slate-950 text-white text-lg font-black shadow-2xl shadow-slate-950/20 hover:scale-[1.02] transition-all active:scale-[0.98] dark:bg-white dark:text-slate-950" disabled={loading}>
                  {loading ? <Spinner className="size-6"/> : "Secure account"}
                  <ArrowRight className="size-5 ml-2" />
                </Button>
              </div>
            </form>
          </div>
        </section>

        <section className="hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(244,63,94,0.15),transparent_40%)]" />
          
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-sm font-bold text-rose-100 relative z-10">
            <LockKeyhole className="size-4" />
            End-to-End Encryption
          </div>
          
          <div className="relative z-10">
            <h2 className="max-w-md text-5xl font-black leading-tight tracking-tighter mb-12">
              Strength in security. <br/>Clarity in data.
            </h2>
            <div className="grid gap-6">
              {[
                "Password requirements follow NIST standards",
                "Two-factor authentication ready",
                "Real-time session monitoring enabled",
              ].map((item, idx) => (
                <motion.div 
                  key={item} 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + (idx * 0.1) }}
                  className="flex items-center gap-4 text-base font-bold text-slate-300"
                >
                  <div className="size-6 rounded-full bg-teal-400/20 flex items-center justify-center">
                    <ShieldCheck className="size-4 text-teal-400" />
                  </div>
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </motion.div>
    </main>
  )
}
