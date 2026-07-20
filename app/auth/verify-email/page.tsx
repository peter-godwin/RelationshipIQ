"use client"

import type React from "react"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, CheckCircle2, Heart, Mail, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {Spinner} from "@/components/ui/spinner";

export default function VerifyEmailPage() {
  const [loading, setLoading] = useState(false)
  const [resent, setResent] = useState(false)

  const handleResendEmail = async () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setResent(true)
      setTimeout(() => setResent(false), 5000)
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7] dark:bg-slate-950 flex items-center justify-center p-5 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto grid min-h-[600px] max-w-6xl w-full overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-[0_40px_100px_rgba(0,0,0,0.08)] dark:border-white/5 dark:bg-slate-900/50 backdrop-blur-xl lg:grid-cols-[1fr_0.9fr] relative z-10"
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
              <ShieldCheck className="size-4" />
              Secure verification
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-md text-5xl font-black leading-tight tracking-tighter"
            >
              Verify your identity to <span className="text-rose-400">protect</span> your data.
            </motion.h1>
            <div className="mt-12 space-y-6">
              {[
                "End-to-end encrypted profile data",
                "Two-factor authentication ready",
                "Secure session management",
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
          <div className="w-full max-w-md text-center lg:text-left">
            <Link href="/" className="mb-12 flex items-center justify-center lg:justify-start gap-3 lg:hidden">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950 shadow-xl shadow-slate-950/20">
                <Heart className="size-6 text-rose-400" />
              </span>
              <span className="text-2xl font-black tracking-tighter">RelationshipIQ</span>
            </Link>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center lg:items-start"
            >
              <div className="mb-6 flex size-20 items-center justify-center rounded-[2rem] bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400">
                <Mail className="size-10" />
              </div>
              <p className="text-xs font-black uppercase tracking-[0.3em] text-rose-600 dark:text-rose-400">Check your inbox</p>
              <h1 className="mt-4 text-4xl font-black tracking-tighter text-slate-950 dark:text-white">Verify email</h1>
              <p className="mt-4 text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                We've sent a verification link to your email address. Please click it to secure your workspace.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-12 space-y-6"
            >
              <Button 
                onClick={handleResendEmail}
                disabled={loading || resent}
                className="h-16 w-full rounded-2xl bg-slate-950 text-white text-lg font-black shadow-2xl shadow-slate-950/20 hover:scale-[1.02] transition-all active:scale-[0.98] dark:bg-white dark:text-slate-950"
              >
                {loading ? <Spinner className="size-6"/> : resent ? "Email sent!" : "Resend verification email"}
                {!loading && !resent && <ArrowRight className="size-5 ml-2" />}
                {resent && <CheckCircle2 className="size-5 ml-2" />}
              </Button>

              <div className="pt-4 space-y-4">
                <p className="text-slate-500 dark:text-slate-400 font-bold">
                  Wrong email address?{" "}
                  <Link href="/auth/signup" className="text-rose-600 hover:text-rose-700 dark:text-rose-400">
                    Change it
                  </Link>
                </p>
                <p className="text-slate-500 dark:text-slate-400 font-bold">
                  Already verified?{" "}
                  <Link href="/auth/login" className="text-rose-600 hover:text-rose-700 dark:text-rose-400">
                    Sign in
                  </Link>
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </motion.div>
    </main>
  )
}
