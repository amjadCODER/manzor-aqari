import { Download, Filter, Plus } from "lucide-react";
import { EmptyTableRow } from "@/components/empty-table-row";
import { ModuleShell } from "@/components/module-shell";
import { requirePagePermission } from "@/lib/page-auth";
import { labelFor } from "@/lib/labels";
import { prisma } from "@/lib/prisma";
export default async function AssessmentsPage() {
    await requirePagePermission("assessments:view");
    const assessments = await prisma.assessment.findMany({ include: { beneficiary: true }, orderBy: { assessedAt: "desc" }, take: 100 });
    return <ModuleShell title="التقييمات والتشخيص الوظيفي الأولي" description="إدارة التقييم الأولي والدوري وإعادة التقييم والتقييم النهائي، ودرجات الأداء ومستوى المساعدة والمرفقات واعتماد المشرف وسجل التعديلات." actions={<div className="flex gap-2"><button className="btn-secondary"><Filter size={16}/>تصفية</button><button className="btn-secondary"><Download size={16}/>تصدير</button><button className="btn-primary"><Plus size={16}/>إضافة جديد</button></div>}><div className="card overflow-hidden"><div className="overflow-x-auto"><table className="table w-full"><thead><tr><th>المستفيد</th><th>النوع</th><th>التخصص</th><th>النتيجة</th><th>الحالة</th></tr></thead><tbody>{assessments.length === 0 ? <EmptyTableRow colSpan={5}/> : assessments.map((item) => <tr key={item.id}><td>{item.beneficiary.fullName}</td><td>{labelFor(item.type)}</td><td>{item.specialty}</td><td>{item.score == null ? "—" : `${item.score}%`}</td><td>{labelFor(item.status)}</td></tr>)}</tbody></table></div></div></ModuleShell>;
}
