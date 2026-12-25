"use client";

import { useEffect, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Navbar from "@/components/organisms/Navbar";
import Footer from "@/components/organisms/Footer";
import WhatsAppButton from "@/components/organisms/WhatsAppButton";
import ChatWidget from "@/components/organisms/ChatWidget";
import { useGlobalLoader } from "@/lib/loading-context";
import { useAuth } from "@/lib/auth-context";

export default function AppFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const { setLoading } = useGlobalLoader();
  const { loading: authLoading } = useAuth();

  useEffect(() => {
    setLoading("route", false);
  }, [pathname, setLoading]);

  useEffect(() => {
    setLoading("app-init", authLoading);
    return () => setLoading("app-init", false);
  }, [authLoading, setLoading]);

  const handleNavigation = (event: MouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest<HTMLAnchorElement>("a[href]");
    if (!anchor || anchor.target || anchor.hasAttribute("download")) return;

    const destination = new URL(anchor.href, window.location.href);
    if (destination.origin !== window.location.origin || destination.pathname === pathname) return;
    setLoading("route", true);
  };

  return (
    <div onClickCapture={handleNavigation}>
      {!isAdmin && <Navbar />}
      <main id="main-content">{children}</main>
      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppButton />}
      {!isAdmin && <ChatWidget />}
    </div>
  );
}
