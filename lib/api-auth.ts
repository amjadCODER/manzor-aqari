import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { can } from "@/lib/rbac";
export async function requireApiPermission(permission: string) {
    const session = await getSession();
    if (!session) {
        return {
            session: null,
            response: NextResponse.json({ error: "غير مصرح بالوصول" }, { status: 401 })
        } as const;
    }
    if (!can(session.role, permission)) {
        return {
            session,
            response: NextResponse.json({ error: "لا توجد صلاحية لتنفيذ هذا الإجراء" }, { status: 403 })
        } as const;
    }
    return { session, response: null } as const;
}
