import { portfolioProjects } from "@/data/portfolio";

export const adminProjects = portfolioProjects.map((project, index) => ({
  slug: project.slug,
  title: project.title,
  category: project.category,
  visits: ["2,481", "1,936", "1,742", "1,205", "986"][index] ?? "0",
  change: ["+18.2%", "+12.4%", "+9.8%", "+7.1%", "+5.6%"][index] ?? "+0%",
  status: "Live" as const,
  demoUrl: project.demoUrl,
  mobileViews: project.mobileGallery?.length ?? 0,
}));

export const adminMessages = [
  { name: "Hassan Ahmed", topic: { en: "ERP platform", ur: "ای آر پی پلیٹ فارم" }, time: { en: "12 min ago", ur: "۱۲ منٹ پہلے" }, initials: "HA", tone: "bg-blue-100 text-blue-700" },
  { name: "Sana Malik", topic: { en: "E-commerce website", ur: "ای کامرس ویب سائٹ" }, time: { en: "1 hour ago", ur: "۱ گھنٹہ پہلے" }, initials: "SM", tone: "bg-purple-100 text-purple-700" },
  { name: "Usman Tariq", topic: { en: "Mobile application", ur: "موبائل ایپلی کیشن" }, time: { en: "3 hours ago", ur: "۳ گھنٹے پہلے" }, initials: "UT", tone: "bg-emerald-100 text-emerald-700" },
  { name: "Ayesha Khan", topic: { en: "CRM automation", ur: "سی آر ایم آٹومیشن" }, time: { en: "Yesterday", ur: "گزشتہ روز" }, initials: "AK", tone: "bg-amber-100 text-amber-700" },
];

export const adminTrafficBars = [42, 58, 49, 76, 64, 88, 72];
