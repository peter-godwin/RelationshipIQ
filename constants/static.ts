import {BarChart3, Heart, Home, MessageCircle, Plus, Shield, Sparkles, Target, TrendingUp, Users} from "lucide-react";

export const recentAssessments = [
    {
        date: "Jan 12, 2026",
        probability: "28%",
        status: "Low Risk",
        trend: "8% better",
        accent: "bg-emerald-500",
    },
    {
        date: "Jan 5, 2026",
        probability: "32%",
        status: "Low Risk",
        trend: "3% higher",
        accent: "bg-amber-500",
    },
    {
        date: "Dec 29, 2025",
        probability: "29%",
        status: "Low Risk",
        trend: "Stable",
        accent: "bg-teal-500",
    },
]

export const scoreCards = [
    {
        label: "Latest risk score",
        value: "28%",
        detail: "Low breakup risk",
        icon: Heart,
        tone: "text-rose-500",
        bgColor: "bg-rose-50 dark:bg-rose-500/10",
    },
    {
        label: "Assessments",
        value: "12",
        detail: "7 completed this quarter",
        icon: BarChart3,
        tone: "text-sky-500",
        bgColor: "bg-sky-50 dark:bg-sky-500/10",
    },
    {
        label: "Stability trend",
        value: "+8%",
        detail: "Improved over 3 months",
        icon: TrendingUp,
        tone: "text-emerald-500",
        bgColor: "bg-emerald-50 dark:bg-emerald-500/10",
    },
]

export const focusAreas = [
    { label: "Conflict repair", score: 86, color: "bg-emerald-400" },
    { label: "Emotional safety", score: 78, color: "bg-teal-400" },
    { label: "Shared planning", score: 69, color: "bg-amber-400" },
    { label: "Financial pressure", score: 52, color: "bg-rose-400" },
]

export const assessmentHistory = [
    { date: "Jan 12, 2026", score: 28, status: "Low Risk", change: "↓ -4%", trend: "positive" },
    { date: "Jan 5, 2026", score: 32, status: "Low Risk", change: "↑ +3%", trend: "negative" },
    { date: "Dec 29, 2025", score: 29, status: "Low Risk", change: "→ 0%", trend: "neutral" },
    { date: "Dec 22, 2025", score: 29, status: "Low Risk", change: "↓ -2%", trend: "positive" },
    { date: "Dec 15, 2025", score: 31, status: "Low Risk", change: "↑ +5%", trend: "negative" },
    { date: "Dec 8, 2025", score: 26, status: "Low Risk", change: "↓ -1%", trend: "positive" },
    { date: "Dec 1, 2025", score: 27, status: "Low Risk", change: "→ 0%", trend: "neutral" },
    { date: "Nov 24, 2025", score: 27, status: "Low Risk", change: "↑ +2%", trend: "negative" },
]

export const navLinks = [
    { href: "/dashboard", label: "Dashboard", icon: Home },
    { href: "/dashboard/prediction", label: "Assessment", icon: Plus },
    { href: "/dashboard/history", label: "Analysis", icon: BarChart3 },
]

export const features = [
    {
        icon: BarChart3,
        title: "Pattern intelligence",
        description: "Turn recurring behaviors, communication signals, and stress points into a clear relationship risk profile.",
    },
    {
        icon: Sparkles,
        title: "Guided next steps",
        description: "See the most useful conversations and habits to work on after every assessment.",
    },
    {
        icon: Shield,
        title: "Privacy first",
        description: "Sensitive answers stay protected behind a calm, confidential assessment flow.",
    },
]

export const metrics = [
    { label: "Latest risk", value: "28%", tone: "text-emerald-500 dark:text-emerald-300" },
    { label: "Confidence", value: "91%", tone: "text-slate-900 dark:text-white" },
    { label: "Trend", value: "-8%", tone: "text-teal-500 dark:text-teal-300" },
]

export const signals = ["Conflict repair", "Shared goals", "Emotional safety", "Financial stress"]

export const steps = [
    { title: "Core Connection", icon: Heart, desc: "Emotional and physical foundations" },
    { title: "Communication", icon: MessageCircle, desc: "How you handle dialogue and conflict" },
    { title: "External Factors", icon: Users, desc: "Family, money, and social support" },
    { title: "Future Alignment", icon: Target, desc: "Long-term goals and synergy" }
]


