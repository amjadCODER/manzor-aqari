import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE_NAME, SESSION_MAX_AGE_SECONDS, signSession } from "@/lib/auth";
import { getClientIp } from "@/lib/request";
const loginSchema = z.object({
    email: z.string().trim().email(),
    password: z.string().min(8).max(128)
});
export async function POST(request: Request) {
    const parsed = loginSchema.safeParse(await request.json());
    if (!parsed.success) {
        return NextResponse.json({ error: "بيانات تسجيل الدخول غير صحيحة" }, { status: 400 });
    }
    const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
    if (!user?.active || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
        return NextResponse.json({ error: "البريد الإلكتروني أو كلمة المرور غير صحيحة" }, { status: 401 });
    }
    const token = await signSession({ userId: user.id, role: user.role, branchId: user.branchId });
    const response = NextResponse.json({ user: { id: user.id, fullName: user.fullName, role: user.role } });
    response.cookies.set(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: SESSION_MAX_AGE_SECONDS
    });
    await prisma.$transaction([
        prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } }),
        prisma.auditLog.create({
            data: {
                userId: user.id,
                action: "LOGIN",
                entity: "User",
                entityId: user.id,
                ip: getClientIp(request)
            }
        })
    ]);
    return response;
}
