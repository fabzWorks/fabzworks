"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BriefcaseBusiness,
  FolderKanban,
  LayoutDashboard,
  Mail,
  Menu,
  UsersRound,
  X,
} from "lucide-react";
import Logo from "@/components/atoms/Logo";
import { useLanguage } from "@/lib/language-context";

const paths = ["/admin", "/admin/projects", "/admin/services", "/admin/team", "/admin/messages"];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const text = (en: string, ur: string) => (lang === "ur" ? ur : en);
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const currentIndex = Math.max(0, paths.indexOf(pathname));
  const currentName = [
    text("Overview", "جائزہ"),
    text("Projects", "پروجیکٹس"),
    text("Services", "سروسز"),
    text("Team", "ٹیم"),
    text("Messages", "پیغامات"),
  ][currentIndex];
  const nav = [
    { name: text("Overview", "جائزہ"), href: paths[0], icon: LayoutDashboard },
    { name: text("Projects", "پروجیکٹس"), href: paths[1], icon: FolderKanban },
    { name: text("Services", "سروسز"), href: paths[2], icon: BriefcaseBusiness },
    { name: text("Team", "ٹیم"), href: paths[3], icon: UsersRound },
    { name: text("Messages", "پیغامات"), href: paths[4], icon: Mail, count: "4" },
  ];

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-[#17202f] dark:bg-[#090d17] dark:text-[#edf1f8]">
      <div className="flex min-h-screen">
        {menuOpen && <button type="button" aria-label={text("Close navigation", "نیویگیشن بند کریں")} onClick={() => setMenuOpen(false)} className="fixed inset-0 z-40 bg-black/50 lg:hidden" />}
        <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-[#e8ebf0] bg-white transition-transform dark:border-white/10 dark:bg-[#101522] lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex h-[76px] items-center justify-between border-b border-[#e8ebf0] px-6 dark:border-white/10">
            <Logo size={38} />
            <button type="button" onClick={() => setMenuOpen(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10 lg:hidden" aria-label={text("Close menu", "مینو بند کریں")}><X size={18} /></button>
          </div>
          <div className="px-4 pt-6">
            <p className="px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">{text("Admin panel", "ایڈمن پینل")}</p>
            <nav className="mt-3 space-y-1" aria-label={text("Admin navigation", "ایڈمن نیویگیشن")}>
              {nav.map(({ name, href, icon: Icon, count }) => {
                const active = pathname === href;
                return <Link key={href} href={href} onClick={() => setMenuOpen(false)} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${active ? "bg-[#f4ebd5] text-[#8c6714] dark:bg-[#e2b849]/15 dark:text-[#e9c86f]" : "text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white"}`}><Icon size={17} strokeWidth={1.8} /><span className="flex-1">{name}</span>{count && <span className="rounded-md bg-[#eceff3] px-1.5 py-0.5 text-[10px] text-slate-600 dark:bg-white/10 dark:text-slate-300">{count}</span>}</Link>;
              })}
            </nav>
          </div>
          <div className="mt-auto border-t border-[#e8ebf0] p-4 dark:border-white/10">
            <div className="flex items-center gap-3 rounded-xl px-2 py-2">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-[#dce7f5] text-xs font-bold text-[#344b70] dark:bg-[#27344d] dark:text-[#c3d5f2]">FA</div>
              <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">FabzWorks Admin</p><p className="mt-0.5 text-[10px] text-slate-400">{text("Administrator", "ایڈمنسٹریٹر")}</p></div>
            </div>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#e8ebf0] bg-white/90 px-4 backdrop-blur-md dark:border-white/10 dark:bg-[#0d111c]/90 sm:px-7 xl:px-10">
            <div className="flex min-w-0 items-center gap-3">
              <button type="button" onClick={() => setMenuOpen(true)} className="rounded-xl border border-slate-200 p-2 text-slate-600 dark:border-white/10 dark:text-slate-300 lg:hidden" aria-label={text("Open menu", "مینو کھولیں")}><Menu size={18} /></button>
              <div className="min-w-0"><p className="text-[11px] text-slate-400">FabzWorks <span className="px-1">/</span> {text("Admin", "ایڈمن")}</p><h1 className="mt-0.5 truncate text-[15px] font-bold sm:text-[17px]">{currentName}</h1></div>
            </div>
            <div className="relative">
              <button type="button" onClick={() => setNotificationsOpen((open) => !open)} className="relative grid h-9 w-9 place-items-center rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5" aria-label={text("Notifications", "اطلاعات")} aria-expanded={notificationsOpen}><Bell size={16} /><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#d2a72f]" /></button>
              {notificationsOpen && <div className="absolute right-0 top-11 z-40 w-[min(320px,calc(100vw-2rem))] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-[#151b28]"><p className="text-sm font-semibold">{text("Notifications", "اطلاعات")}</p><p className="mt-2 text-xs leading-relaxed text-slate-500">{text("You’re all caught up. No new notifications.", "تمام تازہ اطلاعات دیکھ لی گئیں۔ کوئی نئی اطلاع نہیں۔")}</p></div>}
            </div>
          </header>
          <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-7 sm:py-8 xl:px-10">{children}</div>
        </div>
      </div>
    </div>
  );
}
