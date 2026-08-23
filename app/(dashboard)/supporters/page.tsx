import { ModuleShell } from "@/components/module-shell";
import { Plus, Download, Filter } from "lucide-react";
import { requirePagePermission } from "@/lib/page-auth";
export default async function Page() {
    await requirePagePermission("supporters:view");
    return (<ModuleShell title="الجهات الداعمة والعقود" description="إدارة الجهات الممولة والعقود وسقف التمويل والمستفيدين والخدمات المشمولة والمساهمات والمطالبات المالية والرصيد المتبقي." actions={<div className="flex gap-2">
          <button className="btn-secondary"><Filter size={16}/>تصفية</button>
          <button className="btn-secondary"><Download size={16}/>تصدير</button>
          <button className="btn-primary"><Plus size={16}/>إضافة جديد</button>
        </div>}>
      <div className="card overflow-hidden">
        <div className="border-b border-slate-100 p-5">
          <div className="grid gap-3 md:grid-cols-4">
            <input className="input md:col-span-2" placeholder="بحث بالاسم أو الرقم..."/>
            <select className="input"><option>كل الحالات</option><option>نشط</option><option>بانتظار الاعتماد</option><option>مغلق</option></select>
            <select className="input"><option>كل الفروع</option><option>حائل الرئيسي</option><option>الفرع الشمالي</option></select>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead><tr><th>الرقم</th><th>الجهة</th><th>نهاية العقد</th><th>سقف التمويل</th><th>المتبقي</th><th>الحالة</th></tr></thead>
            <tbody><tr><td colSpan={6} className="py-10 text-center text-sm text-slate-500">لا توجد بيانات متاحة</td></tr></tbody>
          </table>
        </div>
      </div>
    </ModuleShell>);
}
