"use client";

import { useLanguage } from "@/lib/language-context";

export default function LocalizedDate({ date }: { date: string }) {
  const { lang } = useLanguage();
  const locale = lang === "ur" ? "ur-PK" : "en-US";
  const formatted = new Date(date).toLocaleDateString(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return <time dateTime={date}>{formatted}</time>;
}
