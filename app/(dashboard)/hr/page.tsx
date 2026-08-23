import { EmptyTableRow } from "@/components/empty-table-row";
import { ModuleActions } from "@/components/module-actions";
import { ModuleShell } from "@/components/module-shell";
import { labelFor } from "@/lib/labels";
import { requirePagePermission } from "@/lib/page-auth";
import { prisma } from "@/lib/prisma";

export default async function HrPage() {
    await requirePagePermission("hr:view");

    const employees = await prisma.employee.findMany({
        include: { branch: true },
        orderBy: { employeeNo: "asc" },
        take: 100
    });

    return (
        <ModuleShell
            title="الموارد البشرية"
            description="ملفات الموظفين والأخصائيين، الهيكل التنظيمي، الحضور والانصراف، الإجازات، الرواتب، التراخيص المهنية، وتقييم الأداء."
            actions={<ModuleActions />}
        >
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                            <tr>
                                <th>الرقم</th>
                                <th>الموظف</th>
                                <th>المسمى</th>
                                <th>الفرع</th>
                                <th>الدوام</th>
                                <th>الحالة</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.length === 0 ? (
                                <EmptyTableRow colSpan={6} />
                            ) : employees.map((employee) => (
                                <tr key={employee.id}>
                                    <td>{employee.employeeNo}</td>
                                    <td>{employee.fullName}</td>
                                    <td>{employee.jobTitle}</td>
                                    <td>{employee.branch.name}</td>
                                    <td>{labelFor(employee.type)}</td>
                                    <td>{employee.active ? "نشط" : "موقوف"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </ModuleShell>
    );
}
