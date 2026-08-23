import { Activity, AlertTriangle, Banknote, CalendarCheck2, TrendingUp, Users } from "lucide-react";
import { EmptyTableRow } from "@/components/empty-table-row";
import { StatCard } from "@/components/stat-card";
import { Topbar } from "@/components/topbar";
import { formatMoney, formatTime } from "@/lib/format";
import { requirePagePermission } from "@/lib/page-auth";
import { prisma } from "@/lib/prisma";
export default async function DashboardPage() {
    await requirePagePermission("dashboard:view");
    const now = new Date();
    const startOfDay = new Date(now);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const [activeBeneficiaries, todayAppointments, monthlyInvoices, upcomingPlanReviews] = await Promise.all([
        prisma.beneficiary.count({ where: { status: "ACTIVE_PLAN" } }),
        prisma.appointment.findMany({
            where: { startsAt: { gte: startOfDay, lte: endOfDay } },
            include: { beneficiary: true, specialist: true, room: true, service: true },
            orderBy: { startsAt: "asc" }
        }),
        prisma.invoice.aggregate({
            where: { issuedAt: { gte: monthStart }, status: { not: "CANCELLED" } },
            _sum: { total: true }
        }),
        prisma.treatmentPlan.count({
            where: { reviewDate: { gte: startOfDay, lte: new Date(startOfDay.getTime() + 7 * 24 * 60 * 60 * 1000) } }
        })
    ]);
    const completedToday = todayAppointments.filter((item) => item.status === "COMPLETED").length;
    const completionRate = todayAppointments.length ? Math.round((completedToday / todayAppointments.length) * 100) : 0;
    return (<>
      <Topbar title="لوحة الإدارة"/>
      <main className="space-y-6 p-8">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="المستفيدون النشطون" value={String(activeBeneficiaries)} hint="حسب الخطط النشطة" icon={Users}/>
          <StatCard label="جلسات اليوم" value={String(todayAppointments.length)} hint={`${completedToday} جلسة مكتملة`} icon={CalendarCheck2}/>
          <StatCard label="إنجاز جلسات اليوم" value={`${completionRate}%`} hint="نسبة الجلسات المكتملة" icon={TrendingUp}/>
          <StatCard label="فواتير الشهر" value={formatMoney(monthlyInvoices._sum.total)} hint="إجمالي الفواتير غير الملغاة" icon={Banknote}/>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 p-5"><div><h3 className="font-black text-navy-950">جدول اليوم</h3><p className="mt-1 text-xs text-slate-500">الجلسات والغرف والأخصائيون</p></div><CalendarCheck2 size={20} className="text-navy-700"/></div>
            <div className="overflow-x-auto"><table className="table w-full"><thead><tr><th>الوقت</th><th>الخدمة</th><th>المستفيد</th><th>الأخصائي</th><th>الغرفة</th><th>الحالة</th></tr></thead><tbody>{todayAppointments.length === 0 ? <EmptyTableRow colSpan={6} message="لا توجد جلسات مجدولة اليوم"/> : todayAppointments.map((item) => <tr key={item.id}><td>{formatTime(item.startsAt)}</td><td>{item.service.name}</td><td>{item.beneficiary.fullName}</td><td>{item.specialist.fullName}</td><td>{item.room.name}</td><td>{item.status}</td></tr>)}</tbody></table></div>
          </div>

          <div className="card p-5"><div className="flex items-center gap-2"><AlertTriangle size={19} className="text-slate-500"/><h3 className="font-black text-navy-950">المتابعة التشغيلية</h3></div><div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4"><div className="font-bold text-navy-950">{upcomingPlanReviews} خطط</div><div className="mt-1 text-xs text-slate-500">موعد مراجعتها خلال الأيام السبعة القادمة</div></div></div>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="card p-5"><div className="flex items-center gap-2 text-sm font-bold text-slate-600"><Activity size={17}/>التشغيل اليومي</div><div className="mt-4 text-3xl font-black text-navy-950">{completionRate}%</div><div className="mt-2 text-xs text-slate-500">نسبة الجلسات المكتملة من جدول اليوم</div><div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-navy-900" style={{ width: `${completionRate}%` }}/></div></div>
        </section>
      </main>
    </>);
}
