export const rolePermissions = {
    SUPER_ADMIN: ["*"],
    EXECUTIVE: ["dashboard:view", "reports:view", "beneficiaries:view", "finance:view"],
    TECHNICAL_SUPERVISOR: [
        "beneficiaries:view",
        "assessments:*",
        "plans:*",
        "sessions:*",
        "goals:*",
        "reports:clinical"
    ],
    SPECIALIST: ["beneficiaries:assigned", "sessions:assigned", "plans:view", "goals:view"],
    RECEPTION: ["beneficiaries:create", "beneficiaries:view", "appointments:*", "documents:upload"],
    FINANCE: ["finance:*", "invoices:*", "packages:*", "supporters:*"],
    HR: ["hr:*", "payroll:*"],
    OPERATIONS: ["branches:*", "rooms:*", "inventory:*", "purchases:*"]
} as const;
export type ApplicationRole = keyof typeof rolePermissions;
export function can(role: string, permission: string) {
    const permissions = rolePermissions[role as ApplicationRole] as readonly string[] | undefined;
    if (!permissions)
        return false;
    if (permissions.includes("*"))
        return true;
    if (permissions.includes(permission))
        return true;
    const [scope] = permission.split(":");
    return permissions.includes(`${scope}:*`);
}
