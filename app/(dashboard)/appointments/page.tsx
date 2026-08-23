import { Download, Filter, Plus } from "lucide-react";
import { EmptyTableRow } from "@/components/empty-table-row";
import { ModuleShell } from "@/components/module-shell";
import { formatTime } from "@/lib/format";
import { requirePagePermission } from "@/lib/page-auth";
import { labelFor } from "@/lib/labels";
import { prisma } from "@/lib/prisma";
export default async function AppointmentsPage() {
    await requirePagePermission("appointments:view");
    const appointments = await prisma.appointment.findMany({
        include: { beneficiary: true, specialist: true, room: true, service: true },
        orderBy: { startsAt: "asc" },
        take: 100
    });
    return (<ModuleShell title="المواعيد والجلسات" description="جدولة الأخصائيين والمستفيدين والغرف، منع التعارض، قائمة الانتظار، الجلسات التعويضية، وتوثيق الجلسة ونتائج الأهداف ونسبة الإنجاز." actions={<div className="flex gap-2"><button className="btn-secondary"><Filter size={16}/>تصفية</button><button className="btn-secondary"><Download size={16}/>تصدير</button><button className="btn-primary"><Plus size={16}/>إضافة جديد</button></div>}>
      <div className="card overflow-hidden"><div className="border-b border-slate-100 p-5"><input className="input w-full md:w-1/2" placeholder="بحث بالمستفيد أو الأخصائي أو الخدمة..."/></div><div className="overflow-x-auto"><table className="table w-full"><thead><tr><th>الوقت</th><th>المستفيد</th><th>الخدمة</th><th>الأخصائي</th><th>الغرفة</th><th>الحالة</th></tr></thead><tbody>
        {appointments.length === 0 ? <EmptyTableRow colSpan={6}/> : appointments.map((item) => <tr key={item.id}><td>{formatTime(item.startsAt)}</td><td>{item.beneficiary.fullName}</td><td>{item.service.name}</td><td>{item.specialist.fullName}</td><td>{item.room.name}</td><td>{labelFor(item.status)}</td></tr>)}
      </tbody></table></div></div>
    </ModuleShell>);
}
