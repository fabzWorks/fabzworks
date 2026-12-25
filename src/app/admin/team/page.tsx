"use client";

import Link from "next/link";
import { ArrowUpRight, UsersRound } from "lucide-react";
import PersonAvatar from "@/components/molecules/PersonAvatar";
import { team } from "@/data/team";
import { useLanguage } from "@/lib/language-context";

export default function AdminTeamPage() {
  const { lang } = useLanguage();
  const text = (en: string, ur: string) => lang === "ur" ? ur : en;
  const value = (item: { en: string; ur: string }) => lang === "ur" ? item.ur : item.en;

  return <div>
    <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs text-slate-400">{text("People and roles", "افراد اور ذمہ داریاں")}</p><h2 className="mt-1 text-2xl font-bold">{text("Team", "ٹیم")}</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{text("Team members and their responsibilities.", "ٹیم ممبرز اور ان کی ذمہ داریاں۔")}</p></div><div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"><UsersRound size={15} />{team.length} {text("members", "ممبرز")}</div></div>
    <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{team.map((member) => <article key={member.slug} className="rounded-2xl border border-[#e7eaf0] bg-white p-5 dark:border-white/[0.08] dark:bg-[#111725]"><div className="flex items-center gap-3"><PersonAvatar name={member.name} photo={member.photo} className="h-12 w-12 rounded-full" /><div className="min-w-0 flex-1"><h3 className="truncate text-sm font-bold">{member.name}</h3><p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{value(member.role)}</p></div><span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" title={text("Active", "فعال")} /></div><p className="mt-4 line-clamp-2 min-h-10 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{value(member.bio)}</p><Link href={`/team/${member.slug}`} className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-[10px] font-semibold text-[#98751f] dark:border-white/[0.06]"><span>{text("View profile", "پروفائل دیکھیں")}</span><ArrowUpRight size={13} /></Link></article>)}</div>
  </div>;
}
