import { Bell, Search } from "lucide-react";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { labelFor } from "@/lib/labels";
export async function Topbar({ title }: {
    title: string;
}) {
    const session = await getSession();
    const user = session
        ? await prisma.user.findUnique({
            where: { id: session.userId },
            select: { fullName: true, role: true }
        })
        : null;
    const initial = user?.fullName.trim().charAt(0) || "م";
    return (<header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-8 backdrop-blur">
      <div>
        <h1 className="text-xl font-black text-navy-950">{title}</h1>
        <p className="mt-1 text-xs text-slate-500">إدارة تشغيلية وعلاجية ومالية موحدة</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 lg:flex">
          <Search size={16} className="text-slate-400"/>
          <input className="w-56 bg-transparent text-sm outline-none" placeholder="بحث سريع..." aria-label="بحث سريع"/>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600" aria-label="الإشعارات">
          <Bell size={18}/>
        </button>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-navy-100 font-bold text-navy-900">{initial}</div>
          <div className="hidden md:block">
            <div className="text-xs font-bold">{user?.fullName || "حساب المستخدم"}</div>
            <div className="text-[11px] text-slate-500">{user?.role ? labelFor(user.role) : "مستخدم النظام"}</div>
          </div>
        </div>
      </div>
    </header>);
}
