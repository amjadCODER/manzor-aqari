import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { can } from "@/lib/rbac";
export async function requirePagePermission(permission: string) {
    const session = await getSession();
    if (!session)
        redirect("/login");
    if (!can(session.role, permission))
        redirect("/dashboard");
    return session;
}
