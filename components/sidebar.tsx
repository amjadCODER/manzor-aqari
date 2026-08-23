"use client";
import { LayoutDashboard, Users, ClipboardCheck, Target, CalendarDays, WalletCards, HandCoins, BriefcaseBusiness, Landmark, Boxes, Building2, BarChart3, ShieldCheck, Stethoscope } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
const items = [
    ["/dashboard", "لوحة الإدارة", LayoutDashboard],
    ["/beneficiaries", "المستفيدون وأولياء الأمور", Users],
    ["/assessments", "التقييمات والتشخيص", ClipboardCheck],
    ["/treatment-plans", "الأهداف والخطط العلاجية", Target],
    ["/appointments", "المواعيد والجلسات", CalendarDays],
    ["/billing", "الخدمات والباقات والفوترة", WalletCards],
    ["/supporters", "الجهات الداعمة والعقود", HandCoins],
    ["/hr", "الموارد البشرية", BriefcaseBusiness],
    ["/finance", "المالية والمحاسبة", Landmark],
    ["/inventory", "المشتريات والمخزون والأصول", Boxes],
    ["/operations", "الفروع والغرف والتشغيل", Building2],
    ["/reports", "التقارير ولوحات المؤشرات", BarChart3],
    ["/access", "المستخدمون والصلاحيات والأمن", ShieldCheck]
] as const;
export function Sidebar() {
    const path = usePathname();
    return (<aside className="fixed right-0 top-0 h-screen w-[280px] border-l border-slate-200 bg-white">
      <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-navy-900 text-white">
          <Stethoscope size={22}/>
        </div>
        <div>
          <div className="font-bold text-navy-950">مركز التأهيل</div>
          <div className="text-xs text-slate-500">نظام الإدارة المتكامل ERP</div>
        </div>
      </div>
      <nav className="h-[calc(100vh-80px)] overflow-y-auto p-3">
        {items.map(([href, label, Icon]) => {
            const active = path === href || path.startsWith(href + "/");
            return (<Link key={href} href={href} className={`mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${active ? "bg-navy-900 font-bold text-white" : "text-slate-600 hover:bg-slate-100"}`}>
              <Icon size={18}/>
              <span>{label}</span>
            </Link>);
        })}
      </nav>
    </aside>);
}
