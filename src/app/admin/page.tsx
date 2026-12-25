"use client";

import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  Clock3,
  Eye,
  FolderKanban,
  Mail,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import Link from "next/link";
import { adminMessages, adminProjects, adminTrafficBars } from "@/data/admin";
import { team } from "@/data/team";
import { useLanguage } from "@/lib/language-context";

export default function AdminOverviewPage() {
  const { lang } = useLanguage();
  const text = (en: string, ur: string) => (lang === "ur" ? ur : en);
  const [period, setPeriod] = useState<"Last 7 days" | "Last 30 days">("Last 7 days");
  const [rangeOpen, setRangeOpen] = useState(false);
  const cards = [
    { label: text("Total visits", "کل وزٹس"), value: "12,840", change: "+12.8%", note: text("vs. previous 7 days", "پچھلے ۷ دن کے مقابلے میں"), icon: Eye, color: "#5676d8", width: "74%" },
    { label: text("Project enquiries", "پروجیکٹ انکوائریز"), value: "42", change: "+8.4%", note: text("vs. previous 7 days", "پچھلے ۷ دن کے مقابلے میں"), icon: Mail, color: "#c58e35", width: "52%" },
    { label: text("Active projects", "فعال پروجیکٹس"), value: String(adminProjects.length), change: text("All live", "سب لائیو"), note: text("across 4 industries", "۴ شعبوں میں"), icon: FolderKanban, color: "#3a9c76", width: "88%" },
    { label: text("Team members", "ٹیم ممبرز"), value: String(team.length), change: "+1", note: text("this quarter", "اس سہ ماہی"), icon: UsersRound, color: "#9568c9", width: "64%" },
  ];

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-medium text-slate-400">{text("Friday, December 25, 2026", "جمعہ، ۲۵ دسمبر ۲۰۲۶")}</p><h2 className="mt-1.5 text-2xl font-bold tracking-tight sm:text-[28px]">{text("Good morning, team 👋", "صبح بخیر، ٹیم 👋")}</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{text("Here’s what’s happening with your projects today.", "آج آپ کے پروجیکٹس کی صورتحال یہ ہے۔")}</p></div>
        <div className="relative"><button type="button" onClick={() => setRangeOpen((open) => !open)} className="flex h-9 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"><CalendarDays size={14} />{period === "Last 7 days" ? text("Last 7 days", "گزشتہ ۷ دن") : text("Last 30 days", "گزشتہ ۳۰ دن")}<ChevronDown size={13} /></button>{rangeOpen && <div className="absolute right-0 top-11 z-20 w-40 rounded-xl border border-slate-200 bg-white p-1 shadow-lg dark:border-white/10 dark:bg-[#151b28]"><button type="button" onClick={() => { setPeriod("Last 7 days"); setRangeOpen(false); }} className="w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-slate-50 dark:hover:bg-white/5">{text("Last 7 days", "گزشتہ ۷ دن")}</button><button type="button" onClick={() => { setPeriod("Last 30 days"); setRangeOpen(false); }} className="w-full rounded-lg px-3 py-2 text-left text-xs hover:bg-slate-50 dark:hover:bg-white/5">{text("Last 30 days", "گزشتہ ۳۰ دن")}</button></div>}</div>
      </div>

      <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#e8ddb9] bg-[#fbf7eb] px-4 py-3 text-xs text-[#776125] dark:border-[#e2b849]/20 dark:bg-[#e2b849]/[0.06] dark:text-[#ddc886]"><Activity size={15} className="mt-0.5 shrink-0" /><p><strong>{text("Sample data:", "نمونہ ڈیٹا:")}</strong> {text("figures on this page are illustrative and are not connected to analytics.", "اس صفحے کے اعدادوشمار صرف مثال کے لیے ہیں اور اینالیٹکس سے منسلک نہیں۔")}</p></div>

      <section aria-label={text("Key metrics", "اہم اعدادوشمار")} className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {cards.map(({ label, value, change, note, icon: Icon, color, width }) => <article key={label} className="rounded-2xl border border-[#e7eaf0] bg-white p-4 shadow-[0_2px_8px_rgba(22,34,55,.025)] dark:border-white/[0.08] dark:bg-[#111725] sm:p-5"><div className="flex items-center justify-between"><p className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</p><span className="grid h-8 w-8 place-items-center rounded-xl" style={{ color, backgroundColor: `${color}15` }}><Icon size={16} /></span></div><div className="mt-4 flex items-end justify-between gap-3"><p className="text-[27px] font-bold tracking-tight">{value}</p><span className="mb-1 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400"><TrendingUp size={12} />{change}</span></div><p className="mt-1.5 text-[10px] text-slate-400">{note}</p><div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-100 dark:bg-white/[0.07]"><div className="h-full rounded-full" style={{ width, backgroundColor: color }} /></div></article>)}
      </section>

      <section className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.85fr)]">
        <article className="rounded-2xl border border-[#e7eaf0] bg-white p-5 dark:border-white/[0.08] dark:bg-[#111725] sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-sm font-bold">{text("Website traffic", "ویب سائٹ ٹریفک")}</h3><p className="mt-1 text-[11px] text-slate-400">{text("Daily visits across all live projects", "تمام لائیو پروجیکٹس کے روزانہ وزٹس")}</p></div><div className="flex items-center gap-1.5 text-[10px] text-slate-500"><span className="h-2 w-2 rounded-full bg-[#d7ae43]" />{text("Visits", "وزٹس")}</div></div><div className="mt-6 flex h-[190px] items-end justify-between gap-2 border-b border-l border-slate-100 px-3 pb-0 pt-3 dark:border-white/[0.07] sm:h-[220px] sm:px-5">{adminTrafficBars.map((height, index) => <div key={index} className="group flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="relative w-full max-w-[40px] rounded-t-md bg-[#e8d8a9] transition hover:bg-[#d7ae43] dark:bg-[#d7ae43]/50 dark:hover:bg-[#d7ae43]" style={{ height: `${height}%` }}><span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] font-semibold text-slate-400 opacity-0 transition group-hover:opacity-100">{(height * 21).toLocaleString()}</span></div><span className="mb-2 text-[9px] text-slate-400">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}</span></div>)}</div><div className="mt-4 flex items-center justify-between"><p className="text-[10px] text-slate-400">{text("Compared with the previous week", "پچھلے ہفتے کے مقابلے میں")}</p><span className="flex items-center gap-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400"><TrendingUp size={12} />12.8%</span></div></article>
        <article className="rounded-2xl border border-[#e7eaf0] bg-white p-5 dark:border-white/[0.08] dark:bg-[#111725] sm:p-6"><div className="flex items-start justify-between"><div><h3 className="text-sm font-bold">{text("Recent enquiries", "حالیہ انکوائریز")}</h3><p className="mt-1 text-[11px] text-slate-400">{text("Latest messages from the contact form", "رابطہ فارم کے تازہ پیغامات")}</p></div><Link href="/admin/messages" className="text-[10px] font-semibold text-[#9b761e]">{text("View all", "سب دیکھیں")}</Link></div><div className="mt-4 divide-y divide-slate-100 dark:divide-white/[0.06]">{adminMessages.slice(0, 3).map((message) => <div key={message.name} className="flex items-center gap-3 py-3"><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[9px] font-bold ${message.tone}`}>{message.initials}</span><div className="min-w-0 flex-1"><p className="truncate text-[11px] font-semibold">{message.name}</p><p className="mt-0.5 truncate text-[10px] text-slate-400">{lang === "ur" ? message.topic.ur : message.topic.en}</p></div><span className="shrink-0 text-[9px] text-slate-400">{lang === "ur" ? message.time.ur : message.time.en}</span></div>)}</div></article>
      </section>

      <section className="mt-5 rounded-2xl border border-[#e7eaf0] bg-white dark:border-white/[0.08] dark:bg-[#111725]"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-white/[0.06] sm:px-6"><div><h3 className="text-sm font-bold">{text("Project performance", "پروجیکٹ کارکردگی")}</h3><p className="mt-1 text-[11px] text-slate-400">{text("Traffic summary for your live portfolio", "آپ کے لائیو پورٹ فولیو کا ٹریفک خلاصہ")}</p></div><Link href="/admin/projects" className="flex items-center gap-1 text-[10px] font-semibold text-[#9b761e]">{text("All projects", "تمام پروجیکٹس")}<ArrowUpRight size={12} /></Link></div><div className="overflow-x-auto"><table className="w-full min-w-[600px] border-collapse text-left"><thead><tr className="text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400"><th className="px-5 py-3 sm:px-6">{text("Project", "پروجیکٹ")}</th><th className="px-4 py-3">{text("Visits", "وزٹس")}</th><th className="px-4 py-3">{text("Change", "تبدیلی")}</th><th className="px-4 py-3">{text("Status", "حیثیت")}</th></tr></thead><tbody>{adminProjects.slice(0, 4).map((project) => <tr key={project.slug} className="border-t border-slate-100 text-[11px] dark:border-white/[0.06]"><td className="px-5 py-3.5 font-semibold sm:px-6"><Link href={`/portfolio/${project.slug}`} className="hover:text-[#9b761e]">{project.title}</Link></td><td className="px-4 py-3.5">{project.visits}</td><td className="px-4 py-3.5 text-emerald-600 dark:text-emerald-400">{project.change}</td><td className="px-4 py-3.5"><span className="rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">{text("Live", "لائیو")}</span></td></tr>)}</tbody></table></div><div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-[10px] text-slate-400 dark:border-white/[0.06] sm:px-6"><span>{text("Sample figures · no analytics connected", "نمونہ اعدادوشمار · اینالیٹکس منسلک نہیں")}</span><span className="flex items-center gap-1"><Clock3 size={11} />{text("Updated just now", "ابھی اپڈیٹ ہوا")}</span></div></section>
    </div>
  );
}
