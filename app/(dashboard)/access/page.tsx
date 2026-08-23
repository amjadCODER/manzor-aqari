import { EmptyTableRow } from "@/components/empty-table-row";
import { ModuleActions } from "@/components/module-actions";
import { ModuleShell } from "@/components/module-shell";
import { formatDate } from "@/lib/format";
import { labelFor } from "@/lib/labels";
import { requirePagePermission } from "@/lib/page-auth";
import { prisma } from "@/lib/prisma";

export default async function AccessPage() {
    await requirePagePermission("users:view");

    const users = await prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        take: 100
    });

    return (
        <ModuleShell
            title="المستخدمون والصلاحيات والأمن"
            description="صلاحيات دقيقة حسب الوظيفة والفرع والقسم، وسجل تدقيق للعمليات الحساسة، وحماية المرفقات والنسخ الاحتياطي والتشفير."
            actions={<ModuleActions />}
        >
            <div className="card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead>
                            <tr>
                                <th>المستخدم</th>
                                <th>الدور</th>
                                <th>آخر دخول</th>
                                <th>الحالة</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.length === 0 ? (
                                <EmptyTableRow colSpan={4} />
                            ) : users.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.fullName}</td>
                                    <td>{labelFor(user.role)}</td>
                                    <td>{formatDate(user.lastLoginAt)}</td>
                                    <td>{user.active ? "نشط" : "موقوف"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </ModuleShell>
    );
}
