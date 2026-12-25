"use client";

import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, CheckCircle2 } from "lucide-react";
import { services } from "@/data/services";
import { useLanguage } from "@/lib/language-context";

export default function AdminServicesPage() {
  const { lang } = useLanguage();
  const text = (en: string, ur: string) => lang === "ur" ? ur : en;
  const value = (item: { en: string; ur: string }) => lang === "ur" ? item.ur : item.en;

  return <div>
    <div><p className="text-xs text-slate-400">{text("Offerings", "پیش کردہ سروسز")}</p><h2 className="mt-1 text-2xl font-bold">{text("Services", "سروسز")}</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{text("Review the services currently shown on the website.", "ویب سائٹ پر موجود سروسز کا جائزہ لیں۔")}</p></div>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">{services.map((service) => <article key={service.slug} className="rounded-2xl border border-[#e7eaf0] bg-white p-5 dark:border-white/[0.08] dark:bg-[#111725]"><div className="flex items-start justify-between"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#f4ebd5] text-xl dark:bg-[#e2b849]/10">{service.icon}</span><span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><CheckCircle2 size={11} />{text("Published", "شائع شدہ")}</span></div><h3 className="mt-4 text-sm font-bold">{value(service.title)}</h3><p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{value(service.desc)}</p><div className="mt-4 flex flex-wrap gap-1.5">{service.chips.slice(0, 4).map((chip) => <span key={chip.en} className="rounded-full border border-slate-200 px-2 py-1 text-[9px] text-slate-500 dark:border-white/10 dark:text-slate-400">{value(chip)}</span>)}</div><Link href={`/services/${service.slug}`} className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-[10px] font-semibold text-[#98751f] dark:border-white/[0.06]"><span className="flex items-center gap-1.5"><BriefcaseBusiness size={12} />{text("View website page", "ویب سائٹ پیج دیکھیں")}</span><ArrowUpRight size={13} /></Link></article>)}</div>
  </div>;
}
