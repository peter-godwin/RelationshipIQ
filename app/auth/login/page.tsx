"use client"

import type React from "react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { ArrowRight, CheckCircle2, Heart, LockKeyhole } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {Spinner} from "@/components/ui/spinner";

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      router.push("/dashboard")
    }, 1000)
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7] dark:bg-slate-950 flex items-center justify-center p-5 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-50" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto grid min-h-[700px] max-w-6xl w-full overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-[0_40px_100px_rgba(0,0,0,0.08)] dark:border-white/5 dark:bg-slate-900/50 backdrop-blur-xl lg:grid-cols-[1fr_0.9fr] relative z-10"
      >
        <section className="hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(244,63,94,0.15),transparent_40%)]" />
          
          <Link href="/" className="flex items-center gap-3 relative z-10">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-white text-slate-950 shadow-xl shadow-white/10">
              <Heart className="size-6 text-rose-500" />
            </span>
            <span className="text-2xl font-black tracking-tighter">RelationshipIQ</span>
          </Link>
          
          <div className="relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-sm font-bold text-rose-100"
            >
              <LockKeyhole className="size-4" />
              Private by design
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-md text-5xl font-black leading-tight tracking-tighter"
            >
              Return to your intelligence workspace.
            </motion.h1>
            <div className="mt-12 space-y-6">
              {[
                "Review your latest risk profile",
                "Track signal changes over time",
                "Continue guided assessment plans",
              ].map((item, idx) => (
                <motion.div 
                  key={item} 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + (idx * 0.1) }}
                  className="flex items-center gap-4 text-base font-bold text-slate-300"
                >
                  <div className="size-6 rounded-full bg-teal-400/10 flex items-center justify-center">
                    <CheckCircle2 className="size-4 text-teal-400" />
                  </div>
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center p-8 sm:p-16">
          <div className="w-full max-w-md">
            <Link href="/" className="mb-12 flex items-center gap-3 lg:hidden">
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
              <p className="text-xs font-black uppercase tracking-[0.3em] text-rose-600 dark:text-rose-400">Welcome back</p>
              <h1 className="mt-4 text-4xl font-black tracking-tighter text-slate-950 dark:text-white">Sign in</h1>
              <p className="mt-4 text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                Access your latest assessment, insights, and recommended actions.
              </p>
            </motion.div>

            <motion.form 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onSubmit={handleLogin} 
              className="mt-12 space-y-6"
            >
              <div className="space-y-2">
                <label className="text-sm font-black uppercase tracking-widest text-slate-400">Email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="h-14 w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-6 text-lg font-bold text-slate-950 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-rose-500/30 focus:bg-white dark:border-white/5 dark:bg-white/5 dark:text-white dark:focus:bg-white/10"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-black uppercase tracking-widest text-slate-400">Password</label>
                  <Link href="/auth/forgot-password" className="text-xs font-bold text-rose-600 hover:text-rose-700 dark:text-rose-400">Forgot password?</Link>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="h-14 w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 px-6 text-lg font-bold text-slate-950 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-rose-500/30 focus:bg-white dark:border-white/5 dark:bg-white/5 dark:text-white dark:focus:bg-white/10"
                />
              </div>

              <Button type="submit" className="cursor-pointer h-16 w-full rounded-2xl bg-slate-950 text-white text-lg font-black shadow-2xl shadow-slate-950/20 hover:scale-[1.02] transition-all active:scale-[0.98] dark:bg-white dark:text-slate-950" disabled={loading}>
                {loading ? <Spinner className="size-6"/> : "Sign in to workspace"}
                <ArrowRight className="size-5 ml-2" />
              </Button>
            </motion.form>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-10 text-center text-slate-500 dark:text-slate-400 font-bold"
            >
              Need a new workspace?{" "}
              <Link href="/auth/signup" className="text-rose-600 hover:text-rose-700 dark:text-rose-400">
                Create account
              </Link>
            </motion.p>
          </div>
        </section>
      </motion.div>
    </main>
  )
}
