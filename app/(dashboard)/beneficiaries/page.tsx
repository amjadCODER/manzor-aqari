import Link from "next/link";
import { Download, Filter, Plus } from "lucide-react";
import { EmptyTableRow } from "@/components/empty-table-row";
import { ModuleShell } from "@/components/module-shell";
import { requirePagePermission } from "@/lib/page-auth";
import { labelFor } from "@/lib/labels";
import { prisma } from "@/lib/prisma";
export default async function BeneficiariesPage() {
    await requirePagePermission("beneficiaries:view");
    const beneficiaries = await prisma.beneficiary.findMany({
        include: { branch: true },
        orderBy: { createdAt: "desc" },
        take: 100
    });
    return (<ModuleShell title="المستفيدون وأولياء الأمور" description="ملف إلكتروني موحد لكل مستفيد يشمل الهوية وولي الأمر والموافقات والمستندات والفرع ومصدر الإحالة وحالة الملف، مع منع التكرار والبحث بالاسم أو الهوية أو رقم الملف." actions={<div className="flex gap-2"><button className="btn-secondary"><Filter size={16}/>تصفية</button><button className="btn-secondary"><Download size={16}/>تصدير</button><button className="btn-primary"><Plus size={16}/>إضافة جديد</button></div>}>
      <div className="card overflow-hidden">
        <div className="border-b border-slate-100 p-5"><input className="input w-full md:w-1/2" placeholder="بحث بالاسم أو الهوية أو رقم الملف..."/></div>
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead><tr><th>رقم الملف</th><th>المستفيد</th><th>الحالة</th><th>الفرع</th><th>الملف</th></tr></thead>
            <tbody>
              {beneficiaries.length === 0 ? <EmptyTableRow colSpan={5}/> : beneficiaries.map((item) => (<tr key={item.id}><td>{item.fileNo}</td><td>{item.fullName}</td><td>{labelFor(item.status)}</td><td>{item.branch.name}</td><td><Link className="font-bold text-navy-800" href={`/beneficiaries/${item.id}`}>عرض</Link></td></tr>))}
            </tbody>
          </table>
        </div>
      </div>
    </ModuleShell>);
}
