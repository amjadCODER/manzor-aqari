import { Download, Filter, Plus } from "lucide-react";
import { EmptyTableRow } from "@/components/empty-table-row";
import { ModuleShell } from "@/components/module-shell";
import { formatDate } from "@/lib/format";
import { requirePagePermission } from "@/lib/page-auth";
import { labelFor } from "@/lib/labels";
import { prisma } from "@/lib/prisma";
export default async function TreatmentPlansPage() {
    await requirePagePermission("plans:view");
    const plans = await prisma.treatmentPlan.findMany({ include: { beneficiary: true, services: { include: { service: true } } }, orderBy: { createdAt: "desc" }, take: 100 });
    return <ModuleShell title="الأهداف والخطط العلاجية" description="مكتبة أهداف مركزية حسب التخصص والخدمة، وخطط علاجية تشمل المستوى الحالي والمستهدف وطريقة القياس وعدد الجلسات والمراجعة والأخصائي والجهة الدافعة." actions={<div className="flex gap-2"><button className="btn-secondary"><Filter size={16}/>تصفية</button><button className="btn-secondary"><Download size={16}/>تصدير</button><button className="btn-primary"><Plus size={16}/>إضافة جديد</button></div>}><div className="card overflow-hidden"><div className="overflow-x-auto"><table className="table w-full"><thead><tr><th>المستفيد</th><th>الخدمات</th><th>عدد الجلسات</th><th>المراجعة</th><th>الحالة</th></tr></thead><tbody>{plans.length === 0 ? <EmptyTableRow colSpan={5}/> : plans.map((item) => <tr key={item.id}><td>{item.beneficiary.fullName}</td><td>{item.services.map(({ service }) => service.name).join("، ") || "—"}</td><td>{item.sessionsCount}</td><td>{formatDate(item.reviewDate)}</td><td>{labelFor(item.status)}</td></tr>)}</tbody></table></div></div></ModuleShell>;
}
