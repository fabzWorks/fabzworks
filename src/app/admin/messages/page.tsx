"use client";

import { useState } from "react";
import { Check, Inbox, Mail, MoreHorizontal } from "lucide-react";
import { adminMessages } from "@/data/admin";
import { useLanguage } from "@/lib/language-context";

export default function AdminMessagesPage() {
  const { lang } = useLanguage();
  const text = (en: string, ur: string) => lang === "ur" ? ur : en;
  const [read, setRead] = useState<string[]>([]);

  return <div>
    <div><p className="text-xs text-slate-400">{text("Contact form inbox", "رابطہ فارم ان باکس")}</p><h2 className="mt-1 text-2xl font-bold">{text("Messages", "پیغامات")}</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{text("Recent sample enquiries shown for the admin interface.", "ایڈمن انٹرفیس کے لیے حالیہ نمونہ انکوائریز۔")}</p></div>
    <div className="mt-6 grid gap-4 sm:grid-cols-3"><Metric label={text("All messages", "تمام پیغامات")} value="24" /><Metric label={text("Unread", "غیر پڑھے") } value={String(Math.max(0, adminMessages.length - read.length))} /><Metric label={text("Replied", "جواب دیا گیا")} value="18" /></div>
    <section className="mt-5 rounded-2xl border border-[#e7eaf0] bg-white dark:border-white/[0.08] dark:bg-[#111725]"><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-white/[0.06]"><div><h3 className="text-sm font-bold">{text("Recent enquiries", "حالیہ انکوائریز")}</h3><p className="mt-1 text-[11px] text-slate-400">{text("Sample content · replies are not sent", "نمونہ مواد · جوابات بھیجے نہیں جاتے")}</p></div><Inbox size={17} className="text-slate-400" /></div><div className="divide-y divide-slate-100 dark:divide-white/[0.06]">{adminMessages.map((message) => { const isRead = read.includes(message.name); return <article key={message.name} className="flex flex-wrap items-center gap-3 px-5 py-4 sm:px-6"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-[10px] font-bold ${message.tone}`}>{message.initials}</span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h4 className="text-xs font-bold">{message.name}</h4><span className={`h-1.5 w-1.5 rounded-full ${isRead ? "bg-slate-300" : "bg-[#d2a72f]"}`} /></div><p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{lang === "ur" ? message.topic.ur : message.topic.en}</p><p className="mt-1 text-[10px] text-slate-400">{lang === "ur" ? message.time.ur : message.time.en}</p></div><button type="button" onClick={() => setRead((current) => isRead ? current.filter((name) => name !== message.name) : [...current, message.name])} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-2 text-[10px] font-medium text-slate-500 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5">{isRead ? <Check size={12} /> : <Mail size={12} />}{isRead ? text("Read", "پڑھا گیا") : text("Mark read", "پڑھا ہوا نشان لگائیں")}</button><button type="button" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5" aria-label={text("More", "مزید") }><MoreHorizontal size={15} /></button></article>; })}</div></section>
  </div>;
}

function Metric({ label, value }: { label: string; value: string }) { return <div className="rounded-2xl border border-[#e7eaf0] bg-white p-4 dark:border-white/[0.08] dark:bg-[#111725]"><p className="text-xs text-slate-500 dark:text-slate-400">{label}</p><p className="mt-3 text-2xl font-bold">{value}</p></div>; }
