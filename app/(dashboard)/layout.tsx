"use client"

import type React from "react"
import { Navigation } from "@/components/ui/navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(244,63,94,0.10),transparent_28%),linear-gradient(135deg,#fbfaf7_0%,#f8fafc_52%,#eef7f5_100%)] dark:bg-[radial-gradient(circle_at_top_left,rgba(244,63,94,0.12),transparent_28%),linear-gradient(135deg,#0f172a_0%,#111827_58%,#13201e_100%)]">
      <Navigation />
      <main className="px-5 py-8 md:px-8 md:py-10">{children}</main>
    </div>
  )
}
