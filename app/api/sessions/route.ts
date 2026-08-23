import { NextResponse } from "next/server";
import { requireApiPermission } from "@/lib/api-auth";
import { prisma } from "@/lib/prisma";
export async function GET() {
    const authorization = await requireApiPermission("sessions:view");
    if (authorization.response)
        return authorization.response;
    const data = await prisma.session.findMany({
        include: {
            appointment: { include: { beneficiary: true, specialist: true, service: true } },
            goalResults: { include: { goal: true } }
        },
        orderBy: { createdAt: "desc" }
    });
    return NextResponse.json(data);
}
