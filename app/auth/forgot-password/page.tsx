"use client"

import type React from "react"
import Link from "next/link"
import { useState } from "react"
import { ArrowLeft, ArrowRight, Heart, Mail, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import {Spinner} from "@/components/ui/spinner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1500)
  }

  return (
    <main className="min-h-screen bg-[#fbfaf7] dark:bg-slate-950 flex items-center justify-center p-5 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.05] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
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
             <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-1.5 text-sm font-bold text-rose-100">
              <ShieldCheck className="size-4" />
              Security First
            </div>
            <h1 className="max-w-md text-5xl font-black leading-tight tracking-tighter">
              Recover your secure account.
            </h1>
            <p className="mt-8 text-lg font-medium text-slate-400 leading-relaxed max-w-sm">
              We take your privacy seriously. Follow the instructions sent to your email to securely reset your credentials.
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center p-8 sm:p-16">
          <div className="w-full max-w-md">
            <Link href="/auth/login" className="mb-12 inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-rose-600 transition-colors">
              <ArrowLeft className="size-4" />
              Back to login
            </Link>

            {!submitted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-xs font-black uppercase tracking-[0.3em] text-rose-600 dark:text-rose-400">Account Recovery</p>
                <h1 className="mt-4 text-4xl font-black tracking-tighter text-slate-950 dark:text-white">Forgot password?</h1>
                <p className="mt-4 text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                  Enter your email address and we will send you a recovery link.
                </p>

                <form onSubmit={handleSubmit} className="mt-12 space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-black uppercase tracking-widest text-slate-400">Email address</label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 size-5 text-slate-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="you@example.com"
                        className="h-14 w-full rounded-2xl border-2 border-slate-100 bg-slate-50/50 pl-14 pr-6 text-lg font-bold text-slate-950 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-rose-500/30 focus:bg-white dark:border-white/5 dark:bg-white/5 dark:text-white dark:focus:bg-white/10"
                      />
                    </div>
                  </div>

                  <Button type="submit" className="cursor-pointer h-16 w-full rounded-2xl bg-slate-950 text-white text-lg font-black shadow-2xl shadow-slate-950/20 hover:scale-[1.02] transition-all active:scale-[0.98] dark:bg-white dark:text-slate-950" disabled={loading}>
                    {loading ? <Spinner className="size-6"/> : "Send recovery link"}
                    <ArrowRight className="size-5 ml-2" />
                  </Button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="size-20 rounded-[2rem] bg-emerald-500/10 flex items-center justify-center mx-auto mb-8 text-emerald-500">
                  <Mail className="size-10" />
                </div>
                <h1 className="text-3xl font-black tracking-tighter text-slate-950 dark:text-white">Check your email</h1>
                <p className="mt-4 text-lg font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                  We have sent a password recovery link to <span className="font-bold text-slate-900 dark:text-white">{email}</span>.
                </p>
                <div className="mt-10 flex flex-col gap-4">
                  <Button variant="outline" className="cursor-pointer h-14 rounded-xl font-bold px-8 text-slate-500" onClick={() => setSubmitted(false)}>
                    Didn’t receive the email? Try again
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </motion.div>
    </main>
  )
}
