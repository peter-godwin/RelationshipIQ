"use client"

import type React from "react"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, CheckCircle2, Heart, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {Spinner} from "@/components/ui/spinner";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      router.push("/auth/verify-email")
    }, 1000)
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7] dark:bg-slate-950 flex items-center justify-center p-5 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto grid min-h-[750px] max-w-6xl w-full overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-[0_40px_100px_rgba(0,0,0,0.08)] dark:border-white/5 dark:bg-slate-900/50 backdrop-blur-xl lg:grid-cols-[0.9fr_1fr] relative z-10"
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
              <p className="text-xs font-black uppercase tracking-[0.3em] text-rose-600 dark:text-rose-400">Join the platform</p>
              <h1 className="mt-4 text-4xl font-black tracking-tighter text-slate-950 dark:text-white">Start your profile</h1>
              <p className="mt-4 text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                Create a secure workspace for deep assessments and stability tracking.
              </p>
            </motion.div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-700"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSignup} className="mt-10 space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Full name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="full name"
                  className="h-14 w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-6 font-bold text-slate-950 outline-none transition-all focus:border-rose-500/30 focus:bg-white dark:border-white/5 dark:bg-white/5 dark:text-white dark:focus:bg-white/10"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="h-14 w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-6 font-bold text-slate-950 outline-none transition-all focus:border-rose-500/30 focus:bg-white dark:border-white/5 dark:bg-white/5 dark:text-white dark:focus:bg-white/10"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="••••••••"
                    className="h-14 w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-6 font-bold text-slate-950 outline-none transition-all focus:border-rose-500/30 focus:bg-white dark:border-white/5 dark:bg-white/5 dark:text-white dark:focus:bg-white/10"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Confirm</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    placeholder="••••••••"
                    className="h-14 w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-6 font-bold text-slate-950 outline-none transition-all focus:border-rose-500/30 focus:bg-white dark:border-white/5 dark:bg-white/5 dark:text-white dark:focus:bg-white/10"
                  />
                </div>
              </div>

              <div className="pt-6">
                <Button type="submit" className="cursor-pointer h-16 w-full rounded-2xl bg-slate-950 text-white text-lg font-black shadow-2xl shadow-slate-950/20 hover:scale-[1.02] transition-all active:scale-[0.98] dark:bg-white dark:text-slate-950" disabled={loading}>
                  {loading ? <Spinner className="size-6"/> : "Create account"}
                  <ArrowRight className="size-5 ml-2" />
                </Button>
              </div>
            </form>

            <p className="mt-8 text-center text-slate-500 dark:text-slate-400 font-bold">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-rose-600 hover:text-rose-700 dark:text-rose-400">
                Sign in
              </Link>
            </p>
          </div>
        </section>

        <section className="hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(244,63,94,0.15),transparent_40%)]" />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-sm font-bold text-rose-100 relative z-10"
          >
            <ShieldCheck className="size-4" />
            Secure assessment workspace
          </motion.div>
          
          <div className="relative z-10">
            <h2 className="max-w-md text-5xl font-black leading-tight tracking-tighter mb-12">
              Evaluate complex relationship signals with <span className="text-rose-400">clarity</span>.
            </h2>
            <div className="grid gap-6">
              {[
                "Track risk without alarmist language",
                "Understand what changed between assessments",
                "Keep recommendations practical and private",
              ].map((item, idx) => (
                <motion.div 
                  key={item} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (idx * 0.1) }}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
                >
                  <div className="flex items-center gap-4 text-base font-bold text-slate-200">
                    <div className="size-6 rounded-full bg-teal-400/20 flex items-center justify-center">
                      <CheckCircle2 className="size-4 text-teal-400" />
                    </div>
                    {item}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </motion.div>
    </main>
  )
}
