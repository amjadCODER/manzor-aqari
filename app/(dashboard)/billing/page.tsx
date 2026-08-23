import { EmptyTableRow } from "@/components/empty-table-row";
import { ModuleActions } from "@/components/module-actions";
import { ModuleShell } from "@/components/module-shell";
import { formatMoney } from "@/lib/format";
import { labelFor } from "@/lib/labels";
import { requirePagePermission } from "@/lib/page-auth";
import { prisma } from "@/lib/prisma";

export default async function BillingPage() {
    await requirePagePermission("invoices:view");

    const invoices = await prisma.invoice.findMany({
        include: { beneficiary: true },
        orderBy: { issuedAt: "desc" },
        take: 100
    });

    return (
        <ModuleShell
            title="الخدمات والباقات والفوترة"
            description="تعريف الخدمات والأسعار والباقات والخصومات ومصادر الدفع، متابعة الجلسات المستخدمة والمتبقية، وإنشاء الاستحقاقات والفواتير بدون تكرار."
            actions={<ModuleActions />}
        >
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                            <tr>
                                <th>رقم الفاتورة</th>
                                <th>الطرف</th>
                                <th>الإجمالي</th>
                                <th>الحالة</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.length === 0 ? (
                                <EmptyTableRow colSpan={4} />
                            ) : invoices.map((invoice) => (
                                <tr key={invoice.id}>
                                    <td>{invoice.number}</td>
                                    <td>{invoice.beneficiary?.fullName || "—"}</td>
                                    <td>{formatMoney(invoice.total)}</td>
                                    <td>{labelFor(invoice.status)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </ModuleShell>
    );
}
