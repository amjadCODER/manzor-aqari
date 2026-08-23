import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
export async function GET() {
    const session = await getSession();
    if (!session)
        return NextResponse.json({ error: "غير مصرح بالوصول" }, { status: 401 });
    const user = await prisma.user.findUnique({
        where: { id: session.userId },
        select: { id: true, fullName: true, email: true, role: true, branchId: true, active: true }
    });
    if (!user?.active)
        return NextResponse.json({ error: "الحساب غير متاح" }, { status: 401 });
    return NextResponse.json({ user });
}
